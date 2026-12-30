// Kantor 3D: tiap karyawan punya meja, tanda pekerjaan, dan reaksi sesuai status aslinya di app.js.
const KARYAWAN=[ // urutan = urutan kerja
 {id:'tren',nama:'Dimas',jabatan:'Riset TikTok, FB',tugas:'Membaca Google Trends dan kabar viral TikTok serta Facebook di media, di Indonesia dan luar negeri, lengkap dengan sumbernya.',warna:'#43B36B',gaya:'rambut',alat:'globe',x:-6.6,z:-1.5},
 {id:'riset',nama:'Lulu',jabatan:'Riset YouTube',tugas:'Menonton Shorts yang sedang laju, lalu mencatat pola pembuka, irama, warna, dan grafis yang disukai orang. Yang dicatat caranya, bukan isinya.',warna:'#D9271F',gaya:'hijab',alat:'layar',x:-4.05,z:-1.5},
 {id:'akun',nama:'Maya',jabatan:'Marketing',tugas:'Memantau tontonan di YouTube, TikTok, dan Facebook, menulis remark, menyusun rencana 7 hari supaya views naik, dan memandu sampai channel bisa menghasilkan uang.',warna:'#3D5BD9',gaya:'panjang',alat:'grafik',x:-6.5,z:2.2},
 {id:'topik',nama:'Rini',jabatan:'Manajer',tugas:'Menimbang temuan Dimas, memilih satu topik, dan memberi arahan ke tim.',warna:'#E6332B',gaya:'panjang',alat:'papan',x:1.35,z:2.2},
 {id:'naskah',nama:'Bowo',jabatan:'Penulis naskah',tugas:'Menulis narasi, judul tiap adegan, caption, dan hashtag sesuai arahan Rini.',warna:'#F6A623',gaya:'kupluk',alat:'kertas',x:-1.35,z:-1.5},
 {id:'uji',nama:'Wati',jabatan:'Penonton uji',tugas:'Menonton seperti penonton asli, memberi nilai, dan menunjuk bagian yang bikin orang menggeser layar.',warna:'#F2643D',gaya:'panjang',alat:'popcorn',x:1.35,z:-1.5},
 {id:'edit',nama:'Rita',jabatan:'Editor',tugas:'Memeriksa naskah Bowo: pembuka, alur, bahasa, dan klaim yang tidak punya sumber.',warna:'#E85A8C',gaya:'hijab',alat:'buku',x:4.05,z:-1.5},
 {id:'sutradara',nama:'Bagas',jabatan:'Sutradara',tugas:'Mengubah cerita jadi adegan: tempat, tokoh, gerakan, kamera, dan lelucon gambarnya.',warna:'#33303F',gaya:'topi',alat:'klaket',x:-1.35,z:2.2},
 {id:'gambar',nama:'Sinta',jabatan:'Ilustrator',tugas:'Menggambar benda untuk tiap adegan.',warna:'#8A5BD6',gaya:'cepol',alat:'kanvas',x:6.6,z:-1.5},
 {id:'suara',nama:'Joko',jabatan:'Pengisi suara',tugas:'Membaca naskah jadi suara narator dan menyusun teks berjalan.',warna:'#19A08F',gaya:'headphone',alat:'mik',x:-3.95,z:2.2},
 {id:'video',nama:'Agus',jabatan:'Produser video',tugas:'Menggabungkan gambar, suara, musik, dan efek menjadi MP4.',warna:'#4A72E8',gaya:'topi',alat:'kamera',x:3.98,z:2.2},
 {id:'upload',nama:'Tono',jabatan:'Tim upload',tugas:'Menyiapkan paket unggah untuk YouTube, TikTok, dan Facebook: judul, caption, hashtag, dan sampul.',warna:'#F2643D',gaya:'kupluk',alat:'roket',x:6.5,z:2.2}];
const Kantor=(()=>{
  let R,S,C,orangs={},label,wadah,tv,tvCtx,tvTex,papanCv,papanTex,sudut=0,tinggi=0,tujuS=0,tujuT=0,jalanLoop=false,ambil,pilihCb,terakhir=0;const tenang=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const T=self.THREE;
  function siap(el,{proyek,pilih}){wadah=el;ambil=proyek;pilihCb=pilih;if(!T||self.tanpaKantor)return false;
    try{R=new T.WebGLRenderer({antialias:true,powerPreference:'low-power'})}catch{return false}
    R.setPixelRatio(Math.min(devicePixelRatio||1,1.75));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.15;el.prepend(R.domElement);
    S=new T.Scene;S.background=new T.Color('#1B1428');C=new T.PerspectiveCamera(38,16/9,.1,60);
    S.add(new T.HemisphereLight('#FFE9CC','#3A2A55',1.35));const d=new T.DirectionalLight('#FFDDB0',2.1);d.position.set(4,9,7);d.castShadow=true;d.shadow.mapSize.set(1024,1024);Object.assign(d.shadow.camera,{left:-9,right:9,top:8,bottom:-7});d.shadow.bias=-.0015;S.add(d);
    const M=(c,o)=>new T.MeshStandardMaterial({color:c,roughness:.8,...o}),tinta=new T.MeshBasicMaterial({color:'#21172A',side:T.BackSide});
    const m=(g,c,p,par,tepi)=>{const q=new T.Mesh(g,typeof c=='string'?M(c):c);q.position.set(...p);q.castShadow=q.receiveShadow=true;par.add(q);if(tepi){const o=new T.Mesh(g,tinta);g.computeBoundingSphere();const r=g.boundingSphere.radius;o.scale.setScalar(1+tepi/r);q.add(o)}return q};
    const B=(a,b,c)=>new T.BoxGeometry(a,b,c),Sf=(r,...a)=>new T.SphereGeometry(r,24,18,...a),Cy=(a,b,h,n=20)=>new T.CylinderGeometry(a,b,h,n),Kp=(r,h)=>new T.CapsuleGeometry(r,h,6,14);
    // ruangan
    m(B(16,.2,11),'#9A5B35',[0,-.1,.3],S);for(let i=0;i<10;i++)m(B(16,.012,.035),'#7D4627',[0,.004,-4.6+i*1.08],S);
    m(B(16,8,.2),'#5A3F8C',[0,4,-4.9],S);m(B(16,1.1,.1),'#3E2B66',[0,.55,-4.76],S);m(B(16,.08,.16),'#FFC52E',[0,1.13,-4.74],S);
    for(const s of [-1,1]){m(B(.2,8,11),'#4C3478',[s*7.9,4,.3],S);m(B(.1,1.1,11),'#3E2B66',[s*7.78,.55,.3],S)}
    const kr=m(Cy(3.1,3.1,.03,56),'#E6332B',[0,.02,2.1],S);kr.scale.x=2.05;const k2=m(Cy(2.75,2.75,.035,56),'#FFC52E',[0,.024,2.1],S);k2.scale.x=2.1;const k3=m(Cy(2.6,2.6,.04,56),'#C92B24',[0,.027,2.1],S);k3.scale.x=2.12;
    m(B(15.6,.55,4.2),'#7D4627',[0,.27,-2.75],S);m(B(15.6,.06,.08),'#FFC52E',[0,.55,-.66],S);
    // TV: memutar video proyek yang sedang dibuka
    tv=document.createElement('canvas');tv.width=270;tv.height=480;tvCtx=tv.getContext('2d');tvTex=new T.CanvasTexture(tv);tvTex.colorSpace=T.SRGBColorSpace;m(B(1.86,3.16,.16),'#21172A',[0,4.5,-4.7],S);const lay=new T.Mesh(new T.PlaneGeometry(1.68,2.98),new T.MeshBasicMaterial({map:tvTex,toneMapped:false}));lay.position.set(0,4.5,-4.6);S.add(lay);
    // papan topik
    papanCv=document.createElement('canvas');papanCv.width=1024;papanCv.height=600;papanTex=new T.CanvasTexture(papanCv);papanTex.colorSpace=T.SRGBColorSpace;m(B(3.9,2.36,.12),'#B86E36',[-4,4.55,-4.72],S);const pp=new T.Mesh(new T.PlaneGeometry(3.66,2.14),new T.MeshBasicMaterial({map:papanTex,toneMapped:false}));pp.position.set(-4,4.55,-4.65);S.add(pp);tulisPapan([]);
    // jendela malam
    const jc=document.createElement('canvas');jc.width=512;jc.height=320;const j=jc.getContext('2d');const gr=j.createLinearGradient(0,0,0,320);gr.addColorStop(0,'#1B2350');gr.addColorStop(1,'#46407F');j.fillStyle=gr;j.fillRect(0,0,512,320);j.fillStyle='#FFF1C4';j.beginPath();j.arc(410,70,34,0,7);j.fill();[[0,150,70],[62,110,60],[118,170,80],[190,90,66],[250,145,84],[326,120,60],[380,175,70],[444,135,70]].forEach(([x,y,w],n)=>{j.fillStyle=n%2?'#181233':'#221A45';j.fillRect(x,y,w,320);j.fillStyle='#FFC52E';for(let a=x+9;a<x+w-10;a+=17)for(let b=y+12;b<310;b+=24)if((a*7+b*3|0)%5<3)j.fillRect(a,b,8,11)});
    const jt=new T.CanvasTexture(jc);jt.colorSpace=T.SRGBColorSpace;m(B(3.9,2.5,.12),'#FFF3DC',[4,4.55,-4.72],S);const jp=new T.Mesh(new T.PlaneGeometry(3.6,2.2),new T.MeshBasicMaterial({map:jt,toneMapped:false}));jp.position.set(4,4.55,-4.65);S.add(jp);m(B(.09,2.2,.05),'#FFF3DC',[4,4.55,-4.63],S);m(B(3.6,.09,.05),'#FFF3DC',[4,4.55,-4.63],S);
    // tanaman, lampu
    for(const [x,z] of [[-7.2,.15],[7.2,.15]]){m(Cy(.36,.27,.6),'#F2C08A',[x,.3,z],S,.03);for(let i=0;i<6;i++){const q=m(Sf(.3),'#2F9E5B',[x+Math.cos(i)*.3,1.05+(i%3)*.27,z+Math.sin(i)*.22],S);q.scale.set(.6,1.5,.35);q.rotation.set(Math.sin(i)*.5,i,Math.cos(i)*.5)}}
    for(const x of [-7.35,7.35]){m(Cy(.05,.05,2.5),'#21172A',[x,1.25,.6],S);m(Cy(.26,.46,.5),new T.MeshStandardMaterial({color:'#FFD98A',emissive:'#FFB63A',emissiveIntensity:.9}),[x,2.6,.6],S);const l=new T.PointLight('#FFB65C',9,6);l.position.set(x*.94,2.4,.9);S.add(l)}
    label=document.createElement('div');label.className='label3';el.append(label);
    for(const k of KARYAWAN)orangs[k.id]=buat(k);
    function buat(k){const g=new T.Group;g.position.set(k.x,k.z<0?.55:0,k.z);g.scale.y=.9;S.add(g);const w=k.id=='topik'?2.5:2.15;
      m(B(w,.13,1.05),k.id=='topik'?'#8C4F2B':'#C87B3C',[0,1.02,.2],g,.03);for(const s of [-1,1])m(B(.12,.98,.9),'#9A5B2C',[s*(w/2-.13),.49,.2],g);m(B(w-.3,.62,.06),k.warna,[0,.66,.62],g);
      const lap=new T.Group;lap.position.set(-.18,1.1,.18);g.add(lap);m(B(.74,.04,.46),'#D8D3E2',[0,0,0],lap);const tl=m(B(.74,.48,.04),'#EDE9F5',[0,.24,.25],lap,.015);tl.rotation.x=.22;const cah=new T.MeshStandardMaterial({color:k.warna,emissive:k.warna,emissiveIntensity:.25});m(Cy(.075,.075,.02,20),cah,[0,.24,.282],lap).rotation.x=Math.PI/2+.22;
      const px=w/2-.33;const al=new T.Group;al.position.set(px,1.09,.2);g.add(al);
      if(k.alat=='globe'){m(Cy(.16,.2,.06),'#21172A',[0,.03,0],al);const q=m(Sf(.24),'#5C8DF0',[0,.34,0],al,.02);for(const [a,b] of [[.4,.6],[2.4,-.3],[4.2,.4]]){const e=m(Sf(.13),'#43B36B',[Math.cos(a)*.15,b*.2,Math.sin(a)*.15],q);e.scale.y=.8}al.userData.putar=q}
      if(k.alat=='papan'){m(B(.62,.2,.1),'#FFC52E',[-.05,.1,.2],al,.015);m(Cy(.09,.07,.16),'#fff',[.12,.08,-.14],al,.012)}
      if(k.alat=='kertas')for(let i=0;i<5;i++)m(B(.38,.025,.5),i%2?'#fff':'#FFF3DC',[0,.02+i*.03,0],al).rotation.y=(i*37%7-3)*.05;
      if(k.alat=='buku')['#E6332B','#FFC52E','#5C8DF0'].forEach((c,i)=>m(B(.48,.09,.36),c,[0,.05+i*.095,0],al).rotation.y=i*.18-.15);
      if(k.alat=='kanvas'){const q=m(B(.56,.62,.04),'#fff',[.04,.36,-.05],al,.015);q.rotation.x=-.18;for(const [c,x,y] of [['#E6332B',-.1,.08],['#FFC52E',.1,.02],['#5C8DF0',0,-.13]])m(Sf(.09),c,[x,y,.02],q).scale.z=.3}
      if(k.alat=='popcorn'){m(Cy(.17,.12,.32),'#E6332B',[0,.16,0],al,.012);for(let i=0;i<9;i++)m(Sf(.06),'#FFF3C4',[Math.cos(i*2.4)*.1,.34+(i%3)*.03,Math.sin(i*2.4)*.1],al)}if(k.alat=='klaket'){m(B(.5,.34,.05),'#23202F',[0,.2,0],al,.012);m(B(.5,.08,.05),'#fff',[0,.42,0],al,.012).rotation.z=.2;for(let i=0;i<3;i++)m(B(.07,.085,.055),'#23202F',[-.16+i*.16,.39+i*.033,0],al).rotation.z=.2}if(k.alat=='layar'){m(B(.56,.38,.05),'#21172A',[0,.3,0],al,.012);m(B(.5,.32,.02),'#D9271F',[0,.3,.025],al);const q=m(Cy(.075,.075,.03,3),'#fff',[0,.3,.04],al);q.rotation.set(Math.PI/2,Math.PI/6,0);m(Cy(.03,.12,.12),'#21172A',[0,.06,0],al)}if(k.alat=='roket'){m(Kp(.1,.26),'#fff',[0,.4,0],al,.012);m(new T.ConeGeometry(.1,.16,20),'#E6332B',[0,.7,0],al);for(const a of [0,2.1,4.2])m(B(.05,.18,.13),'#E6332B',[Math.cos(a)*.12,.2,Math.sin(a)*.12],al).rotation.y=-a;m(Cy(.05,.05,.03),'#5C8DF0',[0,.46,.09],al).rotation.x=Math.PI/2}if(k.alat=='grafik'){m(B(.6,.42,.04),'#fff',[0,.3,0],al,.012);[['#D9271F',.12],['#0E9AA7',.2],['#3D5BD9',.3]].forEach(([c,h],i)=>m(B(.11,h,.03),c,[-.16+i*.16,.13+h/2,.03],al));m(Cy(.03,.12,.1),'#21172A',[0,.05,0],al)}if(k.alat=='mik'){m(Cy(.14,.16,.04),'#21172A',[0,.02,0],al);m(Cy(.025,.025,.5),'#21172A',[0,.26,0],al);m(Kp(.09,.13),'#B9BDCB',[0,.58,0],al,.015)}
      if(k.alat=='kamera'){m(B(.42,.3,.28),'#33304A',[0,.2,0],al,.015);m(Cy(.1,.12,.18),'#21172A',[0,.2,.22],al).rotation.x=Math.PI/2;for(const s of [-1,1])m(Cy(.11,.11,.07),'#5A5568',[s*.11,.45,0],al).rotation.x=Math.PI/2}
      // orang: proporsi manusia, sendi bahu-siku-pinggul-lutut, bisa duduk, berdiri, dan berjalan
      const kursi=new T.Vector3(k.x,k.z<0?.55:0,k.z-.62),o=new T.Group;o.position.copy(kursi);S.add(o);o.scale.setScalar(1.24);
      const kul=['#D9A077','#C68A5E','#E6B48C'][KARYAWAN.indexOf(k)%3],kl=M(kul),bj=M(k.warna),cl=M(['#2B2F45','#3A3F5C','#4A3B52'][KARYAWAN.indexOf(k)%3]),rb=M('#241A1E'),perempuan=['panjang','hijab','cepol'].includes(k.gaya);
      const kg=new T.Group;kg.position.copy(kursi);S.add(kg);m(B(.62,.75,.09),'#33304A',[0,1.02,-.34],kg);m(Cy(.33,.33,.09),'#33304A',[0,.62,0],kg);m(Cy(.04,.04,.55),'#21172A',[0,.32,0],kg);m(Cy(.3,.32,.05),'#21172A',[0,.04,0],kg);
      const pg=new T.Group;o.add(pg);const bd=new T.Group;pg.add(bd);
      const pr=perempuan?[[.0,-.02],[.2,0],[.205,.08],[.165,.24],[.2,.4],[.215,.5],[.17,.585],[.07,.62],[0,.62]]:[[0,-.02],[.19,0],[.195,.1],[.2,.25],[.235,.42],[.245,.51],[.19,.6],[.075,.63],[0,.63]];
      const ts=m(new T.LatheGeometry(pr.map(p=>new T.Vector2(...p)),26),bj,[0,0,0],bd);ts.scale.z=.68;m(B(.03,.4,.012),'#fff',[0,.36,.155],bd).rotation.x=-.05;m(B(.07,.09,.012),'#fff',[.1,.42,.15],bd);
      m(Cy(.07,.08,.12),kl,[0,.66,0],bd);const kp=new T.Group;kp.position.set(0,.88,.01);bd.add(kp);
      const hd=m(Sf(.2),kl,[0,0,0],kp);hd.scale.set(.9,1.14,.95);const dg0=m(Sf(.13),kl,[0,-.115,.035],kp);dg0.scale.set(.95,.8,.95);
      const mata=[-1,1].map(s=>{const g2=new T.Group;g2.position.set(s*.072,.025,.168);kp.add(g2);const w=m(Sf(.034),'#fff',[0,0,0],g2);w.scale.set(1.15,.85,.5);m(Sf(.019),'#2A1B16',[0,0,.013],g2).scale.z=.5;return g2});
      const alis=[-1,1].map(s=>{const a=m(B(.075,.014,.014),rb,[s*.074,.088,.182],kp);a.rotation.z=-s*-1*.07;return a});const hdg=m(Sf(.026),kl,[0,-.025,.2],kp);hdg.scale.set(.9,1.25,1);
      const ml=m(Sf(.05),perempuan?'#B2413F':'#8C4A40',[0,-.103,.168],kp);ml.scale.set(.85,.2,.3);const sny=m(new T.TorusGeometry(.05,.0095,8,18,2.3),perempuan?'#B2413F':'#7A3F36',[0,-.062,.183],kp);sny.rotation.z=Math.PI+.42;sny.rotation.x=.18;
      if(k.gaya!='hijab')for(const s of [-1,1])m(Sf(.042),kl,[s*.18,0,-.005],kp).scale.set(.5,1,.8);
      const blk=(c,r,sud,y,mir)=>{const h=m(Sf(r,0,6.283,0,sud),c,[0,y,-.012],kp);h.rotation.x=mir;h.scale.set(.95,1.12,1.02);return h};
      if(k.gaya=='hijab'){const c=M('#F2B4C8'),h=m(Sf(.235),c,[0,.012,-.045],kp);h.scale.set(1,1.14,.93);const q=m(Cy(.13,.3,.3,26),c,[0,-.285,-.005],kp);q.scale.z=.78;const z=m(new T.TorusGeometry(.168,.03,10,30),c,[0,-.005,.1],kp);z.scale.set(.98,1.2,1)}
      else if(k.gaya=='kupluk'){blk('#D9372E',.222,1.42,.035,-.2);const t=m(new T.TorusGeometry(.2,.028,10,30),'#B0221C',[0,.075,-.005],kp);t.rotation.x=Math.PI/2-.17}
      else if(k.gaya=='topi'){blk('#4A72E8',.22,1.42,.035,-.12);const t=m(Cy(.17,.17,.02,26),'#3458C4',[0,.085,.17],kp);t.scale.z=.85;t.rotation.x=.12}
      else{blk(rb,.219,1.5,.02,-.42);if(k.gaya=='panjang'){const q=m(Kp(.17,.22),rb,[0,-.11,-.09],kp);q.scale.set(1.2,1,.62);for(const s of [-1,1]){m(new T.TorusGeometry(.05,.006,8,24),'#21172A',[s*.074,.022,.2],kp)}m(B(.045,.007,.007),'#21172A',[0,.026,.203],kp)}
        if(k.gaya=='cepol')m(Sf(.09),rb,[0,.2,-.13],kp);if(k.gaya=='headphone'){const t=m(new T.TorusGeometry(.225,.02,10,30,Math.PI),'#FFC52E',[0,.03,-.01],kp);t.scale.y=1.12;for(const s of [-1,1])m(Cy(.065,.065,.05),'#FFC52E',[s*.205,0,0],kp).rotation.z=Math.PI/2}}
      const lg=[-1,1].map(s=>{const a=new T.Group;a.position.set(s*(perempuan?.225:.255),.52,0);bd.add(a);m(Kp(.062,.2),bj,[0,-.13,0],a);const e=new T.Group;e.position.set(0,-.29,0);a.add(e);m(Kp(.05,.19),k.gaya=='hijab'?bj:kl,[0,-.12,0],e);const h=m(Sf(.055),kl,[0,-.28,.01],e);h.scale.set(.8,1.15,.6);return{a,e}});
      const kk=[-1,1].map(s=>{const a=new T.Group;a.position.set(s*.1,0,0);pg.add(a);m(Kp(.085,.3),cl,[0,-.2,0],a);const e=new T.Group;e.position.set(0,-.42,0);a.add(e);m(Kp(.065,.3),cl,[0,-.2,0],e);m(B(.12,.08,.26),'#F4F1EA',[0,-.43,.05],e);return{a,e}});
      const map=m(B(.3,.38,.035),'#FFC52E',[0,.2,.27],bd);m(B(.24,.05,.04),'#fff',[0,.09,0],map);map.visible=false;
      const cin=m(new T.TorusGeometry(1.35,.05,8,60),new T.MeshBasicMaterial({color:'#FFC52E',transparent:true,opacity:0}),[0,.07,-.1],g);cin.rotation.x=Math.PI/2;cin.castShadow=false;
      for(const q of [g,o,kg])q.traverse(z=>z.userData.id=k.id);const lb=document.createElement('button');lb.type='button';lb.append(Object.assign(document.createElement('em')),Object.assign(document.createElement('b'),{textContent:k.nama}),Object.assign(document.createElement('span'),{textContent:k.jabatan}),Object.assign(document.createElement('i')));lb.onclick=()=>pilihCb(k.id);label.append(lb);
      return{k,g,o,kursi,w,pg,bd,kp,mata,alis,ml,sny,lg,kk,map,cin,cah,al,lb,st:'',s0:Math.random()*9,ubah:-9,diri:0,p:{},arah:0,ngomong:0}}
    // interaksi
    let dg=null;const cv=R.domElement;cv.onpointerdown=e=>{dg={x:e.clientX,y:e.clientY,s:tujuS,t:tujuT,g:0};};
    addEventListener('pointermove',e=>{if(!dg)return;const dx=e.clientX-dg.x,dy=e.clientY-dg.y;dg.g=Math.max(dg.g,Math.hypot(dx,dy));tujuS=Math.max(-.62,Math.min(.62,dg.s-dx*.003));if(e.pointerType=='mouse')tujuT=Math.max(-.12,Math.min(.35,dg.t+dy*.002));bangun()});
    addEventListener('pointerup',e=>{if(dg&&dg.g<6&&e.target==cv){const r=cv.getBoundingClientRect(),rc=new T.Raycaster;rc.setFromCamera(new T.Vector2((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2),C);const h=rc.intersectObjects(S.children,true).find(x=>x.object.userData.id);if(h)pilihCb(h.object.userData.id)}dg=null});addEventListener('pointercancel',()=>dg=null);
    const ro=new ResizeObserver(ukur);ro.observe(el);document.addEventListener('visibilitychange',()=>bangun());const io=new IntersectionObserver(e=>{tampak=e.at(-1).isIntersecting;bangun()});io.observe(el);ukur();document.fonts?.ready.then(()=>{tulisPapan(topikAkhir);bangun()});return true}
  let tampak=true,topikAkhir=[];
  function ukur(){const w=wadah.clientWidth,h=wadah.clientHeight;if(!w||!h)return;R.setSize(w,h,false);C.aspect=w/h;C.updateProjectionMatrix();bangun()}
  function bangun(){if(!jalanLoop&&tampak&&!document.hidden&&wadah.clientWidth){jalanLoop=true;requestAnimationFrame(loop)}}
  function loop(ms){if(!tampak||document.hidden||!wadah.clientWidth){jalanLoop=false;return}const t=ms/1000;if(ms-terakhir<(self.sedangRender?500:30)){requestAnimationFrame(loop);return}terakhir=ms;
    sudut+=(tujuS-sudut)*.14;tinggi+=(tujuT-tinggi)*.14;const a=C.aspect,jr=a>1.9?12.9:a>1.5?14.4:14.4*Math.min(2.1,1.42/a),y=6.7+tinggi*12;C.position.set(Math.sin(sudut)*jr,y*(jr/12.9)**.6,Math.cos(sudut)*jr);C.lookAt(0,a>1.3?1.75:1.95,-.4);
    for(const q of Object.values(orangs)){const s=t+q.s0,kj=q.st=='jalan',sl=q.st=='selesai',gg=q.st=='gagal',baru=t-q.ubah<1.8&&q.ubah>0,P=q.p;let jl=0,di=0,arah=0;
      if(q.rute){const r=q.rute,e=(t-r.t0)*r.v;if(e<0){di=1;q.o.position.copy(r.a[0])}else if(e>=r.L){q.o.position.copy(r.a.at(-1));di=1;if(r.pulang){q.rute=null;di=0}else arah=r.hadap}else{let z=e,i=0;while(z>r.l[i]){z-=r.l[i];i++}const a=r.a[i],b=r.a[i+1];q.o.position.lerpVectors(a,b,z/(r.l[i]||1));q.o.position.y=lantaiY(q.o.position.z);arah=Math.atan2(b.x-a.x,b.z-a.z);jl=1;di=1}}else q.o.position.copy(q.kursi);
      if(baru&&!q.rute)di=1;q.diri+=(di-q.diri)*.2;const d=q.diri;let da=arah-q.arah;da=Math.atan2(Math.sin(da),Math.cos(da));q.arah+=da*.22;q.o.rotation.y=q.arah;q.map.visible=!!(q.rute&&!q.rute.pulang);
      const bic=t<q.ngomong,dengar=!bic&&q.tatap&&t<q.tatap.sampai,ay=Math.sin(s*9.5),lm=(k,v,c=.22)=>P[k]=(P[k]??v)+(v-(P[k]??v))*c;
      q.pg.position.y=.63+(.86-.63)*d+(jl?Math.abs(ay)*.03:Math.sin(s*1.6)*.004)+(baru?Math.abs(Math.sin((t-q.ubah)*7))*.1:0);q.bd.rotation.x=lm('tx',jl?.06:d>.5?0:kj?.13:gg?.22:.04);q.bd.rotation.y=lm('ty',jl?ay*.08:0);
      q.kk.forEach((l,i)=>{const f=i?1:-1;l.a.rotation.x=lm('p'+i,(1-d)*-1.5+(jl?f*ay*.62:0),jl?.6:.22);l.e.rotation.x=lm('b'+i,(1-d)*1.5+(jl?Math.max(0,-f*Math.cos(s*9.5))*.8+.08:0),jl?.6:.22)});
      q.lg.forEach((l,i)=>{const f=i?1:-1;let a=-.12,e=-.25,z=f*.1;if(q.map.visible){a=-.62;e=-1.05;z=-f*.18;if(bic&&i){a=-.75+Math.sin(s*5)*.25;e=-1.25+Math.sin(s*6.3)*.3;z=.2}}else if(baru){a=-2.75+Math.sin(s*13)*.15;e=-.3;z=f*.3}else if(jl){a=-f*ay*.55;e=-.35}else if(bic){a=-.5+Math.sin(s*4.3+i*2)*.28;e=-1.35+Math.sin(s*5.7+i)*.35;z=f*.16}else if(kj&&d<.5){a=-.62+Math.sin(s*3+i)*.02;e=-1.02+Math.sin(s*15+i*2.6)*.09;z=-f*.06}else if(d<.5){a=-.55;e=-.98;z=-f*.04}
        l.a.rotation.x=lm('a'+i,a,.3);l.e.rotation.x=lm('e'+i,e,.3);l.a.rotation.z=lm('z'+i,z,.3)});
      let hy=jl?0:kj&&!bic?Math.sin(s*1.1)*.1:Math.sin(s*.5)*.3,hx=kj&&!bic&&d<.5?.24+Math.sin(s*3)*.03:gg?.35:0;const tt=q.tatap&&t<q.tatap.sampai?orangs[q.tatap.id]:null;if(tt&&!jl){const dx=tt.o.position.x-q.o.position.x,dz=tt.o.position.z-q.o.position.z;let v=Math.atan2(dx,dz)-q.arah;v=Math.atan2(Math.sin(v),Math.cos(v));hy=Math.max(-1.15,Math.min(1.15,v));hx=dengar?Math.max(0,Math.sin(s*3.4))*.13:Math.sin(s*4)*.04}
      q.kp.rotation.y=lm('hy',hy,.16);q.kp.rotation.x=lm('hx',hx,.16);q.kp.rotation.z=Math.sin(s*.8)*.03+(bic?Math.sin(s*3.1)*.05:0);const kd=(s%3.7)<.12?.12:1;q.mata.forEach(e=>e.scale.y=kd);q.alis.forEach(a=>a.position.y=.088+(bic?Math.max(0,Math.sin(s*3.7))*.013:0));
      q.ml.scale.y=bic||(q.k.id=='suara'&&kj&&d<.5)?.2+.75*Math.abs(Math.sin(s*10)*Math.sin(s*3.3+1)):sl?.32:.2;q.ml.scale.x=.85;q.ml.visible=q.ml.scale.y>.33;q.sny.visible=!q.ml.visible;q.sny.scale.y=gg?-1:1;
      if(q.lb.firstChild.textContent&&!bic){q.lb.firstChild.textContent='';q.lb.classList.remove('bicara')}
      q.cin.material.opacity=kj?.55+.4*Math.sin(t*4):0;q.cah.emissiveIntensity=kj?1.4+Math.sin(t*6)*.5:.25;if(q.al.userData.putar)q.al.userData.putar.rotation.y=t*(kj?2.4:.25)}
    const P=ambil();if(P&&(ms/66|0)!=loop.tv){loop.tv=ms/66|0;try{gambar(tvCtx,P,tenang?Math.min(2,P.durasi/2):t%P.durasi)}catch{}tvTex.needsUpdate=true}
    R.render(S,C);const w=wadah.clientWidth,h=wadah.clientHeight,v=new T.Vector3;for(const q of Object.values(orangs)){v.set(q.o.position.x,q.o.position.y+(q.pg.position.y+1.2)*1.24,q.o.position.z).project(C);const x=(v.x+1)/2*w;q.lb.style.transform=`translate(${Math.max(34,Math.min(w-34,x)).toFixed(1)}px,${((1-v.y)/2*h).toFixed(1)}px) translate(-50%,-100%)`}
    if(tenang&&Math.abs(tujuS-sudut)<.002){jalanLoop=false;return}requestAnimationFrame(loop)}
  function bungkus(j,s,x,y,l,tb,mx){let b='',n=0;for(const k of s.split(' ')){if(j.measureText(b+k).width>l&&b){if(++n==mx){j.fillText(b.trim()+'…',x,y);return n}j.fillText(b,x,y);y+=tb;b=''}b+=k+' '}j.fillText(b,x,y);return n+1}
  function tulisPapan(a,pil){topikAkhir=a;if(!papanCv)return;const j=papanCv.getContext('2d');j.fillStyle='#FFF3DC';j.fillRect(0,0,1024,600);j.fillStyle='#21172A';j.font='400 62px "Lilita One",sans-serif';j.textBaseline='top';j.fillText('Papan topik',40,30);
    if(!a.length){j.font='700 40px "Baloo 2",sans-serif';bungkus(j,'Belum ada topik. Beri tugas, nanti temuan Dimas muncul di sini.',40,140,930,54,4)}
    a.slice(0,5).forEach((s,i)=>{const y=122+i*92,k=s==pil;j.fillStyle=k?'#E6332B':'#fff';j.strokeStyle='#21172A';j.lineWidth=5;j.beginPath();j.roundRect(36,y,952,78,16);j.fill();j.stroke();j.fillStyle=k?'#fff':'#21172A';j.font='700 38px "Baloo 2",sans-serif';bungkus(j,s,60,y+20,880,40,1)});papanTex.needsUpdate=true;if(R)bangun()}
  function status(id,st,ket){const q=orangs[id];if(!q)return;if(q.st!=st){q.st=st;q.ubah=st=='selesai'?performance.now()/1000:-9}q.lb.className=(st||'')+(q.lb.classList.contains('bicara')?' bicara':'');q.lb.lastChild.textContent=st=='jalan'||st=='gagal'?ket||'':'';if(R)bangun()}
  // berjalan lewat lorong di antara dua baris meja, supaya tidak menembus perabot
  const lantaiY=z=>z<-.9?.55:z>-.35?0:.55*(-.35-z)/.55;
  function rute(q,b){const V=(x,z)=>new T.Vector3(x,lantaiY(z),z),s=Math.sign(b.k.x-q.k.x)||1,ax=q.k.x+s*(q.w/2+.42),bx=b.k.x-s*(b.w/2+.42),a=[q.kursi.clone(),V(ax,q.kursi.z)];if(Math.abs(ax-bx)>.5||(q.k.z<0)!=(b.k.z<0))a.push(V(ax,.2),V(bx,.2));a.push(V(bx,b.kursi.z+.12));return a}
  function lepas(q,a,pulang,hadap){const l=a.slice(1).map((p,i)=>p.distanceTo(a[i])),L=l.reduce((x,y)=>x+y,0),v=Math.max(3.4,L/2.6);q.rute={a,l,L,v,pulang,hadap,t0:performance.now()/1000+.25};bangun();return(L/v+.35)*1000}
  const tunggu=ms=>new Promise(r=>setTimeout(r,ms));
  async function datangi(a,b){const q=orangs[a],p=orangs[b];if(!R||!q||!p||tenang||!tampak||document.hidden)return;const x=rute(q,p),u=x.at(-1);await tunggu(lepas(q,x,false,Math.atan2(p.kursi.x-u.x,p.kursi.z-u.z)))}
  function pulang(a){const q=orangs[a];if(!R||!q?.rute||q.rute.pulang)return;lepas(q,[...q.rute.a].reverse(),true)}
  function ucap(a,b,teks,ms){const q=orangs[a];if(!q)return;const t=performance.now()/1000+ms/1000;q.ngomong=t;q.tatap={id:b,sampai:t};if(orangs[b])orangs[b].tatap={id:a,sampai:t};q.lb.firstChild.textContent=teks;q.lb.classList.add('bicara');if(R)bangun()}
  const nama=(id,n)=>{const q=orangs[id];if(q)q.lb.children[1].textContent=n};
  return{siap,status,datangi,pulang,ucap,papan:tulisPapan,nama}})();
