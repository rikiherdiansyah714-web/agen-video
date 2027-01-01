// MUSUH PENJAGA BOHLAM: tiap episode satu musuh baru dengan bentuk, senjata, dan kelemahan sendiri.
Object.assign(KEPALA,{
 setanGenset:{pr:[[-1,.9,.8],[-.8,1.12,.98],[-.4,1.16,1.04],[.1,1.06,1.02],[.5,.9,.9],[.8,.6,.6],[1,0,0]],dagu:.95},
 setanDalang:{pr:[[-1,.04,.3],[-.85,.2,.6],[-.55,.42,.86],[-.15,.66,.96],[.25,.76,1],[.65,.6,.76],[1,0,0]],dagu:1.55},
 setanLaron:{pr:[[-1,.06,.2],[-.85,.28,.5],[-.5,.62,.8],[-.1,1,.95],[.3,1.12,1],[.65,.84,.8],[1,0,0]],dagu:1.2}});
Object.assign(PEMAIN,{
 G:{nama:'Raja Genset',jenis:'pria',umur:'muda',badan:'sedang',kulitHex:'#56616F',rambut:'kosong',baju:'polos',warna:'#C7461E',celana:'#39414D',sepatu:'#23282F',kostum:'genset'},
 K:{nama:'Dalang Benang',jenis:'pria',umur:'muda',badan:'kurus',kulitHex:'#E9DDBF',rambut:'kosong',baju:'polos',warna:'#14392F',celana:'#14392F',sepatu:'#0E221D',kostum:'dalang'},
 L:{nama:'Ratu Laron',jenis:'wanita',umur:'muda',badan:'kurus',kulitHex:'#8A4B22',rambut:'kosong',baju:'polos',warna:'#3A1D12',celana:'#3A1D12',sepatu:'#3A1D12',kostum:'laron'}});
(()=>{
 const kc=(A,r,h,w,p,rot,par,t=.009,sg=8)=>A.m(A.geo(`kc${r},${h},${sg}`,()=>new A.T.ConeGeometry(r,h,sg)),w,p,par,t,rot);
 const pijar=(A,w,r,p,par,o=.5)=>{const s=Laga.pijar(w,r);s.material.opacity=o;s.position.set(...p);par.add(s);return s};
 const besi=(A,w)=>A.bahan(w,{metalness:.35,roughness:.4});
 KOSTUM.genset=(A,q)=>{const {m,Gr,Bx,Bl,Tb,Cc,Kp}=A,U=q.o.userData,OR='#FF9A1F';Wajah.badan(q,{kaki:1.05,bahu:1.75,kepala:.86,skala:1.24,lengan:1.22});Wajah.pasang(A,q,'setanGenset');
  // helm las: celah mata menyala dan rahang kisi-kisi
  m(Bx(.62,.13,.1),'#1B1F26',[0,.07,.33],q.kp,.012);for(const s of [-1,1]){const e=m(Bx(.17,.06,.05),A.nyala('#FFD23F',1.5),[s*.14,.07,.375],q.kp,0,[0,0,s*.22]);pijar(A,'#FF9A1F',.42,[s*.14,.07,.42],q.kp,.45)}
  m(Bx(.5,.1,.08),'#C7461E',[0,.18,.35],q.kp,.01,[.25,0,0]);
  {const g=Gr([0,-.19,.36],q.kp);m(Bx(.52,.22,.09),'#23282F',[0,0,0],g,.012);const n=m(Bx(.44,.15,.06),A.nyala('#FF6A1F',1.2),[0,0,.025],g);for(let i=-3;i<=3;i++)m(Bx(.026,.2,.05),'#8D99A8',[i*.066,0,.055],g,.004);U.rahang=n;pijar(A,'#FF6A1F',.7,[0,0,.1],g,.35)}
  for(const s of [-1,1]){m(Tb(.085,.085,.1,14),'#8D99A8',[s*.42,-.02,0],q.kp,.01,[0,0,Math.PI/2]);m(Tb(.05,.05,.03,6),'#23282F',[s*.48,-.02,0],q.kp,.006,[0,0,Math.PI/2])}
  // mahkota busi
  m(Cc(.33,.04),'#E8B23A',[0,.24,-.02],q.kp,.009,[Math.PI/2,0,0]);for(let i=0;i<7;i++){const a=(i-3)*.48,g=Gr([Math.sin(a)*.32,.3,Math.cos(a)*.32-.02],q.kp);g.rotation.set(.12,a,0);m(Tb(.03,.04,.1,8),'#E8B23A',[0,0,0],g,.006);m(Tb(.022,.028,.12,8),'#F6F1E4',[0,.1,0],g,.006);m(Tb(.01,.014,.07,6),A.nyala('#BFF1FF',1),[0,.19,0],g,.003)}
  // badan mesin: kotak kuning, kisi, meteran, tanda bahaya
  m(Bx(.62,.46,.3),'#F5B81F',[0,.36,.1],q.bd,.014);m(Bx(.5,.16,.04),'#23282F',[-.02,.46,.255],q.bd,.008);for(let i=0;i<6;i++)m(Bx(.05,.14,.03),A.nyala('#FF6A1F',.9),[-.2+i*.075,.46,.272],q.bd,0,[0,0,.25]);
  m(Tb(.075,.075,.04,18),'#F6F1E4',[-.17,.28,.26],q.bd,.008,[Math.PI/2,0,0]);U.jarum=Gr([-.17,.28,.285],q.bd);m(Bx(.012,.062,.008),'#D02536',[0,.026,0],U.jarum);for(let i=0;i<4;i++)m(Bx(.05,.12,.02),i%2?'#F5B81F':'#23282F',[.02+i*.06,.27,.256],q.bd,0,[0,0,-.4]);
  for(const s of [-1,1]){const p=m(Bl(.2,16),besi(A,'#C7461E'),[s*.33,.56,0],q.bd,.014);p.scale.set(1.15,.85,1.1);for(let i=0;i<3;i++)kc(A,.045,.2,'#8D99A8',[s*(.3+i*.1),.74-.05*i,0],[0,0,s*-(.25+i*.35)],q.bd,.007);
   // knalpot di punggung, keluar api
   const k=Gr([s*.2,.62,-.3],q.bd);k.rotation.set(-.35,0,s*-.25);m(Tb(.06,.07,.55,14),besi(A,'#6B7685'),[0,.1,0],k,.011);m(Tb(.085,.06,.1,14),'#23282F',[0,.4,0],k,.01);pijar(A,'#FF7A1A',.5,[0,.52,0],k,.6)}
  for(const l of q.lg){m(Tb(.13,.11,.2,14),besi(A,'#6B7685'),[0,-.14,0],l.e,.012);l.h.scale.setScalar(1.2);m(Bx(.2,.18,.2),besi(A,'#8D99A8'),[0,-.03,.02],l.h,.012);for(let i=-1;i<2;i++)m(Bx(.05,.08,.07),'#23282F',[i*.066,-.06,.12],l.h,.006)}
  for(const k of q.kk){m(Tb(.14,.17,.22,14),besi(A,'#6B7685'),[0,-.12,0],k.e,.012);m(Bx(.27,.14,.4),besi(A,'#C7461E'),[0,-.27,.06],k.e,.013);m(Bx(.28,.05,.1),'#F5B81F',[0,-.3,.24],k.e,.008)}m(Tb(.29,.31,.1,20),'#23282F',[0,.02,0],q.bd,.012);
  // kabel raksasa di punggung: kelemahannya
  {const c=new A.T.CatmullRomCurve3([[0,.25,-.28],[.1,.05,-.6],[-.15,-.45,-.75],[.3,-.62,-1.1],[.9,-.63,-1.3]].map(v=>new A.T.Vector3(...v)));U.kabel=m(new A.T.TubeGeometry(c,40,.045,8),'#15181D',[0,0,0],q.bd,.008);U.colokan=Gr([0,.27,-.3],q.bd);m(Bx(.2,.2,.14),'#D02536',[0,0,0],U.colokan,.012);m(Tb(.05,.05,.1,10),'#15181D',[0,0,-.1],U.colokan,0,[Math.PI/2,0,0]);pijar(A,'#FFD23F',.9,[0,0,-.1],U.colokan,.4)}};
 KOSTUM.dalang=(A,q)=>{const {m,Gr,Bx,Bl,Tb,Cc}=A,U=q.o.userData,EM='#E8B23A',HJ='#14392F';Wajah.badan(q,{kaki:1.62,bahu:.95,kepala:.92,skala:1.02,lengan:1.3});Wajah.pasang(A,q,'setanDalang');
  // topeng: mata sipit, hidung panjang runcing, senyum merah
  for(const s of [-1,1]){const e=m(Bl(.055,14),'#120A10',[s*.1,.05,.325],q.kp,0,[0,s*.3,s*.42]);e.scale.set(1.7,.42,.3);const i=m(Bl(.022,8),A.nyala('#5BFFB0',1.4),[s*.1,.048,.345],q.kp);i.scale.set(1.2,.6,.4);pijar(A,'#3DFFA0',.3,[s*.1,.05,.38],q.kp,.45);m(Bx(.15,.018,.02),'#120A10',[s*.1,.14,.325],q.kp,0,[0,s*.25,s*.5]);m(Bl(.035,10),'#D02536',[s*.15,-.1,.285],q.kp).scale.set(1,1,.3)}
  kc(A,.04,.36,'#E9DDBF',[0,-.03,.47],[Math.PI/2+.28,0,0],q.kp,.008);{const g=Gr([0,-.24,.3],q.kp);m(A.geo('senyum',()=>new A.T.TorusGeometry(.11,.02,8,20,Math.PI)),'#B3131F',[0,.07,0],g,.004,[0,0,Math.PI]);U.rahang=m(Bl(.05,10),'#3A060C',[0,-.01,-.005],g);U.rahang.scale.set(1.3,.3,.4)}
  // mahkota wayang melengkung dan rambut ikal
  for(let i=0;i<5;i++)m(Cc(.3-.045*i,.035),i%2?'#B3131F':EM,[0,.2+.085*i,-.04-.012*i*i],q.kp,.008,[Math.PI/2-.2,0,0]);kc(A,.1,.34,EM,[0,.72,-.24],[-.35,0,0],q.kp,.009);m(Bl(.05,10),'#B3131F',[0,.9,-.3],q.kp,.007);for(const s of [-1,1]){m(Cc(.13,.045,4.6),EM,[s*.36,.08,-.1],q.kp,.008,[0,Math.PI/2,s*.3]);kc(A,.07,.34,'#1A1118',[s*.3,-.2,-.16],[Math.PI-.3,0,s*.35],q.kp,.008)}
  // jubah, kalung emas, gunungan di punggung
  const jb=new A.T.MeshStandardMaterial({color:HJ,roughness:.9,side:2}),bt=A.tekstur('batikK',256,256,(j,W,H)=>{j.fillStyle=HJ;j.fillRect(0,0,W,H);j.strokeStyle=EM;j.lineWidth=6;for(let y=0;y<3;y++)for(let x=0;x<3;x++){j.beginPath();j.moveTo(x*85+42,y*85+8);j.lineTo(x*85+78,y*85+42);j.lineTo(x*85+42,y*85+78);j.lineTo(x*85+8,y*85+42);j.closePath();j.stroke();j.fillStyle='#B3131F';j.beginPath();j.arc(x*85+42,y*85+42,10,0,7);j.fill()}},3,1),bm=new A.T.MeshStandardMaterial({map:bt,roughness:.9,side:2});
  {const r=m(new A.T.CylinderGeometry(.26,.46,.72,26,2,true,.3,Math.PI*2-.6),bm,[0,-.24,0],q.bd);r.scale.z=.92;for(let i=0;i<3;i++){const c=m(Cc(.24+.05*i,.022),EM,[0,.58-.05*i,.02+.01*i],q.bd,.005,[Math.PI/2+.25,0,0])}}
  {const s=new A.T.Shape;s.moveTo(0,1.15);s.bezierCurveTo(.2,.8,.62,.6,.55,.2);s.bezierCurveTo(.5,-.1,.2,-.25,0,-.3);s.bezierCurveTo(-.2,-.25,-.5,-.1,-.55,.2);s.bezierCurveTo(-.62,.6,-.2,.8,0,1.15);const g=Gr([0,.5,-.4],q.bd);g.rotation.x=-.15;g.scale.set(.86,.84,1);m(new A.T.ExtrudeGeometry(s,{depth:.04,bevelEnabled:false}),EM,[0,0,0],g,.014);const k=m(new A.T.ShapeGeometry(s),'#7A1420',[0,.03,.045],g);k.scale.set(.86,.86,1);for(let i=0;i<5;i++)for(const z of [-1,1])m(Cc(.07+.015*i,.014,3.6),EM,[z*(.1+.05*i),.72-.2*i,.055],g,0,[0,0,z>0?-.6:2.2]);m(Bl(.07,12),A.nyala('#5BFFB0',1),[0,.42,.06],g,.006);pijar(A,'#3DFFA0',.7,[0,.42,.1],g,.4)}
  // empat tangan tambahan pemegang papan benang
  U.tangan=[];for(const s of [-1,1])for(const i of [0,1]){const g=Gr([s*.2,.55-.16*i,-.06],q.bd);g.scale.setScalar(1.3);g.rotation.set(0,0,s*(-1.0-.5*i));m(Tb(.035,.042,.42,10),HJ,[0,.21,0],g,.008);m(Cc(.045,.016),EM,[0,.4,0],g,.004,[Math.PI/2,0,0]);const e=Gr([0,.42,0],g);e.rotation.set(.35,0,s*.75);m(Tb(.028,.034,.36,10),'#E9DDBF',[0,.18,0],e,.007);for(let k=-1;k<2;k++)kc(A,.016,.13,'#E9DDBF',[k*.03,.41,0],[0,0,-k*.3],e,.004);const p=Gr([0,.44,.03],e);m(Bx(.34,.03,.04),'#8A5530',[0,0,0],p,.006);m(Bx(.04,.03,.24),'#8A5530',[0,0,0],p,.006);U.tangan.push([g,e,p,s,i])}
  U.tangan[0][2].children[0].onBeforeRender=()=>{const t=self.WAKTU_LAGA||0;U.tangan.forEach(([g,e,p,s,i],n)=>{g.rotation.z=-s*(1.0+.55*i+.12*Math.sin(t*2.1+n*1.7));e.rotation.z=s*(.75+.25*Math.sin(t*3.3+n));p.rotation.z=.35*Math.sin(t*4+n*2)})};
  for(const l of q.lg){m(Tb(.08,.15,.16,16),bt?bm:HJ,[0,.05,0],l.h,.009);l.h.scale.setScalar(.95);for(let k=-1;k<2;k++)kc(A,.022,.17,'#E9DDBF',[k*.04,-.13,.02],[Math.PI,0,k*.2],l.h,.004)}};
 KOSTUM.laron=(A,q)=>{const {m,Gr,Bx,Bl,Tb,Cc,Kp}=A,U=q.o.userData,BL='#F2D9A4',GL='#3A1D12',AM='#FFB02E';Wajah.badan(q,{kaki:1.42,bahu:.85,kepala:.9,skala:1.14,lengan:1.25});Wajah.pasang(A,q,'setanLaron');
  // mata majemuk, antena berbulu, penjepit
  for(const s of [-1,1]){const e=m(Bl(.13,18),A.bahan('#FF7A1A',{emissive:'#FF5A0A',emissiveIntensity:.55,roughness:.15}),[s*.21,.07,.24],q.kp,.012,[0,s*.5,s*.35]);e.scale.set(1.05,1.35,.6);for(let i=0;i<7;i++){const a=i*1.047;m(Bl(.02,6),'#7A1E08',[s*.21+Math.cos(a)*.055*(i<6),.07+Math.sin(a)*.08*(i<6),.322-.012*(i<6)],q.kp)}m(Bl(.025,8),'#fff',[s*.17,.15,.325],q.kp);pijar(A,'#FF8A1F',.5,[s*.21,.07,.38],q.kp,.3);
   let g=Gr([s*.1,.34,.12],q.kp);g.rotation.set(.5,0,s*-.45);for(let i=0;i<7;i++){m(Tb(.014,.018,.13,6),GL,[0,.06,0],g,.004);for(const z of [-1,1])m(Bx(.1-.01*i,.012,.012),BL,[z*.05,.06,0],g,0,[0,0,z*.5]);g=Gr([0,.12,0],g);g.rotation.set(.13,0,s*-.13)}
   kc(A,.045,.3,AM,[s*.13,-.3,.27],[Math.PI-.35,0,s*-.55],q.kp,.008);kc(A,.06,.26,AM,[s*.2,.34,-.02],[-.2,0,s*-.5],q.kp,.008)}kc(A,.07,.36,AM,[0,.42,-.02],[-.1,0,0],q.kp,.008);U.rahang=m(Bl(.075,12),A.nyala('#FF5A0A',1),[0,-.2,.29],q.kp);U.rahang.scale.set(1.3,.35,.4);for(let i=-2;i<3;i++)kc(A,.018,.075,'#FFF3D6',[i*.036,-.175,.325],[Math.PI,0,0],q.kp,0);for(const s of [-1,1]){const b=m(Bx(.2,.035,.05),GL,[s*.2,.235,.3],q.kp,.005,[0,s*.5,s*.5])}
  // kerah bulu, perut beruas, rok kelopak
  for(let i=0;i<16;i++){const a=i*.3927;kc(A,.075,.26,i%2?BL:'#FFF3D6',[Math.sin(a)*.2,.58,Math.cos(a)*.17],[Math.cos(a)*1.15,0,-Math.sin(a)*1.15],q.bd,.007)}for(let i=0;i<5;i++)m(Cc(.16-.012*Math.abs(i-2),.045),i%2?AM:GL,[0,.18+.07*i,.02],q.bd,.008,[Math.PI/2,0,0]);
  {let g=Gr([0,.02,-.16],q.bd);g.rotation.x=2.35;for(let i=0;i<6;i++){const b=m(Bl(.19-.022*i,16),i%2?AM:GL,[0,.06,0],g,.01);b.scale.y=.75;g=Gr([0,.15-.01*i,0],g);g.rotation.x=-.16}kc(A,.05,.24,GL,[0,.08,0],[0,0,0],g,.006)}
  // empat sayap berurat
  const tx=A.tekstur('sayap',256,512,(j,W,H)=>{const g=j.createLinearGradient(0,H,0,0);g.addColorStop(0,'#FFB02E');g.addColorStop(.5,'#FFE3A0');g.addColorStop(1,'#FFF6DC');j.fillStyle=g;j.fillRect(0,0,W,H);j.strokeStyle='#8A4B22';j.lineWidth=5;for(let i=-4;i<5;i++){j.beginPath();j.moveTo(W/2,H);j.quadraticCurveTo(W/2+i*22,H*.5,W/2+i*34,0);j.stroke()}j.lineWidth=2.5;for(let y=30;y<H;y+=42){j.beginPath();j.moveTo(0,y+20);j.quadraticCurveTo(W/2,y-20,W,y+20);j.stroke()}j.fillStyle='#C7461E';for(const s of [-1,1]){j.beginPath();j.ellipse(W/2+s*36,120,24,38,0,0,7);j.fill()}});
  const sm=new A.T.MeshStandardMaterial({map:tx,transparent:true,opacity:.86,side:2,roughness:.4,emissive:'#FF9A2E',emissiveIntensity:.22});const sg=new A.T.Shape;sg.moveTo(0,0);sg.bezierCurveTo(.16,.3,.36,.8,.25,1.3);sg.bezierCurveTo(.18,1.52,-.14,1.52,-.2,1.25);sg.bezierCurveTo(-.26,.8,-.1,.3,0,0);const geo=new A.T.ShapeGeometry(sg,20),P=geo.attributes.position,uv=geo.attributes.uv;for(let i=0;i<P.count;i++)uv.setXY(i,(P.getX(i)+.3)/.65,P.getY(i)/1.5);
  U.sayap=[];for(const s of [-1,1])for(const i of [0,1]){const g=Gr([s*.08,.46-.1*i,-.18],q.bd);const w=new A.T.Mesh(geo,sm);w.scale.set(s*(i?.9:1.1),i?.85:1.2,1);g.add(w);U.sayap.push([g,s,i])}U.kepak=1;
  U.sayap[0][0].children[0].onBeforeRender=()=>{const t=self.WAKTU_LAGA||0;U.sayap.forEach(([g,s,i])=>{g.rotation.set(-.15,s*Math.sin(t*34+i)*.55*U.kepak,s*-(i?1.75:.85)+s*Math.sin(t*34)*.12*U.kepak,'ZYX')})};
  for(const l of q.lg){m(Kp(.05,.12),AM,[0,-.1,0],l.e,.008);for(let k=-1;k<2;k++)kc(A,.024,.2,GL,[k*.04,-.13,.02],[Math.PI,0,k*.25],l.h,.005)}for(const k of q.kk){m(Kp(.065,.14),AM,[0,-.12,0],k.e,.008);kc(A,.05,.2,GL,[0,.03,.09],[.6,0,0],k.e,.006)}};
})();

self.mulutMusuh=(q,e)=>{const r=q.o.userData.rahang;if(!r)return;r.userData.y0??=r.scale.y;r.scale.y=r.userData.y0*(1+1.9*e)};
