// PENJAGA BOHLAM: kostum tiap tokoh. Semua bentuk dibuat dari kode, tanpa aset orang lain.
const PEMAIN={
  A:{nama:'Bara',jenis:'pria',umur:'muda',badan:'kurus',kulit:2,rambut:'kosong',baju:'polos',warna:'#1D4E6B',celana:'#1B2233',sepatu:'#3A2A22',kostum:'bara'},
  B:{nama:'Sekar',jenis:'wanita',umur:'muda',badan:'kurus',kulit:1,rambut:'kosong',baju:'polos',warna:'#B3202E',celana:'#211A2B',sepatu:'#E8B23A',kostum:'sekar'},
  C:{nama:'Pak Jaya',jenis:'pria',umur:'tua',kumis:true,badan:'gemuk',kulit:3,rambut:'kosong',baju:'polos',warna:'#E9DCC0',celana:'#3A2C27',sepatu:'#5A3A22',kostum:'jaya'},
  D:{nama:'Juragan Padam',jenis:'pria',umur:'muda',badan:'sedang',kulitHex:'#B9B4CC',rambut:'kosong',baju:'polos',warna:'#2A1D42',celana:'#15101F',sepatu:'#15101F',kostum:'padam'},
  E:{nama:'Kaum Padam',jenis:'pria',umur:'muda',badan:'sedang',kulitHex:'#171126',rambut:'kosong',baju:'polos',warna:'#171126',celana:'#171126',sepatu:'#171126',kostum:'bayang'}};
const KOSTUM=(()=>{
  const cahaya={};
  const pijar=(A,w,r,p,par,o=.55)=>{const k=cahaya[w]??=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const j=c.getContext('2d'),g=j.createRadialGradient(32,32,1,32,32,32);g.addColorStop(0,w);g.addColorStop(.35,w+'88');g.addColorStop(1,w+'00');j.fillStyle=g;j.fillRect(0,0,64,64);return new A.T.CanvasTexture(c)})();const s=new A.T.Sprite(new A.T.SpriteMaterial({map:k,transparent:true,opacity:o,depthWrite:false,blending:A.T.AdditiveBlending}));s.scale.set(r,r,1);s.position.set(...p);par.add(s);return s};
  const kerucut=(A,r,h,w,p,rot,par,t=.011,sg=8)=>A.m(A.geo(`kc${r},${h},${sg}`,()=>new A.T.ConeGeometry(r,h,sg)),w,p,par,t,rot);
  // bohlam: kaca, kawat pijar, dan dudukan logam
  const bohlam=(A,par,p,s=1,hidup=true,w='#FFD75A')=>{const g=A.Gr(p,par);g.scale.setScalar(s);const k=A.m(A.Bl(.05,14),hidup?A.nyala(w,.85):A.bahan('#3B3A4A',{roughness:.25}),[0,.03,0],g,.008);k.scale.y=1.12;A.m(A.Tb(.03,.026,.045,12),'#C9CEDA',[0,-.035,0],g,.006);A.m(A.Tb(.014,.018,.02,10),A.TINTA,[0,-.065,0],g);g.userData.cahaya=hidup&&pijar(A,w,.24,[0,.03,.03],g,.38);return g};
  const sabuk=(A,q,w,y=.05,t=.07)=>{const s=A.m(A.Tb(.262*q.gm,.262*q.gm,t,26),w,[0,y,0],q.bd,.01);s.scale.z=.9;return s};
  const sarung=(A,q,w,p=.1)=>{for(const l of q.lg){A.m(A.Bl(.1,14),w,[0,0,0],l.h,.011);A.m(A.Tb(.085,.1,p,16),w,[0,.09,0],l.h,.01)}};
  const syal=(A,q,w,x,z=-.17)=>{const e=A.m(A.Cc(.17,.07),w,[0,.64,.01],q.bd,.011,[Math.PI/2,0,0]);e.scale.set(1.12,1,1.1);const E=[];for(const s of x){let par=A.Gr([s*.09,.62,z],q.bd);par.rotation.set(.5,0,s*.25);for(let i=0;i<5;i++){A.m(A.Bx(.13-.006*i,.2,.03),w,[0,-.09,0],par,.009);E.push([par,i,s]);par=A.Gr([0,-.185,0],par)}}
    e.onBeforeRender=()=>{const t=self.WAKTU_LAGA??performance.now()/1000,a=self.ANGIN_LAGA??1;for(const [g,i,s] of E)g.rotation.x=(i?.12:.75*a)+Math.sin(t*5-i*.9+s)*(.1+.07*i)*a}};
  const petir=(A,par,n,r,w='#BFF1FF')=>{const M=new A.T.MeshBasicMaterial({color:w,transparent:true,opacity:.95}),L=[];for(let i=0;i<n;i++){const q=new A.T.Mesh(new A.T.BufferGeometry,M);q.frustumCulled=false;par.add(q);L.push(q)}const buat=b=>L.forEach((q,i)=>{const R=k=>{const x=Math.sin((b*17.3+i*7.7+k)*127.1)*43758.5;return x-Math.floor(x)},a=R(1)*6.283,c=(R(2)-.3)*2.2,d=new A.T.Vector3(Math.cos(a)*Math.cos(c),Math.sin(c),Math.sin(a)*Math.cos(c)),P=[];for(let k=0;k<5;k++)P.push(d.clone().multiplyScalar(r*k/4).add(new A.T.Vector3(R(k+3)-.5,R(k+9)-.5,R(k+15)-.5).multiplyScalar(k?r*.34:0)));q.geometry.dispose();q.geometry=new A.T.TubeGeometry(new A.T.CatmullRomCurve3(P,false,'catmullrom',.02),16,r*.022,4)});let l=-1;buat(1);if(L[0])L[0].onBeforeRender=()=>{const b=Math.floor((self.WAKTU_LAGA??performance.now()/1000)*14);if(b!=l){l=b;buat(b)}};return L};
  const api=(A,par,n,r,w=['#FF6A1F','#FFB52E','#FFE98A'])=>{const L=[];for(let i=0;i<n;i++){const q=A.m(A.geo('lidah',()=>{const g=new A.T.SphereGeometry(.1,10,10),p=g.attributes.position;for(let k=0;k<p.count;k++){const y=p.getY(k);if(y>0){const f=1-y/.1;p.setXYZ(k,p.getX(k)*(.25+.75*f),y*2.6,p.getZ(k)*(.25+.75*f))}}g.computeVertexNormals();return g}),A.nyala(w[i%3],.75),[0,0,0],par,0,null,false);L.push(q)}if(L[0])L[0].onBeforeRender=()=>{const t=self.WAKTU_LAGA??performance.now()/1000;L.forEach((q,i)=>{const p=(t*1.5+i/n)%1,a=i*2.4;q.position.set(Math.cos(a)*r*(1-p*.5),p*r*2.1,Math.sin(a)*r*.35+.02);q.scale.setScalar(r*5.5*(1-p)*(.6+.4*Math.sin(i*3)**2)+.05)})};return L};
  const mata=(A,q,w,s=1,m=.16)=>{for(const z of [-1,1]){const e=A.m(A.Bl(.06,14),A.nyala(w,1),[z*.13,.045,.325],q.kp,0,[0,z*.3,z*m]);e.scale.set(1.15*s,.52*s,.35);pijar(A,w,.26*s,[z*.13,.045,.37],q.kp,.3)}};

  const kepal=(A,q,w,s=.82)=>{for(const [i,l] of q.lg.entries()){l.h.scale.setScalar(s);for(let k=0;k<4;k++)A.m(A.Kp(.027,.05),w,[(k-1.5)*.043,-.035,.082],l.h,.007,[.25,0,0]);A.m(A.Kp(.028,.06),w,[(i?-1:1)*.075,-.01,.06],l.h,.007,[.6,0,(i?1:-1)*.9])}};
  return{
    bara(A,q){const {m,Gr,Bx,Bl,Tb,Cc}=A,rb='#20243F';Wajah.badan(q,{kaki:1.36,bahu:1.12,kepala:.8,skala:.88});Wajah.pasang(A,q,'bara',{hidung:[.045,.16,-.03]});
      // rambut jabrik yang tertarik ke belakang, satu jambul kuning bekas sengatan
      {const c=m(A.Kb(.378,1.5),rb,[0,.02,-.012],q.kp,.012);c.rotation.x=-.38}
      for(const [x,y,z,rx,rz,r,h] of [[-.26,.26,.1,-.1,.95,.12,.36],[-.13,.36,.14,.25,.38,.13,.42],[.15,.36,.13,.2,-.42,.13,.42],[.28,.25,.08,-.1,-1,.12,.36],[-.2,.38,-.08,-.5,.5,.14,.44],[.2,.38,-.08,-.5,-.5,.14,.44],[0,.42,-.06,-.35,0,.15,.5],[-.3,.14,-.14,-.9,1.2,.13,.38],[.3,.14,-.14,-.9,-1.2,.13,.38],[0,.24,-.32,-1.5,0,.17,.44]])kerucut(A,r,h,rb,[x,y,z],[rx,0,rz],q.kp);
      kerucut(A,.1,.44,'#FFC928',[.03,.4,.2],[.62,0,-.16],q.kp);
      for(const s of [-1,1])kerucut(A,.085,.24,rb,[s*.2,.2,.3],[2.5,0,s*.5],q.kp,.009);
      // kacamata las di dahi
      {const b=m(Cc(.375,.032),'#5B3B26',[0,.13,0],q.kp,.008,[Math.PI/2-.2,0,0]);b.scale.set(1,.98,1);for(const s of [-1,1]){m(Tb(.095,.095,.07,20),'#B8823B',[s*.115,.205,.335],q.kp,.01,[1.28,0,s*-.3]);m(Tb(.072,.072,.075,20),A.bahan('#FFB13B',{roughness:.12,emissive:'#FF8A1F',emissiveIntensity:.35}),[s*.115,.208,.342],q.kp,0,[1.28,0,s*-.3])}}
      
      // baju montir, selempang, lima bohlam
      for(const s of [-1,1])m(Bx(.05,.5,.02),'#F08A24',[s*.15,.29,q.dp(0,-.012)],q.bd,0,[-.05,s*.45,0]);
      {const p=new A.T.Vector3(-.2,.52,.17),z=new A.T.Vector3(.2,.1,.2);const k=new A.T.QuadraticBezierCurve3(p,new A.T.Vector3(0,.33,.33),z),t=m(new A.T.TubeGeometry(k,20,.034,8),'#5B3B26',[0,0,0],q.bd);t.scale.z=.98;q.o.userData.bohlam=[0,1,2,3,4].map(i=>{const v=k.getPoint(.06+i*.22);return bohlam(A,q.bd,[v.x,v.y+.01,v.z+.05],1.05)})}
      sabuk(A,q,'#5B3B26',.03);m(Bx(.1,.08,.03),'#E8B23A',[0,.03,.25],q.bd,.008);for(const s of [-1,1])m(Bx(.1,.13,.08),'#7A4F30',[s*.235,-.02,.08],q.bd,.01);
      sarung(A,q,'#F5B81F');kepal(A,q,'#F5B81F',.84);{const p=m(A.Kb(.15,1.5),'#39425F',[-.3,.52,0],q.bd,.011,[0,0,.75]);p.scale.set(1.05,.8,1.05);m(Cc(.145,.016),'#F5B81F',[-.31,.525,0],q.bd,.004,[Math.PI/2,.75,0]);m(Bl(.03,10),'#C9CEDA',[-.4,.62,.02],q.bd,.005)}syal(A,q,'#F0642B',[-1,1]);
      for(const k of q.kk)m(Tb(.096,.106,.13,16),'#3A2A22',[0,-.17,0],k.e,.01);
      // obeng pusaka
      const h=Gr([0,0,.07],q.lg[1].h);h.rotation.set(1.75,0,-.5);m(Tb(.05,.042,.2,8),'#D8322A',[0,0,0],h,.01);m(Tb(.053,.053,.03,8),'#F5B81F',[0,.09,0],h,.006);m(Tb(.017,.017,.36,8),A.bahan('#DDE5F0',{metalness:.6,roughness:.25}),[0,.28,0],h,.007);m(Bx(.05,.06,.014),A.nyala('#BFF1FF',1),[0,.48,0],h,.005);const u=Gr([0,.5,0],h);pijar(A,'#4FB8FF',.7,[0,0,0],u,.6);q.o.userData.petir=petir(A,u,8,.34,'#E4FAFF');q.o.userData.ujung=u},
    sekar(A,q){const {m,Gr,Bx,Bl,Tb,Cc,Kp}=A,rb='#33182E';Wajah.badan(q,{kaki:1.38,bahu:.95,kepala:.77,skala:.86,lengan:1.05});Wajah.pasang(A,q,'sekar',{hidung:[.034,.12,-.04],telinga:.9});
      {const c=m(A.Kb(.382,1.55),rb,[0,.02,-.012],q.kp,.012);c.rotation.x=-.4}for(const s of [-1,1]){const z=m(Bl(.16,14),rb,[s*.15,.25,.22],q.kp,.008);z.scale.set(1.15,.55,.5);z.rotation.z=s*-.42;kerucut(A,.06,.36,rb,[s*.33,-.06,.12],[Math.PI,0,s*.1],q.kp,.009)}
      // ekor kuda tinggi dengan pita emas
      m(Cc(.085,.035),'#E8B23A',[0,.4,-.16],q.kp,.008,[1.1,0,0]);{let g=Gr([0,.43,-.2],q.kp);g.rotation.x=.9;const E=[];for(let i=0;i<5;i++){const c=m(Kp(.115-.016*i,.13),rb,[0,-.1,0],g,.011);c.scale.set(1,1,.8);E.push(g);g=Gr([0,-.19,0],g)}kerucut(A,.06,.16,rb,[0,-.04,0],[Math.PI,0,0],g);E[0].children[0].onBeforeRender=()=>{const t=self.WAKTU_LAGA??performance.now()/1000;E.forEach((e,i)=>{if(i)e.rotation.x=-.05+Math.sin(t*4-i)*.09;e.rotation.z=Math.sin(t*3.1-i*.8)*.07})}}
      for(const s of [-1,1])m(Bl(.026,8),'#E8B23A',[s*.35,-.11,.03],q.kp,.005);
      // kebaya tempur: kerah emas bersilang, selendang, dan kain batik
      for(const s of [-1,1])m(Bx(.05,.42,.02),'#E8B23A',[s*.06,.4,q.dp(0,-.004)],q.bd,.004,[-.1,s*.2,s*-.36]);sabuk(A,q,'#F2E4C4',.13,.14);sabuk(A,q,'#E8B23A',.13,.03);
      const bt=A.tekstur('batikS',256,256,(j,W,H)=>{j.fillStyle='#4A2230';j.fillRect(0,0,W,H);j.strokeStyle='#E8B23A';j.lineWidth=7;for(let y=0;y<4;y++)for(let x=0;x<4;x++){j.beginPath();j.arc(x*64+32,y*64+32,20,0,7);j.stroke();j.fillStyle='#F2E4C4';j.beginPath();j.arc(x*64+32,y*64+32,7,0,7);j.fill()}},3,1),bm=new A.T.MeshStandardMaterial({map:bt,roughness:.9,side:2});
      {const r=m(new A.T.CylinderGeometry(.25,.37,.34,26,1,true,.55,Math.PI*2-1.1),bm,[0,-.1,0],q.bd);r.scale.z=.9}
      sarung(A,q,'#2A1D2E',.16);kepal(A,q,'#2A1D2E',.74);for(const l of q.lg)m(Tb(.09,.09,.035,16),'#E8B23A',[0,.15,0],l.h,.006);for(const k of q.kk)for(let i=0;i<3;i++)m(Tb(.09+.004*i,.094+.004*i,.03,16),'#F2E4C4',[0,-.06-.055*i,0],k.e,.006);
      // payung kertas, perisainya
      const h=Gr([0,0,.05],q.lg[1].h);h.rotation.set(1.5,0,-.3);m(Tb(.018,.018,1.15,8),'#8A5530',[0,.34,0],h,.007);const bd=(r0,r1,w)=>{const y=x=>.3*(1-x/.74),q0=m(new A.T.CylinderGeometry(r1,r0,y(r1)-y(r0),16,1,true),new A.T.MeshStandardMaterial({color:w,roughness:.75,side:2,flatShading:true}),[0,.71+(y(r0)+y(r1))/2,0],h);return q0};bd(.74,.56,'#D02536');bd(.56,.48,'#F2E4C4');bd(.48,.26,'#D02536');bd(.26,.2,'#E8B23A');bd(.2,.001,'#D02536');kerucut(A,.03,.14,'#E8B23A',[0,1.06,0],[0,0,0],h,.006);for(let i=0;i<8;i++){const a=i*Math.PI/4+.2;m(Bl(.022,8),'#E8B23A',[Math.cos(a)*.73,.69,Math.sin(a)*.73],h)}q.o.userData.payung=h},
    jaya(A,q){const {m,Gr,Bx,Bl,Tb,Cc}=A,ub='#D8D3CB';Wajah.badan(q,{kaki:1.18,bahu:1.16,kepala:.78,skala:.96,lengan:1.06});Wajah.pasang(A,q,'jaya',{hidung:[.07,.17,-.03],telinga:1.2});
      {const c=m(A.Kb(.378,1.55),ub,[0,.0,-.014],q.kp,.012);c.rotation.x=-.5}// kumis melintang dan janggut bercabang
      for(const s of [-1,1]){kerucut(A,.05,.27,ub,[s*.13,-.15,.35],[0,s*-.35,s*(Math.PI/2+.28)*-1],q.kp,.008);for(const [x,l,z] of [[.05,.34,.3],[.15,.3,.25],[.24,.24,.16],[.31,.2,.04]])kerucut(A,.085,l,ub,[s*x,-.36-l*.12,z],[Math.PI-.14,0,s*.14],q.kp,.008)}kerucut(A,.1,.42,ub,[0,-.44,.29],[Math.PI-.14,0,0],q.kp,.009);
      const bt=A.tekstur('batikJ',256,128,(j,W,H)=>{j.fillStyle='#6B3A22';j.fillRect(0,0,W,H);for(let x=-2;x<9;x++){j.strokeStyle=x%2?'#F2DDB0':'#2A1710';j.lineWidth=9;j.beginPath();j.moveTo(x*40,H);j.bezierCurveTo(x*40+30,H*.7,x*40+10,H*.3,x*40+50,0);j.stroke()}},4,1),bm=new A.T.MeshStandardMaterial({map:bt,roughness:.9,side:2});
      {const b=m(new A.T.CylinderGeometry(.385,.395,.13,28,1,true),bm,[0,.15,-.02],q.kp,0,[-.2,0,0]);for(const s of [-1,1]){const e=kerucut(A,.07,.26,bm,[s*.1,.16,-.42],[-.5,0,s*2],q.kp,.008)}}
      // rompi kulit, sarung melilit, tusuk sate di punggung
      for(const s of [-1,1]){m(Bx(.17,.46,.035),'#6B2A1C',[s*.2*q.gm,.33,q.dp(0,-.07)],q.bd,.01,[-.05,s*.75,s*.05]);m(Bx(.03,.46,.03),'#F0A12E',[s*.14*q.gm,.33,q.dp(0,-.035)],q.bd,0,[-.05,s*.6,s*.05])}
      const kt=A.tekstur('sarung',128,128,(j,W,H)=>{j.fillStyle='#1F6E55';j.fillRect(0,0,W,H);j.fillStyle='#F2E4C466';j.fillRect(0,20,W,14);j.fillRect(20,0,14,H);j.fillStyle='#E6332B99';j.fillRect(0,80,W,20);j.fillRect(80,0,20,H)},4,1),km=new A.T.MeshStandardMaterial({map:kt,roughness:.95,side:2});{const r=m(new A.T.CylinderGeometry(.262*q.gm,.29*q.gm,.26,28,1,true),km,[0,-.02,0],q.bd);r.scale.z=.88;const g=m(Cc(.262*q.gm,.045),km,[0,.11,0],q.bd,.01,[Math.PI/2,0,0]);g.scale.y=.88}
      {const t=Gr([-.2,.5,-.3],q.bd);t.rotation.z=.5;m(Tb(.09,.075,.5,14),'#B98A4A',[0,0,0],t,.011);for(let i=0;i<5;i++){const a=i*1.26;m(Tb(.011,.011,.4,6),'#E8CF9A',[Math.cos(a)*.045,.34,Math.sin(a)*.045],t,.005);for(let z=0;z<2;z++)m(Bl(.035,8),z?'#7A3A1E':'#9C4A24',[Math.cos(a)*.045,.42+z*.07,Math.sin(a)*.045],t,.006)}}
      // kipas bambu berapi
      const h=Gr([0,0,.05],q.lg[1].h);h.rotation.set(1.45,0,-.25);m(Tb(.024,.028,.34,10),'#8A5530',[0,.12,0],h,.008);const an=A.tekstur('anyam',128,128,(j,W,H)=>{j.fillStyle='#E5BE78';j.fillRect(0,0,W,H);j.fillStyle='#B98A4A';for(let y=0;y<8;y++)for(let x=0;x<8;x++)if((x+y)%2)j.fillRect(x*16,y*16,15,15);j.fillStyle='#C8402A';j.fillRect(0,56,W,16)},1,1);const f=m(Bx(.5,.46,.03),new A.T.MeshStandardMaterial({map:an,roughness:.9}),[0,.5,0],h,.014);const u=Gr([0,.68,0],h);u.rotation.x=.65;pijar(A,'#FF7A1A',1.2,[0,.25,0],u,.45);api(A,u,14,.25);q.o.userData.kipas=u;
      for(const l of q.lg){m(Tb(.085,.085,.05,16),'#6B2A1C',[0,.08,0],l.h,.008)}kepal(A,q,'#B9753F',.95)},
    padam(A,q){const {m,Gr,Bx,Bl,Tb,Cc}=A;Wajah.badan(q,{kaki:1.5,bahu:1.08,kepala:.76,skala:.99,lengan:1.16});Wajah.pasang(A,q,'padam',{hidung:[.04,.2,-.05],runcing:1});const um='#2A1D42',ug='#8E5BFF';
      // rambut licin ke belakang dengan helai putih
      {const c=m(A.Kb(.38,1.42),'#15101F',[0,.02,-.015],q.kp,.012);c.rotation.x=-.5}for(let i=-3;i<=3;i++)kerucut(A,.085,.52,i==1?'#E9E6F5':'#15101F',[i*.09,.3-.02*Math.abs(i),-.16],[-1.72,0,i*-.13],q.kp,.008);kerucut(A,.07,.2,'#15101F',[0,.27,.31],[2.45,0,0],q.kp,.007);
      kerucut(A,.045,.2,'#15101F',[0,-.56,.17],[Math.PI-.15,0,0],q.kp,.006);
      // mantel panjang dan kerah tinggi
      const mt=new A.T.MeshStandardMaterial({color:um,roughness:.85,side:2}),md=new A.T.MeshStandardMaterial({color:ug,roughness:.7,side:2,emissive:ug,emissiveIntensity:.18});
      {const r=m(new A.T.CylinderGeometry(.27,.52,.66,26,3,true,.32,Math.PI*2-.64),mt,[0,-.2,0],q.bd,0);r.scale.z=.95;const d=m(new A.T.CylinderGeometry(.262,.51,.655,26,3,true,.33,Math.PI*2-.66),md,[0,-.2,0],q.bd);d.scale.z=.94}
      {const k=m(new A.T.CylinderGeometry(.43,.2,.4,26,1,true,.75,Math.PI*2-1.5),mt,[0,.78,-.05],q.bd);const d=m(new A.T.CylinderGeometry(.42,.19,.395,26,1,true,.77,Math.PI*2-1.54),md,[0,.785,-.05],q.bd)}
      for(const s of [-1,1]){const p=m(Bl(.15,16),um,[s*.27,.53,0],q.bd,.012);p.scale.set(1.15,.62,1);kerucut(A,.05,.22,'#E8B23A',[s*.4,.6,0],[0,0,s*-1],q.bd,.007);m(Bx(.03,.5,.02),'#E8B23A',[s*.07,.3,q.dp(0,-.006)],q.bd,0,[-.06,0,s*.06])}sabuk(A,q,'#E8B23A',.05,.045);
      // kalung bohlam mati, cahaya yang sudah dia beli
      for(let i=0;i<7;i++){const a=(i-3)*.33;bohlam(A,q.bd,[Math.sin(a)*.26,.53-.16*Math.cos(a*1.15),.17+.1*Math.cos(a)],.92,i==3,'#B07BFF').rotation.x=Math.PI}
      sarung(A,q,'#15101F',.14);kepal(A,q,'#15101F',.8);
      // tongkat lentera berapi ungu
      const h=Gr([0,0,.06],q.lg[1].h);h.rotation.set(2.1,0,-.05);q.o.userData.tongkat=h;m(Tb(.024,.024,1.5,10),'#15101F',[0,.05,0],h,.009);const u=Gr([0,.92,0],h);m(Tb(.13,.15,.04,6),'#E8B23A',[0,-.13,0],u,.01);kerucut(A,.17,.15,'#E8B23A',[0,.2,0],[0,0,0],u,.01,6);for(let i=0;i<6;i++){const a=i*Math.PI/3;m(Tb(.011,.011,.25,6),'#E8B23A',[Math.cos(a)*.13,0,Math.sin(a)*.13],u)}pijar(A,'#A06BFF',1,[0,0,0],u,.8);const f=Gr([0,-.09,0],u);api(A,f,6,.085,['#7A3BFF','#B07BFF','#E9D8FF'])},
    warga(A,q,k){const n=k.muka;if(n!='anak')Wajah.badan(q,{kaki:1.2,bahu:1,kepala:.84,skala:.9});Wajah.pasang(A,q,n,{hidung:n=='anak'?[.03,.08,-.05]:[.045,.13,-.03],telinga:.95})},
    // tiga bentuk Kaum Padam: bertanduk, tengkorak jangkung, dan raksasa
    bayang(A,q,k){const {m,Gr,Bl}=A,w='#120D1F',v=k.jenisSetan||1;Wajah.badan(q,[,{kaki:1.25,bahu:1.1,kepala:.95,skala:.92,lengan:1.25},{kaki:1.6,bahu:.82,kepala:.9,skala:.98,lengan:1.45},{kaki:1,bahu:1.5,kepala:.88,skala:1.06,lengan:1.3}][v]);Wajah.pasang(A,q,'setan'+v);
      const tk='#3A2C5C',mt=['','#FF5A3C','#F4ECFF','#B07BFF'][v];
      const E=[,[[.15,.06,.33,.062,.34]],[[.11,.1,.3,.05,.62],[.17,-.05,.27,.028,.4]],[[.2,.05,.33,.055,.3],[.34,.12,.24,.032,.3],[.09,.16,.34,.028,.3]]][v];for(const s of [-1,1])for(const [x,y,z,r,sq] of E){const e=m(Bl(r,14),A.nyala(mt,1.1),[s*x,y,z],q.kp,0,[0,s*.35,s*(v==2?-.1:.42)]);e.scale.set(1.5,sq*1.6,.45);pijar(A,mt,r*5.5,[s*x,y,z+.05],q.kp,.4)}
      if(v==1){for(const s of [-1,1]){let g=Gr([s*.2,.24,.02],q.kp);g.rotation.set(-.3,0,s*-.75);for(let i=0;i<5;i++){m(A.Tb(.07-.013*(i+1),.07-.013*i,.13,9),tk,[0,.06,0],g,.006);g=Gr([0,.115,0],g);g.rotation.z=s*.3;g.rotation.x=.08}}}
      if(v==2){for(let i=-3;i<=3;i++)kerucut(A,.05,.5-.06*Math.abs(i),tk,[i*.075,.36-.02*i*i,-.08],[-.35,0,i*-.16],q.kp,.005)}
      if(v==3){for(const s of [-1,1]){kerucut(A,.1,.3,tk,[s*.34,.2,0],[0,0,s*-1.15],q.kp,.006);kerucut(A,.045,.2,'#E9E2F5',[s*.22,-.26,.33],[-.2,0,s*.12],q.kp,.004);for(const y of [.52,.38])kerucut(A,.09,.28,tk,[s*.3,y,-.12],[-.6,0,s*-.9],q.bd,.005)}}
      // rahang bergigi
      {const [y,z,l,n]=[,[-.25,.35,.15,5],[-.34,.25,.1,4],[-.2,.37,.24,7]][v],g=m(A.Bx(l*2,.075,.03),'#050308',[0,y,z-.01],q.kp,0);for(let i=0;i<n;i++){const x=(i-(n-1)/2)*(l*1.85/n);for(const u of [1,-1])kerucut(A,.02,.07,'#F4ECFF',[x+(u<0?.012:0),y+u*.026,z+.015],[u>0?Math.PI:0,0,0],q.kp,0)}}
      for(const l of q.lg)for(let i=-1;i<2;i++)kerucut(A,.03,.2,w,[i*.05,-.13,.02],[Math.PI,0,i*.2],l.h,0);
      {const c=m(new A.T.ConeGeometry(.42,.7,9,1,true),new A.T.MeshStandardMaterial({color:'#1D1533',side:2,roughness:1,flatShading:true}),[0,-.05,0],q.bd)}for(let i=0;i<6;i++){const a=i*1.047,p=pijar(A,'#5B36A8',.7,[Math.cos(a)*.3,-.35+.14*(i%3),Math.sin(a)*.25-.1],q.bd,.16)}}
  };
})();
self.KOSTUM=KOSTUM;self.PEMAIN=PEMAIN;
