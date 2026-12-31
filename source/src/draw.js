import {RTL,NOSP,LABELS} from './data.js';
import {fxPre,fxPost} from './fx.js';
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),eo=x=>1-Math.pow(1-cl(x),3),eb=x=>{x=cl(x);const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const FB=',"Inter",system-ui,sans-serif';
export const fstr=(f,px,it)=>`${it?'italic ':''}${px}px "${f}"${FB}`;
export function rgba(h,a){if(h.length>7)return h;const n=parseInt(h.slice(1),16);return`rgba(${n>>16},${n>>8&255},${n&255},${a})`}
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,w|0);c.height=Math.max(1,h|0);return c};
function rr(c,x,y,w,h,r){r=Math.min(r,w/2,h/2);c.beginPath();c.roundRect(x,y,w,h,Math.max(0,r))}
// frosted backdrop: shrink the canvas in two steps, then draw it back clipped
let B1,B2;
function frost(c,path){const s=c.canvas;B1??=mk(1,1);B2??=mk(1,1);const f=Math.max(s.width,s.height);const w1=Math.max(8,s.width*160/f|0),h1=Math.max(8,s.height*160/f|0),w2=Math.max(4,w1/3.2|0),h2=Math.max(4,h1/3.2|0);
 B1.width=w1;B1.height=h1;B2.width=w2;B2.height=h2;const a=B1.getContext('2d'),b=B2.getContext('2d');a.imageSmoothingQuality='high';a.drawImage(s,0,0,w1,h1);b.drawImage(B1,0,0,w2,h2);a.drawImage(B2,0,0,w1,h1);
 c.save();path();c.clip();c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.shadowColor='transparent';c.imageSmoothingQuality='high';c.drawImage(B1,0,0,s.width,s.height);c.restore()}
// ---- caption pages
export function buildPages(words,o){const out=[];let pg=null,ln=null;const end=/[.!?。！？]["')\]]?$/;
 words.forEach((w,i)=>{const p=words[i-1];const nl=p&&(p.lb===true||(p.lb!==false&&ln.length>=o.wpl));
  if(!pg||w.t0-p.t1>.9||(end.test(p.text)&&p.lb!==false)||(nl&&pg.lines.length>=o.lines)){ln=[w];pg={lines:[ln],t0:w.t0,ws:[w]};out.push(pg)}
  else if(nl){ln=[w];pg.lines.push(ln);pg.ws.push(w)}else{ln.push(w);pg.ws.push(w)}});
 out.forEach((p,i)=>{const l=p.ws[p.ws.length-1];p.t1=Math.min(out[i+1]?out[i+1].t0:1e9,l.t1+.3)});return out}
const clean=(s,o)=>o.punct?s.replace(/^[¿¡"'“‘(]+|[.,!?;:"”)…。，！？、]+$/g,''):s;
// draws one caption page centred on cx,cy. returns its box
export function drawPage(c,pg,s,o){const{t,u,cx,cy,rot=0,maxW,lang='en'}=o;let px=s.size*(o.scale||1)*u;const rtl=RTL.has(lang),sep=NOSP.has(lang)?0:.27;
 const txt=w=>{let x=clean(w.text,o);return s.upper?x.toLocaleUpperCase():x};let L;
 const meas=()=>{L=pg.lines.map(ws=>{let x=0;const it=ws.map((w,i)=>{c.font=fstr(s.font,px,s.ital||w.i);if('letterSpacing'in c)c.letterSpacing=s.sp*px+'px';const ww=c.measureText(txt(w)).width;const r={w,x,ww};x+=ww+(sep+(s.hiMode=='box'?.1:/pop|grow/.test(s.hiMode)?.2:s.strokeW?.08:0))*px;return r});const W=x-(sep+(s.hiMode=='box'?.1:/pop|grow/.test(s.hiMode)?.2:s.strokeW?.08:0))*px;return{it,W}})};
 meas();let mw=Math.max(...L.map(l=>l.W));if(mw>maxW){px*=maxW/mw;meas();mw=Math.max(...L.map(l=>l.W))}
 const lh=px*s.lh*(s.bg=='line'||s.bg=='glassline'?1.18:1),H=lh*L.length;let al=1,sc=1,dy=0;const a=t-pg.t0;
 if(s.anim=='fade')al=eo(a/.2);if(s.anim=='pop'){al=cl(a/.08);sc=.7+.3*eb(a/.24)}if(s.anim=='up'){al=eo(a/.2);dy=(1-eo(a/.25))*px*.7}
 c.save();c.translate(cx,cy+dy);c.rotate(rot);c.scale(sc,sc);c.globalAlpha=al;c.textBaseline='alphabetic';c.textAlign='center';c.lineJoin='round';
 const pdx=px*.36,ly=i=>-H/2+lh*(i+.5);
 if(s.bg=='block'||s.bg=='glass'){const x=-mw/2-pdx,y=-H/2-px*.14,w=mw+pdx*2,h=H+px*.28,p=()=>rr(c,x,y,w,h,s.bgR*px*1.2);if(s.bg=='glass')frost(c,p);p();c.fillStyle=rgba(s.bgC,s.bgO);c.fill();if(s.bg=='glass'){c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=px*.025;c.stroke()}}
 if(s.bg=='line'||s.bg=='glassline')L.forEach((l,i)=>{const p=()=>rr(c,-l.W/2-pdx,ly(i)-px*.64,l.W+pdx*2,px*1.28,s.bgR*px*1.2);if(s.bg=='glassline')frost(c,p);p();c.fillStyle=rgba(s.bgC,s.bgO);c.fill()});
 const N=[];L.forEach((l,li)=>l.it.forEach((r,k)=>{const nx=pg.ws[pg.ws.indexOf(r.w)+1];const e=nx?nx.t0:pg.t1;const on=t>=r.w.t0&&t<e,said=t>=r.w.t0,q=t-r.w.t0;let m=s.hiMode,x=-l.W/2+(rtl?l.W-r.x-r.ww:r.x)+r.ww/2,col=li%2&&s.color2?s.color2:s.color,z=1,A=1;
  if(on&&/^(color|pop|box|line|bracket)$/.test(m))col=s.hi;if(m=='karaoke'&&said)col=s.hi;if(on&&(m=='pop'||m=='grow'))z=1+.14*eb(q/.16);if(m=='dim')A=said?1:.32;if(m=='reveal')A=said?1:0;if(m=='revealpop'){A=said?1:0;z=.5+.5*eb(q/.2)}
  if(r.w.c)col=r.w.c;N.push({r,x,y:ly(li),col,z,A,on,q})}));
 for(const n of N)if(n.on){const w=n.r.ww,h=px*1.2;if(s.hiMode=='box'){const g=.85+.15*eb(n.q/.14);c.fillStyle=s.hiBox;rr(c,n.x-w*g/2-px*.16,n.y-h*g/2,w*g+px*.32,h*g,px*.22);c.fill()}
  if(s.hiMode=='line'){c.fillStyle=s.hiBox;const g=eo(n.q/.18);rr(c,n.x-w/2,n.y+px*.44,w*g,px*.11,px);c.fill()}
  if(s.hiMode=='bracket'){const x=n.x-w/2-px*.16,X=n.x+w/2+px*.16,y=n.y-px*.56,Y=n.y+px*.56,k=px*.2;c.strokeStyle=s.hiBox;c.lineWidth=px*.05;c.beginPath();for(const[a,b,d,e]of[[x,y,1,1],[X,y,-1,1],[x,Y,1,-1],[X,Y,-1,-1]]){c.moveTo(a+d*k,b);c.lineTo(a,b);c.lineTo(a,b+e*k)}c.stroke()}}
 const each=f=>N.forEach(n=>{if(!n.A)return;c.save();c.translate(n.x,n.y);c.scale(n.z,n.z);c.globalAlpha=al*n.A;c.font=fstr(s.font,px,s.ital||n.r.w.i);if('letterSpacing'in c)c.letterSpacing=s.sp*px+'px';f(n,txt(n.r.w),px*.355);c.restore()});
 if(s.glow)each((n,x,b)=>{c.shadowColor=s.glowC;c.fillStyle=n.col;for(const k of[.55,.25]){c.shadowBlur=px*k*s.glow*1.6;c.fillText(x,0,b)}});
 if(s.sh)each((n,x,b)=>{c.shadowColor=rgba(s.shC,Math.min(1,s.sh+.2));c.shadowBlur=px*.22*s.sh;c.shadowOffsetY=px*.07*s.sh;c.fillStyle=n.col;if(s.strokeW){c.strokeStyle=s.stroke;c.lineWidth=px*s.strokeW*1.6;c.strokeText(x,0,b)}c.fillText(x,0,b)});
 if(s.strokeW)each((n,x,b)=>{c.strokeStyle=s.stroke;c.lineWidth=px*s.strokeW*1.6;c.strokeText(x,0,b)});
 each((n,x,b)=>{c.fillStyle=n.col;c.fillText(x,0,b);if(n.r.w.b){c.strokeStyle=n.col;c.lineWidth=px*.05;c.strokeText(x,0,b)}if(n.r.w.u)c.fillRect(-n.r.ww/2,b+px*.12,n.r.ww,px*.07)});
 c.restore();const hp=/none/.test(s.bg)?.1:.42;return{cx,cy,w:mw+px*hp*2,h:H+px*.2,rot}}
// ---- labels
function wrap(c,text,max){const out=[];for(const para of text.split('\n')){let l='';for(const w of para.split(' ')){const n=l?l+' '+w:w;if(l&&c.measureText(n).width>max){out.push(l);l=w}else l=n}out.push(l)}return out}
export function drawLabel(c,tx,o){const{t,u,cx,cy,maxW}=o;const L={...(LABELS.find(l=>l.id==tx.label)||LABELS[0]),...tx.ov};const px=L.size*(tx.scale||1)*u;
 let str=tx.text||' ';if(L.up)str=str.toUpperCase();c.save();c.font=fstr(L.font,px,L.ital);c.textBaseline='alphabetic';c.lineJoin='round';
 const lines=wrap(c,str,maxW),lh=px*1.22,tw=Math.max(...lines.map(l=>c.measureText(l).width),px*.4);const box=L.fill||L.glass||L.bd;
 const ic=L.icon?px*(L.head?1.5:1)+px*.4:0,hd=L.head?px*.85:0,qh=L.q&&!box?px*.7:0;let pl=box?px*L.px:L.ln=='side'?px*.45:L.ln?px*.3:px*.08,pv=box?px*L.py:L.ln?px*.22:0;
 const W=tw+pl*2+ic,H=lines.length*lh+pv*2+hd+qh;
 let A=1,dx=0,dy=0,sc=1,ro=0,chars=1e9;const i=t-tx.t0,left=tx.t1-t,D=.45,an=tx.anim||'none';
 if(an!='none'){const q=i/D,out=cl(left/.25);A=an=='pulse'||an=='wiggle'||an=='float'?1:out;const U=300*u;
  if(an=='fade')A*=eo(q);if(an=='pop'){A*=cl(q*4);sc=Math.max(.01,.4+.6*eb(q))}if(an=='up'){A*=eo(q);dy=(1-eo(q))*U*.5}if(an=='down'){A*=eo(q);dy=-(1-eo(q))*U*.5}if(an=='left'){A*=eo(q);dx=(1-eo(q))*U}if(an=='right'){A*=eo(q);dx=-(1-eo(q))*U}if(an=='zoom'){A*=eo(q);sc=1+(1-eo(q))*.9}
  if(an=='type')chars=Math.floor(i*22);if(an=='bounce'){const p=cl(i/.8);dy=-Math.abs(Math.cos(p*Math.PI*2.5))*(1-p)**2*U*.6;A*=cl(q*4)}if(an=='spin'){A*=eo(q);ro=-(1-eo(q))*2.4;sc=.3+.7*eo(q)}
  if(an=='pulse')sc=1+.05*Math.sin(i*5);if(an=='wiggle')ro=.05*Math.sin(i*9);if(an=='float')dy=Math.sin(i*2.4)*px*.18}
 c.translate(cx+dx,cy+dy);c.rotate((tx.rot||0)+ro);c.scale(sc,sc);c.globalAlpha=A;
 const x=-W/2,y=-H/2,r=(L.r||0)*px;const path=(g=0)=>rr(c,x-g,y-g,W+2*g,H+2*g,r+g);
 if(L.skew)c.transform(1,0,L.skew,1,0,0);
 if(L.off){c.fillStyle=L.off;rr(c,x+px*.16,y+px*.16,W,H,r);c.fill()}
 if(L.glow&&box){c.save();c.shadowColor=L.glow;c.shadowBlur=px*.6;c.strokeStyle=L.glow;c.lineWidth=px*.05;path();c.stroke();c.stroke();c.restore()}
 if(L.glass){if(A>.05)frost(c,()=>path());path();c.fillStyle=rgba(L.tint||'#ffffff',L.glass);c.fill();if(!L.bd&&!L.glow){c.strokeStyle='rgba(255,255,255,.4)';c.lineWidth=px*.025;c.stroke()}}
 if(L.fill){const f=tx.ov?.boxC?[tx.ov.boxC]:L.fill;let g=f[0];if(f[1]){g=c.createLinearGradient(x,0,-x,0);g.addColorStop(0,f[0]);g.addColorStop(1,f[1])}c.fillStyle=g;path();c.fill();
  if(L.tail){const k=px*.42,b=y+H,s=L.tail,ex=s>0?x+W:x;c.beginPath();c.moveTo(ex-s*k*1.3,b-px*.02);c.quadraticCurveTo(ex-s*k*.2,b+px*.02,ex+s*k*.35,b+px*.06);c.quadraticCurveTo(ex-s*k*.05,b-k*.5,ex,b-k*1.3);c.closePath();c.fill()}}
 if(L.bd){c.strokeStyle=L.bd[0];c.lineWidth=px*L.bw;path();c.stroke();if(L.dbl){path(px*.14);c.stroke()}}
 if(L.cg)for(const[a,b]of[[x,y],[-x,y],[x,-y],[-x,-y]]){const g=c.createRadialGradient(a,b,0,a,b,px*.55);g.addColorStop(0,'#fff');g.addColorStop(.2,'rgba(255,255,255,.6)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(a-px*.55,b-px*.55,px*1.1,px*1.1)}
 const lc=tx.ov?.boxC||L.lc;if(L.ln){c.fillStyle=lc;c.strokeStyle=lc;c.lineWidth=px*.08;const Y=-y,X=-x;if(L.ln=='under')c.fillRect(x,Y-px*.1,W,px*.12);if(L.ln=='side')c.fillRect(x,y,px*.12,H);if(L.ln=='tb'){c.fillRect(x,y-px*.06,W,px*.07);c.fillRect(x,Y,W,px*.07)}if(L.ln=='br'){const k=px*.3;c.beginPath();c.moveTo(x+k,y);c.lineTo(x,y);c.lineTo(x,Y);c.lineTo(x+k,Y);c.moveTo(X-k,y);c.lineTo(X,y);c.lineTo(X,Y);c.lineTo(X-k,Y);c.stroke()}if(L.ln=='hl')lines.forEach((l,i)=>{const w=c.measureText(l).width+px*.4;c.fillRect(-w/2,y+pv+i*lh+lh*.42,w,lh*.46)})}
 if(L.q){c.save();c.fillStyle=lc;c.font=fstr('Playfair Display',px*2.4);c.textAlign=box?'left':'center';c.fillText('“',box?x+px*.25:0,y+(box?px*1.75:px*1.55));c.restore();c.font=fstr(L.font,px,L.ital)}
 if(L.icon){const k=px*(L.head?1.5:1),ix=x+pl+k/2,iy=0;c.save();c.lineWidth=px*.1;if(L.icon=='msg'){c.fillStyle='#2f8bff';rr(c,ix-k/2,iy-k/2,k,k,k*.24);c.fill();c.fillStyle='#fff';c.beginPath();c.ellipse(ix,iy-k*.03,k*.3,k*.24,0,0,7);c.fill();c.beginPath();c.moveTo(ix-k*.2,iy+k*.08);c.lineTo(ix-k*.24,iy+k*.3);c.lineTo(ix,iy+k*.15);c.fill()}
  if(L.icon=='search'){c.strokeStyle=L.color;c.beginPath();c.arc(ix-k*.08,iy-k*.08,k*.28,0,7);c.moveTo(ix+k*.14,iy+k*.14);c.lineTo(ix+k*.38,iy+k*.38);c.stroke()}if(L.icon=='dot'){c.fillStyle='#ff4d3d';c.beginPath();c.arc(ix,iy,k*.22,0,7);c.fill()}if(L.icon=='check'){c.fillStyle='#2f7bff';c.beginPath();c.arc(ix,iy,k*.44,0,7);c.fill();c.strokeStyle='#fff';c.beginPath();c.moveTo(ix-k*.2,iy);c.lineTo(ix-k*.04,iy+k*.16);c.lineTo(ix+k*.2,iy-k*.14);c.stroke()}c.restore()}
 if(L.head){c.save();c.font=fstr('Inter',px*.62);c.fillStyle='#6b7280';c.textAlign='left';c.fillText(L.head,x+pl+ic,y+pv+px*.55);c.restore()}
 c.fillStyle=L.color;c.textAlign='left';let n=0;const cxT=x+pl+ic+tw/2;
 lines.forEach((l,k)=>{const lw=c.measureText(l).width,X=L.al=='left'||tx.ov?.al=='left'?x+pl+ic:cxT-lw/2,Y=y+pv+hd+qh+k*lh+lh*.5+px*.355;const s=l.slice(0,Math.max(0,chars-n));n+=l.length;if(!s)return;
  if(L.hard){c.fillStyle=L.hard;c.fillText(s,X+px*.08,Y+px*.08);c.fillStyle=L.color}
  if(L.glow&&!box){c.save();c.shadowColor=L.glow;for(const b of[.8,.4]){c.shadowBlur=px*b;c.fillText(s,X,Y)}c.restore()}
  if(L.sh){c.save();c.shadowColor=`rgba(0,0,0,${L.sh})`;c.shadowBlur=px*.2;c.shadowOffsetY=px*.05;c.fillText(s,X,Y);c.restore()}
  if(L.strokeW){c.strokeStyle=L.stroke;c.lineWidth=px*L.strokeW*1.6;c.strokeText(s,X,Y)}c.fillText(s,X,Y)});
 c.restore();return{cx,cy,w:W+px*.2,h:H+px*.2,rot:tx.rot||0}}
// ---- full frame. src={draw(ctx,x,y,w,h),w,h}
let S1;
export function drawFrame(c,W,H,P,t,src,pages,bgImg){const u=Math.min(W,H)/1080,cv=P.canvas,hits={texts:{},fx:{}};const FL=P.fx||[];c.save();c.imageSmoothingQuality='high';
 c.fillStyle=cv.bg=='color'?cv.color:'#000';c.fillRect(0,0,W,H);
 const place=(iw,ih,m,z=1)=>{const k=(m=='fit'?Math.min:Math.max)(W/iw,H/ih)*z;return[iw*k,ih*k]};
 if(cv.bg=='image'&&bgImg){const[w,h]=place(bgImg.width,bgImg.height,cv.imgFit);c.drawImage(bgImg,(W-w)/2,(H-h)/2,w,h)}
 const[vw,vh]=place(src.w,src.h,cv.fit,cv.zoom),vx=(W-vw)/2+cv.px*W,vy=(H-vh)/2+cv.py*H;
 if(cv.bg=='blur'&&(vx>.5||vy>.5||vx+vw<W-.5||vy+vh<H-.5)){S1??=mk(1,1);const k=48/Math.max(W,H);S1.width=Math.max(4,W*k);S1.height=Math.max(4,H*k);const x=S1.getContext('2d');x.imageSmoothingQuality='high';const[bw,bh]=place(src.w,src.h,'fill',1.15);src.draw(x,(W-bw)/2*k,(H-bh)/2*k,bw*k,bh*k);c.drawImage(S1,0,0,W,H);c.fillStyle='rgba(0,0,0,.3)';c.fillRect(0,0,W,H)}
 src.draw(c,vx,vy,vw,vh);
 fxPre(c,W,H,FL,t);
 const s=P.shadow;if(s.type!='none'){const a=s.amt,z=s.size;const lin=(y0,y1)=>{const g=c.createLinearGradient(0,y0,0,y1);g.addColorStop(0,rgba(s.color,a));g.addColorStop(.5,rgba(s.color,a*.45));g.addColorStop(1,rgba(s.color,0));c.fillStyle=g;c.fillRect(0,Math.min(y0,y1),W,Math.abs(y1-y0))};
  if(s.type=='bottom'||s.type=='both')lin(H,H*(1-z));if(s.type=='top'||s.type=='both')lin(0,H*z);if(s.type=='full'){c.fillStyle=rgba(s.color,a*.8);c.fillRect(0,0,W,H)}
  if(s.type=='edges'){c.save();c.scale(W,H);const g=c.createRadialGradient(.5,.5,.72*(1-z),.5,.5,.78);g.addColorStop(0,rgba(s.color,0));g.addColorStop(1,rgba(s.color,a));c.fillStyle=g;c.fillRect(0,0,1,1);c.restore()}}
 fxPost(c,W,H,FL,t,hits.fx);
 for(const x of P.texts)if(!x.hide&&t>=x.t0&&t<x.t1)hits.texts[x.id]=drawLabel(c,x,{t,u,cx:x.x*W,cy:x.y*H,maxW:W*.84});
 if(P.cap.show){const pg=pages.find(p=>t>=p.t0&&t<p.t1);if(pg)hits.cap=drawPage(c,pg,P.cap.style,{t,u,cx:P.cap.x*W,cy:P.cap.y*H,scale:P.cap.scale,rot:P.cap.rot,maxW:W*.9,lang:P.useTr?P.trLang:P.lang,punct:P.cap.punct})}
 c.restore();return hits}
