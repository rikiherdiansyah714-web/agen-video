// Mesin gambar: menggambar satu frame video 1080x1920 dari data proyek.
const W=1080,H=1920,INK='#21172A',KUNING='#FFCC29',MERAH='#E6332B',LANTAI=1385,MEJA=1120;
const TEMA={ceria:['#F6A623','#19A08F','#4A72E8','#E85A8C','#F26444','#8A5BD6','#2F9E5B'],malam:['#2B2466','#5B1F63','#123F6B','#6B2048','#1C4F57','#3B2A86'],pastel:['#F9B4AB','#A9D8C8','#B5C7F2','#F6C6DE','#F7D48B','#CDBAEF']};
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),halus=x=>1-(1-clamp(x))**3;
const pantul=x=>{x=clamp(x);return 1+2.9*(x-1)**3+1.9*(x-1)**2};
const isi=(c,f,lw=8,s=INK)=>{if(f){c.fillStyle=f;c.fill()}if(lw){c.strokeStyle=s;c.lineWidth=lw;c.lineJoin='round';c.stroke()}};
const kotak=(c,x,y,w,h,r=0)=>{c.beginPath();c.roundRect(x,y,w,h,r)};
const bulat=(c,x,y,r)=>{c.beginPath();c.arc(x,y,r,0,7)};
const garis=(c,p,lw,s=INK)=>{c.beginPath();for(const [i,q] of p.entries())i%2?c.lineTo(...q):c.moveTo(...q);c.strokeStyle=s;c.lineWidth=lw;c.lineCap='round';c.stroke()};
function tulis(c,s,x,y,uk,warna,{font='Lilita One',tepi=0,skala=1,bobot=400}={}){
  if(skala<=0)return;c.save();c.translate(x,y);c.scale(skala,skala);c.font=`${bobot} ${uk}px "${font}",sans-serif`;c.textAlign='center';c.textBaseline='alphabetic';
  if(tepi){c.lineJoin='round';c.lineWidth=tepi*2;c.strokeStyle=INK;c.strokeText(s,0,uk*.35)}c.fillStyle=warna;c.fillText(s,0,uk*.35);c.restore()}
function lengan(c,a,b,t,lw,warna){c.beginPath();c.moveTo(...a);c.quadraticCurveTo(...b,...t);c.lineCap='round';c.strokeStyle=INK;c.lineWidth=lw+16;c.stroke();c.strokeStyle=warna;c.lineWidth=lw;c.stroke()}

// ---------- latar ----------
function jendela(c,x,y,w,h,malam){kotak(c,x,y,w,h);isi(c,malam?'#1B2350':'#9ADCF7',0);c.save();kotak(c,x,y,w,h);c.clip();
  if(malam){bulat(c,x+w-85,y+85,42);isi(c,'#FFF5CC',0);bulat(c,x+w-103,y+75,36);isi(c,'#1B2350',0);for(const [a,b] of [[50,60],[110,130],[70,210],[240,190],[170,240]]){bulat(c,x+a,y+b,5);isi(c,'#fff',0)}}
  else{bulat(c,x+80,y+90,46);isi(c,KUNING,0);c.beginPath();c.ellipse(x+w-70,y+h-60,80,26,0,0,7);isi(c,'#fff',0)}
  c.restore();kotak(c,x,y,w,h);isi(c,null,26);kotak(c,x,y,w,h);isi(c,null,14,'#fff');garis(c,[[x+w/2,y],[x+w/2,y+h],[x,y+h/2],[x+w,y+h/2]],12,'#fff');kotak(c,x-30,y+h+4,w+60,26,8);isi(c,'#fff',7)}
function lantai(c,w){c.fillStyle=w;c.fillRect(0,LANTAI,W,H-LANTAI);garis(c,[[0,LANTAI],[W,LANTAI]],8);c.fillStyle='rgba(0,0,0,.13)';for(let j=1;j<5;j++)c.fillRect(0,LANTAI+j*110,W,6)}
const LATAR={
 dapur(c){c.fillStyle='#FFF3DC';c.fillRect(0,LANTAI-330,W,330);for(let i=1;i<12;i++)garis(c,[[i*98,LANTAI-326],[i*98,LANTAI]],4,'#E3D6C0');for(const j of [1,2])garis(c,[[0,LANTAI-330+j*110],[W,LANTAI-330+j*110]],4,'#E3D6C0');garis(c,[[0,LANTAI-330],[W,LANTAI-330]],8);lantai(c,'#8C4F2B');jendela(c,690,520,290,300);
  kotak(c,60,800,250,22,6);isi(c,'#B86E36',7);[['#E9503F',86],['#43B36B',66],[KUNING,100]].forEach(([w,h],i)=>{kotak(c,82+i*76,800-h,56,h,12);isi(c,w,7);kotak(c,78+i*76,786-h,64,20,6);isi(c,'#fff',6)})},
 kamar(c){lantai(c,'#6B4A8C');jendela(c,690,520,290,300,true);kotak(c,90,590,180,220,8);isi(c,'#FFF3DC',10);c.beginPath();c.moveTo(105,795);c.lineTo(160,700);c.lineTo(200,750);c.lineTo(225,715);c.lineTo(255,795);c.closePath();isi(c,'#43B36B',6);bulat(c,215,645,20);isi(c,KUNING,6);
  kotak(c,-40,1150,420,170,40);isi(c,'#F7F1FF',8);kotak(c,-40,1220,520,170,24);isi(c,'#5C8DF0',8)},
 toko(c){lantai(c,'#B9693A');for(const y of [700,900,1100]){kotak(c,40,y,1000,22,6);isi(c,'#B86E36',7);for(let i=0;i<8;i++){const h=70+(i*37+y)%60,x=62+i*122;kotak(c,x,y-h,86,h,i%3?8:30);isi(c,['#E9503F','#43B36B',KUNING,'#fff','#5C8DF0'][(i+y/100)%5|0],7)}}},
 kantor(c){lantai(c,'#4B5670');jendela(c,690,520,290,300);kotak(c,70,560,420,290,10);isi(c,'#fff',10);garis(c,[[110,800],[450,800],[110,800],[110,600]],7);c.beginPath();c.moveTo(120,770);c.lineTo(210,710);c.lineTo(290,740);c.lineTo(430,615);c.strokeStyle=MERAH;c.lineWidth=12;c.stroke();
  kotak(c,930,1230,80,150,10);isi(c,'#F2C08A',8);for(const a of [-60,0,60]){c.beginPath();c.ellipse(970+a*.7,1180-(a?0:30),26,70,a/90,0,7);isi(c,'#43B36B',7)}},
 jalan(c,t){c.fillStyle='#9ADCF7';c.fillRect(0,0,W,LANTAI);for(const [x,y] of [[200,560],[800,640],[1150,520]]){const q=(x+t*18)%1300-110;c.beginPath();c.ellipse(q,y,100,34,0,0,7);c.ellipse(q+20,y-28,54,40,0,0,7);isi(c,'#fff',0)}
  [[0,'#F4B860',430],[250,'#E8788F',560],[520,'#7FC8A9',480],[790,'#F2D16B',600]].forEach(([x,w,h])=>{c.beginPath();c.rect(x,LANTAI-h+90,250,h-90);isi(c,w,8);c.beginPath();c.moveTo(x-18,LANTAI-h+92);c.lineTo(x+125,LANTAI-h-20);c.lineTo(x+268,LANTAI-h+92);c.closePath();isi(c,'#B8462F',8);for(const a of [40,150])for(let y=LANTAI-h+140;y<LANTAI-210;y+=120){c.beginPath();c.rect(x+a,y,60,70);isi(c,'#FFF3DC',7)}});
  c.fillStyle='#5A5568';c.fillRect(0,LANTAI,W,H);garis(c,[[0,LANTAI],[W,LANTAI]],8);c.fillStyle='#fff';for(let i=0;i<5;i++)c.fillRect(i*240+40,LANTAI+290,140,18)}
};

// ---------- pembawa cerita ----------
const KULIT='#E8A472';
function orang(c,k,x,t,jalan,m,pose){
  c.save();c.translate(x,LANTAI);const bob=-Math.abs(Math.sin(t*11))*14*jalan-6*Math.sin(t*3.2)**2;
  c.beginPath();c.ellipse(0,8,150,18,0,0,7);isi(c,'rgba(0,0,0,.2)',0);
  for(const s of [-1,1]){const f=t*11+(s>0?0:Math.PI),fx=s*48+Math.sin(f)*jalan*70,fy=-18-Math.max(0,Math.cos(f))*28*jalan;lengan(c,[s*42,-220+bob],[s*46+Math.sin(f)*jalan*20,-120],[fx,fy],40,'#2F4C8F');kotak(c,fx-36,fy-10,84,36,18);isi(c,'#fff',8)}
  c.translate(0,bob);const g=Math.sin(t*5)*12;let L=[-150,-240+g],R=[150,-240-g];
  if(pose=='bingung')R=[150,-650+g*.8];if(pose=='tunjuk')R=[215,-385+g];if(pose=='semangat'){L=[-185,-600+g];R=[185,-600-g]}if(pose=='jelaskan'){L=[-190,-420+g];R=[190,-420-g]}if(pose=='lambai')R=[190+Math.sin(t*9)*34,-640];
  const baju=k.baju||KUNING,lg=(p,s)=>lengan(c,[s*88,-415],[(s*88+p[0])/2+s*32,(p[1]-415)/2+34],p,38,k.gaya=='hijab'?baju:KULIT);
  if(k.gaya=='hijab'){c.beginPath();c.ellipse(0,-470,150,150,0,0,7);isi(c,k.topi,8)}
  lg(L,-1);kotak(c,-108,-462,216,268,60);isi(c,baju,9);kotak(c,-66,-400,132,196,18);isi(c,'#fff',7);kotak(c,-34,-310,68,50,10);isi(c,null,6);lg(R,1);
  c.save();c.translate(0,-575);c.scale(1.4,1.4);c.rotate(.045*Math.sin(t*2.6)+.03*m);const sedih=pose=='bingung';
  if(k.gaya=='hijab'){kotak(c,-108,-118,216,232,100);isi(c,k.topi,6.5);kotak(c,-76,-76,152,164,72);isi(c,KULIT,6)}
  else{for(const s of [-1,1]){bulat(c,s*88,8,20);isi(c,'#D98F5F',6)}kotak(c,-88,-90,176,185,82);isi(c,KULIT,6.5);
   c.beginPath();c.moveTo(-94,-34);c.bezierCurveTo(-96,-140,96,-140,94,-34);
   if(k.gaya=='rambut'){c.quadraticCurveTo(60,-62,40,-40);c.quadraticCurveTo(10,-70,-20,-44);c.quadraticCurveTo(-60,-66,-94,-34);c.closePath();isi(c,'#33222B',6.5)}
   else{c.closePath();isi(c,k.topi,6.5);kotak(c,-104,-46,208,24,12);isi(c,k.topi,6);c.fillStyle='rgba(0,0,0,.18)';c.fill()}}
  const lihat=pose=='tunjuk'?6:0;
  for(const s of [-1,1]){if((t+.8)%2.7<.1)garis(c,[[s*36-12,10],[s*36+12,10]],7);else{bulat(c,s*36+lihat,8,11);isi(c,INK,0);bulat(c,s*36+lihat+4,4,3.5);isi(c,'#fff',0)}
   garis(c,[[s*50,-15],[s*22,-14+(sedih?-9:-3)]],6);bulat(c,s*56,36,11);isi(c,'rgba(242,89,77,.35)',0)}
  c.beginPath();if(m<.12){if(sedih){c.moveTo(-20,58);c.bezierCurveTo(-8,48,8,48,20,58)}else{c.moveTo(-26,46);c.bezierCurveTo(-14,64,14,64,26,46)}isi(c,null,7)}else{c.ellipse(0,54,24,24*(.25+.75*m),0,0,7);isi(c,'#8E1C22',6)}
  c.restore();c.restore()}

// ---------- grafik suara: pita frekuensi asli dari suara video ----------
const PITA=28;
function hitungSpektrum(a,laju,dur){const N=1024,re=new Float32Array(N),im=new Float32Array(N),h=[];const F=[];let mx=1e-6;
  for(let f=0;f<dur*30;f++){const o=(f/30*laju|0)-N/2;for(let i=0;i<N;i++){let j=0;for(let b=0;b<10;b++)j|=(i>>b&1)<<(9-b);re[j]=(a[o+i]||0)*(.5-.5*Math.cos(6.2832*i/N));im[j]=0}
    for(let n=2;n<=N;n*=2){const w=-6.283185/n;for(let k=0;k<n/2;k++){const c=Math.cos(w*k),d=Math.sin(w*k);for(let i=k;i<N;i+=n){const j=i+n/2,x=re[j]*c-im[j]*d,y=re[j]*d+im[j]*c;re[j]=re[i]-x;im[j]=im[i]-y;re[i]+=x;im[i]+=y}}}
    const v=new Float32Array(PITA);for(let p=0;p<PITA;p++){const g=q=>90*(9000/90)**(q/PITA)*N/laju,x=Math.max(1,g(p)|0),y=Math.max(x+1,Math.ceil(g(p+1)));let m=0;for(let i=x;i<y&&i<N/2;i++)m=Math.max(m,Math.hypot(re[i],im[i]));v[p]=m*(1+p*.12);mx=Math.max(mx,v[p])}
    F.push(v)}
  const L=new Float32Array(PITA);for(const v of F)for(let p=0;p<PITA;p++){const x=Math.min(1,Math.pow(v[p]/mx,.55)*1.1);L[p]=x>L[p]?x:L[p]*.82+x*.18;v[p]=L[p]}return F}
function spek(P,t){const f=t*30|0;if(P.spek)return P.spek[Math.min(f,P.spek.length-1)];const e=P.env?.[f]||0;return Float32Array.from({length:PITA},(_,i)=>(.12+.8*e)*(.45+.55*Math.abs(Math.sin(i*1.7+t*9)*Math.cos(i*.6-t*5))))}
const GRAFIKSUARA={
 batang(c,v){const l=W/PITA;for(let i=0;i<PITA;i++){const q=v[i<PITA/2?PITA/2-1-i:i-PITA/2]*1,h=26+q*300;kotak(c,i*l+5,LANTAI-h,l-10,h,[10,10,0,0]);c.fillStyle='rgba(255,255,255,.82)';c.fill();c.lineWidth=5;c.strokeStyle=INK;c.stroke()}},
 gelombang(c,v,x,t){[[1,'rgba(255,255,255,.45)',0],[.72,'rgba(255,204,41,.85)',1.4]].forEach(([k,w,f])=>{c.beginPath();c.moveTo(-10,LANTAI);for(let i=0;i<=54;i++){const p=i/54*(PITA-1),a=p|0,q=v[a]+(v[Math.min(PITA-1,a+1)]-v[a])*(p-a);c.lineTo(i*20,LANTAI-34-k*(q*250+16*Math.sin(i*.5+t*5+f)))}c.lineTo(W+10,LANTAI);c.closePath();isi(c,w,6)})},
 lingkaran(c,v,x,t){const n=44;for(let i=0;i<n;i++){const a=i/n*Math.PI*2-Math.PI/2+t*.15,k=i<n/2?i:n-1-i,q=v[Math.round(k/(n/2)*(PITA*.7))],r0=200,r1=r0+16+q*120,p=[x+Math.cos(a)*r0,LANTAI-585+Math.sin(a)*r0],e=[x+Math.cos(a)*r1,LANTAI-585+Math.sin(a)*r1];garis(c,[p,e],22);garis(c,[p,e],12,i%2?KUNING:'#fff')}}
};
// ---------- diagram data: "batang: Kopi 40%; Teh 25%" ----------
function bacaGrafik(s){const m=/^\s*(batang|garis|donat|angka)\s*:\s*(.+)$/i.exec(s||'');if(!m)return null;const d=m[2].split(m[2].includes(';')?';':/,\s+/).map(x=>{const q=/^(.*?)\s*((?:Rp\s*)?\d[\d.,]*\s*(?:%|ribu|juta|miliar|triliun|rb|jt)?)$/i.exec(x.trim());if(!q)return null;const n=parseFloat(q[2].replace(/[^\d.,]/g,'').replace(/\.(?=\d{3})/g,'').replace(',','.')),u=/(ribu|rb|juta|jt|miliar|triliun)/i.exec(q[2])?.[1].toLowerCase();return{label:q[1].trim().slice(0,16),teks:q[2].trim(),n:n*({ribu:1e3,rb:1e3,juta:1e6,jt:1e6,miliar:1e9,triliun:1e12}[u]||1)}}).filter(x=>x&&isFinite(x.n)).slice(0,5);return d.length?{jenis:m[1].toLowerCase(),d}:null}
function pas(c,s,x,y,uk,lebar,w,o={}){c.font=`${o.bobot||400} ${uk}px "${o.font||'Lilita One'}",sans-serif`;tulis(c,s,x,y,Math.min(uk,uk*lebar/Math.max(1,c.measureText(s).width)),w,o)}
function papan(c,g,u,polos){const k=pantul((u-.15)/.4);if(k<=0)return;const X=550,Y=600,L=490,T=530,wn=[MERAH,KUNING,'#43B36B','#5C8DF0','#FF6FA0'];c.save();c.translate(X+L/2,LANTAI);c.scale(k,k);c.translate(-X-L/2,-LANTAI);
  if(!polos){garis(c,[[X+90,Y+T],[X+50,LANTAI],[X+L-90,Y+T],[X+L-50,LANTAI]],24,INK);garis(c,[[X+90,Y+T],[X+50,LANTAI],[X+L-90,Y+T],[X+L-50,LANTAI]],10,'#C87B3C')}kotak(c,X,Y,L,T,22);isi(c,'#fff',10);
  const n=g.d.length,mx=Math.max(...g.d.map(x=>x.n))||1,a=i=>halus((u-.55-i*.18)/.6),B={font:'Baloo 2',bobot:700};
  if(g.jenis=='batang'){const l=(L-50)/n;g.d.forEach((x,i)=>{const h=Math.max(8,x.n/mx*330*a(i)),q=X+25+i*l;kotak(c,q+8,Y+T-70-h,l-16,h,[10,10,0,0]);isi(c,wn[i],7);if(a(i)>.05)pas(c,x.teks,q+l/2,Y+T-95-h,44,l-6,INK);pas(c,x.label,q+l/2,Y+T-36,34,l-8,INK,B)});garis(c,[[X+25,Y+T-68],[X+L-25,Y+T-68]],8)}
  else if(g.jenis=='garis'){const mn=Math.min(...g.d.map(x=>x.n)),rg=mx-mn||1,p=g.d.map((x,i)=>[X+65+i*(L-130)/Math.max(1,n-1),Y+T-110-(x.n-mn)/rg*250]),z=halus((u-.5)/1.2)*(n-1);garis(c,[[X+25,Y+T-68],[X+L-25,Y+T-68]],8);c.beginPath();c.moveTo(...p[0]);for(let i=1;i<n;i++){const f=clamp(z-i+1);if(f<=0)break;c.lineTo(p[i-1][0]+(p[i][0]-p[i-1][0])*f,p[i-1][1]+(p[i][1]-p[i-1][1])*f)}c.lineCap=c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=26;c.stroke();c.strokeStyle=MERAH;c.lineWidth=13;c.stroke();
    g.d.forEach((x,i)=>{pas(c,x.label,p[i][0],Y+T-36,32,(L-60)/n,INK,B);if(z>=i-.05){bulat(c,...p[i],15);isi(c,KUNING,7);pas(c,x.teks,p[i][0],p[i][1]-46,38,(L-60)/n,INK)}})}
  else if(g.jenis=='donat'){const tot=g.d.reduce((s,x)=>s+x.n,0)||1,cx=X+L/2,cy=Y+175;let s=-Math.PI/2;const ak=s+Math.PI*2*halus((u-.5)/1);g.d.forEach((x,i)=>{const e=Math.min(ak,s+x.n/tot*Math.PI*2);if(e>s){c.beginPath();c.moveTo(cx,cy);c.arc(cx,cy,145,s,e);c.closePath();isi(c,wn[i],7)}s+=x.n/tot*Math.PI*2});bulat(c,cx,cy,66);isi(c,'#fff',7);
    const br=Math.min(48,170/n);g.d.forEach((x,i)=>{const y=Y+355+i*br;kotak(c,X+34,y-13,26,26,6);isi(c,wn[i],5);c.save();c.font=`700 ${br*.8}px "Baloo 2",sans-serif`;c.fillStyle=INK;c.textBaseline='middle';c.textAlign='left';c.fillText(x.label,X+76,y,240);c.textAlign='right';c.fillText(x.teks,X+L-30,y,130);c.restore()})}
  else{const x=g.d[0],q=pantul((u-.45)/.45)*(1+.03*Math.sin(u*5));bulat(c,X+L/2,Y+220,175);isi(c,KUNING,10);c.save();c.translate(X+L/2,Y+220);c.scale(Math.max(q,.001),Math.max(q,.001));pas(c,x.teks,0,0,170,310,INK);c.restore();pas(c,x.label,X+L/2,Y+T-65,58,L-50,INK,B)}
  c.restore()}
// ---------- efek ----------
function uang(c,x,y,r){c.save();c.translate(x,y);c.rotate(r);kotak(c,-62,-34,124,68,8);isi(c,'#7ED08F',6);bulat(c,0,0,20);isi(c,'#C9F0CF',5);tulis(c,'Rp',0,0,22,INK);c.restore()}
const EFEK={
 uang(c,u){for(let i=0;i<9;i++){const p=(u*.35+i*.137)%1;if(u*.35+i*.137>1||u>.3)i%3?uang(c,90+(i*271)%930,470+p*860,Math.sin(u*2+i)*.6):(bulat(c,90+(i*271)%930,470+p*860,28),isi(c,KUNING,6))}},
 tanya(c,u,t){[[790,690,150],[930,900,110],[190,650,110]].forEach(([x,y,s],i)=>tulis(c,'?',x+8*Math.sin(t*3+i),y,s,'#fff',{tepi:11,skala:pantul((u-.3-i*.18)/.3)}))},
 bintang(c,u,t){[[600,560,60],[980,860,46],[110,620,52],[110,1010,34],[990,520,34]].forEach(([x,y,r],i)=>{const k=pantul((u-.2-i*.12)/.3)*(1+.12*Math.sin(t*5+i));if(k<=0)return;c.save();c.translate(x,y);c.scale(k,k);c.rotate(t*.4+i);c.beginPath();for(let j=0;j<10;j++){const a=j*Math.PI/5,q=j%2?r*.45:r;c.lineTo(q*Math.sin(a),-q*Math.cos(a))}c.closePath();isi(c,KUNING,8);c.restore()})},
 konfeti(c,u){for(let i=0;i<70;i++){const v=700+(i*97%600),a=-Math.PI/2+((i*61%100)/100-.5)*1.5,q=Math.max(0,u-.2),x=W/2+Math.cos(a)*v*q*1.1,y=1150+Math.sin(a)*v*q*1.7+620*q*q;if(!q||y>LANTAI)continue;c.save();c.translate(x,y);c.rotate(q*6+i);c.fillStyle=['#E6332B',KUNING,'#43B36B','#5C8DF0','#FF6FA0','#fff'][i%6];c.fillRect(-13,-8,26,16);c.restore()}},
 hati(c,u,t){for(let i=0;i<9;i++){const p=(u*.38+i*.21)%1;if(u*.38+i*.21<1&&i>2)continue;const x=120+(i*283)%860+22*Math.sin(t*3+i),k=(.6+.12*(i%4))*Math.min(1,p*6);c.save();c.translate(x,1300-p*820);c.scale(k,k);c.beginPath();c.moveTo(0,46);c.bezierCurveTo(-90,-14,-46,-74,0,-30);c.bezierCurveTo(46,-74,90,-14,0,46);isi(c,i%2?'#FF6FA0':MERAH,9);c.restore()}},
 panah(c,u,t){const k=pantul((u-.5)/.3);if(k<=0)return;c.save();c.translate(800,600+22*Math.sin(t*7));c.scale(k,k);c.beginPath();c.moveTo(-32,-90);c.lineTo(32,-90);c.lineTo(32,-10);c.lineTo(78,-10);c.lineTo(0,80);c.lineTo(-78,-10);c.lineTo(-32,-10);c.closePath();isi(c,MERAH,11);c.restore()},
 fokus(c,u,t){c.fillStyle='rgba(255,255,255,.6)';const s=Math.floor(t*12);for(let i=0;i<34;i++){const a=i/34*6.283+(s*37%10)*.02,r=610+((i*53+s*29)%180);c.beginPath();c.moveTo(540+Math.cos(a)*r,1000+Math.sin(a)*r);c.lineTo(540+Math.cos(a-.03)*1700,1000+Math.sin(a-.03)*1700);c.lineTo(540+Math.cos(a+.03)*1700,1000+Math.sin(a+.03)*1700);c.fill()}},
 centang(c,u){const k=pantul((u-.4)/.3);if(k<=0)return;c.save();c.translate(960,640);c.scale(k,k);bulat(c,0,0,78);isi(c,'#2F9E5B',10);c.beginPath();c.moveTo(-34,4);c.lineTo(-8,30);c.lineTo(38,-26);c.lineWidth=20;c.strokeStyle='#fff';c.lineCap='round';c.stroke();c.restore()},
 silang(c,u){const k=pantul((u-.4)/.3);if(k<=0)return;c.save();c.translate(960,640);c.scale(k,k);bulat(c,0,0,78);isi(c,MERAH,10);garis(c,[[-28,-28],[28,28],[28,-28],[-28,28]],20,'#fff');c.restore()}
};
function stiker(c,s,u,t,x,y,z=1){const k=pantul((u-.7)/.3);if(k<=0||!s)return;c.save();c.translate(x,y);c.rotate(-.14+.04*Math.sin(t*4));c.scale(k*z,k*z);c.beginPath();for(let i=0;i<32;i++){const a=i*Math.PI/16,r=i%2?122:148;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.closePath();isi(c,MERAH,10);const w=s.toUpperCase().split(' '),b=w.length>1?[w.slice(0,Math.ceil(w.length/2)).join(' '),w.slice(Math.ceil(w.length/2)).join(' ')]:w;b.forEach((q,i)=>pas(c,q,0,(i-(b.length-1)/2)*62,66,205,'#fff'));c.restore()}
function transisi(c,k,q,wn){ // q: -1..1, layar tertutup penuh saat q=0
  if(k%3==0){for(let i=0;i<3;i++){const o=(q*(1+i*.12))*2600;c.beginPath();c.moveTo(o-1500+i*60,0);c.lineTo(o+1700-i*60,0);c.lineTo(o+1500-i*60,H);c.lineTo(o-1700+i*60,H);c.closePath();c.fillStyle=[INK,KUNING,wn][i];c.fill()}}
  else if(k%3==1){const r=Math.abs(q)*1250;c.beginPath();c.rect(0,0,W,H);c.moveTo(W/2+r,900);c.arc(W/2,900,r,0,Math.PI*2,true);c.fillStyle=wn;c.fill();if(r>5){bulat(c,W/2,900,r);isi(c,null,16)}}
  else for(let i=0;i<8;i++){const h=H/8,l=W*clamp((1-Math.abs(q))*1.5-(q<0?i:7-i)*.07);c.fillStyle=i%2?wn:KUNING;c.fillRect(q<0?0:W-l,i*h,l,h+1)}}
function meja(c){for(const x of [600,960]){c.beginPath();c.rect(x,MEJA+30,34,LANTAI-MEJA-20);isi(c,'#9A5B2C',8)}kotak(c,550,MEJA,490,40,12);isi(c,'#C87B3C',9)}

// proyek P: {pembawa, adegan:[{atas,bawah,latar,pose,efek,t,img}], baris:[{sc,t,e,w}], durasi, env}
function gambar(c,P,t){if(P.gaya?.gaya=='cerita'&&!Dunia.gagal)return gambarCerita(c,P,t);if(P.gaya?.gaya=='modern')return gambarModern(c,P,t);
  const A=P.adegan;let k=0;A.forEach((a,i)=>{if(a.t<=t)k=i});const a=A[k],u=t-a.t,G=P.gaya||{},wr=TEMA[G.tema]||TEMA.ceria,wn=wr[k%wr.length],heboh=G.energi=='heboh',tenang=G.energi=='tenang';
  c.setTransform(c.canvas.width/W,0,0,c.canvas.height/H,0,0);let l=null;for(const b of P.baris)if(b.t-.08<=t)l=b;
  c.fillStyle=wn;c.fillRect(0,0,W,H);c.save();
  if(!tenang){const e=l?Math.exp(-Math.max(0,t-l.t)*5)*(t>=l.t?1:0):0,z=1+Math.min(.05,u*.008)+(heboh?.07:.03)*e;c.translate(W/2+(heboh?Math.sin(t*70)*9*e:0),1000);c.scale(z,z);c.translate(-W/2,-1000)}
  c.fillStyle='rgba(255,255,255,.1)';if(heboh){for(let i=0;i<12;i++){const q=i*Math.PI/6+t*.25;c.beginPath();c.moveTo(540,900);c.lineTo(540+2200*Math.cos(q),900+2200*Math.sin(q));c.lineTo(540+2200*Math.cos(q+.26),900+2200*Math.sin(q+.26));c.fill()}}else for(let i=0;i<11;i+=2)c.fillRect(i*108-20,0,108,LANTAI);
  (LATAR[a.latar]||LATAR.dapur)(c,t);
  if(a.latar=='jalan'||a.latar=='toko'){c.fillStyle=wn;c.fillRect(0,0,W,490);garis(c,[[0,490],[W,490]],8)}
  const gr=a.grafik&&bacaGrafik(a.grafik),ada=!!a.img&&!gr,dulu=k&&A[k-1].img&&!bacaGrafik(A[k-1].grafik),px=i=>A[i].img||bacaGrafik(A[i].grafik)?285:(i%2?470:540),x0=k?px(k-1):60,d=k?.5:.9;let pr=clamp(u/d);pr=pr*pr*(3-2*pr);const x=x0+(px(k)-x0)*pr;
  if(GRAFIKSUARA[G.suara])GRAFIKSUARA[G.suara](c,spek(P,t),x,t);if(a.efek=='fokus')EFEK.fokus(c,u,t);if(gr)papan(c,gr,u);
  if(ada){c.save();c.translate((1-(dulu?1:halus((u+.05)/.4)))*600,0);meja(c);c.restore();
   const s=pantul((u-.25)/.35),q=1+.015*Math.sin(t*6);if(s>0){c.save();c.translate(795,MEJA+4);c.scale(s/q,s*q);c.drawImage(a.img,-215,-430,430,430);c.restore()}}
  if(a.efek=='uang')EFEK.uang(c,u,t);
  const m=P.env?P.env[Math.min(P.env.length-1,Math.max(0,t*30|0))]||0:0;
  orang(c,P.pembawa,x,t,Math.abs(px(k)-x0)>5&&u<d?1:0,m,a.pose);
  if(a.efek!='uang'&&a.efek!='fokus'&&EFEK[a.efek])EFEK[a.efek](c,u,t);{const bw=gr||a.efek=='panah';stiker(c,a.stiker,u,t,bw?125:905,bw?1200:ada?600:1060,bw?.75:1)};c.restore();
  if(!tenang){const n=A[k+1];if(n&&n.t-t<.2)transisi(c,k+1,-(n.t-t)/.2,wr[(k+1)%wr.length]);else if(k&&u<.25)transisi(c,k,u/.25,wn)}
  if(G.akun){c.font='700 40px "Baloo 2",sans-serif';const q=Math.min(620,c.measureText(G.akun).width)+52;kotak(c,W/2-q/2,96,q,62,31);isi(c,INK,0);pas(c,G.akun,W/2,128,40,600,'#fff',{font:'Baloo 2',bobot:700})}
  [a.atas,a.bawah].forEach((s,i)=>{if(!s)return;s=s.toUpperCase();const z=pantul((u-(k?.1:-.3)-i*.15)/.28);let z0=150;c.font=`400 100px "Lilita One",sans-serif`;z0=Math.min(150,92000/c.measureText(s).width);tulis(c,s,W/2,242+i*160,z0,INK,{tepi:14,skala:z});tulis(c,s,W/2,235+i*160,z0,i?KUNING:'#fff',{tepi:12,skala:z})});
  if(l){let uk=86,lb,jl,tot;for(;;){c.font=`700 ${uk}px "Baloo 2",sans-serif`;lb=l.w.map(q=>c.measureText(q[0]).width);jl=uk*.3;tot=lb.reduce((a,b)=>a+b,0)+jl*(l.w.length-1);if(tot<850||uk<30)break;uk-=2}
   const p=.9+.1*pantul((t-l.t+.08)/.18);c.save();c.translate(W/2,1500);c.scale(p,p);kotak(c,-tot/2-46,-76,tot+92,152,34);isi(c,INK,0);let x=-tot/2;
   l.w.forEach(([s,b,e],i)=>{const on=t>=b&&(t<e||i==l.w.length-1);if(on){kotak(c,x-14,-54,lb[i]+28,108,20);isi(c,KUNING,0)}tulis(c,s,x+lb[i]/2,2,uk,on?INK:t>=b?'#fff':'#A79DB0',{font:'Baloo 2',bobot:700});x+=lb[i]+jl});c.restore()}
  c.fillStyle=KUNING;c.fillRect(0,H-14,W*t/P.durasi,14)}

// ---------- gambar benda bawaan (400x400, berdiri di dasar) ----------
const S='stroke="#21172A" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"',bks=s=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" ${S}>${s}</svg>`;
const botol=(x,w)=>`<g transform="translate(${x} 0)"><rect x="-22" y="120" width="44" height="34" rx="7" fill="#fff"/><path d="M-20 154v16q0 18-24 26q-6 4-6 14v170q0 15 15 15h70q15 0 15-15v-170q0-10-6-14q-24-8-24-26v-16z" fill="${w}"/><rect x="-48" y="262" width="96" height="62" fill="#F7E3C4"/><path d="M-22 293h44" stroke-width="12"/></g>`;
const BENDA={
 kopi:bks(botol(75,'#8A4B22')+botol(200,'#C98A4B')+botol(325,'#5B2E17')),
 beku:bks(`<path d="M70 90l22-16 22 16 22-16 22 16 22-16 22 16 22-16 22 16 22-16 22 16 22-16 22 16 8 305H62z" fill="#8ED8F2"/><path d="M67 118h266v66H67z" fill="#fff"/><path d="M150 151h100" stroke="#E6332B" stroke-width="16"/>${[[140,250],[260,250],[200,330]].map(([x,y])=>`<path d="M${x-46} ${y}a46 46 0 0192 0q0 34-46 34t-46-34z" fill="#FFEBC2"/><path d="M${x-14} ${y-26}l-5 22M${x} ${y-30}v26M${x+14} ${y-26}l5 22" stroke-width="7"/>`).join('')}`),
 hampers:bks(`<path d="M80 250a120 150 0 01240 0" fill="none" stroke-width="30"/><path d="M80 250a120 150 0 01240 0" fill="none" stroke="#D99A4E" stroke-width="13"/><rect x="110" y="130" width="70" height="140" rx="12" fill="#43B36B"/><rect x="180" y="150" width="55" height="120" rx="10" fill="#FFCC29"/><circle cx="265" cy="215" r="48" fill="#E6332B"/><path d="M50 240h300l-28 155H78z" fill="#E9AE63"/><path d="M105 245l12 145M160 245l6 145M240 245l-6 145M295 245l-12 145M62 315h276" stroke-width="7"/><path d="M200 265q-90-80-110 0 20 60 110 0q90 60 110 0-20-80-110 0z" fill="#FF6FA0"/><circle cx="200" cy="265" r="16" fill="#FF6FA0"/>`),
 dompet:bks(`<path d="M110 200l170-90 40 90z" fill="#7ED08F"/><rect x="50" y="190" width="300" height="205" rx="30" fill="#9A5B2C"/><path d="M75 215h250" stroke="#C87B3C" stroke-width="8" stroke-dasharray="18 14"/><path d="M250 260h115v75H250a37 37 0 010-75z" fill="#C87B3C"/><circle cx="262" cy="297" r="13" fill="#FFCC29"/>`),
 hp:bks(`<rect x="100" y="20" width="200" height="375" rx="34" fill="#33304A"/><rect x="118" y="58" width="164" height="290" rx="10" fill="#9ADCF7"/><path d="M175 160l70 44-70 44z" fill="#E6332B"/><path d="M140 300h120M140 325h70" stroke-width="12" stroke="#fff"/><circle cx="200" cy="371" r="7" fill="#fff"/>`),
 grafik:bks(`<rect x="40" y="290" width="70" height="105" fill="#5C8DF0"/><rect x="130" y="230" width="70" height="165" fill="#FFCC29"/><rect x="220" y="160" width="70" height="235" fill="#43B36B"/><path d="M45 215l95-65 60 25 130-120" fill="none" stroke-width="32"/><path d="M45 215l95-65 60 25 130-120" fill="none" stroke="#E6332B" stroke-width="14"/><path d="M275 40h75v75z" fill="#E6332B"/>`),
 paket:bks(`<path d="M40 190l160-60 160 60v145l-160 60-160-60z" fill="#E0A566"/><path d="M40 190l160 60 160-60-160-60z" fill="#F2C08A"/><path d="M200 250v145"/><path d="M115 160l160 62v50l28-10v-50L145 150z" fill="#E6332B"/>`),
 toko:bks(`<rect x="60" y="180" width="280" height="215" fill="#FFF3DC"/><rect x="85" y="235" width="110" height="90" fill="#9ADCF7"/><rect x="225" y="235" width="85" height="160" fill="#9A5B2C"/>${[0,1,2,3,4].map(i=>`<path d="M${40+i*64} 180l${8-i*4} -90h48l${8-i*4+8} 90a32 32 0 01-64 0z" fill="${i%2?'#fff':'#E6332B'}"/>`).join('')}`),
 jam:bks(`<circle cx="200" cy="215" r="165" fill="#E6332B"/><circle cx="200" cy="215" r="130" fill="#fff"/><path d="M200 215V120M200 215l62 40" stroke-width="16"/><circle cx="200" cy="215" r="12" fill="#21172A"/><path d="M100 365l-25 30M300 365l25 30" stroke-width="22"/>`),
 lampu:bks(`<path d="M130 275q-65-50-65-125a135 130 0 01270 0q0 75-65 125v35H130z" fill="#FFCC29"/><path d="M165 300v-80l35 25 35-25v80" fill="none" stroke-width="9"/><rect x="130" y="310" width="140" height="55" rx="12" fill="#B9BDCB"/><path d="M165 365h70v28h-70z" fill="#5A5568"/>`),
 buku:bks(`<path d="M200 130q-80-50-170-30v260q90-20 170 30q80-50 170-30V100q-90-20-170 30z" fill="#fff"/><path d="M200 130v260"/><path d="M65 160q55-8 100 14M65 215q55-8 100 14M65 270q55-8 100 14M335 160q-55-8-100 14M335 215q-55-8-100 14" fill="none" stroke-width="8" stroke="#5C8DF0"/>`),
 uang:bks(`${[330,280,230].map((y,i)=>`<rect x="${40+i*8}" y="${y-60}" width="300" height="125" rx="14" fill="${i%2?'#A5E0B0':'#7ED08F'}"/>`).join('')}<circle cx="206" cy="232" r="38" fill="#C9F0CF"/><text x="206" y="248" font-family="sans-serif" font-weight="900" font-size="42" text-anchor="middle" stroke="none" fill="#21172A">Rp</text>`)
};
// SVG dari Claude dibersihkan dulu: hanya bentuk dasar yang lolos.
const BOLEH=new Set('svg g path rect circle ellipse line polyline polygon text tspan defs lineargradient radialgradient stop clippath'.split(' '));
function bersihkan(s){const d=new DOMParser().parseFromString(s,'image/svg+xml');if(d.querySelector('parsererror')||d.documentElement.nodeName!='svg')return null;
  for(const e of [...d.querySelectorAll('*')]){if(!BOLEH.has(e.nodeName.toLowerCase())){e.remove();continue}for(const a of [...e.attributes])if(/^on|href|style/i.test(a.name)||/url\((?!["']?#)/i.test(a.value))e.removeAttribute(a.name)}
  const r=d.documentElement;if(r.querySelectorAll('path,rect,circle,ellipse,polygon,line,polyline').length<2)return null;r.setAttribute('viewBox','0 0 400 400');r.setAttribute('width',860);r.setAttribute('height',860);return new XMLSerializer().serializeToString(r)}
function muatGambar(svg,foto){return new Promise(ok=>{const s=!foto&&svg&&bersihkan(svg);if(!s&&!foto)return ok(null);const i=new Image;i.onload=()=>ok(i);i.onerror=()=>ok(null);i.src=foto||'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s)})}
