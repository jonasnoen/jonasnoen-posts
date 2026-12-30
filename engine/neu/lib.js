const W=1080,H=1920;const cv=document.createElement('canvas');cv.width=W;cv.height=H;document.body.appendChild(cv);let c=cv.getContext('2d');
let WD=[],IM={};window.CUES=[];
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lp=(a,b,k)=>a+(b-a)*k;
const eo=x=>1-Math.pow(1-cl(x),3),eio=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},ei=x=>Math.pow(cl(x),3);
const bk=x=>{x=cl(x);const s=1.7;return 1+(s+1)*Math.pow(x-1,3)+s*Math.pow(x-1,2)};
const pr=(t,a,d)=>cl((t-a)/d);const S=i=>WD[i].start,EN=i=>WD[i].end;
const rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
function rr(x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r)}
function box(x,y,w,h,r,fill,st,lw=2){rr(x,y,w,h,r);if(fill){c.fillStyle=fill;c.fill()}if(st){c.strokeStyle=st;c.lineWidth=lw;c.stroke()}}
function sh(col,b,oy=0,f){c.save();c.shadowColor=col;c.shadowBlur=b;c.shadowOffsetY=oy;f();c.restore()}
function tx(s,x,y,font,fill,al='left',ls=0){c.font=font;c.fillStyle=fill;c.textAlign=al;c.textBaseline='alphabetic';c.letterSpacing=ls+'px';c.fillText(s,x,y);c.letterSpacing='0px'}
function mw(s,font,ls=0){c.font=font;c.letterSpacing=ls+'px';const w=c.measureText(s).width;c.letterSpacing='0px';return w}
// Gruppe um Mittelpunkt skalieren/drehen/einblenden
function at(x,y,o,f){const {s=1,r=0,a=1,sx=1}=o;if(a<=.004||s<=.004)return;c.save();c.translate(x,y);c.rotate(r);c.scale(s*sx,s);c.globalAlpha*=cl(a);f();c.restore()}
function im(n,x,y,h,o={}){const i=IM[n];if(!i)return;const w=i.width*h/i.height;at(x,y,o,()=>c.drawImage(i,-w/2,-h/2,w,h))}
function radial(x,y,r,col,a){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col+Math.round(cl(a)*255).toString(16).padStart(2,'0'));g.addColorStop(1,col+'00');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)}
function tick(x,y,s,col,k=1,lw=8){c.save();c.strokeStyle=col;c.lineWidth=lw;c.lineCap='round';c.lineJoin='round';c.beginPath();const p=[[-.5,.02],[-.14,.36],[.52,-.36]];const L=[.5,1];c.moveTo(x+p[0][0]*s,y+p[0][1]*s);const k1=cl(k/.4),k2=cl((k-.4)/.6);c.lineTo(x+lp(p[0][0],p[1][0],k1)*s,y+lp(p[0][1],p[1][1],k1)*s);if(k2>0)c.lineTo(x+lp(p[1][0],p[2][0],k2)*s,y+lp(p[1][1],p[2][1],k2)*s);c.stroke();c.restore()}
function lock(x,y,s,col){c.save();c.strokeStyle=col;c.lineWidth=s*.13;c.beginPath();c.arc(x,y-s*.12,s*.24,Math.PI,0);c.lineTo(x+s*.24,y+s*.05);c.moveTo(x-s*.24,y-s*.12);c.lineTo(x-s*.24,y+s*.05);c.stroke();box(x-s*.36,y,s*.72,s*.55,s*.1,col);c.restore()}
function play(x,y,s,col){c.fillStyle=col;c.beginPath();c.moveTo(x-s*.38,y-s*.5);c.lineTo(x+s*.52,y);c.lineTo(x-s*.38,y+s*.5);c.closePath();c.fill()}
function cur(x,y,s,fill='#fff',st='#111'){c.save();c.translate(x,y);c.scale(s,s);c.beginPath();[[0,0],[0,44],[11,34],[18,51],[26,47],[19,31],[34,31]].forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.fillStyle=fill;c.strokeStyle=st;c.lineWidth=3;c.lineJoin='round';c.stroke();c.fill();c.restore()}
const env=t=>{const E=window.ENV||[];return E[Math.min(E.length-1,Math.max(0,Math.round(t*30)))]||0};
// Memoji-Mund nach Stimme, mit kleiner Haltezeit (kein Flackern)
const talk=t=>{const f=Math.floor(t*30/3)*3/30;return Math.max(env(f),env(f+1/30))>.34};
function memo(p,x,y,h,t,o={}){const n=p+(talk(t)?'_talk':'');im(n,x,y,h,o)}
const cue=(name,t,vol=1)=>CUES.push({name,t:Math.max(0,t),vol});
