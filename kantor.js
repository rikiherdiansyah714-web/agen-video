// Kantor 3D: tiap karyawan punya meja, tanda pekerjaan, dan reaksi sesuai status aslinya di app.js.
const KARYAWAN=[ // urutan = urutan kerja
 {id:'tren',nama:'Dimas',jabatan:'Pemburu tren',tugas:'Mencari di web apa yang sedang viral, di Indonesia dan luar negeri, lengkap dengan sumbernya.',warna:'#43B36B',gaya:'rambut',alat:'globe',x:-5.7,z:-1.5},
 {id:'topik',nama:'Rini',jabatan:'Manajer',tugas:'Menimbang temuan Dimas, memilih satu topik, dan memberi arahan ke tim.',warna:'#E6332B',gaya:'panjang',alat:'papan',x:0,z:2.2},
 {id:'naskah',nama:'Bowo',jabatan:'Penulis naskah',tugas:'Menulis narasi, judul tiap adegan, caption, dan hashtag sesuai arahan Rini.',warna:'#F6A623',gaya:'kupluk',alat:'kertas',x:-1.9,z:-1.5},
 {id:'edit',nama:'Rita',jabatan:'Editor',tugas:'Memeriksa naskah Bowo: pembuka, alur, bahasa, dan klaim yang tidak punya sumber.',warna:'#E85A8C',gaya:'hijab',alat:'buku',x:1.9,z:-1.5},
 {id:'gambar',nama:'Sinta',jabatan:'Ilustrator',tugas:'Menggambar benda untuk tiap adegan.',warna:'#8A5BD6',gaya:'cepol',alat:'kanvas',x:5.7,z:-1.5},
 {id:'suara',nama:'Joko',jabatan:'Pengisi suara',tugas:'Membaca naskah jadi suara narator dan menyusun teks berjalan.',warna:'#19A08F',gaya:'headphone',alat:'mik',x:-3.35,z:2.2},
 {id:'video',nama:'Agus',jabatan:'Produser video',tugas:'Menggabungkan gambar, suara, musik, dan efek menjadi MP4.',warna:'#4A72E8',gaya:'topi',alat:'kamera',x:3.35,z:2.2}];
const Kantor=(()=>{
  let R,S,C,orangs={},label,wadah,tv,tvCtx,tvTex,papanCv,papanTex,sudut=0,tinggi=0,tujuS=0,tujuT=0,jalanLoop=false,dokumen=[],ambil,pilihCb,terakhir=0;const tenang=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const T=self.THREE;
  function siap(el,{proyek,pilih}){wadah=el;ambil=proyek;pilihCb=pilih;if(!T)return false;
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
    for(const [x,z] of [[-7.1,2.6],[7.1,2.6]]){m(Cy(.36,.27,.6),'#F2C08A',[x,.3,z],S,.03);for(let i=0;i<6;i++){const q=m(Sf(.3),'#2F9E5B',[x+Math.cos(i)*.3,1.05+(i%3)*.27,z+Math.sin(i)*.22],S);q.scale.set(.6,1.5,.35);q.rotation.set(Math.sin(i)*.5,i,Math.cos(i)*.5)}}
    for(const x of [-6.9,6.9]){m(Cy(.05,.05,2.5),'#21172A',[x,1.25,.6],S);m(Cy(.26,.46,.5),new T.MeshStandardMaterial({color:'#FFD98A',emissive:'#FFB63A',emissiveIntensity:.9}),[x,2.6,.6],S);const l=new T.PointLight('#FFB65C',9,6);l.position.set(x*.94,2.4,.9);S.add(l)}
    label=document.createElement('div');label.className='label3';el.append(label);
    for(const k of KARYAWAN)orangs[k.id]=buat(k);
    function buat(k){const g=new T.Group;g.position.set(k.x,k.z<0?.55:0,k.z);S.add(g);const w=k.id=='topik'?2.5:2.15;
      m(B(w,.13,1.05),k.id=='topik'?'#8C4F2B':'#C87B3C',[0,1.02,.2],g,.03);for(const s of [-1,1])m(B(.12,.98,.9),'#9A5B2C',[s*(w/2-.13),.49,.2],g);m(B(w-.3,.62,.06),k.warna,[0,.66,.62],g);
      const lap=new T.Group;lap.position.set(-.18,1.1,.18);g.add(lap);m(B(.74,.04,.46),'#D8D3E2',[0,0,0],lap);const tl=m(B(.74,.48,.04),'#EDE9F5',[0,.24,.25],lap,.015);tl.rotation.x=.22;const cah=new T.MeshStandardMaterial({color:k.warna,emissive:k.warna,emissiveIntensity:.25});m(Cy(.075,.075,.02,20),cah,[0,.24,.282],lap).rotation.x=Math.PI/2+.22;
      const px=w/2-.33;const al=new T.Group;al.position.set(px,1.09,.2);g.add(al);
      if(k.alat=='globe'){m(Cy(.16,.2,.06),'#21172A',[0,.03,0],al);const q=m(Sf(.24),'#5C8DF0',[0,.34,0],al,.02);for(const [a,b] of [[.4,.6],[2.4,-.3],[4.2,.4]]){const e=m(Sf(.13),'#43B36B',[Math.cos(a)*.15,b*.2,Math.sin(a)*.15],q);e.scale.y=.8}al.userData.putar=q}
      if(k.alat=='papan'){m(B(.62,.2,.1),'#FFC52E',[-.05,.1,.2],al,.015);m(Cy(.09,.07,.16),'#fff',[.12,.08,-.14],al,.012)}
      if(k.alat=='kertas')for(let i=0;i<5;i++)m(B(.38,.025,.5),i%2?'#fff':'#FFF3DC',[0,.02+i*.03,0],al).rotation.y=(i*37%7-3)*.05;
      if(k.alat=='buku')['#E6332B','#FFC52E','#5C8DF0'].forEach((c,i)=>m(B(.48,.09,.36),c,[0,.05+i*.095,0],al).rotation.y=i*.18-.15);
      if(k.alat=='kanvas'){const q=m(B(.56,.62,.04),'#fff',[.04,.36,-.05],al,.015);q.rotation.x=-.18;for(const [c,x,y] of [['#E6332B',-.1,.08],['#FFC52E',.1,.02],['#5C8DF0',0,-.13]])m(Sf(.09),c,[x,y,.02],q).scale.z=.3}
      if(k.alat=='mik'){m(Cy(.14,.16,.04),'#21172A',[0,.02,0],al);m(Cy(.025,.025,.5),'#21172A',[0,.26,0],al);m(Kp(.09,.13),'#B9BDCB',[0,.58,0],al,.015)}
      if(k.alat=='kamera'){m(B(.42,.3,.28),'#33304A',[0,.2,0],al,.015);m(Cy(.1,.12,.18),'#21172A',[0,.2,.22],al).rotation.x=Math.PI/2;for(const s of [-1,1])m(Cy(.11,.11,.07),'#5A5568',[s*.11,.45,0],al).rotation.x=Math.PI/2}
      // orang, menghadap kamera di belakang meja
      const o=new T.Group;o.position.set(0,0,-.72);g.add(o);const kul=['#E8A472','#D9925F','#F0B487'][KARYAWAN.indexOf(k)%3],kl=M(kul),bj=M(k.warna);
      m(B(.85,.95,.14),'#33304A',[0,1.1,-.42],o);m(Cy(.42,.42,.1),'#33304A',[0,.62,-.05],o);
      const bd=new T.Group;o.add(bd);m(Kp(.36,.42),bj,[0,1.12,0],bd,.03);m(B(.05,.42,.02),'#fff',[0,1.2,.365],bd);
      const kp=new T.Group;kp.position.set(0,1.98,.02);bd.add(kp);const hd=m(Sf(.44),kl,[0,0,0],kp,.032);hd.scale.set(1,1.02,.94);
      const mata=[-1,1].map(s=>{const e=m(Sf(.055),'#21172A',[s*.16,.03,.4],kp);e.scale.z=.5;m(Sf(.018),new T.MeshBasicMaterial({color:'#fff'}),[.018,.02,.05],e);const pi=m(Sf(.075),'#F2796B',[s*.27,-.1,.335],kp);pi.scale.set(1,.65,.3);return e});
      const ml=m(Sf(.075),'#8E1C22',[0,-.17,.4],kp);ml.scale.set(1.1,.3,.35);
      const rb='#33222B',blk=(c,y=.06,r=.47,sud=1.65)=>{const h=m(Sf(r,0,6.283,0,sud),c,[0,y,-.03],kp,0);h.rotation.x=-.28;return h};
      if(k.gaya=='hijab'){const h=m(Sf(.52),'#F7B6CF',[0,.0,-.1],kp,.03);h.scale.set(1,1.08,.92);const q=m(Sf(.42),'#F7B6CF',[0,-.47,-.02],kp);q.scale.set(1.15,.65,.95)}
      else if(k.gaya=='kupluk'){blk(k.warna=='#F6A623'?'#E6332B':k.warna,.1,.49,1.45);const t=m(new T.TorusGeometry(.445,.065,10,30),'#B81F1B',[0,.16,0],kp);t.rotation.x=Math.PI/2-.12}
      else if(k.gaya=='topi'){blk('#4A72E8',.09,.48,1.45);const t=m(Cy(.36,.36,.045),'#3458C4',[0,.2,.33],kp);t.scale.z=.8}
      else{blk(rb,.05,.48,1.5);if(k.gaya=='panjang'){const q=m(Sf(.5),rb,[0,-.13,-.2],kp);q.scale.set(1.08,1.15,.68);for(const s of [-1,1]){const r=m(new T.TorusGeometry(.115,.016,8,22),'#21172A',[s*.16,.03,.44],kp)}m(B(.1,.02,.02),'#21172A',[0,.04,.45],kp)}
        if(k.gaya=='cepol'){m(Sf(.2),rb,[0,.55,-.08],kp);const q=m(Sf(.47),rb,[0,0,-.12],kp);q.scale.z=.9}
        if(k.gaya=='headphone'){const t=m(new T.TorusGeometry(.5,.045,10,30,Math.PI),'#FFC52E',[0,.03,0],kp);for(const s of [-1,1])m(Cy(.15,.15,.11),'#FFC52E',[s*.48,-.02,0],kp,.012).rotation.z=Math.PI/2}}
      const lg=[-1,1].map(s=>{const a=new T.Group;a.position.set(s*.38,1.36,.02);bd.add(a);const u=m(Kp(.1,.34),k.gaya=='hijab'?bj:bj,[0,-.2,0],a);const h=m(Sf(.115),kl,[0,-.46,0],a);return a});
      const cin=m(new T.TorusGeometry(1.35,.05,8,60),new T.MeshBasicMaterial({color:'#FFC52E',transparent:true,opacity:0}),[0,.07,-.1],g);cin.rotation.x=Math.PI/2;cin.castShadow=false;
      g.traverse(q=>q.userData.id=k.id);const lb=document.createElement('button');lb.type='button';lb.append(Object.assign(document.createElement('b'),{textContent:k.nama}),Object.assign(document.createElement('span'),{textContent:k.jabatan}),Object.assign(document.createElement('i')));lb.onclick=()=>pilihCb(k.id);label.append(lb);
      return{k,g,o,bd,kp,mata,ml,lg,cin,cah,al,lb,st:'',s0:Math.random()*9,ubah:-9}}
    // interaksi
    let dg=null;const cv=R.domElement;cv.onpointerdown=e=>{dg={x:e.clientX,y:e.clientY,s:tujuS,t:tujuT,g:0};};
    addEventListener('pointermove',e=>{if(!dg)return;const dx=e.clientX-dg.x,dy=e.clientY-dg.y;dg.g=Math.max(dg.g,Math.hypot(dx,dy));tujuS=Math.max(-.62,Math.min(.62,dg.s-dx*.003));if(e.pointerType=='mouse')tujuT=Math.max(-.12,Math.min(.35,dg.t+dy*.002));bangun()});
    addEventListener('pointerup',e=>{if(dg&&dg.g<6&&e.target==cv){const r=cv.getBoundingClientRect(),rc=new T.Raycaster;rc.setFromCamera(new T.Vector2((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2),C);const h=rc.intersectObjects(S.children,true).find(x=>x.object.userData.id);if(h)pilihCb(h.object.userData.id)}dg=null});addEventListener('pointercancel',()=>dg=null);
    const ro=new ResizeObserver(ukur);ro.observe(el);document.addEventListener('visibilitychange',()=>bangun());const io=new IntersectionObserver(e=>{tampak=e.at(-1).isIntersecting;bangun()});io.observe(el);ukur();document.fonts?.ready.then(()=>{tulisPapan(topikAkhir);bangun()});return true}
  let tampak=true,topikAkhir=[];
  function ukur(){const w=wadah.clientWidth,h=wadah.clientHeight;if(!w||!h)return;R.setSize(w,h,false);C.aspect=w/h;C.updateProjectionMatrix();bangun()}
  function bangun(){if(!jalanLoop&&tampak&&!document.hidden&&wadah.clientWidth){jalanLoop=true;requestAnimationFrame(loop)}}
  function loop(ms){if(!tampak||document.hidden||!wadah.clientWidth){jalanLoop=false;return}const t=ms/1000;if(ms-terakhir<30){requestAnimationFrame(loop);return}terakhir=ms;
    sudut+=(tujuS-sudut)*.14;tinggi+=(tujuT-tinggi)*.14;const a=C.aspect,jr=a>1.5?13.4:13.4*Math.min(2.1,1.42/a),y=6.7+tinggi*12;C.position.set(Math.sin(sudut)*jr,y*(jr/13.4)**.6,Math.cos(sudut)*jr);C.lookAt(0,1.95,-.4);
    for(const q of Object.values(orangs)){const s=t+q.s0,kj=q.st=='jalan',sl=q.st=='selesai',gg=q.st=='gagal',baru=t-q.ubah<1.8&&q.ubah>0;
      q.bd.position.y=kj?Math.abs(Math.sin(s*7))*.035:Math.sin(s*1.7)*.012;if(sl&&baru)q.bd.position.y+=Math.abs(Math.sin((t-q.ubah)*7))*.22;
      q.kp.rotation.y=kj?Math.sin(s*1.3)*.12:Math.sin(s*.55)*.38;q.kp.rotation.x=kj?.14+Math.sin(s*3.5)*.03:gg?.3:0;q.kp.rotation.z=Math.sin(s*.8)*.04;
      const kd=(s%3.4)<.12?.1:1;q.mata.forEach(e=>e.scale.y=kd);q.ml.scale.y=q.k.id=='suara'&&kj?.35+.65*Math.abs(Math.sin(s*9)):sl?.7:gg?.15:.3;
      q.lg.forEach((l,i)=>{const d=i?1:-1;if(sl&&baru){l.rotation.x=-2.7+Math.sin(s*14)*.15;l.rotation.z=d*.35}else if(kj){l.rotation.x=-1.15+Math.sin(s*13+i*2.4)*.16;l.rotation.z=-d*.14}else{l.rotation.x=-.85;l.rotation.z=-d*.1}});
      q.cin.material.opacity=kj?.55+.4*Math.sin(t*4):0;q.cah.emissiveIntensity=kj?1.4+Math.sin(t*6)*.5:.25;if(q.al.userData.putar)q.al.userData.putar.rotation.y=t*(kj?2.4:.25)}
    dokumen=dokumen.filter(d=>{const p=(t-(d.t0??=t))/1.1;if(p>=1){S.remove(d.o);d.o.geometry.dispose();return false}d.o.position.lerpVectors(d.a,d.b,p);d.o.position.y+=Math.sin(p*Math.PI)*1.7;d.o.rotation.set(p*4,p*6,0);return true});
    const P=ambil();if(P&&(ms/66|0)!=loop.tv){loop.tv=ms/66|0;try{gambar(tvCtx,P,tenang?Math.min(2,P.durasi/2):t%P.durasi)}catch{}tvTex.needsUpdate=true}
    R.render(S,C);const w=wadah.clientWidth,h=wadah.clientHeight,v=new T.Vector3;for(const q of Object.values(orangs)){v.set(q.k.x,q.k.z<0?3.2:2.68,q.k.z-.7).project(C);const x=(v.x+1)/2*w;q.lb.style.transform=`translate(${Math.max(34,Math.min(w-34,x)).toFixed(1)}px,${((1-v.y)/2*h).toFixed(1)}px) translate(-50%,-100%)`}
    if(tenang&&Math.abs(tujuS-sudut)<.002){jalanLoop=false;return}requestAnimationFrame(loop)}
  function bungkus(j,s,x,y,l,tb,mx){let b='',n=0;for(const k of s.split(' ')){if(j.measureText(b+k).width>l&&b){if(++n==mx){j.fillText(b.trim()+'…',x,y);return n}j.fillText(b,x,y);y+=tb;b=''}b+=k+' '}j.fillText(b,x,y);return n+1}
  function tulisPapan(a,pil){topikAkhir=a;if(!papanCv)return;const j=papanCv.getContext('2d');j.fillStyle='#FFF3DC';j.fillRect(0,0,1024,600);j.fillStyle='#21172A';j.font='400 62px "Lilita One",sans-serif';j.textBaseline='top';j.fillText('Papan topik',40,30);
    if(!a.length){j.font='700 40px "Baloo 2",sans-serif';bungkus(j,'Belum ada topik. Beri tugas, nanti temuan Dimas muncul di sini.',40,140,930,54,4)}
    a.slice(0,5).forEach((s,i)=>{const y=122+i*92,k=s==pil;j.fillStyle=k?'#E6332B':'#fff';j.strokeStyle='#21172A';j.lineWidth=5;j.beginPath();j.roundRect(36,y,952,78,16);j.fill();j.stroke();j.fillStyle=k?'#fff':'#21172A';j.font='700 38px "Baloo 2",sans-serif';bungkus(j,s,60,y+20,880,40,1)});papanTex.needsUpdate=true;if(R)bangun()}
  function status(id,st,ket){const q=orangs[id];if(!q)return;if(q.st!=st){q.st=st;q.ubah=st=='selesai'?performance.now()/1000:-9}q.lb.className=st||'';q.lb.lastChild.textContent=st=='jalan'||st=='gagal'?ket||'':'';if(R)bangun()}
  function kirim(a,b){const p=orangs[a],q=orangs[b];if(!R||!p||!q||tenang)return;const o=new T.Mesh(new T.BoxGeometry(.5,.05,.36),new T.MeshStandardMaterial({color:'#FFC52E'}));const v=k=>new T.Vector3(k.k.x,k.k.z<0?2:1.5,k.k.z+.1);S.add(o);dokumen.push({o,a:v(p),b:v(q)});bangun()}
  const nama=(id,n)=>{const q=orangs[id];if(q)q.lb.firstChild.textContent=n};
  return{siap,status,kirim,papan:tulisPapan,nama}})();
