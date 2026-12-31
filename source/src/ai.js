// Speech recognition + translation run in a background worker on this computer.
const CDN='https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1';
const SRC=`let pipeline;const LIB=import('${CDN}').then(m=>{m.env.allowLocalModels=false;pipeline=m.pipeline});LIB.catch(()=>{});const P={};const files={};
const prog=x=>{if(x.status==='progress'&&x.total){files[x.file]=[x.loaded,x.total];let a=0,b=0;for(const k in files){a+=files[k][0];b+=files[k][1]}postMessage({k:'dl',a,b})}};
async function asr(m){if(P[m])return P[m];let gpu=false;try{gpu=!!(!/iPhone|iPad|iPod/.test(navigator.userAgent)&&self.navigator.gpu&&await navigator.gpu.requestAdapter())}catch(e){}
 const cpu=()=>pipeline('automatic-speech-recognition',m,{device:'wasm',dtype:'q8',progress_callback:prog});
 if(gpu){try{const p=await pipeline('automatic-speech-recognition',m,{device:'webgpu',dtype:{encoder_model:'fp32',decoder_model_merged:'q4'},progress_callback:prog});await p(new Float32Array(16000),{language:'en'});P[m]=p;return p}catch(e){console.warn('GPU unavailable, using CPU',e)}}
 return P[m]=await cpu()}
onmessage=async e=>{const d=e.data;try{await LIB;
 if(d.k==='asr'){const p=await asr(d.model);for(let i=0;i<d.parts.length;i++){postMessage({k:'run',i,n:d.parts.length});const q=d.parts[i];const r=await p(q.a,{language:d.lang,task:'transcribe',return_timestamps:'word'});postMessage({k:'part',t:q.t,d:q.a.length/16000,chunks:r.chunks||[]})}postMessage({k:'done'})}
 if(d.k==='tr'){let p;for(const m of d.models){try{p=P[m.id]||(P[m.id]=await pipeline('translation',m.id,{dtype:'q8',device:'wasm',progress_callback:prog}));p.o=m.o;break}catch(err){console.warn(m.id,err)}}
  if(!p)throw new Error('No translation model could be downloaded for this language pair.');const out=[];for(let i=0;i<d.lines.length;i++){postMessage({k:'run',i,n:d.lines.length});const r=await p(d.lines[i],p.o||{});out.push(r[0].translation_text)}postMessage({k:'done',out})}
}catch(err){postMessage({k:'err',m:String(err&&err.message||err)})}}`;
const NL='en:eng_Latn es:spa_Latn tl:tgl_Latn fr:fra_Latn de:deu_Latn it:ita_Latn pt:por_Latn nl:nld_Latn zh:zho_Hans ja:jpn_Jpan ko:kor_Hang vi:vie_Latn id:ind_Latn ms:zsm_Latn th:tha_Thai hi:hin_Deva ur:urd_Arab bn:ben_Beng ta:tam_Taml te:tel_Telu ar:arb_Arab fa:pes_Arab he:heb_Hebr tr:tur_Latn ru:rus_Cyrl uk:ukr_Cyrl pl:pol_Latn cs:ces_Latn sk:slk_Latn ro:ron_Latn hu:hun_Latn el:ell_Grek bg:bul_Cyrl hr:hrv_Latn sr:srp_Cyrl sv:swe_Latn no:nob_Latn da:dan_Latn fi:fin_Latn ca:cat_Latn sw:swh_Latn'.split(' ').reduce((o,x)=>{const[a,b]=x.split(':');o[a]=b;return o},{});
let W;
function job(msg,on,xfer){return new Promise((res,rej)=>{if(!W){W=new Worker(URL.createObjectURL(new Blob([SRC],{type:'text/javascript'})))}
 W.onerror=e=>{e.preventDefault?.();W.terminate();W=null;rej(new Error(navigator.onLine?'The caption engine could not be downloaded. Check that cdn.jsdelivr.net and huggingface.co are not blocked.':'You are offline. The first run needs internet to download the caption engine.'))};
 W.onmessage=e=>{const d=e.data;if(d.k=='err'){if(/import|module/i.test(d.m)){W.terminate();W=null}rej(new Error(/fetch|network|load/i.test(d.m)?'The caption engine could not be downloaded. Check your internet and try again. ('+d.m+')':d.m))}else if(d.k=='done')res(d.out);else on(d)};W.postMessage(msg,xfer||[])})}
export function stopAI(){W?.terminate();W=null}
export async function mono16(buf){const n=Math.ceil(buf.duration*16000);const o=new OfflineAudioContext(1,Math.max(1,n),16000);const s=o.createBufferSource();s.buffer=buf;s.connect(o.destination);s.start();return(await o.startRendering()).getChannelData(0)}
const rms=(a,i,n)=>{let s=0;const e=Math.min(a.length,i+n);for(let k=i;k<e;k++)s+=a[k]*a[k];return Math.sqrt(s/Math.max(1,e-i))};
// cut into <=28s parts at the quietest spot so words never get chopped
export function split(a){const R=16000,out=[];let i=0;while(i<a.length){let e=Math.min(a.length,i+28*R);if(e<a.length){let best=1e9,bi=e;for(let k=i+18*R;k<i+28*R;k+=800){const v=rms(a,k,3200);if(v<best){best=v;bi=k+1600}}e=bi}let loud=0;for(let k=i;k<e;k+=8000)loud=Math.max(loud,rms(a,k,8000));if(loud>.002)out.push({a:a.slice(i,e),t:i/R});i=e}return out}
export async function transcribe(buf,{lang,model},on){const a=await mono16(buf),parts=split(a);if(!parts.length)return[];const words=[];
 await job({k:'asr',parts,lang,model:'onnx-community/whisper-'+model+'_timestamped'},d=>{if(d.k=='part')words.push(...toWords(d.chunks,d.t,d.d));else on(d)},parts.map(p=>p.a.buffer));return words}
export function toWords(ch,off,dur){const out=[];ch.forEach((c,i)=>{const s=c.text.trim();if(!s||/^[\[(].*[\])]$/.test(s))return;let a=c.timestamp[0]??out.at(-1)?.t1-off??0,b=c.timestamp[1]??ch[i+1]?.timestamp[0]??a+.4;a=Math.min(a,dur);b=Math.min(Math.max(b,a+.08),dur+.1);if(/^[.,!?;:…。，！？]+$/.test(s)&&out.length){out.at(-1).text+=s;return}out.push({text:s,t0:off+a,t1:off+b})});
 for(let i=1;i<out.length;i++){const p=out[i-1],w=out[i];if(w.t0<p.t0)w.t0=p.t0+.05;if(p.t1>w.t0)p.t1=Math.max(p.t0+.04,w.t0);if(w.t0<p.t1)w.t0=p.t1;if(w.t1<w.t0+.06)w.t1=w.t0+.06}return out}
// translation: the browser's own translator first, downloadable model second
const HAS=new Set('en-zh fr-en es-en zh-en de-en ru-en ar-en ko-en nl-en it-en pl-en en-fr en-es cs-en en-it fi-en en-ru sv-en it-fr da-en tr-en id-en ja-en fr-de hi-en en-nl en-ar th-en vi-en en-da nl-fr en-fi en-vi it-es ro-fr ru-es ru-fr ru-uk uk-en uk-ru en-ro en-sv en-uk es-de es-fr es-it es-ru fr-es fr-ro fr-ru hu-en de-es de-fr en-de en-hi en-hu en-id en-cs'.split(' '));
export function prepTranslator(a,b){if(!('Translator'in self))return null;return(async()=>{try{const o={sourceLanguage:a=='tl'?'fil':a,targetLanguage:b=='tl'?'fil':b};if(await Translator.availability(o)=='unavailable')return null;return await Translator.create(o)}catch{return null}})()}
export async function translate(lines,a,b,on,pre){const tr=await(pre||prepTranslator(a,b));if(tr){const out=[];for(let i=0;i<lines.length;i++){on({k:'run',i,n:lines.length});out.push(await tr.translate(lines[i]))}return out}
 const models=[];if(HAS.has(a+'-'+b))models.push({id:`Xenova/opus-mt-${a}-${b}`});models.push({id:'Xenova/nllb-200-distilled-600M',o:{src_lang:NL[a],tgt_lang:NL[b]}});return job({k:'tr',lines,models},on)}
