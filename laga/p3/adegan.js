// PENJAGA BOHLAM Part 3: Dalang Benang
self.EP={bohlam:3,rim:'#FF7A9C',pemain:{B:'A',S:'B',K:'K'},
 tempat:{desa:{buat:(g,A)=>A.ALAM.halaman(g,A.acak('ds4'),false),bulan:'#FFD0DC'},terang:{buat:(g,A)=>A.ALAM.halaman(g,A.acak('ds4'),true),bulan:'#FFE9C0',kabut:'#FFB870'}},
 musik:{akar:146.8,tempo:166},kartu:{kalimat:'Kenangan Bara tinggal dua.',sisa:2,lanjut:'PART 4: RAHASIA BAPAK',ajak:'Langsung lanjut di channel ini'}};
// benang dari langit ke badan boneka
const benang=(Z,q,o=1,dari)=>{q.o.updateMatrixWorld(true);const P=[Z.titik(q.lg[0].h),Z.titik(q.lg[1].h),Z.titik(q.kp),Z.titik(q.kk[0].e),Z.titik(q.kk[1].e)];Z.MT.opacity=.85*o;P.forEach((p,i)=>Z.tali(i,p,dari?dari[i%dari.length]:[p[0]*.6+(i-2)*.25,5.5,p[2]-.6],1.6))};
self.AD=[
 {j:'potret',o:'S',tempat:'desa',su:'ungu',k:[0],p:.15,q:.1,judul:['SEKAR MENYERANG','TANPA DIA MAU'],ry:-.15,pose:[[0,{...POSE.siaga,L:[.3,.7,-1.8]}],[.8,{...POSE.siaga,L:[.3,.7,-1.8],K:[-1.5,.1,-.1],cn:.2},'cepat']],e:'marah',jauh:[3.7,2.7],sd:[-.3,-.05],lampu:['#FFB3C4',4]},
 {j:'potret',o:'B',tempat:'desa',k:[1],p:.05,q:.1,ry:.2,pose:[[0,'siaga'],[.25,{...POSE.siaga,L:[-1.5,.5,-.9],K:[-1.5,.5,-.9],cn:-.1},'cepat']],e:'panik',jauh:[2.9,2.5],sd:[.25,.1],lampu:['#FFB85C',4]},
 {j:'jurus',o:'S',gaya:'angin',tempat:'desa',su:'ungu',k:[2],p:.35,q:.3,wj:['#FF8FA3','#FFC928'],pose:{...POSE.angkat,K:[-2.6,.5,-.2]},kam:1},
 {j:'sabit',x:'S',y:'B',sisi:-1,tempat:'desa',su:'ungu',p:0,q:1.35,b1:'WUSH!',w1:'#FF8FA3'},
 {j:'tangkis',x:'S',y:'B',sisi:1,tempat:'desa',su:'ungu',p:0,q:1.4,kena:true,b1:'DUAK!',w1:'#FF8FA3'},
 {j:'potret',o:'B',tempat:'desa',k:[3],p:.05,q:.1,ry:-.2,pose:'tengkurap',ubah:{cn:.4,hx:-.3},e:u=>u<1.4?'kaget':'bingung',jauh:[3,2.5],lampu:['#FFB85C',4]},
 {j:'udara',x:'S',y:'B',sisi:1,tempat:'desa',su:'ungu',p:0,q:1.55,b1:'KRAAK!',w:'#FF8FA3'},
 {j:'lebar',tempat:'desa',su:'padam',k:[4],p:.25,q:.35,n:3,sorot:['#3DFFA0',5,[0,2.6,1.6]],p2:[{q:'S',x:.1,z:0,ry:-.1,pose:{}.x||'cakarA',ubah:{L:[-1.9,.7,-.5],K:[-1.9,.7,-.5],hx:.3,hz:.25},e:'bingung'}],k0:[[.5,1.3,3.4],[.1,1.45,0]],k1:[[.2,.5,4.9],[.1,2,0]],f:44,lagi:(u,d,t,Z)=>benang(Z,Z.Q.S,Math.min(1,u*2))},
 {j:'datang',o:'K',terbang:true,tempat:'desa',su:'padam',k:[5],p:.75,q:.15,rim:'#3DFFA0',sorot:['#3DFFA0',6,[-.8,.6,2.6]],lampu:['#FFE0B0',3]},
 {j:'lebar',tempat:'desa',su:'padam',k:[6],p:.05,q:.1,rim:'#3DFFA0',nama:['DALANG BENANG','Pengendali bayangan'],wnama:'#14694C',lampu:['#FFE0B0',3.5],sorot:['#3DFFA0',4,[.4,2.6,1.4]],p2:[{q:'K',x:.35,z:-1.5,y:.7,ry:-.1,pose:'cakarA',e:'marah'},{q:'S',x:.75,z:.4,ry:-.6,pose:'siaga',e:'marah'},{q:'B',x:-.8,z:.8,ry:1,pose:'siaga',e:'marah'}],k0:[[-1.1,.7,5.5],[.05,1.6,0]],k1:[[-.5,.85,4.9],[.05,1.7,0]],f:44,lagi:(u,d,t,Z)=>{const U=Z.Q.K.o.userData.tangan;Z.Q.K.o.updateMatrixWorld(true);benang(Z,Z.Q.S,1,U.map(x=>Z.titik(x[2])))}},
 {j:'pukul2',x:'S',y:'B',sisi:1,tempat:'desa',su:'padam',p:0,q:1.5,b1:'TAK!',b2:'BRUAK!',w2:'#7CFFC4'},
 {j:'potret',o:'B',tempat:'desa',k:[7],p:.05,q:.1,ry:.15,pose:[[0,{...POSE.siaga,hx:.15}],[1.6,{...POSE.siaga,hx:-.05}],[2,{...POSE.siaga,K:[-1.35,-.3,-1.9]},'cepat']],e:u=>u<1.7?'datar':'licik',jauh:[3,2.3],sd:[-.2,0],lampu:['#FFB85C',3.5]},
 {j:'potret',o:'K',tempat:'desa',su:'padam',k:[8],p:.05,q:.05,y:.3,rim:'#3DFFA0',pose:[[0,'cakarA'],[.3,{...POSE.kena,cn:-.2},'cepat']],e:'panik',jauh:[3.9,3.2],f:38,lampu:['#FFE0B0',3],sorot:['#3DFFA0',4,[-.8,1.4,2.2]],goyang:1},
 {j:'jurus',gaya:'gelap',tempat:'desa',k:[9],p:.65,q:.35,wj:['#9FB4FF','#fff'],pose:{...POSE.siaga,L:[.2,1,-.3],K:[.2,1,-.3],hx:-.1}},
 {j:'potret',o:'B',tempat:'desa',su:'pekat',n:0,k:[10],p:.05,q:.1,rim:'#9FDCFF',ry:-.3,pose:'siaga',e:'marah',jauh:[2.9,2.2],sd:[.3,.1],sorot:['#5C9CFF',3.5,[-1.6,1.9,.4]]},
 {j:'pukul2',x:'B',y:'K',sisi:1,tempat:'desa',su:'pekat',n:0,rim:'#9FDCFF',w:'#6FA8FF',p:0,q:1.45,b1:'BUK!',b2:'DUAK!'},
 {j:'sabit',x:'B',y:'K',sisi:-1,tempat:'desa',su:'pekat',n:0,rim:'#9FDCFF',w:'#6FA8FF',p:0,q:1.35,b1:'CTAS!',w1:'#7CFFC4'},
 {j:({u,d,t,Z,a})=>{const {Q}=Z,k=Q.K;a.tempat=u<.75?'desa':'terang';a.su=u<.75?'pekat':'nyala';Z.pentas(a,[k,Q.S]);k.o.visible=u<.42;Z.taruh(k,.4,-.4,-.3,.5);Z.kenakan(k,POSE.kena,t);k.o.rotation.z=u*1.5;Z.wajah(k,'kaget',t);Z.taruh(Q.S,-.5,.5,.4);Z.kenakan(Q.S,Z.jalur([[0,'cakarA'],[.45,'cakarA'],[.8,{...POSE.tengkurap,cn:.4},'cepat']],u),t);Z.wajah(Q.S,u<1?'kaget':'bingung',t);if(u<.45)benang(Z,Q.S,1);Z.KP[0].atur(u-.4,[.4,.5,-.4],1.5,1);Z.LP.color.set('#3DFFA0');Z.LP.position.set(.4,1.6,1);Z.LP.intensity=u<.4?6:12*Math.exp(-(u-.4)*4);if(u>.75){Z.LK.color.set('#FFB85C');Z.LK.position.set(-1.6,2.5,2.6);Z.LK.intensity=5}const gt=Z.pukulan(u,[[.4,[.4,1.6,.3],2.1,'PRAAK!','#7CFFC4',[560,480],-.08]]);Z.kamera([Z.nilai([[0,-.6],[d,-.2]],u),.8,Z.nilai([[0,4.6],[d,4.2]],u)],[-.05,1.25,0],43,.04,gt,t);if(u>.75)self.lapis.kilat=Math.max(0,.7-(u-.75)*2.5)},tempat:'desa',p:0,q:1.5,efek:[[.38,'ledak',.8],[.75,'nyala',1]]},
 {j:'lebar',tempat:'terang',su:'nyala',k:[11],p:.1,q:.1,n:3,lampu:['#FFB85C',5,[-1.6,2.5,2.6]],p2:[{q:'S',x:-.5,z:.4,ry:.5,pose:[[0,{...POSE.tengkurap,cn:.4}],[.7,{...POSE.berdiri,L:[-.6,.2,-2],K:[-.3,.2,-.6],hx:-.1,hz:.1}]],e:'bingung'},{q:'B',x:.75,z:.1,ry:-.8,pose:{}.x||'berdiri',ubah:{K:[-.3,.2,-.6]},e:'datar'}],k0:[[-.5,1.2,4.2],[.05,1.25,.2]],k1:[[-.25,1.25,3.8],[.05,1.3,.2]],f:38},
 {j:'potret',o:'B',tempat:'terang',su:'nyala',k:[12],p:.05,q:.15,ry:-.15,pose:[[0,{...POSE.berdiri,K:[-.3,.2,-.6]}],[.4,{...POSE.berdiri,K:[-1.45,.05,-.3],hz:.1},'cepat']],e:'licik',jauh:[2.9,2.5],lampu:['#FFB85C',3.5,[2,2.2,2.6]]},
 {j:'hilang',tempat:'terang',su:'nyala',n:3,k:[13],p:.2,q:.6,saat:.3,lampu:['#FFB85C',3.5,[-2,2.4,2]],efek:[[.95,'padam',1]]},
 {j:'kartu',p:0,q:2},
];
