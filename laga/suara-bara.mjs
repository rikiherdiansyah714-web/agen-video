// RACIKAN SUARA TETAP. Jangan diubah antar episode: inilah ciri suara tiap tokoh.
// Panjang rekaman tidak berubah, jadi waktu gerak bibir dan teks tetap pas.
import {execFileSync} from 'node:child_process';import {writeFileSync} from 'node:fs';
const R=48000,rantai={
 B:{nada:.84,serak:.5,f:'highpass=f=62,equalizer=f=115:t=q:w=0.9:g=5,equalizer=f=420:t=q:w=1:g=-3.5,equalizer=f=2900:t=q:w=1.1:g=4.5,highshelf=f=7500:g=-2,acompressor=threshold=-24dB:ratio=5:attack=4:release=90:makeup=3'},
 D:{nada:1,serak:0,f:'highpass=f=140,equalizer=f=3200:t=q:w=1:g=2'},I:{nada:1,serak:0,f:'highpass=f=100'},F:{nada:.97,serak:0,f:'highpass=f=80'},
 G:{nada:.74,serak:.7,f:'highpass=f=45,equalizer=f=90:t=q:w=1:g=6,equalizer=f=1800:t=q:w=1:g=5,aecho=.8:.5:18:.35'},
 S:{nada:.97,serak:0,f:'highpass=f=120,equalizer=f=3000:t=q:w=1:g=3,acompressor=threshold=-22dB:ratio=4:attack=4:release=80'},
 K:{nada:.92,serak:.12,f:'highpass=f=90,equalizer=f=2400:t=q:w=1:g=4,aecho=.8:.6:60|110:.28|.18'},
 L:{nada:1.08,serak:.35,f:'highpass=f=160,equalizer=f=4200:t=q:w=1:g=5,aecho=.8:.6:28:.4'},
 J:{nada:.93,serak:.15,f:'highpass=f=70,equalizer=f=130:t=q:w=1:g=3,equalizer=f=2600:t=q:w=1:g=2'},
 M_celengan:{nada:.8,serak:.45,f:'highpass=f=60,equalizer=f=110:t=q:w=1:g=5,equalizer=f=900:t=q:w=1.2:g=4,equalizer=f=2600:t=q:w=1:g=4,aecho=.8:.6:22|47:.4|.25'}, M_raksasa:{nada:.74,serak:.7,f:'highpass=f=45,equalizer=f=90:t=q:w=1:g=6,equalizer=f=1800:t=q:w=1:g=5,aecho=.8:.5:18:.35'},M_licik:{nada:.92,serak:.12,f:'highpass=f=90,equalizer=f=2400:t=q:w=1:g=4,aecho=.8:.6:60|110:.28|.18'},M_dingin:{nada:.84,serak:.1,f:'highpass=f=55,equalizer=f=110:t=q:w=1:g=4,aecho=.8:.6:70:.25'},M_desis:{nada:1.08,serak:.35,f:'highpass=f=160,equalizer=f=4200:t=q:w=1:g=5,aecho=.8:.6:28:.4'},M_parau:{nada:.88,serak:.6,f:'highpass=f=60,equalizer=f=1500:t=q:w=1:g=4'},M_ratu:{nada:.93,serak:.1,f:'highpass=f=110,equalizer=f=3000:t=q:w=1:g=3,aecho=.8:.6:80:.3'},
 Y:{nada:.95,serak:.06,f:'highpass=f=60,equalizer=f=120:t=q:w=1:g=4,equalizer=f=3200:t=q:w=1:g=3,aecho=.8:.5:55:.16'},
 P:{nada:.84,serak:.1,f:'highpass=f=55,equalizer=f=110:t=q:w=1:g=4,aecho=.8:.6:70:.25'}};
export function racik(a,s){const c=rantai[s];if(!c)return a;writeFileSync('/tmp/_m.f32',Buffer.from(a.buffer,a.byteOffset,a.byteLength));const tp=c.nada==1?'':`asetrate=${R*c.nada},aresample=${R},atempo=${1/c.nada},`;
 const b=execFileSync('ffmpeg',['-v','error','-f','f32le','-ar',R,'-ac','1','-i','/tmp/_m.f32','-af',tp+c.f,'-f','f32le','-ar',R,'-ac','1','-'],{maxBuffer:1e9}),x=new Float32Array(b.buffer.slice(b.byteOffset,b.byteOffset+b.length)),o=new Float32Array(a.length);let e=0,mx=0,m0=0,ls=0,ph=0,sd=3,n1=0;
 for(const v of a)m0=Math.max(m0,Math.abs(v));
 for(let i=0;i<o.length;i++){let v=x[i]||0;e+=(Math.abs(v)-e)*.004;if(c.serak){sd=sd*16807%2147483647;const n=sd/1073741823.5-1;n1+=(n-n1)*.012; // getar pita suara tak beraturan: 30 sampai 60 kali per detik
   ph+=6.2832*(43+n1*60)/R;const g=1-c.serak*.55*(.5+.5*Math.sin(ph))**2;ls+=(Math.abs(v)*Math.sign(Math.sin(ph*.5))-ls)*.03;v=Math.tanh((v*g*1.0+ls*.35+n*e*.16)*5)/2.2}o[i]=v;mx=Math.max(mx,Math.abs(v))}
 for(let i=0;i<o.length;i++)o[i]*=m0/mx*({B:.66,G:.62,L:.8,J:.85,K:1,P:.9,Y:.95}[s]??(s[1]=='_'?.72:1.35));return o}
