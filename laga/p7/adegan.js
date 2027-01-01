// BARA LAWAN JAGAT Part 2: Pak Jaya membela Jagat, lalu Raja Celengan datang
self.EP={seri:'BARA LAWAN JAGAT',bohlam:5,rim:'#FF9A5C',pemain:{B:'A',J:'C',Y:'jagat',M:{nama:'Raja Celengan',jenis:'pria',umur:'muda',badan:'sedang',kulitHex:'#B5502B',rambut:'kosong',baju:'polos',warna:'#A8431F',celana:'#A8431F',sepatu:'#3A1810',kostum:'racik',rancang:{badan:'gempal',kepala:'bulat',mata:'bulat',mulut:'paruh',atas:'kuping',punggung:'sayap',dada:'polos',tangan:'cakar',aura:'tanpa',warna:{kulit:'#9A4322',baju:'#6E2413',aksen:'#D9981C',nyala:'#FFD94A'}}}},suara:{M:'M_celengan'},
 tempat:{laga:{buat:(g,A)=>A.ALAM.pasar(g,A.acak('celeng'),false),bulan:'#FFC98A'},terang:{buat:(g,A)=>A.ALAM.pasar(g,A.acak('celeng'),true),bulan:'#FFE9C0',kabut:'#FFB870'}},
 musik:{akar:138.6,tempo:170},kartu:{kalimat:'Kenapa bohlam Ibu ada di perut musuh?',sisa:4,lanjut:'PART 3: RAHASIA IBU',ajak:'Ikuti Cerita Bara'}};
// ciri celengan ayam: jengger merah, pial, celah koin di dahi, garis cat putih, dan bohlam curian menyala di perut. Bohlam Ibu dipegang Jagat.
self.EP.siap=Z=>{const {m,Gr,Bx,Bl,T}=Z,M=Z.Q.M,mr=new T.MeshToonMaterial({color:'#D3231C'}),pt=new T.MeshToonMaterial({color:'#F4E4BE'}),ht=new T.MeshBasicMaterial({color:'#160806'}),em=new T.MeshToonMaterial({color:'#E8B02A'});
 M.kp.traverse(o=>{if(o.userData.kuping)o.visible=false});const j=Gr([0,.34,0],M.kp);[[.2,.13,.1],[.07,.2,.14],[-.07,.19,.14],[-.2,.12,.1]].forEach(([z,y,r])=>m(Bl(r,14),mr,[0,y,z],j,.016).scale.set(.5,1.25,1));
 for(const x of [-.07,.07])m(Bl(.075,12),mr,[x,-.33,.33],M.kp,.012).scale.set(.8,1.5,.7);
 m(Bx(.3,.05,.06),em,[0,.2,.365],M.kp,.012,[-.5,0,0]);m(Bx(.24,.022,.07),ht,[0,.2,.372],M.kp,0,[-.5,0,0]);
 const d=Gr([0,.16,.37],M.bd);const k=Z.BOH[0].clone();k.position.set(0,0,.1);k.rotation.set(0,0,0);k.scale.setScalar(2.1);d.add(k);M.perut=k;
 [0,1,2,3,4,5].forEach(i=>{const a=i*1.047;m(Bl(.05,8),pt,[Math.cos(a)*.24,Math.sin(a)*.24,.02],d,.008)});
 const b=Z.BOH[0].clone();b.position.set(0,-.12,.12);b.rotation.set(Math.PI,0,0);b.scale.setScalar(2.3);b.visible=false;Z.Q.Y.lg[1].h.add(b);Z.Q.Y.ibu=b};
const L1=['#FFB85C',4,[-1.9,2.3,2.7]],LJ=['#FFC98A',4,[1.9,2.3,2.7]],LY=['#FFD9A0',4.5,[1.9,2.3,2.7]],API3=['#FF6A1F','#FFB52E','#FFE98A'];
self.AD=[
 {j:'potret',o:'J',tempat:'laga',su:'merah',k:[0],p:.1,q:.08,judul:['GURUNYA SENDIRI','MENYERANG BARA'],ry:-.15,pose:[[0,{...POSE.siaga,K:[-2.6,.4,-.4]}],[.7,{...POSE.siaga,L:[.3,.7,-1.6],K:[-1.5,.1,-.1],cn:.22},'cepat']],e:'marah',jauh:[3.9,2.8],sd:[-.3,-.05],lampu:LJ,rim:'#FF8A3C',sorot:['#FF7A2A',4,[-1,.8,2.3]],efek:[[0,'desir',1],[.55,'pukul',.7]]},
 {j:'pukul2',x:'J',y:'B',sisi:-1,tempat:'laga',su:'merah',p:0,q:1.35,b1:'DUAK!',b2:'BRUAK!',w1:'#FF8A3C'},
 {j:'potret',o:'B',tempat:'laga',su:'merah',k:[1],p:.05,q:.05,ry:-.2,pose:'tengkurap',ubah:{cn:.4,hx:-.3},e:u=>u<1.1?'kaget':'bingung',jauh:[3,2.5],lampu:L1},
 {j:'tembak',x:'J',y:'B',sisi:1,tempat:'laga',su:'merah',warna:API3,w:'#FF8A3C',p:0,q:1.3,b1:'WUSS!'},
 {j:'lebar',tempat:'laga',su:'merah',k:[2],p:.05,q:.1,nama:['PAK JAYA','Guru Bara'],wnama:'#1F6E55',lampu:LJ,rim:'#FF9A5C',p2:[{q:'J',x:.1,z:.45,ry:-.35,pose:[[0,'siaga'],[.5,{...POSE.siaga,K:[-1.5,.5,-.2],L:[-1.2,.8,-.4]},'cepat']],e:'marah'},{q:'Y',x:.72,z:-.75,ry:-.25,pose:'berdiri',ubah:{K:[-.2,.3,-.5]},e:'datar'}],k0:[[-.9,.9,5],[.25,1.4,0]],k1:[[-.55,1.05,4.1],[.25,1.5,0]],f:40},
 {j:'potret',o:'B',tempat:'laga',su:'merah',k:[3],p:.05,q:.05,ry:.2,pose:[[0,'berdiri'],[.4,{...POSE.berdiri,L:[-.9,.5,-1],K:[-.9,.5,-1],cn:-.08},'cepat']],e:'bingung',jauh:[2.9,2.5],sd:[-.25,-.05],lampu:L1},
 {j:'potret',o:'Y',tempat:'laga',su:'ungu',k:[4],p:.05,q:.1,ry:-.2,pose:[[0,'berdiri'],[.55,{...POSE.siaga,K:[-2.2,.35,-.2],L:[.2,.5,-.5],hy:.2,hx:-.25},'cepat']],e:'marah',jauh:[3.3,2.6],sd:[.28,.08],lampu:LY,rim:'#FFC94A'},
 {j:'datang',o:'M',tempat:'laga',su:'merah',k:[5],p:.75,q:.1,nama:['RAJA CELENGAN','Penelan bohlam'],wnama:'#B5401C',e:'marah',jauh:4.3,rim:'#FFD94A',sorot:['#FFD94A',6,[1.1,.6,2.6]],lampu:['#FFE0B8',3],tembus:1,wb:'#FFE08A',wk:'#B5401C'},
 {j:'terjang',x:'M',y:'Y',sisi:1,tempat:'laga',su:'merah',kena:true,b1:'BRAKK!',w:'#FFD94A',p:0,q:1.2},
 {j:'pukul2',x:'B',y:'M',sisi:1,tempat:'laga',su:'merah',akhir:'tahan',b1:'TOK!',b2:'TOK!',p:0,q:1.35},
 {j:'potret',o:'B',tempat:'laga',su:'merah',k:[6],p:.05,q:.05,ry:.15,pose:[[0,'siaga'],[.3,{...POSE.siaga,K:[-1.2,.5,-1.7],cn:-.05},'cepat']],e:'sebal',jauh:[2.9,2.5],sd:[.25,.1],lampu:L1},
 {j:'sabit',x:'M',y:'B',sisi:-1,tempat:'laga',su:'merah',p:0,q:1.3,b1:'PLAKK!',w1:'#FFD94A'},
 {j:'potret',o:'B',tempat:'laga',su:'merah',k:[7],p:.05,q:.08,ry:-.15,pose:'tengkurap',ubah:{cn:.35,hx:-.4},e:u=>u<.8?'kaget':'licik',jauh:[2.9,2.2],sd:[-.2,0],lampu:L1},
 {j:'udara',x:'Y',y:'M',sisi:-1,tempat:'laga',su:'ungu',kena:true,b1:'KRAK!',w:'#FFC94A',rim:'#FFC94A',p:0,q:1.5,efek:[[.3,'logam',.7],[1.14,'logam',1]]},
 {j:'jurus',gaya:'petir',tempat:'laga',su:'padam',k:[8],p:.6,q:.45,kam:1,tembus:1},
 {j:'ledak',o:'M',tempat:'laga',su:'padam',p:0,q:1.5,b1:'PRAANG!',wm:'#FFD94A'},
 {j:'potret',o:'Y',tempat:'terang',su:'nyala',n:4,k:[9],p:.35,q:.15,ry:-.12,pose:[[0,{...POSE.berdiri,hx:.25}],[.5,{...POSE.berdiri,K:[-.75,.05,-1.15],hx:.28,hy:.12},'cepat'],[2.2,{...POSE.berdiri,K:[-.75,.05,-1.15],hx:.28,hy:.12}],[2.6,{...POSE.berdiri,K:[-.8,.05,-1.1],hx:0}]],e:u=>u<2.3?'datar':'sedih',jauh:[3.3,2.7],dy:-.34,sd:[.22,.05],lampu:LY,rim:'#FFC94A',lagi:(u,d,t,Z)=>{const Y=Z.Q.Y;Y.ibu.visible=true;const p=Z.titik(Y.ibu);Z.SL[1].visible=true;Z.SL[1].position.set(p[0],p[1]+.02,p[2]-.1);Z.SL[1].scale.setScalar(.5+.06*Math.sin(t*7))}},
 {j:'potret',o:'B',tempat:'terang',su:'nyala',n:4,p:0,q:1.1,ry:.12,pose:[[0,'berdiri'],[.3,{...POSE.berdiri,cn:-.08,hx:-.06},'cepat']],e:u=>u<.6?'kaget':'haru',jauh:[2.5,1.75],lampu:L1,efek:[[0,'gong',1.1]]},
 {j:'kartu',p:0,q:1.4},
];
