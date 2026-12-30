// Suara: teks -> fonem -> gelombang suara (model Piper id_ID), musik, dan campuran akhir.
const SR=22050,OUT=48000;let sesi,KAMUS,FONEM;
// Mesin suara dipecah per 3 MB: tiap potong dicoba ulang bila jaringan putus, dan disimpan di browser supaya cukup diunduh sekali.
const POTONG=[["suara-01.bin",3000000],["suara-02.bin",3000000],["suara-03.bin",3000000],["suara-04.bin",3000000],["suara-05.bin",3000000],["suara-06.bin",3000000],["suara-07.bin",3000000],["suara-08.bin",3000000],["suara-09.bin",3000000],["suara-10.bin",3000000],["suara-11.bin",1720484],["ort-01.bin",3000000],["ort-02.bin",3000000],["ort-03.bin",3000000],["ort-04.bin",2246032]],TOTAL=POTONG.reduce((a,p)=>a+p[1],0);
const lemari=new Promise(ok=>{try{const r=indexedDB.open('mesin-suara',1);r.onupgradeneeded=()=>r.result.createObjectStore('p');r.onsuccess=()=>ok(r.result);r.onerror=r.onblocked=()=>ok(null);setTimeout(()=>ok(null),3000)}catch{ok(null)}});
const simpanan=async(k,v)=>{const d=await lemari;if(!d)return;return new Promise(ok=>{try{const s=d.transaction('p',v?'readwrite':'readonly').objectStore('p'),r=v?s.put(v,k):s.get(k);r.onsuccess=()=>ok(r.result);r.onerror=()=>ok()}catch{ok()}})};
async function potong([f,n],maju,sig){const k='v1/'+f,ada=await simpanan(k);if(ada?.length==n){maju(n);return ada}
  for(let c=0;;c++){let dpt=0;const ac=new AbortController,batal=()=>ac.abort();sig?.addEventListener('abort',batal);let jam=setTimeout(batal,45000);try{const r=await fetch(f,{signal:ac.signal});if(!r.ok)throw Error(r.status);const rd=r.body.getReader(),o=new Uint8Array(n);let q=0;for(;;){const {done,value}=await rd.read();if(done)break;clearTimeout(jam);jam=setTimeout(batal,45000);if(q+value.length>n)throw Error('ukuran');o.set(value,q);q+=value.length;dpt+=value.length;maju(value.length)}if(q!=n)throw Error('terputus');simpanan(k,o);return o}
    catch(e){maju(-dpt);if(sig?.aborted)throw{code:'cancelled'};if(c>=7)throw Error('Jaringan terputus saat memuat mesin suara. Bagian yang sudah termuat tersimpan, jadi coba lagi dan prosesnya dilanjutkan.');await new Promise(r=>setTimeout(r,Math.min(15000,800*2**c)))}
    finally{clearTimeout(jam);sig?.removeEventListener('abort',batal)}}}
const json=async(f,c=0)=>{try{const r=await fetch(f);if(!r.ok)throw 0;return await r.json()}catch(e){if(c>4)throw Error('Jaringan terputus saat memuat kamus suara. Coba lagi.');await new Promise(r=>setTimeout(r,900*(c+1)));return json(f,c+1)}};
async function siapkanSuara(lapor,sig){if(sesi)return;let n=0;const cb=x=>{n+=x;lapor&&lapor(Math.max(0,Math.min(1,n/TOTAL)))},hasil=Array(POTONG.length),antre=[...POTONG.keys()];
  const [k,f]=await Promise.all([json('kamus.json'),json('fonem.json'),...[0,1,2].map(async()=>{while(antre.length){const i=antre.shift();hasil[i]=await potong(POTONG[i],cb,sig)}})]);
  const gabung=p=>{const a=hasil.filter((_,i)=>POTONG[i][0].startsWith(p)),o=new Uint8Array(a.reduce((x,y)=>x+y.length,0));let q=0;for(const x of a){o.set(x,q);q+=x.length}return o},m=gabung('suara'),w=gabung('ort');
  KAMUS={...k,teman:'təmˈan',temen:'təmˈən',pelan:'pəlˈan',freezer:'frˈizər',frozen:'frˈozən',food:'fˈud',hampers:'hˈampərs',custom:'kˈastəm',online:'ˈonlaɪn',content:'kˈontɛn',video:'vidˈeo',tiktok:'tˈiktok',live:'lˈaɪf',shopee:'ʃˈopi',youtube:'jˈutub',google:'ɡˈuɡəl',trend:'trˈɛn',tren:'trˈɛn',brand:'brˈɛn',like:'lˈaɪk',share:'ʃˈɛr',follow:'fˈolo',skincare:'skˈinkɛr',cashback:'kˈɛʃbɛk',ai:'ˈeaɪ'};FONEM=f;
  
  ort.env.wasm.numThreads=1;ort.env.wasm.wasmBinary=w.buffer;ort.env.wasm.wasmPaths={mjs:'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.20.1/dist/ort-wasm-simd-threaded.mjs'};
  sesi=await ort.InferenceSession.create(m,{executionProviders:['wasm']})}
const SAT=['nol','satu','dua','tiga','empat','lima','enam','tujuh','delapan','sembilan','sepuluh','sebelas'];
function angka(n){n=Math.floor(n);if(n<12)return SAT[n];if(n<20)return SAT[n-10]+' belas';if(n<100)return SAT[n/10|0]+' puluh'+(n%10?' '+angka(n%10):'');if(n<200)return 'seratus'+(n%100?' '+angka(n%100):'');if(n<1e3)return SAT[n/100|0]+' ratus'+(n%100?' '+angka(n%100):'');if(n<2e3)return 'seribu'+(n%1e3?' '+angka(n%1e3):'');
  for(const [v,s] of [[1e12,'triliun'],[1e9,'miliar'],[1e6,'juta'],[1e3,'ribu']])if(n>=v)return angka(n/v)+' '+s+(n%v?' '+angka(n%v):'');return ''}
const ucap=s=>s.toLowerCase().replace(/rp\.?\s*([\d.]+)(\s*(?:ribu|juta|miliar|rb|jt))?/g,(_,n,x)=>n+(x||'')+' rupiah').replace(/(\d)\.(?=\d{3}\b)/g,'$1').replace(/(\d+),(\d+)/g,(_,a,b)=>angka(+a)+' koma '+[...b].map(d=>SAT[+d]).join(' ')).replace(/\d+/g,n=>n.length>13?[...n].map(d=>SAT[+d]).join(' '):' '+angka(+n)+' ').replace(/\brb\b/g,'ribu').replace(/\bjt\b/g,'juta').replace(/%/g,' persen').replace(/&/g,' dan ').replace(/\+/g,' plus ');
function kata(w){if(KAMUS[w])return KAMUS[w];if(/^[^aiueo]{2,4}$/.test(w)){const H={b:'bˈe',c:'tʃˈe',d:'dˈe',f:'ˈɛf',g:'ɡˈe',h:'hˈa',j:'dʒˈe',k:'kˈa',l:'ˈɛl',m:'ˈɛm',n:'ˈɛn',p:'pˈe',q:'kˈi',r:'ˈɛr',s:'ˈɛs',t:'tˈe',v:'fˈe',w:'wˈe',x:'ˈɛks',y:'jˈe',z:'zˈɛt'};return [...w].map(x=>H[x]||'').join('')}
  // imbuhan: pakai kata dasar dari kamus
  for(const [a,b] of [['nya','ɲa'],['kan','kan'],['lah','lah'],['ku','ku'],['mu','mu'],['in','in'],['an','an']])if(w.endsWith(a)&&KAMUS[w.slice(0,-a.length)]&&w.length-a.length>3)return KAMUS[w.slice(0,-a.length)]+b;
  let s=w.replace(/ng(?=g)/g,'N').replace(/ng/g,'N').replace(/ny/g,'Y').replace(/sy|sh/g,'S').replace(/kh/g,'x').replace(/oo/g,'u').replace(/ee/g,'i').replace(/ph/g,'f').replace(/ck/g,'k').replace(/x/g,'ks').replace(/q/g,'k').replace(/(.)\1/g,(m,c)=>/[aiueo]/.test(c)?m:c);
  const v=[...s].map((c,i)=>/[aiueo]/.test(c)?i:-1).filter(i=>i>=0),st=v.length>1?v[v.length-2]:v[0];
  return [...s].map((c,i)=>{const p={N:'ŋ',Y:'ɲ',S:'ʃ',c:'tʃ',j:'dʒ',y:'j',g:'ɡ',e:i==st&&v.length<3?'ɛ':'ə'}[c]||c;return(i==st?'ˈ':'')+p}).join('')}
function fonem(s){return ucap(s).replace(/[-–—]/g,' ').split(/(\s+|[,.!?;:])/).map(x=>/^[a-z']+$/.test(x)?kata(x.replace(/'/g,'')):/^[,.!?;:]$/.test(x)?x:/^\s+$/.test(x)?' ':[...x.normalize('NFD').replace(/[^a-z]/g,'')].length?kata(x.normalize('NFD').replace(/[^a-z]/g,'')):'').join('').replace(/ +/g,' ').trim()}
async function sintesis(s,laju=1){let f=fonem(s);if(!/[.,!?]$/.test(f))f+='.';const id=[1,0];for(const c of f)if(FONEM[c]!=null)id.push(FONEM[c],0);id.push(2);
  const T=ort.Tensor,r=await sesi.run({input:new T('int64',BigInt64Array.from(id.map(BigInt)),[1,id.length]),input_lengths:new T('int64',BigInt64Array.from([BigInt(id.length)]),[1]),scales:new T('float32',Float32Array.from([.45,1/laju,.8]),[3])});
  let a=Float32Array.from(Object.values(r)[0].data),mx=0;for(const x of a)mx=Math.max(mx,Math.abs(x));mx=mx||1;let i=0,j=a.length-1;while(i<j&&Math.abs(a[i])<.02*mx)i++;while(j>i&&Math.abs(a[j])<.02*mx)j--;
  a=a.slice(Math.max(0,i-300),Math.min(a.length,j+900));const g=.8/mx,n=a.length;for(let q=0;q<n;q++)a[q]*=g*Math.min(1,q/100,(n-q)/400);return a}
const bagiKata=(teks,t,d)=>{const w=teks.split(/\s+/).filter(Boolean),b=w.map(x=>x.length+1.5),s=b.reduce((a,c)=>a+c,0);let q=t;return w.map((x,i)=>{const r=[x,q,q+d*b[i]/s];q=r[2];return r})};
const jedaSetelah=(s,akhir)=>akhir?.35:/[.!?]$/.test(s)?.15:.05;
// tiap mode mengisi P.vo (Float32Array @22050), P.baris, P.adegan[i].t, P.durasi, P.env
async function isiSuara(P,{mode,laju,rekaman,lapor,batal}){const L=[];P.adegan.forEach((a,sc)=>a.baris.forEach((b,i)=>L.push({sc,teks:b.teks,lafal:b.lafal||b.teks,akhir:i==a.baris.length-1})));
  P.baris=[];let t=.12;const bag=[];
  if(mode=='rekaman'){const v=rekaman,h=SR/50|0,E=[];let mx=0;for(let i=0;i<v.length;i+=h){let s=0;for(let j=i;j<i+h&&j<v.length;j++)s+=v[j]*v[j];s=Math.sqrt(s/h);E.push(s);mx=Math.max(mx,s)}
    const cum=[0];for(const e of E)cum.push(cum.at(-1)+(e>.08*mx?1:0));const tot=cum.at(-1),wt=L.map(l=>l.teks.length+2),sw=wt.reduce((a,b)=>a+b,0);let q=0;const cari=x=>{let i=cum.findIndex(c=>c>=x);return Math.max(0,i)*h/SR};
    L.forEach((l,i)=>{const a=cari(q/sw*tot+.5);q+=wt[i];const b=cari(q/sw*tot);P.baris.push({sc:l.sc,t:a,e:b,w:bagiKata(l.teks,a,Math.max(.2,b-a))})});P.vo=v;t=v.length/SR+.6}
  else for(let i=0;i<L.length;i++){if(batal?.aborted)throw{code:'cancelled'};const l=L[i];let d,a;if(mode=='ai'){a=await sintesis(l.lafal,laju);d=a.length/SR}else d=Math.max(.8,l.teks.length*.062/laju+.25);
    P.baris.push({sc:l.sc,t,e:t+d,w:bagiKata(l.teks,t,d)});if(a)bag.push([t,a]);t+=d+jedaSetelah(l.teks,l.akhir);lapor&&lapor((i+1)/L.length);await new Promise(r=>setTimeout(r))}
  if(mode!='rekaman'){t+=.6;P.vo=null;if(mode=='ai'){P.vo=new Float32Array(Math.ceil(t*SR));for(const [q,a] of bag)P.vo.set(a,Math.round(q*SR))}}
  P.durasi=t;P.adegan.forEach((a,i)=>a.t=i?Math.max(0,(P.baris.find(b=>b.sc==i)?.t??t)-.12):0);
  if(P.vo){P.env=[];let mx=0;for(let f=0;f<t*30;f++){let s=0,n=0;for(let j=Math.max(0,(f/30-.03)*SR|0);j<(f/30+.03)*SR&&j<P.vo.length;j++){s+=P.vo[j]**2;n++}const e=n?Math.sqrt(s/n):0;P.env.push(e);mx=Math.max(mx,e)}P.env=P.env.map(e=>Math.min(1,e/(mx*.55||1)))}else P.env=Array.from({length:Math.ceil(t*30)},(_,f)=>P.baris.some(b=>f/30>=b.t&&f/30<b.e)?.35+.35*Math.abs(Math.sin(f*.55)):0)}
function musik(jenis,dur){const N=Math.ceil(dur*OUT),o=new Float32Array(N);if(jenis=='tanpa')return o;const add=(t,d,f,g)=>{const i=t*OUT|0,n=d*OUT|0;for(let k=Math.max(0,-i);k<n&&i+k<N;k++)o[i+k]+=f(k/OUT)*g};
  const S=Math.sin,X=Math.exp,TP=2*Math.PI,hz=m=>440*2**((m-69)/12),bt=jenis=='ceria'?.5:.68,ch=jenis=='ceria'?[[60,64,67,72],[57,60,64,69],[65,69,72,77],[55,59,62,67]]:[[57,60,64,69],[53,57,60,65],[60,64,67,72],[55,59,62,67]],ml=[0,2,3,2,1,3,2,1];
  const pl=m=>t=>(S(TP*hz(m)*t)+.35*S(TP*4*hz(m)*t)*X(-t*25))*X(-t*8),bs=(m,d)=>t=>Math.tanh(2*S(TP*hz(m)*t))*X(-t*5)*Math.min(1,(d-t)*60),kick=t=>S(TP*(48*t+9*(1-X(-t*30))))*X(-t*13);
  for(let b=0;b*bt<dur-.6;b++){const t=b*bt,c=ch[(b>>2)%4],p=t>2.4;if(p){add(t,.3,kick,.75);if(jenis=='ceria'&&b%2)add(t,.2,x=>(Math.random()-.5)*X(-x*28),.7);add(t+bt/2,.05,x=>(Math.random()-.5)*X(-x*90),.3);const d=bt*.48;add(t,d,bs(c[0]-24,d),.26)}for(const h of [0,1])if(p||!h)add(t+h*bt/2,.5,pl(c[ml[(2*b+h)%8]]+12),.2)}
  return o}
// Efek bunyi dibuat dari rumus, jadi bebas hak cipta. Dipilih otomatis dari efek tiap adegan.
function efekBunyi(P,o){const S=Math.sin,X=Math.exp,TP=2*Math.PI,N=o.length,add=(t,d,f,g)=>{const i=Math.max(0,t*OUT|0),n=d*OUT|0;for(let k=0;k<n&&i+k<N;k++)o[i+k]+=f(k/OUT)*g},R=()=>Math.random()*2-1;
  const lonceng=(t,f,g)=>add(t,.7,x=>(S(TP*f*x)+.5*S(TP*f*2.76*x)*X(-x*6)+.25*S(TP*f*5.4*x)*X(-x*12))*X(-x*6),g),pop=t=>add(t,.12,x=>S(TP*(380*x+2600*x*x))*X(-x*22),.4);
  const B={uang(t){for(let i=0;i<4;i++)lonceng(t+i*.09,[1976,2637,2349,3136][i],.13)},centang(t){lonceng(t,1047,.2);lonceng(t+.1,1568,.2)},silang(t){for(const q of [0,.16])add(t+q,.13,x=>Math.sign(S(TP*140*x))*Math.min(1,(.13-x)*40),.16)},tanya(t){add(t,.4,x=>S(TP*(260*x+60*S(TP*7*x)/7+220*x*x))*X(-x*5),.32)},bintang(t){[1319,1568,2093,2637].forEach((f,i)=>lonceng(t+i*.06,f,.1))},konfeti(t){add(t,.25,x=>R()*X(-x*24),.5);[784,988,1175,1568].forEach((f,i)=>lonceng(t+.08+i*.07,f,.12))},hati(t){for(const q of [0,.22])add(t+q,.2,x=>S(TP*(70*x))*X(-x*16),.7)},panah(t){add(t,.35,x=>S(TP*(900*x-900*x*x))*X(-x*4),.25)},fokus(t){add(t,.6,x=>S(TP*(52*x+5*(1-X(-x*20))))*X(-x*5),.9)}};
  P.adegan.forEach((a,i)=>{if(i){let y=0;add(a.t-.2,.45,x=>(y+=(R()-y)*(.05+.2*x))*S(Math.PI*x/.45)**2,1.2)}if(a.img||a.grafik)pop(a.t+.28);B[a.efek]?.(a.t+.42);if(a.stiker)pop(a.t+.72)})}

function campur(P,jenis,volMusik){const m=musik(jenis,P.durasi),N=m.length,fx=new Float32Array(N),o=new Float32Array(N);if(P.gaya?.bunyi!='tidak')efekBunyi(P,fx);let g=1,mx=0;for(let i=0;i<N;i++){let v=0;if(P.vo){const x=i*SR/OUT,j=x|0;v=j+1<P.vo.length?P.vo[j]+(P.vo[j+1]-P.vo[j])*(x-j):0}const e=P.vo?P.env[i/OUT*30|0]||0:0;g+=((e>.12?.45:1)-g)*(e>.12?.002:.0001);const akhir=Math.min(1,(N-i)/(OUT*.3));o[i]=Math.tanh((v*1.15+m[i]*volMusik*g+fx[i]*.45)*akhir);mx=Math.max(mx,Math.abs(o[i]))}if(mx)for(let i=0;i<N;i++)o[i]*=.9/mx;P.spek=hitungSpektrum(o,OUT,P.durasi);return o}

// ---------- render MP4 ----------
async function renderMP4(P,suara,lapor,batal){
  if(!self.VideoEncoder||!self.AudioEncoder)throw Error('Browser ini belum bisa membuat MP4. Buka halaman ini di Chrome atau Edge versi terbaru.');
  let vc;for(const codec of ['avc1.640028','avc1.4d0028','avc1.42e028']){const c={codec,width:W,height:H,bitrate:self.batasLaju?.(P.durasi)||6e6,framerate:30,avc:{format:'avc'}};if((await VideoEncoder.isConfigSupported(c).catch(()=>({}))).supported){vc=c;break}}
  if(!vc)throw Error('Browser ini tidak punya encoder H.264. Coba Chrome atau Edge di komputer.');
  let ac,ak;for(const [codec,k] of [['mp4a.40.2','aac'],['opus','opus']]){const c={codec,sampleRate:OUT,numberOfChannels:1,bitrate:128e3};if((await AudioEncoder.isConfigSupported(c).catch(()=>({}))).supported){ac=c;ak=k;break}}
  if(!ac)throw Error('Browser ini tidak punya encoder suara.');
  const mux=new Mp4Muxer.Muxer({target:new Mp4Muxer.ArrayBufferTarget,video:{codec:'avc',width:W,height:H},audio:{codec:ak,numberOfChannels:1,sampleRate:OUT},fastStart:'in-memory',firstTimestampBehavior:'offset'});
  let gagal;const ve=new VideoEncoder({output:(c,m)=>mux.addVideoChunk(c,m),error:e=>gagal=e}),ae=new AudioEncoder({output:(c,m)=>mux.addAudioChunk(c,m),error:e=>gagal=e});ve.configure(vc);ae.configure(ac);
  try{for(let i=0;i<suara.length;i+=OUT/2){const d=suara.slice(i,i+OUT/2),a=new AudioData({format:'f32-planar',sampleRate:OUT,numberOfFrames:d.length,numberOfChannels:1,timestamp:Math.round(i/OUT*1e6),data:d});ae.encode(a);a.close()}
   const cv=new OffscreenCanvas(W,H),c=cv.getContext('2d',{alpha:false}),n=Math.floor(P.durasi*30);
   for(let f=0;f<n;f++){if(batal?.aborted)throw{code:'cancelled'};if(gagal)throw gagal;gambar(c,P,f/30);const v=new VideoFrame(cv,{timestamp:Math.round(f/30*1e6),duration:33333});ve.encode(v,{keyFrame:f%60==0});v.close();
    while(ve.encodeQueueSize>6)await new Promise(r=>setTimeout(r,4));if(f%5==0){lapor(f/n);await new Promise(r=>setTimeout(r))}}
   await ve.flush();await ae.flush();if(gagal)throw gagal;mux.finalize();lapor(1);return{blob:new Blob([mux.target.buffer],{type:'video/mp4'}),audio:ak}}
  finally{for(const e of [ve,ae])if(e.state!='closed')e.close()}}
