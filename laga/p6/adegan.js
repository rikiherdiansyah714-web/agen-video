// CERITA BARA: kedatangan Jagat, Pendekar Wayang
self.EP={seri:'BARA LAWAN JAGAT',bohlam:5,rim:'#FFB347',pemain:{B:'A',Y:'jagat',M:{nama:'Raja Klakson',jenis:'pria',umur:'muda',badan:'sedang',kulitHex:'#5B6B86',rambut:'kosong',baju:'polos',warna:'#2A3350',celana:'#2A3350',sepatu:'#15121C',kostum:'racik',rancang:{badan:'raksasa',kepala:'kotak',mata:'bulat',mulut:'kisi',atas:'tanduk',punggung:'knalpot',dada:'mesin',tangan:'tinju',aura:'asap',warna:{kulit:'#5B6B86',baju:'#2A3350',aksen:'#C7361E',nyala:'#FFE066'}}}},suara:{M:'M_raksasa'},
 tempat:{laga:{buat:(g,A)=>A.ALAM.jalan(g,A.acak('klakson'),false),bulan:'#FFD9A8'},terang:{buat:(g,A)=>A.ALAM.jalan(g,A.acak('klakson'),true),bulan:'#FFE9C0',kabut:'#FFB870'}},
 musik:{akar:146.8,tempo:172},kartu:{kalimat:'Jagat mengincar semua bohlam Bara.',sisa:5,lanjut:'PART 2: REBUTAN BOHLAM',ajak:'Ikuti Cerita Bara'}};
const L1=['#FFB85C',4,[-1.9,2.3,2.7]],LY=['#FFD9A0',4.5,[1.9,2.3,2.7]],LM={lampu:['#FFE0B8',3],sorot:['#FFE066',5,[1.1,.6,2.6]],rim:'#FFE066'};
self.AD=[
 {j:'banting',x:'M',y:'B',sisi:-1,tempat:'laga',su:'merah',kena:true,b1:'TELOLET!',w1:'#FFE066',w:'#FFE066',judul:['BARA KALAH TELAK,','LALU DIA DATANG'],p:0,q:1.45,efek:[[.1,'klakson',1]]},
 {j:'potret',o:'B',tempat:'laga',su:'merah',k:[0],p:.05,q:.05,ry:-.2,pose:'tengkurap',ubah:{cn:.4,hx:-.3},e:u=>u<1?'kaget':'sebal',jauh:[3,2.5],lampu:L1},
 {j:'datang',o:'M',tempat:'laga',su:'merah',k:[1],p:.75,q:.1,nama:['RAJA KLAKSON','Penguasa jalan raya'],wnama:'#C7361E',jauh:4.4,...LM,tembus:1,wb:'#FFE066',wk:'#C7361E'},
 {j:'pukul2',x:'B',y:'M',sisi:1,tempat:'laga',su:'merah',akhir:'tahan',b1:'TENG!',b2:'TENG!',p:0,q:1.4},
 {j:'potret',o:'B',tempat:'laga',su:'merah',k:[2],p:.05,q:.05,ry:.2,pose:'siaga',e:'bingung',jauh:[2.9,2.5],sd:[-.25,-.05],lampu:L1},
 {j:'terjang',x:'M',y:'B',sisi:-1,tempat:'laga',su:'merah',kena:true,b1:'BRUAK!',w:'#FFE066',p:0,q:1.25,efek:[[.05,'klakson',.9]]},
 {j:'potret',o:'M',tempat:'laga',su:'merah',k:[3],p:.05,q:.1,ry:-.15,pose:[[0,'cakarA'],[.8,{L:[-2.8,.3,-.3],K:[-2.8,.3,-.3],kl:[-.4,.5],kr:[.4,.4],cn:-.1,hx:-.1},'cepat']],e:'licik',jauh:[4.3,3.6],dy:-.22,f:42,sd:[-.3,-.05],...LM},
 {j:'datang',o:'Y',akhir:{...POSE.berdiri,K:[-.75,.75,-.35],L:[.15,.35,-.3],kl:[-.12,.1],kr:[.15,.1],pt:.15,hy:-.15},tempat:'laga',su:'ungu',k:[4],p:1,q:.75,e:'datar',nama:['JAGAT','Pendekar Wayang'],wnama:'#B3131F',jauh:4.3,rim:'#FFC94A',sorot:['#FFC94A',6,[-1,.8,2.4]],lampu:LY,tembus:1,efek:[[.45,'gong',1]]},
 {j:'hindar',x:'M',y:'Y',sisi:1,tempat:'laga',su:'ungu',rim:'#FFC94A',p:0,q:1.4},
 {j:'udara',x:'Y',y:'M',sisi:-1,tempat:'laga',su:'ungu',kena:true,b1:'SRING!',w:'#FFC94A',rim:'#FFC94A',p:0,q:1.5,efek:[[.3,'logam',.8],[1.14,'logam',1]]},
 {j:'potret',o:'B',tempat:'laga',su:'ungu',k:[5],p:.05,q:.05,ry:-.15,pose:'tengkurap',ubah:{cn:.35,hx:-.4},e:'kaget',jauh:[2.9,2.4],lampu:L1},
 {j:'jurus',o:'Y',gaya:'matahari',tempat:'laga',k:[6],p:.65,q:.55,wj:['#FFC94A','#fff'],kam:1,tembus:1,efek:[[.6,'gong',1.2]]},
 {j:'ledak',o:'M',v:'Y',tanpaHalo:1,ev:'datar',tempat:'laga',su:'padam',p:0,q:1.5,b1:'DUARR!',wm:'#FFC94A'},
 {j:'lebar',tempat:'terang',su:'nyala',tanpaHalo:1,k:[7],p:.1,q:.1,lampu:L1,p2:[{q:'B',x:-.5,z:.1,ry:.6,pose:[[0,'berdiri'],[.5,{...POSE.berdiri,K:[-1.5,.1,-.1]},'cepat']],e:'senang'},{q:'Y',x:.62,z:-.35,ry:2.5,pose:'berdiri',e:'datar'}],k0:[[-.3,1.15,5.2],[.05,1.25,0]],k1:[[-.15,1.2,4.8],[.05,1.3,0]],f:40},
 {j:'potret',o:'Y',tempat:'terang',su:'nyala',k:[8],p:.35,q:.15,pose:'berdiri',ry:0,e:'datar',jauh:[3,2.5],sd:[.35,.1],lampu:LY,rim:'#FFC94A',lagi:(u,d,t,Z)=>{const q=Z.Q.Y,k=Z.hl((u-.05)/.4);q.o.rotation.y=2.6*(1-k);q.kp.rotation.y=-.25*(1-k)}},
 {j:'potret',o:'Y',tempat:'laga',su:'ungu',k:[9],p:.05,q:.1,ry:-.25,pose:[[0,'berdiri'],[.45,{...POSE.siaga,K:[-1.5,.62,-.1],L:[.3,.5,-.6],pt:-.35,hy:.3,cn:.15},'cepat']],e:'marah',jauh:[3.9,2.7],sd:[-.3,-.1],f:38,lampu:LY,rim:'#FFC94A',sorot:['#FFC94A',4,[-1,1,2.2]],efek:[[.35,'logam',.6]]},
 {j:'adu',x:'Y',y:'B',sisi:1,tempat:'laga',su:'ungu',pose:'hunus',b1:'TRANG!',w:'#FFC94A',w1:'#FFC94A',p:0,q:1.15,efek:[[.5,'logam',1.2]]},
 {j:'kartu',p:0,q:1.4},
];
