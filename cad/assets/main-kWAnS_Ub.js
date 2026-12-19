const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./finalexam-CIBZTaJ7.js","./fromswasm-BSej4yAv.js","./finalcheck-BJr8X_1q.js","./finalpractice-C2l6n-lr.js"])))=>i.map(i=>d[i]);
import{g as We,j as ns,k as Ge,l as $,m as ne,n as Z,o as ge,p as ce,q as st,r as ke,t as _,v as Xe,x as Oe,y as is,z as Me,B as Ze,C as Y,D as ue,E as He,T as Ee,G as bt,H as he,I as de,J as xt,K as nt,L as Ue,N as vt,O as os,P as as,Q as It,R as rs,S as ls,U as it,V as ot,W as cs,X as hs,Y as Te,Z as ze,_ as mt,$ as Ve,a0 as ds,a1 as fs,a2 as at,a3 as us,a4 as w,a5 as Ie,a6 as et,a7 as ps,a8 as ms,a9 as gs,aa as ys,ab as bs,ac as At,ad as As,ae as Ce,af as ks,ag as Ss,ah as xs,ai as vs,aj as Is,ak as Qe,al as Fs,am as Ft,an as Ts,ao as Ds,ap as Tt,aq as ws,M as Es,w as Ps,s as Ms,ar as Cs,as as rt,a as lt,at as Ns,au as Os,av as Zt,aw as Bs,u as Dt,i as wt,b as Et,f as Pt,ax as Mt,ay as Vs,az as $s,aA as Rs,aB as Ls,aC as Ct,aD as Gs,e as Nt,d as js,A as zs,c as Ws,aE as ct,aF as Xs,aG as Ot}from"./fromswasm-BSej4yAv.js";const Be=c=>Math.round(c*1e4)/1e4+0,gt=.001,Hs=20;function Us(c,e){if(!c||!c.edges||!c.edges.length)return[];const t=We(e);if(!t)return[];const{o:s,u:n,v:i,n:o}=t,a=c.edges,l=new Map,u=f=>{const m=[a[f]-s[0],a[f+1]-s[1],a[f+2]-s[2]];return[m[0]*n[0]+m[1]*n[1]+m[2]*n[2],m[0]*i[0]+m[1]*i[1]+m[2]*i[2],m[0]*o[0]+m[1]*o[1]+m[2]*o[2]]};for(let f=0;f<a.length;f+=6){const m=u(f),g=u(f+3);if(Math.abs(m[2]-g[2])>gt)continue;const y=Math.round(m[2]/gt);l.has(y)||l.set(y,[]),l.get(y).push([m[0],m[1],g[0],g[1]])}const r=[...l.keys()].sort((f,m)=>Math.abs(f)-Math.abs(m)).slice(0,40),d=[];for(const f of r)for(const m of Js(l.get(f)))m.kind==="medge"&&f!==0||d.push(f===0?m:{...m,off:!0});d.push(...Ks(c,t));for(const f of d)f.x=Be(f.x),f.y=Be(f.y),f.line&&(f.line=f.line.map(Be));const h=(f,m)=>Math.round(f*1e4)+","+Math.round(m*1e4),p=new Set;return d.filter(f=>{const m=f.kind+h(f.x,f.y)+(f.kind==="medge"?":"+f.line.join(","):f.kind==="mcircle"?":"+f.r+":"+(f.arc?f.arc.join(","):""):"");return p.has(m)?!1:(p.add(m),!0)})}function Ks(c,e){const{o:t,u:s,v:n,n:i}=e,o=[];for(const a of c.medges||[]){if(a.kind!=="circle"&&a.kind!=="arc"||!a.c||!a.n||!(a.r>0))continue;const l=a.n[0]*i[0]+a.n[1]*i[1]+a.n[2]*i[2];if(Math.abs(Math.abs(l)-1)>1e-4)continue;const u=p=>{const f=[p[0]-t[0],p[1]-t[1],p[2]-t[2]];return[f[0]*s[0]+f[1]*s[1]+f[2]*s[2],f[0]*n[0]+f[1]*n[1]+f[2]*n[2],f[0]*i[0]+f[1]*i[1]+f[2]*i[2]]},r=u(a.c);if(Math.abs(r[2])>gt)continue;const d=Be(a.r);let h=null;if(a.kind==="arc"){const p=u(a.a),f=u(a.b),m=(a.sweep||0)*Math.PI/180,g=l>0?p:f;h=[Math.atan2(g[1]-r[1],g[0]-r[0]),m]}o.push({x:r[0],y:r[1],kind:"mcircle",c:[Be(r[0]),Be(r[1])],r:d,arc:h})}return o}function ht(c,e){if(!c)return!0;const t=Math.PI*2;return((e-c[0])%t+t)%t<=c[1]+1e-6}function Js(c){const e=(r,d)=>Math.round(r*1e4)+","+Math.round(d*1e4),t=new Map,s=(r,d)=>{const h=e(r,d);let p=t.get(h);return p||t.set(h,p={k:h,x:r,y:d,nb:[]}),p};for(const[r,d,h,p]of c){const f=s(r,d),m=s(h,p);f===m||f.nb.includes(m)||(f.nb.push(m),m.nb.push(f))}if(!t.size)return[];const n=r=>{if(r.nb.length!==2)return!0;const[d,h]=r.nb,p=[r.x-d.x,r.y-d.y],f=[h.x-r.x,h.y-r.y],m=Math.hypot(...p),g=Math.hypot(...f),y=(p[0]*f[0]+p[1]*f[1])/(m*g||1),k=Math.acos(Math.max(-1,Math.min(1,y)));return k<.5*Math.PI/180?!1:k>Hs*Math.PI/180?!0:Math.max(m,g)/Math.min(m,g)>3};for(const r of t.values())r.corner=n(r);const i=[];for(const r of t.values())r.corner&&i.push({x:r.x,y:r.y,kind:"mvertex"});const o=new Set,a=(r,d)=>r.k<d.k?r.k+"|"+d.k:d.k+"|"+r.k,l=(r,d)=>{const h=[r];let p=r,f=d;for(o.add(a(p,f));h.push(f),!(f.corner||f===r);){const m=f.nb.find(g=>g!==p&&!o.has(a(f,g)));if(!m)break;o.add(a(f,m)),p=f,f=m}return h},u=r=>{const d=r[0],h=r[r.length-1];if(!(d===h)){const P=Math.hypot(h.x-d.x,h.y-d.y);if(P>1e-6&&r.every(E=>Math.abs((h.x-d.x)*(E.y-d.y)-(h.y-d.y)*(E.x-d.x))/P<.001)){i.push({x:(d.x+h.x)/2,y:(d.y+h.y)/2,kind:"mmid"}),i.push({x:(d.x+h.x)/2,y:(d.y+h.y)/2,kind:"medge",line:[d.x,d.y,h.x,h.y]});return}}if(r.length<4)return;const f=r[0],m=r[Math.floor(r.length/3)],g=r[Math.floor(2*r.length/3)],y=2*(f.x*(m.y-g.y)+m.x*(g.y-f.y)+g.x*(f.y-m.y));if(Math.abs(y)<1e-9)return;const k=f.x*f.x+f.y*f.y,I=m.x*m.x+m.y*m.y,S=g.x*g.x+g.y*g.y,b=(k*(m.y-g.y)+I*(g.y-f.y)+S*(f.y-m.y))/y,T=(k*(g.x-m.x)+I*(f.x-g.x)+S*(m.x-f.x))/y,F=Math.hypot(f.x-b,f.y-T);r.every(P=>Math.abs(Math.hypot(P.x-b,P.y-T)-F)<Math.max(.02,F*.02))&&i.push({x:b,y:T,kind:"mcenter"})};for(const r of t.values())if(r.corner)for(const d of r.nb)o.has(a(r,d))||u(l(r,d));for(const r of t.values())for(const d of r.nb)o.has(a(r,d))||u(l(r,d));return i}const qs=6,$e=12,Ke=Math.tan(3*Math.PI/180),_s=["line","centerline","cornerRect","centerRect","circle","centerArc","tangentArc","arc3pt","slot","polygon","point"],Re=["offset","mirrorEnt"],Le=c=>[-c[1],c[0]],Ys=new Set(["collinear"]);class Zs{constructor(e){this.app=e,this.forConstruction=!1,this.lineOrient="sketched",this.lastTool=null,this.filletR=5,this.polySides=6,this.polyInscribed=!0,this.offsetD=5,this.offsetRev=!1,this.reset()}reset(){this.tool=null,this.st={},this.preview=[],this.infer=null,this.cursorText=null,this.hover=null,this.box=null,this.drag=null,this.lastSnap=null}get sk(){return this.app.sk}setTool(e){e!==this.tool&&(this.forConstruction=!1),this.tool=e,this.st={},this.preview=[],this.infer=null,this.cursorText=null,this.box=null,this.lastSnap=null,e&&e!=="addRel"&&e!=="displayRel"&&(this.lastTool=e),e&&(_s.includes(e)||e==="trim"||e==="dim"||e==="sketchFillet")&&(this.app.sel=[]),Re.includes(e)&&(this.app.sel=this.app.sel.filter(t=>t.k==="ent")),this.app.ui.update(),this.updateSelPreview(),this.app.render()}escape(){const e=this.st&&Object.keys(this.st).length>0;if(this.tool&&e){this.st={},this.preview=[],this.cursorText=null,this.app.sel=[],this.app.render(),this.app.ui.update();return}if(this.tool)return this.setTool(null);this.app.sel=[],this.app.ui.update(),this.app.render()}pick(e,t,s={}){const{pts:n=!0,ents:i=!0,dims:o=!0,rels:a=!0,exclude:l=null}=s;let u=null,r=1/0;for(const d of this.app.overlay.hits){if(l&&l.has(d.id))continue;let h;if(d.k==="pt"){if(!n||(h=Math.hypot(d.x-e,d.y-t),h>$e))continue;h-=4}else if(d.k==="ent"){if(!i||(h=ns(e,t,d.pts),h>6))continue}else if(d.k==="dim"||d.k==="rel"){if(d.k==="dim"&&!o||d.k==="rel"&&!a||e<d.x0||e>d.x1||t<d.y0||t>d.y1)continue;h=-6}else continue;h<r&&(r=h,u=d)}return u}snap(e,t,s){const n=this.snapRaw(e,t,s);return this.lastSnap=n,n}snapRaw(e,t,s){const n=this.sk,i=this.snapExclude||null,o=this.pick(e,t,{dims:!1,rels:!1,exclude:i});if(o&&o.k==="pt"){const h=n.points[o.id];return{x:h.x,y:h.y,kind:o.id==="O"?"origin":"point",id:o.id}}let a=null,l=$e;for(const h of Object.values(n.entities)){if(h.type!=="line"||i&&i.has(h.id))continue;const p=n.points[h.p1],f=n.points[h.p2],m=(p.x+f.x)/2,g=(p.y+f.y)/2,y=this.app.overlay.S(n,m,g),k=Math.hypot(y[0]-e,y[1]-t);k<l&&(l=k,a={x:m,y:g,kind:"mid",id:h.id})}let u=null,r=$e;for(const h of this.modelTargets()){if(h.kind==="medge"||h.kind==="mcircle")continue;const p=this.app.overlay.S(n,h.x,h.y),f=Math.hypot(p[0]-e,p[1]-t);f<r&&(r=f,u=h)}if(a&&(!u||l<=r+3))return a;if(u)return{x:u.x,y:u.y,kind:u.kind};if(o&&o.k==="ent"){const h=Ge(n,n.entities[o.id]),p=[s.x,s.y];if(h.type==="line"){const m=$(h.b,h.a),g=ne(h.a,Z(m,ge($(p,h.a),m)/ge(m,m)));return{x:g[0],y:g[1],kind:"online",id:o.id}}const f=ne(h.c,Z(ce($(p,h.c)),h.r));return{x:f[0],y:f[1],kind:"oncircle",id:o.id}}const d=this.modelEdgeAt(e,t,s);return d||this.align({x:s.x,y:s.y,kind:null})}unitsPerPx(){const e=this.sk,t=this.app.overlay.S(e,0,0),s=this.app.overlay.S(e,1,0);return 1/(Math.hypot(s[0]-t[0],s[1]-t[1])||1)}align(e){const t=this.sk,s=qs*this.unitsPerPx();let n=null,i=null,o=s,a=s;const l=this.st&&this.st.start&&this.st.start.id;for(const r of Object.values(t.points)){if(r.id===l)continue;const d=Math.abs(r.x-e.x),h=Math.abs(r.y-e.y);d<o&&h>s&&(o=d,n=r),h<a&&d>s&&(a=h,i=r)}if(!n&&!i)return e;const u={...e,guides:[]};return n&&(u.x=n.x,u.guides.push([n.x,n.y])),i&&(u.y=i.y,u.guides.push([i.x,i.y])),u}hvAttach(e,t){const s=this.sk,n=$e*this.unitsPerPx(),i=t.type==="horizontal";let o=null,a=n;for(const u of Object.values(s.entities)){if(u.type!=="line")continue;const r=s.points[u.p1],d=s.points[u.p2],h=i?d.y-r.y:d.x-r.x;if(Math.abs(h)<1e-9)continue;const p=((i?e.y:e.x)-(i?r.y:r.x))/h;if(p<-1e-6||p>1+1e-6)continue;const f={x:r.x+(d.x-r.x)*p,y:r.y+(d.y-r.y)*p},m=Math.hypot(f.x-t.b.x,f.y-t.b.y);if(m>=a||Math.hypot(f.x-e.x,f.y-e.y)<1e-6)continue;a=m;const g=Math.hypot(d.x-r.x,d.y-r.y),y=4*this.unitsPerPx();p*g<y?o={x:r.x,y:r.y,kind:"point",id:r.id}:(1-p)*g<y?o={x:d.x,y:d.y,kind:"point",id:d.id}:Math.abs(p-.5)*g<y?o={x:(r.x+d.x)/2,y:(r.y+d.y)/2,kind:"mid",id:u.id}:o={...f,kind:"online",id:u.id}}const l=(u,r,d,h)=>{const p=i?e.y-u[1]:e.x-u[0];if(Math.abs(p)>r)return;const f=Math.sqrt(r*r-p*p);for(const m of[1,-1]){const g=i?{x:u[0]+m*f,y:e.y}:{x:e.x,y:u[1]+m*f};if(!d(Math.atan2(g.y-u[1],g.x-u[0])))continue;const y=Math.hypot(g.x-t.b.x,g.y-t.b.y);y>=a||Math.hypot(g.x-e.x,g.y-e.y)<1e-6||(a=y,o=h(g))}};for(const u of Object.values(s.entities)){if(u.type!=="circle"&&u.type!=="arc")continue;const r=Ge(s,u),d=r.type==="circle"?()=>!0:h=>st(h-r.a0)<=r.sw+1e-6;l(r.c,r.r,d,h=>({...h,kind:"oncircle",id:u.id}))}for(const u of this.modelTargets()){if(u.kind==="mcircle"){l(u.c,u.r,S=>ht(u.arc,S),S=>({...S,kind:"mcircle",c:u.c.slice(),r:u.r,arc:u.arc&&u.arc.slice()}));continue}if(u.kind!=="medge")continue;const[r,d,h,p]=u.line,f=i?p-d:h-r;if(Math.abs(f)<1e-9)continue;const m=((i?e.y:e.x)-(i?d:r))/f;if(m<-1e-6||m>1+1e-6)continue;const g={x:r+(h-r)*m,y:d+(p-d)*m},y=Math.hypot(g.x-t.b.x,g.y-t.b.y);if(y>=a||Math.hypot(g.x-e.x,g.y-e.y)<1e-6)continue;a=y;const k=Math.hypot(h-r,p-d),I=4*this.unitsPerPx();m*k<I?o={x:r,y:d,kind:"mvertex"}:(1-m)*k<I?o={x:h,y:p,kind:"mvertex"}:Math.abs(m-.5)*k<I?o={x:(r+h)/2,y:(d+p)/2,kind:"mmid"}:o={...g,kind:"medge",line:u.line.slice()}}return o}modelEdgeAt(e,t,s){const n=this.sk;let i=null,o=6;for(const a of this.modelTargets()){if(a.kind==="mcircle"){const k=[s.x-a.c[0],s.y-a.c[1]];if(!(ke(k)>1e-9))continue;const I=Math.atan2(k[1],k[0]);if(!ht(a.arc,I))continue;const S=[a.c[0]+a.r*Math.cos(I),a.c[1]+a.r*Math.sin(I)],b=this.app.overlay.S(n,S[0],S[1]),T=Math.hypot(b[0]-e,b[1]-t);T<o&&(o=T,i={x:S[0],y:S[1],kind:"mcircle",c:a.c.slice(),r:a.r,arc:a.arc&&a.arc.slice()});continue}if(a.kind!=="medge")continue;const[l,u,r,d]=a.line,h=[r-l,d-u],p=ge(h,h);if(!(p>0))continue;const f=ge([s.x-l,s.y-u],h)/p;if(f<0||f>1)continue;const m=[l+h[0]*f,u+h[1]*f],g=this.app.overlay.S(n,m[0],m[1]),y=Math.hypot(g[0]-e,g[1]-t);y<o&&(o=y,i={x:m[0],y:m[1],kind:"medge",line:a.line.slice()})}return i}modelTargets(){const e=this.app,t=e.part&&e.part.mesh,s=this.sk;return!t||!s?[]:((!this._mt||this._mt.mesh!==t||this._mt.sk!==s.id)&&(this._mt={mesh:t,sk:s.id,list:Us(t,s)}),this._mt.list)}isEndpoint(e){const t=this.sk.points[e];if(!t||t.origin)return!1;if(t.sp)return!0;for(const s of Object.values(this.sk.entities))if(s.type==="line"&&(s.p1===e||s.p2===e)||s.type==="arc"&&(s.s===e||s.e===e))return!0;return!1}snapRels(e,t){return t.kind==="origin"||t.kind==="point"?[{type:"coincident",refs:[e,t.id]}]:t.kind==="mid"?[{type:"midpoint",refs:[e,t.id]}]:t.kind==="online"?[{type:"pointOnLine",refs:[e,t.id]}]:t.kind==="oncircle"?[{type:"pointOnCircle",refs:[e,t.id]}]:t.kind==="medge"?[{type:"onModel",refs:[e],what:"medge",line:t.line.slice(),fixv:{[e+".x"]:t.x,[e+".y"]:t.y}}]:t.kind==="mcircle"?[{type:"onModel",refs:[e],what:"mcircle",c:t.c.slice(),r:t.r,fixv:{[e+".x"]:t.x,[e+".y"]:t.y}}]:t.kind==="mvertex"||t.kind==="mmid"||t.kind==="mcenter"?[{type:"onModel",refs:[e],fixv:{[e+".x"]:t.x,[e+".y"]:t.y},what:t.kind}]:[]}resolvePoint(e){if(e.kind==="point"&&this.isEndpoint(e.id))return{id:e.id,rels:[]};const t=_(this.sk,e.x,e.y);return{id:t,rels:this.snapRels(t,e)}}tryAdd(e){const t=this.sk;e.id||(e.id=Xe(e.dim?"d":"k"));const s=Oe(t).rank,n=JSON.stringify(t);t.constraints.push(e);const i=is(e,t).length;if(!Me(t))return Ze(t,JSON.parse(n)),"conflict";const o=Oe(t).rank-s,a=Ys.has(e.type)&&o>0;return o<i&&!a?(Ze(t,JSON.parse(n)),"redundant"):"ok"}addAuto(e){for(const t of e)this.tryAdd({...t})==="redundant"&&t.type==="midpoint"&&this.tryAdd({type:"pointOnLine",refs:t.refs.slice()})}isConstruction(){return this.tool==="centerline"||this.forConstruction}down(e,t,s,n){switch(this.tool){case"line":case"centerline":return s&&this.lineDown(e,t,s);case"cornerRect":case"centerRect":return s&&this.rectDown(e,t,s);case"circle":return s&&this.circleDown(e,t,s);case"centerArc":return s&&this.arcDown(e,t,s);case"tangentArc":return s&&this.tanArcDown(e,t,s);case"arc3pt":return s&&this.arc3Down(e,t,s);case"slot":return s&&this.slotDown(e,t,s);case"polygon":return s&&this.polyDown(e,t,s);case"sketchFillet":return s&&this.filletDown(e,t,s);case"point":return s&&this.pointDown(e,t,s);case"dim":return s&&this.dimDown(e,t,s);case"trim":return s&&this.trimDown(e,t,s);default:return this.selDown(e,t,s,n)}}move(e,t,s){switch(this.infer=null,this.lastSnap=null,this.tool){case"line":case"centerline":s&&this.lineMove(e,t,s);break;case"cornerRect":case"centerRect":s&&this.rectMove(e,t,s);break;case"circle":s&&this.circleMove(e,t,s);break;case"centerArc":s&&this.arcMove(e,t,s);break;case"tangentArc":s&&this.tanArcMove(e,t,s);break;case"arc3pt":s&&this.arc3Move(e,t,s);break;case"slot":s&&this.slotMove(e,t,s);break;case"polygon":s&&this.polyMove(e,t,s);break;case"sketchFillet":this.hover=this.pick(e,t,{dims:!1,rels:!1});break;case"point":s&&(this.infer=this.snap(e,t,s).kind);break;case"dim":s&&this.dimMove(e,t,s);break;case"trim":this.hover=this.pick(e,t,{pts:!1,dims:!1,rels:!1});break;default:this.selMove(e,t,s);return}this.app.render()}up(e,t,s){switch(this.tool){case"line":case"centerline":return s&&this.lineUp(e,t,s);case"cornerRect":case"centerRect":case"circle":return s&&this.dragUp(e,t,s);case"dim":case"trim":case"point":case"centerArc":case"tangentArc":case"arc3pt":case"slot":case"polygon":case"sketchFillet":return;default:return this.selUp(e,t,s)}}dbl(e,t){if(this.tool==="line"||this.tool==="centerline")return this.endChain();if(!this.tool||this.tool==="addRel"||this.tool==="displayRel"){const s=this.pick(e,t,{pts:!1,ents:!1,rels:!1});s&&s.k==="dim"&&this.app.ui.openModify(s.id)}}inferHV(e,t){if(t.kind==="medge"||t.kind==="mcircle")return this.inferHVEdge(e,t);const s={...t},n=s.x-e.x,i=s.y-e.y;return this.lineOrient==="horizontal"?(t.kind||(s.y=e.y),{type:"horizontal",b:s}):this.lineOrient==="vertical"?(t.kind||(s.x=e.x),{type:"vertical",b:s}):t.kind?{type:null,b:s}:Math.abs(n)>1e-9&&Math.abs(i)<=Math.abs(n)*Ke?(s.y=e.y,{type:"horizontal",b:s}):Math.abs(i)>1e-9&&Math.abs(n)<=Math.abs(i)*Ke?(s.x=e.x,{type:"vertical",b:s}):{type:null,b:s}}inferHVEdge(e,t){const s=t.x-e.x,n=t.y-e.y,i=l=>{const u=l==="vertical";if(t.kind==="mcircle"){const y=u?e.x-t.c[0]:e.y-t.c[1];if(Math.abs(y)>t.r)return null;const k=Math.sqrt(t.r*t.r-y*y),S=(u?t.y-t.c[1]:t.x-t.c[0])>=0?k:-k,b=u?e.x:t.c[0]+S,T=u?t.c[1]+S:e.y;return ht(t.arc,Math.atan2(T-t.c[1],b-t.c[0]))?{type:l,b:{...t,x:b,y:T}}:null}const[r,d,h,p]=t.line,f=h-r,m=p-d,g=u?Math.abs(f)>1e-9?(e.x-r)/f:NaN:Math.abs(m)>1e-9?(e.y-d)/m:NaN;return g>=0&&g<=1?{type:l,b:{...t,x:r+f*g,y:d+m*g}}:null};let o=this.lineOrient==="horizontal"||this.lineOrient==="vertical"?this.lineOrient:null;!o&&Math.abs(s)>1e-9&&Math.abs(n)<=Math.abs(s)*Ke&&(o="horizontal"),!o&&Math.abs(n)>1e-9&&Math.abs(s)<=Math.abs(n)*Ke&&(o="vertical");const a=o&&i(o);return a||(this.lineOrient==="horizontal"||this.lineOrient==="vertical"?{type:this.lineOrient,b:{...t}}:{type:null,b:{...t}})}lineMove(e,t,s){const n=this.st,i=this.snap(e,t,s);if(this.infer=i.kind,!n.start){this.preview=[],this.cursorText=null;return}const o=this.inferHV(n.start,i);if((i.kind==="medge"||i.kind==="mcircle")&&(this.lastSnap=o.b),o.type&&!i.kind){const a=this.hvAttach(n.start,o);a&&(o.b=a,this.lastSnap=a)}this.preview=[{kind:"line",a:[n.start.x,n.start.y],b:[o.b.x,o.b.y],construction:this.isConstruction()}],o.type&&!o.b.kind?this.infer=o.type:o.b.kind&&(this.infer=o.b.kind),this.cursorText="L = "+Y(Math.hypot(o.b.x-n.start.x,o.b.y-n.start.y))}lineDown(e,t,s){const n=this.st,i=this.snap(e,t,s);if(!n.start){n.start=i,n.down=[e,t];return}this.commitLine(i)}lineUp(e,t,s){const n=this.st;if(!n.down)return;const i=Math.hypot(e-n.down[0],t-n.down[1]);n.down=null,i>6&&!n.p0&&(this.commitLine(this.snap(e,t,s)),this.endChain())}commitLine(e){const t=this.st,s=this.sk,n=t.start,i=this.inferHV(n,e);i.type&&!e.kind&&(i.b=this.hvAttach(n,i)||i.b);const o=i.b,a=this.app.overlay.S(s,n.x,n.y),l=this.app.overlay.S(s,o.x,o.y);if(Math.hypot(a[0]-l[0],a[1]-l[1])<4){t.p0&&this.endChain();return}this.app.pushUndo();const u=t.p0?{id:t.p0,rels:[]}:this.resolvePoint(n),r=this.resolvePoint(o);if(u.id===r.id)return;const d=ue(s,u.id,r.id,this.isConstruction()),h=[...u.rels,...r.rels];if(i.type&&h.push({type:i.type,refs:[d]}),this.addAuto(h),t.chainStart||(t.chainStart=u.id),r.id===t.chainStart)this.endChain();else{t.p0=r.id;const p=s.points[r.id];t.start={x:p.x,y:p.y,kind:"point",id:r.id}}this.app.afterChange()}endChain(){this.st={},this.preview=[],this.cursorText=null,this.app.render()}rectCorners(e,t){if(this.tool==="centerRect"){const s=2*e.x-t.x,n=2*e.y-t.y;return[[s,n],[t.x,n],[t.x,t.y],[s,t.y]]}return[[e.x,e.y],[t.x,e.y],[t.x,t.y],[e.x,t.y]]}rectMove(e,t,s){const n=this.snap(e,t,s);if(this.infer=n.kind,!this.st.a)return;const i=this.rectCorners(this.st.a,n),o=this.isConstruction();this.preview=[0,1,2,3].map(a=>({kind:"line",a:i[a],b:i[(a+1)%4],construction:o})),this.tool==="centerRect"&&this.preview.push({kind:"line",a:i[0],b:i[2],guide:!0},{kind:"line",a:i[1],b:i[3],guide:!0}),this.cursorText=Y(Math.abs(i[2][0]-i[0][0]))+" × "+Y(Math.abs(i[2][1]-i[0][1]))}rectDown(e,t,s){const n=this.snap(e,t,s);if(!this.st.a){this.st.a=n,this.st.down=[e,t];return}this.commitRect(n)}dragUp(e,t,s){const n=this.st;if(!n.down)return;const i=Math.hypot(e-n.down[0],t-n.down[1]);if(n.down=null,i<=6)return;const o=this.snap(e,t,s);this.tool==="circle"?this.commitCircle(o):this.commitRect(o)}commitRect(e){const t=this.sk,s=this.st.a,n=this.rectCorners(s,e);if(Math.abs(n[2][0]-n[0][0])<1e-6||Math.abs(n[2][1]-n[0][1])<1e-6)return;this.app.pushUndo();const i=this.isConstruction(),o=this.tool==="centerRect",a=[],l=[];if(o){const d=this.resolvePoint(e);l[2]=d.id,a.push(...d.rels),l[0]=_(t,...n[0]),l[1]=_(t,...n[1]),l[3]=_(t,...n[3])}else{const d=this.resolvePoint(s),h=this.resolvePoint(e);l[0]=d.id,l[2]=h.id,a.push(...d.rels,...h.rels),l[1]=_(t,...n[1]),l[3]=_(t,...n[3])}const u=[0,1,2,3].map(d=>ue(t,l[d],l[(d+1)%4],i)),r=[{type:"horizontal",refs:[u[0]]},{type:"vertical",refs:[u[1]]},{type:"horizontal",refs:[u[2]]},{type:"vertical",refs:[u[3]]}];if(o){const d=ue(t,l[0],l[2],!0),h=ue(t,l[1],l[3],!0),p=this.resolvePoint(s);a.push({type:"midpoint",refs:[p.id,d]},{type:"midpoint",refs:[p.id,h]},...p.rels)}this.addAuto([...r,...a]),this.st={},this.preview=[],this.cursorText=null,this.app.afterChange()}circleMove(e,t,s){const n=this.snap(e,t,s);if(this.infer=n.kind,!this.st.c)return;const i=Math.hypot(n.x-this.st.c.x,n.y-this.st.c.y);this.preview=[{kind:"circle",c:[this.st.c.x,this.st.c.y],r:i}],this.cursorText="R = "+Y(i)}circleDown(e,t,s){const n=this.snap(e,t,s);if(!this.st.c){this.st.c=n,this.st.down=[e,t];return}this.commitCircle(n)}commitCircle(e){const t=this.sk,s=this.st.c,n=Math.hypot(e.x-s.x,e.y-s.y);if(n*(this.app.vp.h/(2*this.app.vp.halfH))<3)return;this.app.pushUndo();const i=this.resolvePoint(s),o=He(t,i.id,n,this.isConstruction()),a=[...i.rels];(e.kind==="point"||e.kind==="origin")&&a.push({type:"pointOnCircle",refs:[e.id,o]}),e.kind==="mvertex"&&a.push({type:"onModel",refs:[o],what:"cthru",at:[e.x,e.y]}),this.addAuto(a),this.st={},this.preview=[],this.cursorText=null,this.app.afterChange()}arcMove(e,t,s){const n=this.st,i=this.snap(e,t,s);if(this.infer=i.kind,!n.c)return;if(!n.s){this.preview=[{kind:"line",a:[n.c.x,n.c.y],b:[i.x,i.y],guide:!0}],this.cursorText="R = "+Y(Math.hypot(i.x-n.c.x,i.y-n.c.y));return}const o=Math.atan2(s.y-n.c.y,s.x-n.c.x);let a=o-n.prevAng;for(;a>Math.PI;)a-=Ee;for(;a<-Math.PI;)a+=Ee;n.sweep=Math.max(-Ee+.001,Math.min(Ee-.001,n.sweep+a)),n.prevAng=o,this.preview=[{kind:"arc",c:[n.c.x,n.c.y],r:n.r,a0:n.a0,sw:n.sweep,construction:this.isConstruction()}],this.cursorText="A = "+bt(Math.abs(n.sweep)*180/Math.PI)+"°  R = "+Y(n.r)}arcDown(e,t,s){const n=this.st,i=this.snap(e,t,s);if(!n.c){n.c=i;return}if(!n.s){if(n.r=Math.hypot(i.x-n.c.x,i.y-n.c.y),n.r<1e-6)return;n.s=i,n.a0=Math.atan2(i.y-n.c.y,i.x-n.c.x),n.prevAng=n.a0,n.sweep=0;return}this.commitArc(i)}commitArc(e){const t=this.st,s=this.sk;if(Math.abs(t.sweep)<.001)return;this.app.pushUndo();const n=t.a0+t.sweep,i=e.kind?e:{x:t.c.x+t.r*Math.cos(n),y:t.c.y+t.r*Math.sin(n),kind:null},o=this.resolvePoint(t.c),a=this.resolvePoint(t.s),l=this.resolvePoint(i),[u,r]=t.sweep>0?[a.id,l.id]:[l.id,a.id];he(s,o.id,u,r,t.r,this.isConstruction()),this.addAuto([...o.rels,...a.rels,...l.rels]),this.st={},this.preview=[],this.cursorText=null,this.app.afterChange()}arcPreview(e,t,s,n,i){const o=Math.atan2(t[1]-e[1],t[0]-e[0]),a=Math.atan2(s[1]-e[1],s[0]-e[0]),l=n?st(a-o):-st(o-a);return{kind:"arc",c:e,r:i,a0:o,sw:l,construction:this.isConstruction()}}tangentRel(e,t){const s=this.sk,n=s.entities[e],i=s.entities[t],o=l=>[s.points[l].x,s.points[l].y];if(n.type==="line"){const l=o(n.p1);return{type:"tangent",refs:[e,t],sign:Math.sign(de($(o(n.p2),l),$(o(i.c),l)))||1}}const a=ke($(o(n.c),o(i.c)));return{type:"tangent",refs:[e,t],sign:Math.abs(a-(n.r+i.r))<=Math.abs(a-Math.abs(n.r-i.r))?1:-1}}finishShape(){this.st={},this.preview=[],this.cursorText=null,this.app.afterChange()}leaveDir(e,t){const s=this.sk,n=o=>[s.points[o].x,s.points[o].y];if(e.type==="line"){const o=e.p1===t?e.p2:e.p1;return ce($(n(t),n(o)))}const i=ce($(n(t),n(e.c)));return t===e.e?Le(i):Z(Le(i),-1)}tanStart(e,t){const s=this.pick(e,t,{ents:!1,dims:!1,rels:!1});if(!s||s.k!=="pt")return null;const n=Object.values(this.sk.entities).find(o=>o.type==="line"&&(o.p1===s.id||o.p2===s.id)||o.type==="arc"&&(o.s===s.id||o.e===s.id));if(!n)return null;const i=this.sk.points[s.id];return{id:s.id,ent:n.id,P:[i.x,i.y],t:this.leaveDir(n,s.id)}}tanArcGeom(e,t){const s=Le(e.t),n=$(t,e.P),i=ge(n,s);if(Math.abs(i)<1e-9||ke(n)<1e-9)return null;const o=ge(n,n)/(2*i);return{c:ne(e.P,Z(s,o)),r:Math.abs(o),ccw:o>0}}tanArcMove(e,t,s){const n=this.st,i=this.snap(e,t,s);if(this.infer=i.kind,!n.start){this.preview=[];return}const o=this.tanArcGeom(n.start,[i.x,i.y]);if(!o){this.preview=[{kind:"line",a:n.start.P,b:[i.x,i.y],construction:this.isConstruction()}];return}this.preview=[this.arcPreview(o.c,n.start.P,[i.x,i.y],o.ccw,o.r)],this.cursorText="R = "+Y(o.r)}tanArcDown(e,t,s){const n=this.st;if(!n.start){const p=this.tanStart(e,t);if(!p)return this.app.ui.message("Start a tangent arc at the end point of a line or arc.");n.start=p;return}const i=this.snap(e,t,s),o=this.tanArcGeom(n.start,[i.x,i.y]);if(!o)return;const a=this.sk;this.app.pushUndo();const l=this.resolvePoint(i);if(l.id===n.start.id)return;const u=_(a,o.c[0],o.c[1]),r=o.ccw?he(a,u,n.start.id,l.id,o.r,this.isConstruction()):he(a,u,l.id,n.start.id,o.r,this.isConstruction());this.addAuto([this.tangentRel(n.start.ent,r),...l.rels]);const d=a.points[l.id],h=a.entities[r];n.start={id:l.id,ent:r,P:[d.x,d.y],t:this.leaveDir(h,l.id)},this.preview=[],this.app.afterChange()}arc3Move(e,t,s){const n=this.st,i=this.snap(e,t,s);if(this.infer=i.kind,!n.a)return;if(!n.b){this.preview=[{kind:"line",a:[n.a.x,n.a.y],b:[i.x,i.y],guide:!0}];return}const o=[n.a.x,n.a.y],a=[n.b.x,n.b.y],l=xt(o,[i.x,i.y],a);if(!l){this.preview=[{kind:"line",a:o,b:a,construction:this.isConstruction()}];return}const u=de($([i.x,i.y],o),$(a,o))>0;this.preview=[this.arcPreview(l.c,o,a,u,l.r)],this.cursorText="R = "+Y(l.r)}arc3Down(e,t,s){const n=this.st,i=this.snap(e,t,s);if(!n.a)return void(n.a=i);if(!n.b){if(Math.hypot(i.x-n.a.x,i.y-n.a.y)<1e-6)return;n.b=i;return}const o=[n.a.x,n.a.y],a=[n.b.x,n.b.y],l=xt(o,[i.x,i.y],a);if(!l)return;const u=this.sk;this.app.pushUndo();const r=this.resolvePoint(n.a),d=this.resolvePoint(n.b),h=_(u,l.c[0],l.c[1]);de($([i.x,i.y],o),$(a,o))>0?he(u,h,r.id,d.id,l.r,this.isConstruction()):he(u,h,d.id,r.id,l.r,this.isConstruction()),this.addAuto([...r.rels,...d.rels]),this.finishShape()}slotMove(e,t,s){const n=this.st;let i=this.snap(e,t,s);if(this.infer=i.kind,!n.c1)return;if(!n.c2){const l=this.inferHV(n.c1,i);l.type&&!i.kind&&(this.infer=l.type),i=l.b,this.preview=[{kind:"line",a:[n.c1.x,n.c1.y],b:[i.x,i.y],guide:!0}],this.cursorText="L = "+Y(Math.hypot(i.x-n.c1.x,i.y-n.c1.y));return}const o=this.slotGeom([s.x,s.y]);if(!o)return;const a=this.isConstruction();this.preview=[{kind:"line",a:o.C1,b:o.C2,guide:!0},{kind:"line",a:o.P1,b:o.P2,construction:a},{kind:"line",a:o.P3,b:o.P4,construction:a},this.arcPreview(o.C2,o.P3,o.P2,!0,o.w),this.arcPreview(o.C1,o.P1,o.P4,!0,o.w)],this.cursorText="W = "+Y(2*o.w)}slotGeom(e){const t=this.st,s=[t.c1.x,t.c1.y],n=[t.c2.x,t.c2.y],i=ce($(n,s)),o=Le(i),a=Math.abs(ge($(e,s),o));return a<1e-6?null:{C1:s,C2:n,w:a,P1:ne(s,Z(o,a)),P2:ne(n,Z(o,a)),P3:$(n,Z(o,a)),P4:$(s,Z(o,a))}}slotDown(e,t,s){const n=this.st,i=this.snap(e,t,s);if(!n.c1)return void(n.c1=i);if(!n.c2){const k=this.inferHV(n.c1,i);if(Math.hypot(k.b.x-n.c1.x,k.b.y-n.c1.y)<1e-6)return;n.c2=k.b,n.hv=k.type;return}const o=this.slotGeom([s.x,s.y]);if(!o)return;const a=this.sk;this.app.pushUndo();const l=this.isConstruction(),u=this.resolvePoint(n.c1),r=this.resolvePoint(n.c2),d=ue(a,u.id,r.id,!0),h=[o.P1,o.P2,o.P3,o.P4].map(k=>_(a,k[0],k[1])),p=ue(a,h[0],h[1],l),f=ue(a,h[2],h[3],l),m=he(a,r.id,h[2],h[1],o.w,l),g=he(a,u.id,h[0],h[3],o.w,l),y=[this.tangentRel(p,g),this.tangentRel(p,m),this.tangentRel(f,g),this.tangentRel(f,m),{type:"equal",refs:[g,m]},...u.rels,...r.rels];n.hv&&y.unshift({type:n.hv,refs:[d]}),this.addAuto(y),this.finishShape()}polyVerts(e,t){const s=Math.max(3,Math.min(40,Math.round(this.polySides)||6)),n=Math.hypot(t.x-e.x,t.y-e.y),i=Math.atan2(t.y-e.y,t.x-e.x),o=[];for(let a=0;a<s;a++)o.push([e.x+n*Math.cos(i+a*Ee/s),e.y+n*Math.sin(i+a*Ee/s)]);return{pts:o,R:n,N:s,rc:this.polyInscribed?n*Math.cos(Math.PI/s):n}}polyMove(e,t,s){const n=this.snap(e,t,s);if(this.infer=n.kind,!this.st.c)return;const i=this.polyVerts(this.st.c,n);if(i.R<1e-6)return;const o=this.isConstruction();this.preview=i.pts.map((a,l)=>({kind:"line",a,b:i.pts[(l+1)%i.N],construction:o})),this.preview.push({kind:"circle",c:[this.st.c.x,this.st.c.y],r:i.rc,guide:!0}),this.cursorText=(this.polyInscribed?"Inscribed Ø ":"Circumscribed Ø ")+Y(2*i.rc)}polyDown(e,t,s){const n=this.st,i=this.snap(e,t,s);if(!n.c)return void(n.c=i);const o=this.polyVerts(n.c,i);if(o.R*(this.app.vp.h/(2*this.app.vp.halfH))<3)return;const a=this.sk;this.app.pushUndo();const l=this.isConstruction(),u=this.resolvePoint(n.c),r=He(a,u.id,o.rc,!0),d=o.pts.map(f=>_(a,f[0],f[1])),h=d.map((f,m)=>ue(a,f,d[(m+1)%o.N],l)),p=[...u.rels];this.polyInscribed?h.forEach(f=>p.push(this.tangentRel(f,r))):d.forEach(f=>p.push({type:"pointOnCircle",refs:[f,r]}));for(let f=1;f<o.N;f++)p.push({type:"equal",refs:[h[0],h[f]]});this.addAuto(p),this.finishShape()}filletDown(e,t,s){const n=this.sk,i=this.pick(e,t,{dims:!1,rels:!1});if(!i)return;let o=null;if(i.k==="pt")o=i.id;else if(i.k==="ent"&&n.entities[i.id].type==="line"){const l=n.entities[i.id],u=r=>Math.hypot(n.points[r].x-s.x,n.points[r].y-s.y);o=u(l.p1)<u(l.p2)?l.p1:l.p2}if(!o)return;const a=this.filletCorner(o,this.filletR);a&&this.app.ui.message(a)}filletCorner(e,t){const s=this.sk,n=Object.values(s.entities).filter(E=>E.type==="line"&&(E.p1===e||E.p2===e));if(n.length!==2)return"Click a corner where exactly two lines meet.";if(!(t>0))return"Enter a fillet radius greater than 0.";const i=E=>[s.points[E].x,s.points[E].y],o=i(e),[a,l]=n,u=a.p1===e?a.p2:a.p1,r=l.p1===e?l.p2:l.p1,d=ce($(i(u),o)),h=ce($(i(r),o)),p=Math.acos(Math.max(-1,Math.min(1,ge(d,h))));if(p<.001||p>Math.PI-.001)return"These lines do not form a corner that can be filleted.";const f=t/Math.tan(p/2);if(f>=ke($(i(u),o))-1e-9||f>=ke($(i(r),o))-1e-9)return"The fillet radius is too large for these lines. Enter a smaller radius.";this.app.pushUndo();const m=ne(o,Z(d,f)),g=ne(o,Z(h,f)),y=ne(o,Z(ce(ne(d,h)),t/Math.sin(p/2))),k=_(s,m[0],m[1]),I=_(s,g[0],g[1]);a.p1===e?a.p1=k:a.p2=k,l.p1===e?l.p1=I:l.p2=I;const S=_(s,y[0],y[1]),T=de($(m,y),$(g,y))>0?he(s,S,k,I,t,a.construction):he(s,S,I,k,t,a.construction),F=!s.points[e].origin;F&&(s.points[e].sp=!0);const P=[this.tangentRel(a.id,T),this.tangentRel(l.id,T)];F?P.push({type:"pointOnLine",refs:[e,a.id]},{type:"pointOnLine",refs:[e,l.id]}):P.push({type:"pointOnLine",refs:["O",a.id]},{type:"pointOnLine",refs:["O",l.id]}),this.addAuto(P);const O={type:"dRadius",refs:[T],dim:!0,value:t,id:Xe("d"),name:nt(s)};return Ue(O,s,{x:y[0]+(y[0]-o[0])*.6+t,y:y[1]+(y[1]-o[1])*.6+t}),this.tryAdd(O),vt(s),this.app.afterChange(),null}offsetPlan(){const e=this.sk,t=this.app.sel.map(h=>e.entities[h.id]).filter(h=>h&&(h.type==="line"||h.type==="arc"||h.type==="circle"));if(!t.length)return null;const s=h=>[e.points[h].x,e.points[h].y],n=h=>h.type==="line"?[h.p1,h.p2]:[h.s,h.e],i=t.filter(h=>h.type!=="circle"),o={};for(const h of i)for(const p of n(h))(o[p]=o[p]||[]).push(h);const a=new Set,l=[],u=(h,p)=>{const f=[];let m=h,g=p;for(;m&&!a.has(m.id);){a.add(m.id);const[y,k]=n(m),I=y===g,S=I?k:y;f.push({e:m,fwd:I,from:g,to:S}),g=S,m=(o[g]||[]).find(b=>!a.has(b.id))}return f};for(const h of i){if(a.has(h.id))continue;let p=h,f=n(h)[0];const m=i.find(k=>!a.has(k.id)&&n(k).some(I=>(o[I]||[]).length===1));m&&(p=m,f=n(m).find(k=>o[k].length===1));const g=u(p,f),y=g.length>1&&g[g.length-1].to===g[0].from;l.push({list:g,closed:y})}const r=this.offsetD,d={chains:[],circles:[]};for(const h of l){let p=0;for(const b of h.list){const T=Qs(e,b.e,b.fwd);for(let F=0;F<T.length-1;F++)p+=de(T[F],T[F+1])}let f=h.closed&&p>0?-1:1;this.offsetRev&&(f=-f);const m=h.list.map(b=>{const T=b.e;if(T.type==="line"){const P=s(b.from),O=s(b.to),E=Le(ce($(O,P)));return{it:b,type:"line",a:ne(P,Z(E,f*r)),b:ne(O,Z(E,f*r))}}const F=b.fwd?T.r-f*r:T.r+f*r;return{it:b,type:"arc",c:s(T.c),r:F,ccw:b.fwd}});if(m.some(b=>b.type==="arc"&&b.r<=1e-6))return{error:"The offset distance is larger than the radius of an arc. Enter a smaller distance or reverse the direction."};const g=m.length,y=[],k=[],I=(b,T)=>{if(b.type==="line")return T?b.a:b.b;const F=s(T?b.it.from:b.it.to);return ne(b.c,Z(ce($(F,b.c)),b.r))},S=b=>b.type==="line"?{type:"line",a:b.a,b:b.b}:{type:"circle",c:b.c,r:b.r};for(let b=0;b<g&&!(b===g-1&&!h.closed);b++){const F=m[b],P=m[(b+1)%g],O=I(F,!1),E=I(P,!0);if(ke($(O,E))<1e-7){y[b]=O,k[b]=!0;continue}const C=Z(ne(O,E),.5),A=os(S(F),S(P)).sort((x,v)=>ke($(x,C))-ke($(v,C)))[0];y[b]=A||C}d.chains.push({pieces:m,joint:y,tan:k,closed:h.closed,sigma:f,endPt:I})}for(const h of t.filter(p=>p.type==="circle")){const p=h.r+(this.offsetRev?-r:r);if(p<=1e-6)return{error:"The offset distance is larger than the circle radius. Enter a smaller distance or reverse the direction."};d.circles.push({e:h,r:p,c:s(h.c)})}return d}updateSelPreview(){if(!(!Re.includes(this.tool)||!this.sk)){if(this.preview=[],this.tool==="offset"){const e=this.offsetPlan();if(!e||e.error)return;for(const t of e.chains)t.pieces.forEach((s,n)=>{const i=n===0&&!t.closed?t.endPt(s,!0):t.joint[(n-1+t.pieces.length)%t.pieces.length],o=n===t.pieces.length-1&&!t.closed?t.endPt(s,!1):t.joint[n];s.type==="line"?this.preview.push({kind:"line",a:i,b:o}):this.preview.push(this.arcPreview(s.c,i,o,s.ccw,s.r))});for(const t of e.circles)this.preview.push({kind:"circle",c:t.c,r:t.r})}else if(this.tool==="mirrorEnt"){const e=this.mirrorPlan();if(!e||e.error)return;const t=this.sk,s=n=>e.map[n]?e.map[n]:[t.points[n].x,t.points[n].y];for(const n of e.ents)n.type==="line"?this.preview.push({kind:"line",a:s(n.p1),b:s(n.p2)}):n.type==="circle"?this.preview.push({kind:"circle",c:s(n.c),r:n.r}):this.preview.push(this.arcPreview(s(n.c),s(n.e),s(n.s),!0,n.r))}}}applyOffset(){const e=this.offsetPlan();if(!e)return this.app.ui.message("Select the sketch entities to offset (click them in the graphics area), then click OK.");if(e.error)return this.app.ui.message(e.error);const t=this.sk,s=this.offsetD;this.app.pushUndo();const n=u=>[t.points[u].x,t.points[u].y],i=[];let o=null;const a=(u,r,d=!1)=>{const h=t.entities[u],p=t.entities[r];let f;if(h.type==="line"){const m=n(h.p1),g=$(n(h.p2),m);f=Math.sign(de(g,$(n(p.p1),m)))||1}else f=Math.sign(p.r-h.r)||1;if(h.type!=="line"&&o){const m={type:"offset",refs:[u,r],sign:f,link:o.id,value:s},g={...m},y={...m,ronly:!0},k={...m,conly:!0},I={...m,c1:!0};i.push({alts:d?[I,y,k,g]:[g,I,y,k]});return}if(o)i.push({type:"offset",refs:[u,r],sign:f,link:o.id,value:s});else{o={type:"dOffset",refs:[u,r],sign:f,dim:!0,value:s,id:Xe("d"),name:nt(t)};const m=h.type==="line"?Z(ne(n(p.p1),n(p.p2)),.5):ne(n(h.c),[0,-Math.max(h.r,p.r)-4]);Ue(o,t,{x:m[0]+6,y:m[1]+6}),i.push(o)}};for(const u of e.chains){const r=u.pieces.length,d=u.joint.map(p=>p?_(t,p[0],p[1]):null);u.pieces.forEach((p,f)=>{const m=p.it.e;let g,y;if(f===0&&!u.closed){const I=u.endPt(p,!0);g=_(t,I[0],I[1]),i.push({type:"offsetEnd",refs:[p.it.from,g,m.id]}),p.type==="arc"&&(p.pinned=!0)}else g=d[(f-1+r)%r];if(f===r-1&&!u.closed){const I=u.endPt(p,!1);y=_(t,I[0],I[1]),i.push({type:"offsetEnd",refs:[p.it.to,y,m.id]}),p.type==="arc"&&(p.pinned=!0)}else y=d[f];let k;if(p.type==="line")k=p.it.fwd?ue(t,g,y,m.construction):ue(t,y,g,m.construction);else{const I=_(t,p.c[0],p.c[1]);k=p.ccw?he(t,I,g,y,p.r,m.construction):he(t,I,y,g,p.r,m.construction)}p.nu=k,p.sid=g,p.eid=y});const h=[];for(let p=0;p<r;p++){if(!u.tan[p])continue;const f=u.pieces[p],m=u.pieces[(p+1)%r],g=f.type==="arc"?f:m.type==="arc"?m:null;g&&(h.push({type:"offsetEnd",refs:[f.it.to,f.eid,g.it.e.id]}),f.pinned=!0,m.pinned=!0)}for(const p of u.pieces.filter(f=>f.type==="line"))a(p.it.e.id,p.nu);i.push(...h);for(const p of u.pieces.filter(f=>f.type!=="line"))a(p.it.e.id,p.nu,!!p.pinned&&!!o)}for(const u of e.circles){const r=_(t,u.c[0],u.c[1]),d=He(t,r,u.r,u.e.construction);a(u.e.id,d)}let l=!1;for(const u of i){if(u.alts){for(const r of u.alts)if(this.tryAdd({...r})==="ok")break;continue}this.tryAdd({...u})!=="ok"&&u.dim&&(l=!0)}l&&this.app.ui.message("The offset was created, but its dimension would over define the sketch, so it was left out."),this.app.sel=[],this.preview=[],this.app.afterChange()}mirrorPlan(){const e=this.sk,t=this.app.sel.map(d=>e.entities[d.id]).filter(Boolean);if(t.length<2)return null;let s=[...t].reverse().find(d=>d.type==="line"&&d.construction)||[...t].reverse().find(d=>d.type==="line");if(!s)return{error:"Select a centerline (or a line) to mirror about."};const n=t.filter(d=>d!==s);if(!n.length)return null;const i=d=>[e.points[d].x,e.points[d].y],o=i(s.p1),a=i(s.p2),l=ce($(a,o)),u={},r=new Set;for(const d of n){const h=d.type==="line"?[d.p1,d.p2]:d.type==="circle"?[d.c]:[d.c,d.s,d.e];for(const p of h){const f=i(p);Math.abs(de(l,$(f,o)))<1e-6*Math.max(1,ke($(a,o)))?r.add(p):u[p]=as(f,o,a)}}return{axis:s,ents:n,map:u,self:r}}applyMirror(){const e=this.mirrorPlan();if(!e)return this.app.ui.message("Select the entities to mirror and a centerline to mirror about, then click OK.");if(e.error)return this.app.ui.message(e.error);const t=this.sk;this.app.pushUndo();const s={},n=[],i=o=>{if(e.self.has(o))return o;if(!s[o]){const a=e.map[o];s[o]=_(t,a[0],a[1]),n.push({type:"symmetric",refs:[o,s[o],e.axis.id]})}return s[o]};for(const o of e.ents)if(o.type==="line")ue(t,i(o.p1),i(o.p2),o.construction);else if(o.type==="circle"){const a=He(t,i(o.c),o.r,o.construction);n.push({type:"equal",refs:[o.id,a]})}else he(t,i(o.c),i(o.e),i(o.s),o.r,o.construction);this.addAuto(n),this.app.sel=[],this.preview=[],this.app.afterChange()}pointDown(e,t,s){const n=this.snap(e,t,s);if(n.kind==="point"&&this.isEndpoint(n.id))return;this.app.pushUndo();const i=_(this.sk,n.x,n.y,!0);this.addAuto(this.snapRels(i,n)),this.app.afterChange()}centerOf(e){const t=this.sk.entities[e.id];return t&&(t.type==="circle"||t.type==="arc")?t.c:null}twoPointDim(e,t,s){const n=this.sk,i=n.points[e],o=n.points[t],a=s.x<Math.min(i.x,o.x)||s.x>Math.max(i.x,o.x),l=s.y<Math.min(i.y,o.y)||s.y>Math.max(i.y,o.y);return l&&!a?{type:"dHoriz",refs:[e,t],sign:Math.sign(o.x-i.x)||1}:a&&!l?{type:"dVert",refs:[e,t],sign:Math.sign(o.y-i.y)||1}:{type:"dDist",refs:[e,t]}}buildDim(e){const t=this.sk,s=this.st.picks||[];if(!s.length)return null;let n=null;const i=s.map(o=>It(t,o.id));if(s.length===1){const o=t.entities[s[0].id];if(!o)return null;o.type==="line"?n=this.twoPointDim(o.p1,o.p2,e):o.type==="circle"?n={type:"dDiameter",refs:[o.id]}:n={type:"dRadius",refs:[o.id]}}else{const o=s.map((l,u)=>i[u]==="circle"||i[u]==="arc"?this.centerOf(l):l.id),a=o.map(l=>It(t,l));if(a[0]==="pt"&&a[1]==="pt")n=this.twoPointDim(o[0],o[1],e);else if(a.includes("pt")&&a.includes("line")){const l=o[a.indexOf("pt")],u=o[a.indexOf("line")],r=t.entities[u],d=[t.points[r.p1].x,t.points[r.p1].y],h=$([t.points[r.p2].x,t.points[r.p2].y],d),p=[t.points[l].x,t.points[l].y];n={type:"dPtLine",refs:[l,u],sign:Math.sign(de(h,$(p,d)))||1}}else if(a[0]==="line"&&a[1]==="line"){const[l,u]=o.map(p=>t.entities[p]),r=p=>[t.points[p].x,t.points[p].y],d=ce($(r(l.p2),r(l.p1))),h=ce($(r(u.p2),r(u.p1)));if(Math.abs(de(d,h))<Math.sin(.5*Math.PI/180)){const p=r(l.p1),f=Z(ne(r(u.p1),r(u.p2)),.5);n={type:"dLineLine",refs:o,sign:Math.sign(de(d,$(f,p)))||1}}else{const p=[0,0],f=r(l.p1),m=r(l.p2),g=r(u.p1),y=de($(m,f),h),k=Math.abs(y)>1e-12?de($(g,f),h)/y:0;p[0]=f[0]+(m[0]-f[0])*k,p[1]=f[1]+(m[1]-f[1])*k;const I=$([e.x,e.y],p),S=Math.sign(ge(d,I))||1,b=Math.sign(ge(h,I))||1,T=Z(d,S),F=Z(h,b);n={type:"dAngle",refs:o,s1:S,s2:b,sign:Math.sign(de(T,F))||1}}}}return n?(n.dim=!0,n.id="tmp",Ue(n,t,e),n.value=0,n.value=rs(n,t),n):null}dimMove(e,t,s){const n=this.st.picks||[];if(n.length){const i=this.buildDim(s);this.preview=i?[{kind:"dim",c:i}]:[],this.hover=n.length<2?this.pick(e,t,{dims:!1,rels:!1,exclude:new Set(n.map(o=>o.id))}):null}else this.preview=[],this.hover=this.pick(e,t,{dims:!1,rels:!1})}dimDown(e,t,s){const n=this.st;n.picks=n.picks||[];const i=this.pick(e,t,{dims:!1,rels:!1});if(i&&n.picks.length<2&&!n.picks.some(o=>o.id===i.id))return n.picks.push({k:i.k,id:i.id}),this.app.sel=n.picks.map(o=>({...o})),this.app.render(),n.picks.length===1&&i.k==="pt"||n.picks.length===2,void 0;n.picks.length&&this.placeDim(s)}placeDim(e){const t=this.sk,s=this.buildDim(e);if(!s)return;s.id=Xe("d"),s.name=nt(t),this.app.pushUndo();const n=this.tryAdd(s);if(this.st={},this.preview=[],this.hover=null,this.app.sel=[],n==="ok"){this.app.afterChange(),this.app.ui.openModify(s.id);return}this.app.afterChange(),this.app.ui.ask("Make Dimension Driven?","Adding this dimension will make the sketch over defined or unable to solve. Do you want to add this dimension as a driven (reference) dimension instead?",[{label:"Make this dimension driven",value:"driven"},{label:"Cancel",value:"cancel"}]).then(i=>{i==="driven"?(s.driven=!0,this.sk.constraints.push(s)):this.app.undoStack.pop(),this.app.afterChange()})}setDimValue(e,t){const s=this.sk,n=s.constraints.find(l=>l.id===e);if(!n)return!1;const i=JSON.stringify(s),o=n.value,a=Math.max(1,Math.min(40,Math.ceil(Math.abs(t-o)/Math.max(1e-9,Math.abs(o)*.15))));for(let l=1;l<=a;l++)if(n.value=o+(t-o)*l/a,!Me(s))return Ze(s,JSON.parse(i)),!1;return!0}trimDown(e,t,s){const n=this.pick(e,t,{pts:!1,dims:!1,rels:!1});n&&this.trim(n.id,s)}endpointAt(e,t){const s=this.sk,n=e.type==="line"?[e.p1,e.p2]:e.type==="arc"?[e.s,e.e]:[];for(const i of n){const o=s.points[i];if(Math.hypot(o.x-t[0],o.y-t[1])<1e-6*Math.max(1,Math.abs(o.x)+Math.abs(o.y)))return i}return null}trim(e,t){const s=this.sk,n=s.entities[e],i=Ge(s,n),o=[];for(const r of Object.values(s.entities)){if(r.id===e)continue;const d=Ge(s,r);for(const h of ls(i,d))o.push({t:it(i,h),X:h,other:r,ep:this.endpointAt(r,h)})}const a=[t.x,t.y];this.app.pushUndo();const l=[],u=r=>{if(r.ep)return r.ep;const d=_(s,r.X[0],r.X[1]);return l.push({type:r.other.type==="line"?"pointOnLine":"pointOnCircle",refs:[d,r.other.id]}),d};if(i.type==="circle"){const r=o.map(h=>h.t).sort((h,p)=>h-p),d=r.filter((h,p)=>p===0||h-r[p-1]>1e-7);if(d.length<2)ot(s,[e]);else{const h=it(i,a);let p=null,f=null;for(const y of d)y<=h&&(p=y),y>h&&f===null&&(f=y);p===null&&(p=d[d.length-1]),f===null&&(f=d[0]);const m=o.find(y=>Math.abs(y.t-f)<1e-7),g=o.find(y=>Math.abs(y.t-p)<1e-7);n.type="arc",n.s=u(m),n.e=u(g)}}else{const r=Math.max(0,Math.min(1,it(i,a))),d=o.filter(g=>g.t>1e-6&&g.t<1-1e-6);let h=null,p=null;for(const g of d)g.t<r&&(!h||g.t>h.t)&&(h=g),g.t>r&&(!p||g.t<p.t)&&(p=g);const f=n.type==="line"?"p1":"s",m=n.type==="line"?"p2":"e";if(!h&&!p)ot(s,[e]);else if(!h)n[f]=u(p);else if(!p)n[m]=u(h);else{const g=n[m],y=u(h),k=u(p);if(n[m]=y,n.type==="line"){const I=ue(s,k,g,n.construction);for(const S of[...s.constraints])(S.type==="horizontal"||S.type==="vertical")&&S.refs.length===1&&S.refs[0]===e&&l.push({type:S.type,refs:[I]})}else{const I=he(s,n.c,k,g,n.r,n.construction);l.push({type:"equal",refs:[e,I]})}}}vt(s),this.addAuto(l),Me(s),this.hover=null,this.app.afterChange()}selDown(e,t,s,n){const i=this.app,o=this.pick(e,t),a=n.ctrlKey||n.metaKey||n.shiftKey||this.tool==="addRel"||Re.includes(this.tool);if(Re.includes(this.tool)){const l=this.pick(e,t,{pts:!1,dims:!1,rels:!1});if(l){const u=i.sel.findIndex(r=>r.id===l.id);u>=0?i.sel.splice(u,1):i.sel.push({k:"ent",id:l.id})}this.updateSelPreview(),i.ui.update(),i.render();return}if(o){const l={k:o.k,id:o.id},u=i.sel.findIndex(r=>r.id===l.id);a?u>=0?i.sel.splice(u,1):i.sel.push(l):u<0&&(i.sel=[l]),this.drag={it:l,start:[e,t],m0:s,moved:!1}}else n.ctrlKey||n.metaKey||n.shiftKey||(i.sel=[]),this.box={x0:e,y0:t,x1:e,y1:t};i.ui.update(),i.render()}selMove(e,t,s){const n=this.drag;if(n){if(!n.moved){if(Math.hypot(e-n.start[0],t-n.start[1])<4||!s||!n.m0)return;n.moved=!0,this.app.pushUndo(),n.init=JSON.parse(JSON.stringify({points:this.sk.points,entities:this.sk.entities}))}if(s&&this.doDrag(n,s),this.lastSnap=null,s){const o=this.dropSnap(n,e,t,s);o&&o.kind&&(this.lastSnap=o)}this.app.render();return}if(this.box){this.box.x1=e,this.box.y1=t,this.app.render();return}const i=this.pick(e,t);(i&&i.id)!==(this.hover&&this.hover.id)&&(this.hover=i,this.app.render())}doDrag(e,t){const s=this.sk,n=e.it;if(n.k==="dim"){const l=s.constraints.find(u=>u.id===n.id);l&&Ue(l,s,t);return}if(n.k==="rel")return;const i=JSON.stringify({points:s.points,entities:s.entities}),o={},a=l=>{o[l+".x"]=1e6,o[l+".y"]=1e6};if(n.k==="pt"){if(n.id==="O")return;const l=s.points[n.id];l.x=t.x,l.y=t.y,a(n.id)}else{const l=s.entities[n.id];if(!l)return;const u=t.x-e.m0.x,r=t.y-e.m0.y;if(l.type==="line")for(const d of[l.p1,l.p2]){if(d==="O")continue;const h=e.init.points[d];s.points[d].x=h.x+u,s.points[d].y=h.y+r,a(d)}else{const d=s.points[l.c],h=Math.max(.001,Math.hypot(t.x-d.x,t.y-d.y));if(l.r=h,o[l.id+".r"]=1e6,l.type==="arc")for(const p of[l.s,l.e]){const f=s.points[p],m=ce([f.x-d.x,f.y-d.y]);f.x=d.x+m[0]*h,f.y=d.y+m[1]*h}}}if(!Me(s,o)){const l=JSON.parse(i);s.points=l.points,s.entities=l.entities}}dropSnap(e,t,s,n){const i=e&&e.it;if(!i||i.k!=="pt"||i.id==="O"||!e.moved)return null;const o=this.sk,a=o.points[i.id];if(!a)return null;const l=this.app.overlay.S(o,a.x,a.y);if(Math.hypot(l[0]-t,l[1]-s)>$e)return null;const u=new Set([i.id]);for(const d of Object.values(o.entities)){const h=[d.p1,d.p2,d.c,d.s,d.e].filter(Boolean);if(h.includes(i.id)){u.add(d.id);for(const p of h)u.add(p)}}this.snapExclude=u;let r;try{r=this.snapRaw(t,s,n)}finally{this.snapExclude=null}if(r&&r.kind)for(const d of u){const h=o.points[d];if(d!==i.id&&h&&Math.hypot(h.x-r.x,h.y-r.y)<1e-9)return null}return r}selUp(e,t,s){if(!Re.includes(this.tool)){if(this.drag){const n=this.drag.moved,i=n&&s?this.dropSnap(this.drag,e,t,s):null,o=this.drag.it.id;if(this.drag=null,this.lastSnap=null,i&&i.kind){const a=this.sk.points[o],l={x:a.x,y:a.y},u=this.sk.constraints.length;a.x=i.x,a.y=i.y,this.addAuto(this.snapRels(o,i)),this.sk.constraints.length===u&&(a.x=l.x,a.y=l.y)}n?this.app.afterChange():this.tool!=="displayRel"&&this.app.ui.relationBar(e,t);return}if(this.box){const n=this.box;this.box=null;const i=Math.hypot(n.x1-n.x0,n.y1-n.y0)>4;i&&this.boxSelect(n),this.app.ui.update(),this.app.render(),i&&this.tool!=="displayRel"&&this.app.ui.relationBar(e,t)}}}boxSelect(e){const t=Math.min(e.x0,e.x1),s=Math.max(e.x0,e.x1),n=Math.min(e.y0,e.y1),i=Math.max(e.y0,e.y1),o=r=>r[0]>=t&&r[0]<=s&&r[1]>=n&&r[1]<=i,a=e.x1<e.x0,l=this.app.sel,u=(r,d)=>{l.some(h=>h.id===d)||l.push({k:r,id:d})};for(const r of this.app.overlay.hits)r.k==="pt"&&r.id!=="O"&&o([r.x,r.y])&&u("pt",r.id),r.k==="ent"&&(a?r.pts.some(o):r.pts.every(o))&&u("ent",r.id),r.k==="dim"&&o([r.tx,r.ty])&&u("dim",r.id)}deleteSelection(){const e=this.sk,t=this.app.sel;if(!e||!t.length)return;this.app.pushUndo();const s=new Set(t.map(i=>i.id));e.constraints=e.constraints.filter(i=>!s.has(i.id));const n=t.filter(i=>i.k==="ent"||i.k==="pt"&&e.points[i.id]&&e.points[i.id].sp).map(i=>i.id);ot(e,n),this.app.sel=[],Me(e),this.app.afterChange()}setConstruction(e){const t=this.sk,s=this.app.sel.filter(n=>n.k==="ent").map(n=>t.entities[n.id]).filter(Boolean);if(s.length){this.app.pushUndo();for(const n of s)n.construction=e;this.app.afterChange()}}toggleConstruction(){const e=this.sk,t=this.app.sel.filter(s=>s.k==="ent").map(s=>e.entities[s.id]).filter(Boolean);if(!t.length){this.app.ui.message("Select one or more sketch entities, then click Construction Geometry to toggle them between normal and construction geometry.");return}this.setConstruction(!t.every(s=>s.construction))}applyRelation(e){const t=this.sk,s=this.app.sel.filter(o=>o.k==="pt"||o.k==="ent").map(o=>o.id),n=cs(t,e,s);if(!n.length)return;this.app.pushUndo();let i=null;for(const o of n){const a=this.tryAdd(o);a!=="ok"&&(i=a)}this.app.afterChange(),i==="conflict"?this.app.ui.message("The relation could not be added because it conflicts with existing relations or dimensions (the sketch would be unable to solve)."):i==="redundant"&&this.app.ui.message("The relation was not added because it would over define the sketch. Existing relations or dimensions already control this.")}deleteRelations(e){const t=this.sk;if(!e.length)return;this.app.pushUndo();const s=new Set(e);t.constraints=t.constraints.filter(n=>!s.has(n.id)),this.app.sel=this.app.sel.filter(n=>!s.has(n.id)),this.app.afterChange()}}function Qs(c,e,t){const s=hs(Ge(c,e),32);return t?s:s.reverse()}const H=c=>{const e=(Math.round(c*1e6)/1e6).toString();return e==="-0"?"0":e},Je=c=>String(c*Math.PI/180),R=c=>'"'+String(c).replace(/"/g,'""')+'"',qe={blind:0,throughAll:1,upToNext:2,midPlane:6},Qt=`' Classroom CAD -> SOLIDWORKS rebuild macro
' In SOLIDWORKS: Tools > Macro > Run..., choose this file. A new part is built with the same
' sketches, relations, dimensions, features and material. If the part has a drawing, the part and its
' drawing are saved next to this macro; otherwise save the part with File > Save As (.SLDPRT).
Dim swApp As Object
Dim Part As Object
Dim SM As Object
Dim XA As Variant
Dim SWAPHV As Boolean
Dim HVOK As Boolean
Dim ADIR As Integer
Dim NFAIL As Integer
Dim CUR As String
Dim PFX As String
Dim FAILS As String
Dim FLIPK As Integer
Dim VA As Variant
Dim SAVEDP As String
Dim SAVEDD As String
Dim SKN As New Collection
Dim DWGNOTE As String
Dim BESTK As Integer
Dim BESTE As Double
Dim ERRV As Double

' A part whose first feature is an imported body (a STEP part from a vendor): find the file it came from
' (next to this macro, then where it was, else ask) and return a new part holding just that body. The
' original file is opened read-only and never saved.
Function OpenSource(ByVal partFile As String, ByVal stepFile As String, ByVal oldDir As String, ByVal featName As String) As Object
    Dim fld As String, pth As String, c As Variant, er As Long, wr As Long, d As Object, idata As Object, wasOpen As Boolean
    Dim bodies As Variant, bd As Object, np As Object, tpl As String, oo As Long, cfg As String, dn As String
    Set OpenSource = Nothing
    fld = swApp.GetCurrentMacroPathName
    fld = Left(fld, InStrRev(fld, "\\"))
    pth = ""
    For Each c In Array(fld & stepFile, fld & partFile, oldDir & stepFile, oldDir & partFile)
        If pth = "" And Len(c) > 0 And Right(c, 1) <> "\\" Then
            If Dir(c) <> "" Then pth = c
        End If
    Next c
    If pth = "" Then
        MsgBox "This part starts with a body imported from " & stepFile & " (" & partFile & ")." & vbCrLf & vbCrLf & "Find that STEP or SOLIDWORKS part file in the next window (or Cancel to skip the body).", vbInformation, "Classroom CAD"
        On Error Resume Next
        pth = swApp.GetOpenFileName("Find " & stepFile, stepFile, "STEP or SOLIDWORKS part (*.step;*.stp;*.sldprt)|*.step;*.stp;*.sldprt|", oo, cfg, dn)
        On Error GoTo 0
    End If
    If pth = "" Then Exit Function
    On Error Resume Next
    If LCase(Right(pth, 7)) <> ".sldprt" Then
        ' STEP / IGES: SOLIDWORKS makes a new part with the body in it
        Set idata = swApp.GetImportFileData(pth)
        Set d = swApp.LoadFile4(pth, "r", idata, er)
        Set OpenSource = d
        Exit Function
    End If
    ' a SOLIDWORKS part: copy the body as it is just after its first (imported) feature into a new part
    Set d = swApp.GetOpenDocumentByName(pth)
    wasOpen = Not d Is Nothing
    If Not wasOpen Then Set d = swApp.OpenDoc6(pth, 1, 1 + 2, "", er, wr)
    If d Is Nothing Then Exit Function
    If Not wasOpen And featName <> "" Then d.FeatureManager.EditRollback 4, featName
    bodies = d.GetBodies2(0, True)
    If IsArray(bodies) Then Set bd = bodies(0).Copy
    If Not wasOpen Then
        d.FeatureManager.EditRollback 1, ""
        swApp.CloseDoc d.GetTitle
    End If
    If bd Is Nothing Then Exit Function
    tpl = swApp.GetUserPreferenceStringValue(8)
    Set np = swApp.NewDocument(tpl, 0, 0, 0)
    If np Is Nothing Then Exit Function
    If np.CreateFeatureFromBody3(bd, False, 0) Is Nothing Then swApp.CloseDoc np.GetTitle: Exit Function
    Set OpenSource = np
End Function

Sub Fail()
    NFAIL = NFAIL + 1
    If NFAIL <= 8 Then FAILS = FAILS & vbCrLf & "  - " & PFX & CUR
End Sub

' model point (mm) -> active sketch coordinates (m)
Function SX(ByVal wx As Double, ByVal wy As Double, ByVal wz As Double) As Double
    SX = (wx * XA(0) + wy * XA(3) + wz * XA(6)) / 1000# * XA(12) + XA(9)
End Function
Function SY(ByVal wx As Double, ByVal wy As Double, ByVal wz As Double) As Double
    SY = (wx * XA(1) + wy * XA(4) + wz * XA(7)) / 1000# * XA(12) + XA(10)
End Function

' Start a sketch on the selected plane/face. (ux,uy,uz) and (vx,vy,vz) are the Classroom CAD sketch axes.
Function BeginSketch(ByVal ux As Double, ByVal uy As Double, ByVal uz As Double, ByVal vx As Double, ByVal vy As Double, ByVal vz As Double) As Boolean
    BeginSketch = False
    If Part.SelectionManager.GetSelectedObjectCount2(-1) < 1 Then Exit Function
    SM.InsertSketch True
    If SM.ActiveSketch Is Nothing Then Exit Function
    BeginSketch = True
    XA = SM.ActiveSketch.ModelToSketchTransform.ArrayData
    Dim ax As Double, ay As Double, bx As Double, by As Double
    ax = ux * XA(0) + uy * XA(3) + uz * XA(6): ay = ux * XA(1) + uy * XA(4) + uz * XA(7)
    bx = vx * XA(0) + vy * XA(3) + vz * XA(6): by = vx * XA(1) + vy * XA(4) + vz * XA(7)
    HVOK = True: SWAPHV = False
    If Abs(ay) < 0.001 Then
        SWAPHV = False
    ElseIf Abs(ax) < 0.001 Then
        SWAPHV = True
    Else
        HVOK = False
    End If
    If ax * by - ay * bx < 0 Then ADIR = -1 Else ADIR = 1
    SM.AddToDB = True
    SM.DisplayWhenAdded = False
End Function

' Fallback when the face is gone: a plane offset from Front/Top/Right (only for faces square to them).
Function PlaneAt(ByVal nx As Double, ByVal ny As Double, ByVal nz As Double, ByVal d As Double) As Boolean
    Dim nm As String, s As Double
    PlaneAt = False
    Part.ClearSelection2 True
    If Abs(Abs(nz) - 1) < 0.000001 Then
        nm = "Front Plane": s = nz * d
    ElseIf Abs(Abs(ny) - 1) < 0.000001 Then
        nm = "Top Plane": s = ny * d
    ElseIf Abs(Abs(nx) - 1) < 0.000001 Then
        nm = "Right Plane": s = nx * d
    Else
        Exit Function
    End If
    SelectPlane nm
    If Abs(s) < 0.000001 Then PlaneAt = True: Exit Function
    Dim pl As Object
    If s > 0 Then
        Set pl = Part.FeatureManager.InsertRefPlane(8, s / 1000#, 0, 0, 0, 0)
    Else
        Set pl = Part.FeatureManager.InsertRefPlane(8 + 256, -s / 1000#, 0, 0, 0, 0)
    End If
    Part.ClearSelection2 True
    If pl Is Nothing Then Exit Function
    PlaneAt = pl.Select2(False, 0)
End Function

' Close the sketch and name it. The name SOLIDWORKS actually gave it (Hole Wizard sketches can hold a
' name already) is kept under key for the features that use the sketch.
Sub EndSketch(ByVal nm As String, Optional ByVal key As String = "")
    SM.AddToDB = False
    SM.DisplayWhenAdded = True
    SM.InsertSketch True
    Part.ClearSelection2 True
    Dim f As Object
    Set f = Part.FeatureByPositionReverse(0)
    If Not f Is Nothing Then
        f.Name = nm
        If key <> "" Then SKN.Add f.Name, key
    End If
End Sub

Function SkName(ByVal key As String, ByVal nm As String) As String
    SkName = nm
    On Error Resume Next
    SkName = SKN(key)
End Function

Function MkLine(ByVal ax As Double, ByVal ay As Double, ByVal az As Double, ByVal bx As Double, ByVal by As Double, ByVal bz As Double, ByVal cons As Boolean) As Object
    Dim s As Object
    Set s = SM.CreateLine(SX(ax, ay, az), SY(ax, ay, az), 0, SX(bx, by, bz), SY(bx, by, bz), 0)
    If Not s Is Nothing Then s.ConstructionGeometry = cons
    Set MkLine = s
End Function

Function MkCircle(ByVal cx As Double, ByVal cy As Double, ByVal cz As Double, ByVal r As Double, ByVal cons As Boolean) As Object
    Dim s As Object
    Set s = SM.CreateCircleByRadius(SX(cx, cy, cz), SY(cx, cy, cz), 0, r / 1000#)
    If Not s Is Nothing Then s.ConstructionGeometry = cons
    Set MkCircle = s
End Function

Function MkArc(ByVal cx As Double, ByVal cy As Double, ByVal cz As Double, ByVal ax As Double, ByVal ay As Double, ByVal az As Double, ByVal bx As Double, ByVal by As Double, ByVal bz As Double, ByVal cons As Boolean) As Object
    Dim s As Object
    Set s = SM.CreateArc(SX(cx, cy, cz), SY(cx, cy, cz), 0, SX(ax, ay, az), SY(ax, ay, az), 0, SX(bx, by, bz), SY(bx, by, bz), 0, ADIR)
    If Not s Is Nothing Then s.ConstructionGeometry = cons
    Set MkArc = s
End Function

Sub MkPoint(ByVal x As Double, ByVal y As Double, ByVal z As Double)
    SM.CreatePoint SX(x, y, z), SY(x, y, z), 0
End Sub

' Sketch points of the active sketch at a model location (mm).
Function PtsAt(ByVal x As Double, ByVal y As Double, ByVal z As Double) As Collection
    Dim c As New Collection
    Dim v As Variant, i As Long, px As Double, py As Double
    px = SX(x, y, z): py = SY(x, y, z)
    v = SM.ActiveSketch.GetSketchPoints2
    If Not IsEmpty(v) Then
        For i = 0 To UBound(v)
            If Abs(v(i).X - px) < 0.0000005 And Abs(v(i).Y - py) < 0.0000005 Then c.Add v(i)
        Next i
    End If
    Set PtsAt = c
End Function

' Join the separate end points SOLIDWORKS made at one shared Classroom CAD point.
Sub MergeAt(ByVal x As Double, ByVal y As Double, ByVal z As Double)
    Dim c As Collection, k As Integer
    For k = 1 To 8
        Set c = PtsAt(x, y, z)
        If c.Count < 2 Then Exit Sub
        Part.ClearSelection2 True
        c(1).Select4 False, Nothing
        c(2).Select4 True, Nothing
        Part.SketchAddConstraints "sgMERGEPOINTS"
    Next k
End Sub

Function SelP(ByVal x As Double, ByVal y As Double, ByVal z As Double, ByVal app As Boolean) As Boolean
    Dim c As Collection
    Set c = PtsAt(x, y, z)
    If c.Count = 0 Then SelP = False: Exit Function
    SelP = c(1).Select4(app, Nothing)
End Function

Function SelO(ByVal app As Boolean) As Boolean
    SelO = Part.Extension.SelectByID2("Point1@Origin", "EXTSKETCHPOINT", 0, 0, 0, app, 0, Nothing, 0)
End Function

Function SelE(ByVal s As Object, ByVal app As Boolean) As Boolean
    If s Is Nothing Then SelE = False: Exit Function
    SelE = s.Select4(app, Nothing)
End Function

Function SelModel(ByVal typ As String, ByVal x As Double, ByVal y As Double, ByVal z As Double, ByVal app As Boolean) As Boolean
    SelModel = Part.Extension.SelectByID2("", typ, x / 1000#, y / 1000#, z / 1000#, app, 0, Nothing, 0)
End Function

' Model vertex / straight-edge midpoint / circular-edge center at a model location (mm), picked from the
' solid body itself (so a sketch line lying on the same edge is never picked by mistake).
Function SelModelAt(ByVal what As String, ByVal x As Double, ByVal y As Double, ByVal z As Double, ByVal app As Boolean) As Boolean
    Dim bodies As Variant, b As Variant, items As Variant, it As Variant, p As Variant, cv As Object
    Dim tx As Double, ty As Double, tz As Double
    tx = x / 1000#: ty = y / 1000#: tz = z / 1000#
    SelModelAt = False
    bodies = Part.GetBodies2(0, True)
    If IsEmpty(bodies) Then Exit Function
    For Each b In bodies
        If what = "vertex" Then
            items = b.GetVertices
            If Not IsEmpty(items) Then
                For Each it In items
                    p = it.GetPoint
                    If Abs(p(0) - tx) < 0.000001 And Abs(p(1) - ty) < 0.000001 And Abs(p(2) - tz) < 0.000001 Then
                        SelModelAt = it.Select4(app, Nothing)
                        Exit Function
                    End If
                Next it
            End If
        Else
            items = b.GetEdges
            If Not IsEmpty(items) Then
                For Each it In items
                    Set cv = it.GetCurve
                    If what = "mid" And cv.IsLine Then
                        Dim cp As Object
                        Set cp = it.GetCurveParams3
                        p = cp.StartPoint
                        Dim q As Variant
                        q = cp.EndPoint
                        If Abs((p(0) + q(0)) / 2 - tx) < 0.000001 And Abs((p(1) + q(1)) / 2 - ty) < 0.000001 And Abs((p(2) + q(2)) / 2 - tz) < 0.000001 Then
                            SelModelAt = it.Select4(app, Nothing)
                            Exit Function
                        End If
                    ElseIf what = "edge" And cv.IsLine Then
                        Dim ep As Object, ea As Variant, eb As Variant, ux As Double, uy As Double, uz As Double, uu As Double, kk As Double
                        Set ep = it.GetCurveParams3
                        ea = ep.StartPoint
                        eb = ep.EndPoint
                        ux = eb(0) - ea(0): uy = eb(1) - ea(1): uz = eb(2) - ea(2)
                        uu = ux * ux + uy * uy + uz * uz
                        If uu > 0 Then
                            kk = ((tx - ea(0)) * ux + (ty - ea(1)) * uy + (tz - ea(2)) * uz) / uu
                            If kk >= -0.000001 And kk <= 1.000001 Then
                                If Abs(ea(0) + kk * ux - tx) < 0.000001 And Abs(ea(1) + kk * uy - ty) < 0.000001 And Abs(ea(2) + kk * uz - tz) < 0.000001 Then
                                    SelModelAt = it.Select4(app, Nothing)
                                    Exit Function
                                End If
                            End If
                        End If
                    ElseIf what = "round" And cv.IsCircle Then
                        ' circle / arc edge passing through the point: same plane distance from the axis as the radius
                        p = cv.CircleParams
                        Dim rx As Double, ry As Double, rz As Double, ra As Double, rr As Double
                        rx = tx - p(0): ry = ty - p(1): rz = tz - p(2)
                        ra = rx * p(3) + ry * p(4) + rz * p(5)
                        rr = Sqr(Abs(rx * rx + ry * ry + rz * rz - ra * ra))
                        If Abs(ra) < 0.000001 And Abs(rr - p(6)) < 0.000001 Then
                            SelModelAt = it.Select4(app, Nothing)
                            Exit Function
                        End If
                    ElseIf what = "center" And cv.IsCircle Then
                        p = cv.CircleParams
                        If Abs(p(0) - tx) < 0.000001 And Abs(p(1) - ty) < 0.000001 And Abs(p(2) - tz) < 0.000001 Then
                            SelModelAt = it.Select4(app, Nothing)
                            Exit Function
                        End If
                    End If
                Next it
            End If
        End If
    Next b
End Function

' Planar model face through a point (mm) with outward normal (nx, ny, nz).
Function SelFaceAt(ByVal x As Double, ByVal y As Double, ByVal z As Double, ByVal nx As Double, ByVal ny As Double, ByVal nz As Double, Optional ByVal mark As Long = -1) As Boolean
    Dim bodies As Variant, b As Variant, fcs As Variant, fc As Variant, sf As Object, p As Variant, cp As Variant
    Dim tx As Double, ty As Double, tz As Double, fn As Variant
    tx = x / 1000#: ty = y / 1000#: tz = z / 1000#
    SelFaceAt = False
    If mark < 0 Then Part.ClearSelection2 True
    bodies = Part.GetBodies2(0, True)
    If IsEmpty(bodies) Then Exit Function
    For Each b In bodies
        fcs = b.GetFaces
        If Not IsEmpty(fcs) Then
            For Each fc In fcs
                Set sf = fc.GetSurface
                If sf.IsPlane Then
                    fn = fc.Normal
                    If fn(0) * nx + fn(1) * ny + fn(2) * nz > 0.9999 Then
                        cp = fc.GetClosestPointOn(tx, ty, tz)
                        If Not IsEmpty(cp) Then
                            If Abs(cp(0) - tx) < 0.000001 And Abs(cp(1) - ty) < 0.000001 And Abs(cp(2) - tz) < 0.000001 Then
                                If mark < 0 Then SelFaceAt = fc.Select4(False, Nothing) Else SelFaceAt = fc.Select4(True, SelData(mark))
                                Exit Function
                            End If
                        End If
                    End If
                End If
            Next fc
        End If
    Next b
End Function

Sub Rel(ByVal ok As Boolean, ByVal r As String)
    If ok Then Part.SketchAddConstraints r Else Fail
    Part.ClearSelection2 True
End Sub

' Horizontal / vertical in Classroom CAD axes, mapped to this sketch's axes.
Sub RelHV(ByVal ok As Boolean, ByVal horiz As Boolean, ByVal pts As Boolean)
    If Not HVOK Then
        Fail
        Part.ClearSelection2 True
        Exit Sub
    End If
    Dim h As Boolean
    h = horiz Xor SWAPHV
    If pts Then
        If h Then Rel ok, "sgHORIZONTALPOINTS2D" Else Rel ok, "sgVERTICALPOINTS2D"
    Else
        If h Then Rel ok, "sgHORIZONTAL2D" Else Rel ok, "sgVERTICAL2D"
    End If
End Sub

' Add a dimension to the selection. kind: 0 smart, 1 horizontal, 2 vertical (Classroom CAD axes). Text at model (mm).
Sub Dimn(ByVal ok As Boolean, ByVal kind As Integer, ByVal x As Double, ByVal y As Double, ByVal z As Double, ByVal v As Double, ByVal driven As Boolean)
    Dim dd As Object
    If Not ok Then Fail: Part.ClearSelection2 True: Exit Sub
    If kind > 0 And Not HVOK Then kind = 0
    If kind > 0 And SWAPHV Then kind = 3 - kind
    If kind = 1 Then
        Set dd = Part.AddHorizontalDimension2(x / 1000#, y / 1000#, z / 1000#)
    ElseIf kind = 2 Then
        Set dd = Part.AddVerticalDimension2(x / 1000#, y / 1000#, z / 1000#)
    Else
        Set dd = Part.AddDimension2(x / 1000#, y / 1000#, z / 1000#)
    End If
    If dd Is Nothing Then
        Fail
    Else
        Dim d As Object
        Set d = dd.GetDimension2(0)
        If driven Then
            d.DrivenState = 1
        Else
            d.SystemValue = v
        End If
    End If
    Part.ClearSelection2 True
End Sub

Sub SelectPlane(ByVal nm As String)
    If Not Part.Extension.SelectByID2(nm, "PLANE", 0, 0, 0, False, 0, Nothing, 0) Then
        If nm = "Front Plane" Then Part.Extension.SelectByID2 "Plane1", "PLANE", 0, 0, 0, False, 0, Nothing, 0
        If nm = "Top Plane" Then Part.Extension.SelectByID2 "Plane2", "PLANE", 0, 0, 0, False, 0, Nothing, 0
        If nm = "Right Plane" Then Part.Extension.SelectByID2 "Plane3", "PLANE", 0, 0, 0, False, 0, Nothing, 0
    End If
End Sub

Function SelectSketch(ByVal nm As String) As Boolean
    Part.ClearSelection2 True
    SelectSketch = Part.Extension.SelectByID2(nm, "SKETCH", 0, 0, 0, False, 0, Nothing, 0)
End Function

Sub NameFeat(ByVal fe As Object, ByVal nm As String)
    If fe Is Nothing Then
        Fail
    Else
        fe.Name = nm
    End If
    Part.ClearSelection2 True
End Sub

Function SelData(ByVal mark As Long) As Object
    Dim sd As Object
    Set sd = Part.SelectionManager.CreateSelectData
    sd.Mark = mark
    Set SelData = sd
End Function

' Model edge passing through a point (mm).
Function FindEdgeAt(ByVal x As Double, ByVal y As Double, ByVal z As Double) As Object
    Dim bodies As Variant, b As Variant, eds As Variant, ed As Variant, p As Variant
    Dim tx As Double, ty As Double, tz As Double
    tx = x / 1000#: ty = y / 1000#: tz = z / 1000#
    Set FindEdgeAt = Nothing
    bodies = Part.GetBodies2(0, True)
    If IsEmpty(bodies) Then Exit Function
    For Each b In bodies
        eds = b.GetEdges
        If Not IsEmpty(eds) Then
            For Each ed In eds
                p = ed.GetClosestPointOn(tx, ty, tz)
                If Not IsEmpty(p) Then
                    If Abs(p(0) - tx) < 0.00001 And Abs(p(1) - ty) < 0.00001 And Abs(p(2) - tz) < 0.00001 Then
                        Set FindEdgeAt = ed
                        Exit Function
                    End If
                End If
            Next ed
        End If
    Next b
End Function

Function SelEdgeAt(ByVal x As Double, ByVal y As Double, ByVal z As Double, ByVal mark As Long) As Boolean
    Dim ed As Object
    Set ed = FindEdgeAt(x, y, z)
    If ed Is Nothing Then SelEdgeAt = False Else SelEdgeAt = ed.Select4(True, SelData(mark))
End Function

Function EdgeThru(ByVal x As Double, ByVal y As Double, ByVal z As Double) As Boolean
    EdgeThru = Not FindEdgeAt(x, y, z) Is Nothing
End Function

' Circular model edge with center (mm) and axis (nx, ny, nz).
Function SelCircAt(ByVal cx As Double, ByVal cy As Double, ByVal cz As Double, ByVal nx As Double, ByVal ny As Double, ByVal nz As Double, ByVal mark As Long) As Boolean
    Dim bodies As Variant, b As Variant, eds As Variant, ed As Variant, p As Variant, cv As Object
    SelCircAt = False
    bodies = Part.GetBodies2(0, True)
    If IsEmpty(bodies) Then Exit Function
    For Each b In bodies
        eds = b.GetEdges
        If Not IsEmpty(eds) Then
            For Each ed In eds
                Set cv = ed.GetCurve
                If cv.IsCircle Then
                    p = cv.CircleParams
                    If Abs(p(0) * 1000# - cx) < 0.01 And Abs(p(1) * 1000# - cy) < 0.01 And Abs(p(2) * 1000# - cz) < 0.01 And Abs(Abs(p(3) * nx + p(4) * ny + p(5) * nz) - 1) < 0.0001 Then
                        SelCircAt = ed.Select4(True, SelData(mark))
                        Exit Function
                    End If
                End If
            Next ed
        End If
    Next b
End Function

Function SelFeat(ByVal nm As String, ByVal mark As Long) As Boolean
    SelFeat = Part.Extension.SelectByID2(nm, "BODYFEATURE", 0, 0, 0, True, mark, Nothing, 0)
End Function

Function SelPlaneM(ByVal nm As String, ByVal mark As Long) As Boolean
    SelPlaneM = Part.Extension.SelectByID2(nm, "PLANE", 0, 0, 0, True, mark, Nothing, 0)
    If SelPlaneM Then Exit Function
    If nm = "Front Plane" Then SelPlaneM = Part.Extension.SelectByID2("Plane1", "PLANE", 0, 0, 0, True, mark, Nothing, 0)
    If nm = "Top Plane" Then SelPlaneM = Part.Extension.SelectByID2("Plane2", "PLANE", 0, 0, 0, True, mark, Nothing, 0)
    If nm = "Right Plane" Then SelPlaneM = Part.Extension.SelectByID2("Plane3", "PLANE", 0, 0, 0, True, mark, Nothing, 0)
End Function

' Reference axis along the model X, Y or Z direction, made once where two standard planes meet.
Sub MkAxis(ByVal k As String)
    Dim nm As String, f As Object
    nm = UCase(k) & " Axis"
    If Not Part.FeatureByName(nm) Is Nothing Then Exit Sub
    Part.ClearSelection2 True
    If k = "x" Then
        SelPlaneM "Top Plane", 0: SelPlaneM "Front Plane", 0
    ElseIf k = "y" Then
        SelPlaneM "Front Plane", 0: SelPlaneM "Right Plane", 0
    Else
        SelPlaneM "Top Plane", 0: SelPlaneM "Right Plane", 0
    End If
    If Part.InsertAxis2(True) Then
        Set f = Part.FeatureByPositionReverse(0)
        If Not f Is Nothing Then f.Name = nm
    End If
    Part.ClearSelection2 True
End Sub

Function AxisSel(ByVal k As String, ByVal mark As Long) As Boolean
    AxisSel = Part.Extension.SelectByID2(UCase(k) & " Axis", "AXIS", 0, 0, 0, True, mark, Nothing, 0)
End Function

' Does the part's volume (mm3) and center of mass (mm) match Classroom CAD?
Function MassOK(ByVal x As Double, ByVal y As Double, ByVal z As Double, ByVal v As Double) As Boolean
    Dim mp As Object, c As Variant, tol As Double
    MassOK = True
    Set mp = Part.Extension.CreateMassProperty
    If mp Is Nothing Then Exit Function
    c = mp.CenterOfMass
    tol = 0.02 + 0.002 * v ^ (1 / 3)
    If Abs(mp.Volume * 1000000000# - v) > 0.002 * v + 0.01 Then MassOK = False
    If Abs(c(0) * 1000# - x) > tol Or Abs(c(1) * 1000# - y) > tol Or Abs(c(2) * 1000# - z) > tol Then MassOK = False
End Function

' How far the part's center of mass (mm) and volume are from Classroom CAD's (0 = same).
Function MassErr(ByVal x As Double, ByVal y As Double, ByVal z As Double, ByVal v As Double) As Double
    Dim mp As Object, c As Variant
    MassErr = 0
    Set mp = Part.Extension.CreateMassProperty
    If mp Is Nothing Then Exit Function
    c = mp.CenterOfMass
    MassErr = Abs(c(0) * 1000# - x) + Abs(c(1) * 1000# - y) + Abs(c(2) * 1000# - z) + 100# * Abs(mp.Volume * 1000000000# - v) / (v + 0.001)
End Function

Function PartVolume() As Double
    Dim mp As Object
    PartVolume = 0
    Set mp = Part.Extension.CreateMassProperty
    If Not mp Is Nothing Then PartVolume = mp.Volume * 1000000000#
End Function

Sub DelFeat(ByVal fe As Object)
    If fe Is Nothing Then Exit Sub
    Part.ClearSelection2 True
    fe.Select2 False, 0
    Part.Extension.DeleteSelection2 0
    Part.ClearSelection2 True
End Sub

' Is the reference plane fe at n . p = e (mm)?
Function PlaneOK(ByVal fe As Object, ByVal nx As Double, ByVal ny As Double, ByVal nz As Double, ByVal e As Double) As Boolean
    Dim t As Variant
    PlaneOK = False
    If fe Is Nothing Then Exit Function
    t = fe.GetSpecificFeature2.Transform.ArrayData
    PlaneOK = Abs((t(9) * nx + t(10) * ny + t(11) * nz) * 1000# - e) < 0.001
End Function

' Hole Wizard hole at a point (mm) drilled along (dx, dy, dz). kind: 0 counterbore, 1 countersink, 2 hole.
Function MkHole(ByVal x As Double, ByVal y As Double, ByVal z As Double, ByVal dx As Double, ByVal dy As Double, ByVal dz As Double, ByVal kind As Integer, ByVal fastener As Integer, ByVal size As String, ByVal thru As Boolean, ByVal dia As Double, ByVal depth As Double, ByVal v1 As Double, ByVal v2 As Double) As Object
    Set MkHole = Nothing
    Part.ClearSelection2 True
    If Not Part.Extension.SelectByRay((x - dx) / 1000#, (y - dy) / 1000#, (z - dz) / 1000#, dx, dy, dz, 0.0001, 2, False, 0, 0) Then Exit Function
    Dim et As Integer
    If thru Then et = 1 Else et = 0
    Set MkHole = Part.FeatureManager.HoleWizard5(kind, 1, fastener, size, et, dia / 1000#, depth / 1000#, -1, v1, v2, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, "", False, True, True, True, True, False)
    Part.ClearSelection2 True
End Function

Sub SetMat(ByVal nm As String)
    Dim cfg As String, db As String
    CUR = "Material " & nm & " (not found in the SOLIDWORKS material library; set it with Edit Material)"
    cfg = Part.ConfigurationManager.ActiveConfiguration.Name
    Part.SetMaterialPropertyName2 cfg, "SOLIDWORKS Materials", nm
    If Part.GetMaterialPropertyName2(cfg, db) <> nm Then Fail
End Sub

' Save the part next to this macro, then make a drawing of it (Standard 3 View + isometric) and save that too.
Sub MakeDrawing(ByVal base As String, ByVal title As String, ByVal drawnBy As String, ByVal dt As String, ByVal paper As Long, ByVal sn As Double, ByVal sd As Double, ByVal iso As Boolean, ByVal hidden As Boolean, ByVal cmarks As Boolean, ByVal items As Boolean)
    Dim fld As String, pth As String, dpth As String, n As Integer, er As Long, wr As Long
    CUR = "Drawing (could not save the part next to the macro, so no drawing was made)"
    fld = swApp.GetCurrentMacroPathName
    fld = Left(fld, InStrRev(fld, "\\"))
    If fld = "" Then Fail: Exit Sub
    n = 1
    pth = fld & base & ".SLDPRT": dpth = fld & base & ".SLDDRW"
    Do While Dir(pth) <> "" Or Dir(dpth) <> ""
        n = n + 1
        pth = fld & base & " (" & n & ").SLDPRT": dpth = fld & base & " (" & n & ").SLDDRW"
    Loop
    Part.Extension.CustomPropertyManager("").Add3 "Description", 30, title, 2
    If Not Part.Extension.SaveAs(pth, 0, 1, Nothing, er, wr) Then Fail: Exit Sub
    SAVEDP = pth
    CUR = "Drawing (could not be created; set a default drawing template in Tools > Options > Default Templates)"
    Dim tpl As String, Dwg As Object, sh As Object, v As Object, pr As Variant
    tpl = swApp.GetUserPreferenceStringValue(10)
    If tpl = "" Then Fail: Exit Sub
    Set Dwg = swApp.NewDocument(tpl, paper, 0, 0)
    If Dwg Is Nothing Then Fail: Exit Sub
    Set sh = Dwg.GetCurrentSheet
    If sn > 0 Then sh.SetScale sn, sd, True, False
    CUR = "Drawing views"
    If Not Dwg.Create3rdAngleViews2(pth) Then Fail
    If iso Then
        pr = sh.GetProperties2
        Dwg.CreateDrawViewFromModelView3 pth, "*Isometric", pr(5) * 0.78, pr(6) * 0.7, 0
    End If
    Set v = Dwg.GetFirstView
    If Not v Is Nothing Then Set v = v.GetNextView
    Do While Not v Is Nothing
        If hidden And v.GetOrientationName <> "*Isometric" Then v.SetDisplayMode3 False, 1, False, True Else v.SetDisplayMode3 False, 2, False, True
        If cmarks Then
            On Error Resume Next
            v.AutoInsertCenterMarks2 7, 0, True, True, True, 0.0025, 0.001, True, False, 0
            On Error GoTo 0
        End If
        Set v = v.GetNextView
    Loop
    If items Then
        Dwg.ClearSelection2 True
        Dwg.InsertModelAnnotations3 0, 32768 + 1048576, True, False, False, True
        ' if none came in (SOLIDWORKS sometimes skips this from a macro), tell the student how to add them
        Dim nd As Long, dv As Object
        nd = 0
        Set dv = Dwg.GetFirstView
        Do While Not dv Is Nothing
            nd = nd + dv.GetDimensionCount4
            Set dv = dv.GetNextView
        Loop
        If nd = 0 Then DWGNOTE = vbCrLf & "To show the dimensions on the drawing, use Insert > Model Items (Source: Entire model)."
    End If
    Dwg.Extension.CustomPropertyManager("").Add3 "DrawnBy", 30, drawnBy, 2
    Dwg.Extension.CustomPropertyManager("").Add3 "DrawnDate", 30, dt, 2
    Dwg.ForceRebuild3 False
    CUR = "Drawing (could not be saved)"
    If Dwg.Extension.SaveAs(dpth, 0, 1, Nothing, er, wr) Then SAVEDD = dpth Else Fail
End Sub
`;function en(c,e,t){const s=c.features.filter(y=>y.seq<e.seq).length;let n;try{n=Ve(c,{upTo:s})}catch{return null}const i=n&&n.mesh;if(!i)return null;const o=t.n,a=o[0]*t.o[0]+o[1]*t.o[1]+o[2]*t.o[2],l=i.pos,u=i.tv,r=Object.values(e.points).filter(y=>!y.origin),d=r.length?r.reduce((y,k)=>y+k.x,0)/r.length:0,h=r.length?r.reduce((y,k)=>y+k.y,0)/r.length:0,f=((y,k)=>[0,1,2].map(I=>t.o[I]+t.u[I]*y+t.v[I]*k))(d,h);let m=null,g=-1/0;return i.faces.forEach(y=>{if(y.planar&&!(y.n[0]*o[0]+y.n[1]*o[1]+y.n[2]*o[2]<.9999||Math.abs(y.d-a)>.001))for(const k of y.tris){const I=[0,1,2].map(C=>[l[u[k*3+C]*3],l[u[k*3+C]*3+1],l[u[k*3+C]*3+2]]),S=[0,1,2].map(C=>(I[0][C]+I[1][C]+I[2][C])/3),b=I[1].map((C,A)=>C-I[0][A]),T=I[2].map((C,A)=>C-I[0][A]),F=[b[1]*T[2]-b[2]*T[1],b[2]*T[0]-b[0]*T[2],b[0]*T[1]-b[1]*T[0]],P=Math.hypot(...F)/2;if(P<1e-6)continue;const O=[0,1,2].every(C=>{const A=I[C],v=I[(C+1)%3].map((J,U)=>J-A[U]),M=f.map((J,U)=>J-A[U]),V=[v[1]*M[2]-v[2]*M[1],v[2]*M[0]-v[0]*M[2],v[0]*M[1]-v[1]*M[0]];return V[0]*o[0]+V[1]*o[1]+V[2]*o[2]>=-1e-9}),E=(O?1e9:0)+P;E>g&&(g=E,m=O?f:S)}}),m}function tn(c,e,t,s){let n;try{n=Ve(c,{upTo:e})}catch{return null}const i=n&&n.mesh;if(!i)return null;const o=i.pos,a=i.tv;let l=null,u=0;for(const r of i.faces)if(!(!r.planar||r.n[0]*t[0]+r.n[1]*t[1]+r.n[2]*t[2]<.9999||Math.abs(r.d-s)>.001))for(const d of r.tris){const h=[0,1,2].map(g=>[o[a[d*3+g]*3],o[a[d*3+g]*3+1],o[a[d*3+g]*3+2]]),p=h[1].map((g,y)=>g-h[0][y]),f=h[2].map((g,y)=>g-h[0][y]),m=Math.hypot(p[1]*f[2]-p[2]*f[1],p[2]*f[0]-p[0]*f[2],p[0]*f[1]-p[1]*f[0]);m>u&&(u=m,l=[0,1,2].map(g=>(h[0][g]+h[1][g]+h[2][g])/3))}return l}const Bt=[["M2",2.4],["M2.5",2.9],["M3",3.4],["M4",4.5],["M5",5.5],["M6",6.6],["M8",9],["M10",11],["M12",13.5],["M14",15.5],["M16",17.5],["M20",22]],yt=c=>{const e=Math.hypot(c[0],c[1],c[2])||1;return[c[0]/e,c[1]/e,c[2]/e]},dt=(c,e)=>[c[1]*e[2]-c[2]*e[1],c[2]*e[0]-c[0]*e[2],c[0]*e[1]-c[1]*e[0]];function Vt(c){if(c.kind==="line"||c.kind==="edge")return[c.a.map((a,l)=>(a+c.b[l])/2)];const e=yt(c.n);let t=c.a?c.a.map((a,l)=>a-c.c[l]):null;(!t||Math.hypot(...t)<1e-9)&&(t=dt(e,Math.abs(e[0])<.9?[1,0,0]:[0,1,0]));const s=t[0]*e[0]+t[1]*e[1]+t[2]*e[2];t=yt(t.map((a,l)=>a-e[l]*s));const n=dt(e,t);let i=2*Math.PI;if(c.kind==="arc"){const a=c.a.map((r,d)=>r-c.c[d]),l=c.b.map((r,d)=>r-c.c[d]),u=dt(a,l);i=Math.atan2(u[0]*e[0]+u[1]*e[1]+u[2]*e[2],a[0]*l[0]+a[1]*l[1]+a[2]*l[2]),i<=1e-9&&(i+=2*Math.PI)}const o=a=>c.c.map((l,u)=>l+c.r*(t[u]*Math.cos(a)+n[u]*Math.sin(a)));return c.kind==="arc"?[o(i/2),o(i/2+Math.PI)]:[o(Math.PI/3)]}function es(c,e={}){const t=e.sub||null,s=[...c.features].sort((A,x)=>A.seq-x.seq)[0],n=s&&s.type==="imported"&&!s.suppressed?s:null,i=A=>A?String(A).replace(/[^\\/]*$/,""):"",o=n?[`    Set Part = OpenSource(${R(n.p.part||"")}, ${R(n.p.file||"")}, ${R(i(n.p.path))}, ${R(n.name||"")})`,`    If Part Is Nothing Then CUR = ${R((n.name||"Imported body")+" (the file it came from was not found, so the part was started empty)")}: Fail: Set Part = swApp.NewDocument(tpl, 0, 0, 0)`]:["    Set Part = swApp.NewDocument(tpl, 0, 0, 0)"],a=[...t?[`Sub ${t}()`,"    Set SKN = New Collection",`    PFX = ${R(c.name+": ")}`]:[Qt,"Sub main()"],"    Set swApp = Application.SldWorks","    Dim tpl As String","    tpl = swApp.GetUserPreferenceStringValue(8)",'    If tpl = "" Then MsgBox "Set a default part template in SOLIDWORKS (Tools > Options > Default Templates) first.": Exit Sub',...o,'    If Part Is Nothing Then MsgBox "Could not create a new part.": Exit Sub',"    Set SM = Part.SketchManager","    Part.Extension.SetUserPreferenceInteger 263, 0, 4  ' MMGS units","    Dim oldInput As Boolean","    oldInput = swApp.GetUserPreferenceToggle(10)","    swApp.SetUserPreferenceToggle 10, False  ' do not pop up Modify for each dimension","    NFAIL = 0","    Dim ok As Boolean","    Dim fe As Object","    Dim fe2 As Object"],l=[...c.sketches.map(A=>({k:"s",o:A})),...c.features.map(A=>({k:"f",o:A}))].sort((A,x)=>A.o.seq-x.o.seq),u=new Set;let r=0;const d=[],h={},p={},f=A=>A.map(H).join(", "),m=new Set(c.features.filter(A=>A.type==="hole").map(A=>A.sketch)),g=new Set(c.features.filter(A=>A.type!=="hole"&&A.sketch).map(A=>A.sketch)),y=A=>c.features.indexOf(A),k=A=>{try{const x=Ve(c,{upTo:y(A)+1});return x.props&&x.results[A.id]&&!x.results[A.id].error?{...x.props,res:x.results[A.id]}:null}catch{return null}},I=A=>A?`MassErr(${f(A.com)}, ${H(A.volume)})`:"True",S=A=>{if(u.has(A.id))return;u.add(A.id);const x=We(A),v=(D,N)=>[0,1,2].map(B=>x.o[B]+x.u[B]*D+x.v[B]*N),M=D=>{const N=A.points[D];return v(N.x,N.y)};a.push("",`    ' ---- ${A.name} ----`),a.push("    Part.ClearSelection2 True");const V={Front:"Front Plane",Top:"Top Plane",Right:"Right Plane"}[A.plane];if(a.push(`    CUR = ${R(A.name+" (could not place the sketch, so it and its feature were skipped)")}`),V)a.push(`    SelectPlane ${R(V)}`);else if(A.refPlane&&p[A.refPlane])a.push(`    SelPlaneM ${R(p[A.refPlane][0])}, 0`);else{const D=en(c,A,x),N=H(x.n[0]*x.o[0]+x.n[1]*x.o[1]+x.n[2]*x.o[2]);D?a.push(`    If Not SelFaceAt(${f(D)}, ${f(x.n)}) Then PlaneAt ${f(x.n)}, ${N}`):a.push(`    PlaneAt ${f(x.n)}, ${N}`)}a.push(`    If BeginSketch(${f(x.u)}, ${f(x.v)}) Then`);const J={};h[A.id]=J;for(const D of Object.values(A.entities)){const N="e"+ ++r;J[D.id]=N,a.push(`    Dim ${N} As Object`);const B=D.construction?"True":"False";D.type==="line"?a.push(`    Set ${N} = MkLine(${f(M(D.p1))}, ${f(M(D.p2))}, ${B})`):D.type==="circle"?a.push(`    Set ${N} = MkCircle(${f(M(D.c))}, ${H(D.r)}, ${B})`):D.type==="arc"&&a.push(`    Set ${N} = MkArc(${f(M(D.c))}, ${f(M(D.s))}, ${f(M(D.e))}, ${B})`)}for(const D of Object.values(A.points))D.sp&&a.push(`    MkPoint ${f(v(D.x,D.y))}`);const U={};for(const D of Object.values(A.entities)){const N=D.type==="line"?[D.p1,D.p2]:D.type==="arc"?[D.s,D.e,D.c]:[D.c];for(const B of N)U[B]=(U[B]||0)+1}for(const D of Object.values(A.points))D.sp&&(U[D.id]=(U[D.id]||0)+1);for(const[D,N]of Object.entries(U))N>1&&A.points[D]&&a.push(`    MergeAt ${f(M(D))}`);const z=(D,N)=>D==="O"?`SelO(${N})`:A.points[D]?`SelP(${f(M(D))}, ${N})`:J[D]?`SelE(${J[D]}, ${N})`:"False",fe=(D,N)=>`${z(D,"False")}`.concat(` And ${z(N,"True")}`),X=D=>D.map((N,B)=>z(N,B?"True":"False")).join(" And "),pe=D=>A.points[D]||D==="O"?"pt":A.entities[D]?A.entities[D].type:null;for(const D of A.constraints){const N=D.type;if(D.dim)continue;a.push(`    CUR = ${R(A.name+": "+(ds[D.type]||D.type)+" relation")}`);const B=D.refs;switch(N){case"coincident":case"pointOnLine":case"pointOnCircle":a.push(`    ok = ${fe(B[0],B[1])}: Rel ok, "sgCOINCIDENT"`);break;case"midpoint":a.push(`    ok = ${fe(B[0],B[1])}: Rel ok, "sgATMIDDLE"`);break;case"horizontal":case"vertical":{const G=B.length>1&&pe(B[0])==="pt";a.push(`    ok = ${X(B)}: RelHV ok, ${N==="horizontal"?"True":"False"}, ${G?"True":"False"}`);break}case"parallel":a.push(`    ok = ${X(B)}: Rel ok, "sgPARALLEL"`);break;case"perpendicular":a.push(`    ok = ${X(B)}: Rel ok, "sgPERPENDICULAR"`);break;case"collinear":a.push(`    ok = ${X(B)}: Rel ok, "sgCOLINEAR"`);break;case"equal":a.push(`    ok = ${X(B)}: Rel ok, "sgSAMELENGTH"`);break;case"concentric":a.push(`    ok = ${X(B)}: Rel ok, "sgCONCENTRIC"`);break;case"tangent":a.push(`    ok = ${X(B)}: Rel ok, "sgTANGENT"`);break;case"fix":a.push(`    ok = ${X(B)}: Rel ok, "sgFIXED"`);break;case"symmetric":a.push(`    ok = ${X(B)}: Rel ok, "sgSYMMETRIC"`);break;case"offset":{const G=pe(B[0]);a.push(`    ok = ${X(B.slice(0,2))}: Rel ok, ${G==="line"?'"sgPARALLEL"':'"sgCONCENTRIC"'}`);break}case"onModel":{const G=B[0],q=A.points[G]?M(G):null;D.what==="mvertex"?a.push(`    ok = ${z(G,"False")} And SelModelAt("vertex", ${f(q)}, True): Rel ok, "sgCOINCIDENT"`):D.what==="mmid"?a.push(`    ok = ${z(G,"False")} And SelModelAt("mid", ${f(q)}, True): Rel ok, "sgATMIDDLE"`):D.what==="medge"?a.push(`    ok = ${z(G,"False")} And SelModelAt("edge", ${f(q)}, True): Rel ok, "sgCOINCIDENT"`):D.what==="mcircle"?a.push(`    ok = ${z(G,"False")} And SelModelAt("round", ${f(q)}, True): Rel ok, "sgCOINCIDENT"`):D.what==="cthru"&&D.at?a.push(`    ok = ${z(G,"False")} And SelModelAt("vertex", ${f(v(D.at[0],D.at[1]))}, True): Rel ok, "sgCOINCIDENT"`):D.what==="mcenter"?a.push(`    ok = ${z(G,"False")} And SelModelAt("center", ${f(q)}, True): Rel ok, "sgCONCENTRIC"`):a.push(`    ok = ${z(G,"False")}: Rel ok, "sgFIXED"`);break}}}for(const D of A.constraints){if(!D.dim)continue;a.push(`    CUR = ${R(A.name+": dimension "+(D.name||"")+" = "+H(D.value))}`);let N=fs(D,A);const B=D.driven?"True":"False",G=D.type==="dAngle"?D.value*Math.PI/180:D.value/1e3,q=D.type==="dHoriz"?1:D.type==="dVert"?2:0;if(D.type==="dOffset"){const me=A.entities[D.refs[0]],be=A.entities[D.refs[1]];if(!me||!be)continue;if(me.type!=="line"){a.push(`    ok = ${X(D.refs)}: Rel ok, "sgCONCENTRIC"`);continue}if(a.push(`    ok = ${X(D.refs)}: Rel ok, "sgPARALLEL"`),!D.off&&!D.pos){const Ae=we=>[(A.points[we.p1].x+A.points[we.p2].x)/2,(A.points[we.p1].y+A.points[we.p2].y)/2],[oe,Se]=[Ae(me),Ae(be)];N={x:(oe[0]+Se[0])/2,y:(oe[1]+Se[1])/2}}a.push(`    ok = ${X(D.refs)}: Dimn ok, 0, ${f(v(N.x,N.y))}, ${H(G)}, ${B}`);continue}const le=f(v(N.x,N.y));["dDist","dHoriz","dVert","dPtLine","dLineLine","dAngle"].includes(D.type)?a.push(`    ok = ${X(D.refs)}: Dimn ok, ${q}, ${le}, ${H(G)}, ${B}`):(D.type==="dDiameter"||D.type==="dRadius")&&a.push(`    ok = ${z(D.refs[0],"False")}: Dimn ok, 0, ${le}, ${H(G)}, ${B}`)}a.push(`    EndSketch ${R(A.name)}, ${R("k"+A.id)}`,"    Else","        Fail","    End If")},b=(A,x,v,M,V)=>{const J=V.startsWith("MassErr")?V:`IIf(${V}, 0, 1)`,U=()=>{a.push("        Part.ClearSelection2 True");for(const z of v)a.push("        "+z)};a.push("    Set fe = Nothing","    BESTK = -1","    BESTE = 1E+30",`    For FLIPK = 0 To ${x}`),U(),a.push(`        If ok Then Set fe = ${M}`,"        If Not fe Is Nothing Then",`            If ${x} = 0 Then Exit For`,`            ERRV = ${J}`,"            If ERRV < BESTE Then BESTE = ERRV: BESTK = FLIPK","            If ERRV < 0.000001 Then Exit For","            DelFeat fe","            Set fe = Nothing","        End If","    Next FLIPK"),a.push("    If fe Is Nothing And BESTK >= 0 Then","        FLIPK = BESTK"),U(),a.push(`        If ok Then Set fe = ${M}`,"    End If",`    NameFeat fe, ${R(A)}`)},T=(A,x)=>{const v=A.flatMap(M=>p[M]||[]);return v.length?v.map(M=>`ok = SelFeat(${R(M)}, ${x}) And ok`):["ok = False"]},F=(A,x)=>A?A.kind==="axis"?[`ok = AxisSel(${R(A.axis)}, ${x}) And ok`]:A.kind==="edge"?[`ok = SelEdgeAt(${f(Vt(A)[0])}, ${x}) And ok`]:A.kind==="round"?[`ok = SelCircAt(${f(A.c)}, ${f(yt(A.n))}, ${x}) And ok`]:["ok = False"]:["ok = False"],P=A=>{A&&A.kind==="axis"&&a.push(`    MkAxis ${R(A.axis)}`)},O=(A,x,v)=>{if(!A)return["ok = False"];if(A.kind==="std")return[`ok = SelPlaneM(${R(A.name+" Plane")}, ${x}) And ok`];if(A.kind==="plane")return p[A.id]?[`ok = SelPlaneM(${R(p[A.id][0])}, ${x}) And ok`]:["ok = False"];if(A.kind==="face"){const M=tn(c,v,A.n,A.d);return M?[`ok = SelFaceAt(${f(M)}, ${f(A.n)}, ${x}) And ok`]:["ok = False"]}return["ok = False"]};for(const A of l){if(A.k==="s"){if(m.has(A.o.id)&&!g.has(A.o.id))continue;S(A.o);continue}const x=A.o;if(x.suppressed)continue;const v=x.p,M=x.name||Te[x.type].base;if(a.push("",`    ' ---- ${M} ----`,`    CUR = ${R(M+" (feature could not be created)")}`),p[x.id]=[M],x.type==="imported"){x!==n&&a.push(`    CUR = ${R(M+" (only an imported body at the start of a part can be exported)")}`,"    Fail");continue}if(x.type==="plane"){const N=ze(c,x);if(!N){a.push("    Fail");continue}const B=H(N.n[0]*N.o[0]+N.n[1]*N.o[1]+N.n[2]*N.o[2]),G=["ok = True",...O(v.ref,0,y(x))],q=Math.abs(v.d||0);q<1e-9?b(M,0,G,"Part.FeatureManager.InsertRefPlane(4, 0, 0, 0, 0, 0)","True"):b(M,1,G,`Part.FeatureManager.InsertRefPlane(8 + 256 * FLIPK, ${H(q/1e3)}, 0, 0, 0, 0)`,`PlaneOK(fe, ${f(N.n)}, ${B})`);continue}if(x.type==="fillet"||x.type==="chamfer"){const N=["ok = True"];for(const B of v.edges||[]){const G=Vt(B);N.push(G.length>1?`If Not SelEdgeAt(${f(G[0])}, 1) Then ok = SelEdgeAt(${f(G[1])}, 1) And ok`:`ok = SelEdgeAt(${f(G[0])}, 1) And ok`)}if(N.push("If Not ok Then CUR = "+R(M+" (some edges were not found)")+": Fail: ok = Part.SelectionManager.GetSelectedObjectCount2(-1) > 0"),x.type==="fillet")b(M,0,N,`Part.FeatureManager.FeatureFillet3(195, ${H(v.r/1e3)}, 0, 0, 0, 0, 0, VA, VA, VA, VA, VA, VA, VA)`,"True");else{const B=k(x),G=B&&B.res.cornerPts&&B.res.cornerPts[0],q=G?`EdgeThru(${f(G[0])}) And EdgeThru(${f(G[1])})`:"True",le=v.mode==="distDist"?`Part.FeatureManager.InsertFeatureChamfer(4 + FLIPK, 2, ${H(v.d/1e3)}, 0, ${H((v.d2||v.d)/1e3)}, 0, 0, 0)`:`Part.FeatureManager.InsertFeatureChamfer(4 + FLIPK, 1, ${H(v.d/1e3)}, ${Je(v.angle||45)}, 0, 0, 0, 0)`;b(M,1,N,le,q)}continue}if(x.type==="lpattern"||x.type==="cpattern"||x.type==="mirror"){const N=k(x);if(x.type==="lpattern"){P(v.dir1),v.dir2on&&P(v.dir2);const B=["ok = True",...F(v.dir1,1),...v.dir2on?F(v.dir2,2):[],...T(v.seeds||[],4)],G=Math.max(1,Math.round(v.n1)),q=v.dir2on?Math.max(1,Math.round(v.n2)):1;b(M,v.dir2on?3:1,B,`Part.FeatureManager.FeatureLinearPattern5(${G}, ${H(v.d1/1e3)}, ${q}, ${H((v.d2||10)/1e3)}, (FLIPK And 1) <> 0, (FLIPK And 2) <> 0, "NULL", "NULL", False, False, False, False, False, False, False, False, False, False, 0, 0, False, False)`,I(N))}else if(x.type==="cpattern"){P(v.axis);const B=["ok = True",...F(v.axis,1),...T(v.seeds||[],4)],G=Math.max(1,Math.round(v.n)),q=v.equal&&v.angle>=360-1e-9,le=Je(q?360:v.angle);b(M,q?0:1,B,`Part.FeatureManager.FeatureCircularPattern5(${G}, ${le}, FLIPK = 1, "NULL", False, ${v.equal?"True":"False"}, False, False, False, False, 1, 0, "NULL", False)`,I(N))}else{const B=["ok = True",...O(v.plane,2,y(x)),...T(v.seeds||[],1)];b(M,0,B,"Part.FeatureManager.InsertMirrorFeature2(False, False, False, False, 0)","True")}continue}const V=c.sketches.find(N=>N.id===x.sketch);if(!V){a.push("    Fail");continue}if(x.type==="hole"){const N=We(V),B=Object.values(V.points).filter(oe=>oe.sp),q=(v.rev?N.n.map(oe=>-oe):N.n).map(oe=>-oe),le=Bt.reduce((oe,Se)=>Math.abs(Se[1]-v.dia)<Math.abs(oe[1]-v.dia)?Se:oe,Bt[0])[0],me=v.end==="throughAll",be=me?10:v.depth;let Ae;v.htype==="cbore"?Ae=`0, 33, ${R(le)}, ${me?"True":"False"}, ${H(v.dia)}, ${H(be)}, ${H(v.cbDia/1e3)}, ${H(v.cbDepth/1e3)}`:v.htype==="csink"?Ae=`1, 36, ${R(le)}, ${me?"True":"False"}, ${H(v.dia)}, ${H(be)}, ${H(v.csDia/1e3)}, ${Je(v.csAngle||90)}`:Ae=`2, 40, ${R(le)}, ${me?"True":"False"}, ${H(v.dia)}, ${H(be)}, -1, -1`,!me&&!v.tip&&d.push(M+": SOLIDWORKS Hole Wizard holes always have a drill point."),p[x.id]=[],B.forEach((oe,Se)=>{const we=[0,1,2].map(tt=>N.o[tt]+N.u[tt]*oe.x+N.v[tt]*oe.y),St=Se?M+"-"+(Se+1):M;p[x.id].push(St),a.push(`    Set fe = MkHole(${f(we)}, ${f(q)}, ${Ae})`,`    NameFeat fe, ${R(St)}`)});continue}if(S(V),x.type==="revolve"||x.type==="revcut"){const N=mt(V,v.axis),B=N&&h[V.id]&&h[V.id][N.id];if(!B){a.push("    Fail");continue}const G=Math.min(360,Math.max(.01,v.angle||360)),q=G>=360-1e-9,le=v.end1==="midPlane"&&!q,me=k(x),be=`SkName(${R("k"+V.id)}, ${R(V.name)})`,Ae=[`ok = SelectSketch(${be})`,`If ok Then ok = Part.Extension.SelectByID2(${B}.GetName & "@" & ${be}, "EXTSKETCHSEGMENT", 0, 0, 0, True, 4, Nothing, 0)`];b(M,q||le?0:1,Ae,`Part.FeatureManager.FeatureRevolve2(True, True, False, ${x.type==="revcut"?"True":"False"}, FLIPK = 1, False, ${le?6:0}, 0, ${Je(G)}, 0, False, False, 0, 0, 0, 0, 0, ${v.merge===!1?"False":"True"}, True, True)`,I(me));continue}const J=x.type==="cut";let U=!v.dir2,z=qe[v.end1]!==void 0?qe[v.end1]:0,fe=qe[v.end2]!==void 0?qe[v.end2]:0;v.end1==="throughAllBoth"&&(U=!1,z=1,fe=1),v.end1==="midPlane"&&(U=!0);const X=H((v.d1||10)/1e3),pe=H((v.d2||10)/1e3),D=v.rev?"True":"False";a.push(`    If SelectSketch(SkName(${R("k"+V.id)}, ${R(V.name)})) Then`),J?a.push(`        Set fe = Part.FeatureManager.FeatureCut4(${U?"True":"False"}, ${v.flip?"True":"False"}, ${D}, ${z}, ${fe}, ${X}, ${pe}, False, False, False, False, 0, 0, False, False, False, False, False, True, True, True, True, False, 0, 0, False, False)`):a.push(`        Set fe = Part.FeatureManager.FeatureExtrusion3(${U?"True":"False"}, False, ${D}, ${z}, ${fe}, ${X}, ${pe}, False, False, False, False, 0, 0, False, False, False, False, ${v.merge===!1?"False":"True"}, True, True, 0, 0, False)`),a.push(`        NameFeat fe, ${R(M)}`,"    Else","        Fail","    End If")}c.material&&c.material.name&&a.push("",`    SetMat ${R(c.material.name)}`);let E=null;try{const A=Ve(c);E=A.props?A.props.volume:null}catch{E=null}if(a.push("","    Part.ClearSelection2 True",'    Part.ShowNamedView2 "*Isometric", 7',"    Part.ViewZoomtofit2","    Dim VMSG As String",'    VMSG = ""'),E&&a.push(`    If Abs(PartVolume() - ${H(E)}) > ${H(.002*E+.01)} Then VMSG = vbCrLf & vbCrLf & "Check: the volume in SOLIDWORKS is " & Format(PartVolume(), "0.00") & " mm^3 but it was ${E.toFixed(2)} mm^3 in Classroom CAD."`),t)return a.push("","    swApp.SetUserPreferenceToggle 10, oldInput","    Part.ClearSelection2 True",`    If VMSG <> "" Then AMSG = AMSG & vbCrLf & ${R(c.name+":")} & Mid(VMSG, 5)`,`    SavePart ${R(e.save)}`,"End Sub",""),(d.length?d.map(A=>"' NOTE: "+c.name+": "+A).join(`\r
`)+`\r
`:"")+a.join(`\r
`);const C=c.drawing;if(C){const A=(c.name||"Part").replace(/[^A-Za-z0-9 _.()-]+/g,"_").replace(/^[ .]+|[ .]+$/g,"")||"Part",x={A:0,B:2,A4:6}[C.sheet]??0;let v=0,M=1;C.scale&&C.scale!=="auto"&&([v,M]=C.scale.split(":").map(Number));const V=[C.student,C.period?"Period "+C.period:""].filter(Boolean).join(", "),J=U=>U?"True":"False";a.push("","    ' ---- Drawing ----","    swApp.SetUserPreferenceToggle 10, oldInput",`    MakeDrawing ${R(A)}, ${R(C.title||c.name||"")}, ${R(V)}, ${R(C.date||"")}, ${x}, ${H(v)}, ${H(M)}, ${J(C.views&&C.views.iso&&C.views.iso.on)}, ${J(C.hidden)}, ${J(C.centerMarks)}, ${J(C.modelItems)}`)}return a.push("","    swApp.SetUserPreferenceToggle 10, oldInput","    Part.ClearSelection2 True","    Dim DMSG As String",'    If SAVEDP <> "" Then DMSG = vbCrLf & vbCrLf & "Saved the part: " & SAVEDP','    If SAVEDD <> "" Then DMSG = DMSG & vbCrLf & "Saved the drawing: " & SAVEDD & DWGNOTE','    If NFAIL > 0 Then MsgBox "Done, but " & NFAIL & " item(s) could not be recreated. Add them again in SOLIDWORKS:" & FAILS & VMSG & DMSG, vbInformation, "Classroom CAD" Else MsgBox "Done." & VMSG & DMSG & IIf(SAVEDP = "", vbCrLf & vbCrLf & "Save the part with File > Save As (.SLDPRT).", ""), vbInformation, "Classroom CAD"',"End Sub",""),d.length&&a.unshift(...d.map(A=>"' NOTE: "+A)),a.join(`\r
`)}function sn(c,e="part"){const t=c.positions,s=t.length/9,n=new ArrayBuffer(84+s*50),i=new DataView(n),o=("Classroom CAD "+e).slice(0,80);for(let l=0;l<o.length;l++)i.setUint8(l,o.charCodeAt(l)&127);i.setUint32(80,s,!0);let a=84;for(let l=0;l<s;l++){const u=[t[l*9],t[l*9+1],t[l*9+2]],r=[t[l*9+3],t[l*9+4],t[l*9+5]],d=[t[l*9+6],t[l*9+7],t[l*9+8]],h=[r[0]-u[0],r[1]-u[1],r[2]-u[2]],p=[d[0]-u[0],d[1]-u[1],d[2]-u[2]],f=[h[1]*p[2]-h[2]*p[1],h[2]*p[0]-h[0]*p[2],h[0]*p[1]-h[1]*p[0]],m=Math.hypot(...f)||1;for(const g of[f[0]/m,f[1]/m,f[2]/m,...u,...r,...d])i.setFloat32(a,g,!0),a+=4;i.setUint16(a,0,!0),a+=2}return n}const De=c=>{const e=(Math.round(c*1e6)/1e6).toString();return e==="-0"?"0":e},je=c=>{const e=(Math.round(c*1e9)/1e9).toString();return e==="-0"?"0":e},ye=c=>'"'+String(c).replace(/"/g,'""')+'"',$t=c=>String(c||"Part").replace(/[^A-Za-z0-9 _.()-]+/g,"_").replace(/^[ .]+|[ .]+$/g,"")||"Part",nn={coincident:0,concentric:1,perpendicular:2,parallel:3,tangent:4,distance:5,angle:6},on={Front:1,Top:2,Right:3},an=`Dim ASMDIR As String
Dim AMSG As String
Dim LASTP As String
Dim Asm As Object
Dim MU As Object
Dim NCOMP As Integer
Dim CMPS(200) As Object
Dim CXF(200) As Variant
Dim CFIX(200) As Boolean
Dim NMATE As Integer
Dim MFAIL As String
Dim NMFAIL As Integer
Dim XNOTE As String
Dim NXOK As Integer
Dim XNAMES As String
`,rn=`
' ---------- assembly helpers ----------
' A file name not used by a document that is already open (SOLIDWORKS cannot open two files with one name).
Function FreeName(ByVal base As String, ByVal ext As String) As String
    Dim nm As String, k As Integer, v As Variant, i As Long, used As Boolean
    k = 1
    nm = base
    Do
        used = Dir(ASMDIR & nm & ext) <> ""
        v = swApp.GetDocuments
        If Not used And Not IsEmpty(v) Then
            For i = 0 To UBound(v)
                If LCase(v(i).GetTitle) = LCase(nm & ext) Or LCase(v(i).GetTitle) = LCase(nm) Then used = True
            Next i
        End If
        If Not used Then Exit Do
        k = k + 1
        nm = base & " (" & k & ")"
    Loop
    FreeName = nm
End Function

Sub SavePart(ByVal base As String)
    Dim pth As String, er As Long, wr As Long
    LASTP = ""
    If Part Is Nothing Then Exit Sub
    pth = ASMDIR & FreeName(base, ".SLDPRT") & ".SLDPRT"
    If Part.Extension.SaveAs(pth, 0, 1, Nothing, er, wr) Then
        LASTP = pth
    Else
        CUR = "saving " & base & ".SLDPRT"
        Fail
    End If
End Sub

Function MkXf(ByVal a As Variant) As Object
    Dim d(15) As Double, i As Integer
    For i = 0 To 15
        d(i) = a(i)
    Next i
    ' the extra parentheses pass the array by value; passed by reference SOLIDWORKS ignores it
    Set MkXf = MU.CreateTransform((d))
End Function

Sub PlaceComp(ByVal k As Integer)
    Dim ok As Boolean
    ok = False
    On Error Resume Next
    ok = CMPS(k).SetTransformAndSolve2(MkXf(CXF(k)))
    If Not ok Then CMPS(k).Transform2 = MkXf(CXF(k))
End Sub

Function AddComp(ByVal pth As String, ByVal xf As Variant, ByVal fixd As Boolean) As Integer
    Dim c As Object
    AddComp = 0
    If pth = "" Then Exit Function
    On Error Resume Next
    Set c = Asm.AddComponent5(pth, 0, "", False, "", xf(9), xf(10), xf(11))
    If c Is Nothing Then Exit Function
    NCOMP = NCOMP + 1
    Set CMPS(NCOMP) = c
    CXF(NCOMP) = xf
    CFIX(NCOMP) = fixd
    PlaceComp NCOMP
    AddComp = NCOMP
End Function

Sub FixComp(ByVal k As Integer, ByVal fx As Boolean)
    On Error Resume Next
    Asm.ClearSelection2 True
    CMPS(k).Select4 False, Nothing, False
    If fx Then Asm.FixComponent Else Asm.UnfixComponent
    Asm.ClearSelection2 True
End Sub

' Are all components where Classroom CAD has them?
Function PosOK() As Boolean
    Dim k As Integer, a As Variant, i As Integer
    PosOK = True
    For k = 1 To NCOMP
        a = CMPS(k).Transform2.ArrayData
        For i = 0 To 8
            If Abs(a(i) - CXF(k)(i)) > 0.00002 Then PosOK = False: Exit Function
        Next i
        For i = 9 To 11
            If Abs(a(i) - CXF(k)(i)) > 0.00002 Then PosOK = False: Exit Function
        Next i
    Next k
End Function

Sub RestorePos()
    Dim k As Integer
    For k = 1 To NCOMP
        If Not CFIX(k) Then PlaceComp k
    Next k
    Asm.EditRebuild3
End Sub

Function Hyp(ByVal x As Double, ByVal y As Double, ByVal z As Double) As Double
    ' (Sqr(0) raises "Invalid procedure call" inside SOLIDWORKS)
    Dim s As Double
    s = x * x + y * y + z * z
    If s > 0 Then Hyp = Sqr(s) Else Hyp = 0
End Function

' Select a mate reference (part coordinates in mm). kind: 0 face, 1 straight edge, 2 circular edge,
' 3 round face (axis point, direction, radius), 4 vertex, 5 standard plane (sp: 1 Front, 2 Top, 3 Right), 6 origin.
' ck = 0 means the assembly itself.
Function SelRef(ByVal ck As Integer, ByVal kind As Integer, ByVal sp As Integer, ByVal px As Double, ByVal py As Double, ByVal pz As Double, ByVal dx As Double, ByVal dy As Double, ByVal dz As Double, ByVal r As Double, ByVal bx As Double, ByVal qy As Double, ByVal bz As Double) As Boolean
    Dim f As Object, n As Integer, tn As String, md As Object, bodies As Variant, b As Variant, items As Variant, it As Variant
    Dim best As Object, bd As Double, d As Double, sf As Object, cp As Variant, nv As Variant, cv As Object, sv As Object, ev As Object, a1 As Variant, a2 As Variant
    Dim sd As Object, ent As Object
    SelRef = False
    On Error Resume Next
    Set sd = Asm.SelectionManager.CreateSelectData
    sd.Mark = 1
    px = px / 1000#: py = py / 1000#: pz = pz / 1000#: r = r / 1000#: bx = bx / 1000#: qy = qy / 1000#: bz = bz / 1000#
    If kind >= 5 Then
        If ck = 0 Then Set f = Asm.FirstFeature Else Set f = CMPS(ck).FirstFeature
        n = 0
        Do While Not f Is Nothing
            tn = f.GetTypeName2
            If kind = 5 And tn = "RefPlane" Then
                n = n + 1
                If n = sp Then SelRef = f.Select2(True, 1): Exit Function
            End If
            If kind = 6 And tn = "OriginProfileFeature" Then SelRef = f.Select2(True, 1): Exit Function
            Set f = f.GetNextFeature
        Loop
        Exit Function
    End If
    If ck = 0 Then Exit Function
    Set md = CMPS(ck).GetModelDoc2
    If md Is Nothing Then Exit Function
    bodies = md.GetBodies2(0, True)
    If IsEmpty(bodies) Then Exit Function
    bd = 0.0001
    Set best = Nothing
    For Each b In bodies
        If kind = 0 Or kind = 3 Then items = b.GetFaces
        If kind = 1 Or kind = 2 Then items = b.GetEdges
        If kind = 4 Then items = b.GetVertices
        If Not IsEmpty(items) Then
            For Each it In items
                d = 1
                If kind = 0 Then
                    Set sf = it.GetSurface
                    If sf.IsPlane Then
                        nv = it.Normal
                        If nv(0) * dx + nv(1) * dy + nv(2) * dz > 0.999 Then
                            cp = it.GetClosestPointOn(px, py, pz)
                            d = Hyp(cp(0) - px, cp(1) - py, cp(2) - pz)
                        End If
                    End If
                ElseIf kind = 3 Then
                    Set sf = it.GetSurface
                    If sf.IsCylinder Then
                        cp = sf.CylinderParams
                        If Abs(Abs(cp(3) * dx + cp(4) * dy + cp(5) * dz) - 1) < 0.0001 And Abs(cp(6) - r) < 0.00003 Then
                            ' distance from the reference axis point to this cylinder's axis
                            d = Hyp((py - cp(1)) * cp(5) - (pz - cp(2)) * cp(4), (pz - cp(2)) * cp(3) - (px - cp(0)) * cp(5), (px - cp(0)) * cp(4) - (py - cp(1)) * cp(3))
                        End If
                    End If
                ElseIf kind = 1 Then
                    Set cv = it.GetCurve
                    If cv.IsLine Then
                        Set sv = it.GetStartVertex: Set ev = it.GetEndVertex
                        If Not sv Is Nothing And Not ev Is Nothing Then
                            a1 = sv.GetPoint: a2 = ev.GetPoint
                            d = Hyp(a1(0) - px, a1(1) - py, a1(2) - pz) + Hyp(a2(0) - bx, a2(1) - qy, a2(2) - bz)
                            If Hyp(a2(0) - px, a2(1) - py, a2(2) - pz) + Hyp(a1(0) - bx, a1(1) - qy, a1(2) - bz) < d Then d = Hyp(a2(0) - px, a2(1) - py, a2(2) - pz) + Hyp(a1(0) - bx, a1(1) - qy, a1(2) - bz)
                        End If
                    End If
                ElseIf kind = 2 Then
                    Set cv = it.GetCurve
                    If cv.IsCircle Then
                        cp = cv.CircleParams
                        If Abs(Abs(cp(3) * dx + cp(4) * dy + cp(5) * dz) - 1) < 0.0001 And Abs(cp(6) - r) < 0.00003 Then
                            d = Hyp(cp(0) - px, cp(1) - py, cp(2) - pz)
                            If bx <> 0 Or qy <> 0 Or bz <> 0 Then
                                ' an arc: it must pass through its start point
                                a1 = it.GetClosestPointOn(bx, qy, bz)
                                d = d + Hyp(a1(0) - bx, a1(1) - qy, a1(2) - bz)
                            End If
                        End If
                    End If
                ElseIf kind = 4 Then
                    a1 = it.GetPoint
                    d = Hyp(a1(0) - px, a1(1) - py, a1(2) - pz)
                End If
                If d < bd Then bd = d: Set best = it
            Next it
        End If
    Next b
    If best Is Nothing Then Exit Function
    Set ent = CMPS(ck).GetCorrespondingEntity(best)
    If ent Is Nothing Then Exit Function
    SelRef = ent.Select4(True, sd)
End Function

' Add a mate between two references (see SelRef), trying alignments until the components stay put.
Sub MateIt(ByVal nm As String, ByVal mt As Integer, ByVal dist As Double, ByVal ang As Double, ByVal r1 As Variant, ByVal r2 As Variant)
    Dim aligns As Variant, flips As Variant, t As Integer, mf As Object, er As Long, okSel As Boolean
    ' closest alignment first, then aligned / anti-aligned, each with and without flip
    aligns = Array(2, 2, 0, 0, 1, 1)
    flips = Array(False, True, False, True, False, True)
    For t = 0 To 5
        Asm.ClearSelection2 True
        okSel = SelRef(r1(0), r1(1), r1(2), r1(3), r1(4), r1(5), r1(6), r1(7), r1(8), r1(9), r1(10), r1(11), r1(12))
        If okSel Then okSel = SelRef(r2(0), r2(1), r2(2), r2(3), r2(4), r2(5), r2(6), r2(7), r2(8), r2(9), r2(10), r2(11), r2(12))
        If Not okSel Then
            NMFAIL = NMFAIL + 1
            MFAIL = MFAIL & vbCrLf & "  - " & nm & " (could not find the faces/edges it uses)"
            Asm.ClearSelection2 True
            Exit Sub
        End If
        Set mf = Nothing
        er = 0
        On Error Resume Next
        Set mf = Asm.AddMate5(mt, aligns(t), flips(t), dist / 1000#, dist / 1000#, dist / 1000#, 0, 0, ang, ang, ang, False, False, 0, er)
        On Error GoTo 0
        If Not mf Is Nothing Then
            Asm.EditRebuild3
            If PosOK() Then
                On Error Resume Next
                mf.Name = nm
                On Error GoTo 0
                NMATE = NMATE + 1
                Asm.ClearSelection2 True
                Exit Sub
            End If
            Asm.ClearSelection2 True
            mf.Select2 False, 0
            Asm.EditDelete
            RestorePos
        End If
    Next t
    Asm.ClearSelection2 True
    NMFAIL = NMFAIL + 1
    MFAIL = MFAIL & vbCrLf & "  - " & nm
End Sub

' ---------- exploded view ----------
' Try one way of adding a step; keep it if the first component moved by (dx, dy, dz) * dist.
' ln: direction line (Mark 2) or Nothing to use the triad axis idx.
Function TryStep(ByVal nm As String, ByVal dist As Double, ByVal dx As Double, ByVal dy As Double, ByVal dz As Double, ByVal ks As Variant, ByVal ln As Object, ByVal idx As Integer, ByVal rv As Boolean, ByVal lastTry As Boolean) As Boolean
    Dim cfg As Object, st As Object, er As Long, sd As Object, k As Integer, a0 As Variant, a1 As Variant, good As Boolean, moved As Boolean
    TryStep = False
    On Error Resume Next
    Set cfg = Asm.ConfigurationManager.ActiveConfiguration
    ' (exploded positions are only up to date after a rebuild)
    Asm.EditRebuild3
    a0 = CMPS(ks(0)).Transform2.ArrayData
    Asm.ClearSelection2 True
    Set sd = Asm.SelectionManager.CreateSelectData
    sd.Mark = 1
    For k = 0 To UBound(ks)
        CMPS(ks(k)).Select4 True, sd, False
    Next k
    If Not ln Is Nothing Then
        sd.Mark = 2
        ln.Select4 True, sd
    End If
    Set st = Nothing
    er = 0
    Set st = cfg.AddExplodeStep2(dist / 1000#, idx, rv, 0, -1, False, False, False, er)
    Asm.ClearSelection2 True
    If st Is Nothing Then Exit Function
    Asm.EditRebuild3
    a1 = CMPS(ks(0)).Transform2.ArrayData
    moved = Hyp(a1(9) - a0(9), a1(10) - a0(10), a1(11) - a0(11)) > 0.0000001
    If Not ln Is Nothing Then
        ' along a sketch line: SOLIDWORKS moves from the line's start to its end; only a step that went
        ' backwards is wrong (positions read while exploded can lag, so they are not compared exactly)
        good = (a1(9) - a0(9)) * dx + (a1(10) - a0(10)) * dy + (a1(11) - a0(11)) * dz > -0.5 * dist / 1000#
    Else
        good = Hyp(a1(9) - a0(9) - dx * dist / 1000#, a1(10) - a0(10) - dy * dist / 1000#, a1(11) - a0(11) - dz * dist / 1000#) < 0.00002
    End If
    ' (if SOLIDWORKS does not report the exploded position, the step cannot be checked: keep the last try)
    If good Or (lastTry And Not moved) Then
        st.Name = nm
        XNAMES = XNAMES & "|" & nm & "|"
        NXOK = NXOK + 1
        If Not good Then XNOTE = XNOTE & vbCrLf & "  - " & nm & ": check its direction"
        TryStep = True
        Exit Function
    End If
    cfg.DeleteExplodeStep st.Name
    Asm.EditRebuild3
End Function

' One explode step: move components ks (indexes into CMPS) by dist mm along (dx, dy, dz) (assembly axes).
' The direction is a line in a hidden 3D sketch ("Explode Direction n"); if that does not work, SOLIDWORKS's
' move triad axes are tried.
Sub ExplodeStep(ByVal nm As String, ByVal dist As Double, ByVal dx As Double, ByVal dy As Double, ByVal dz As Double, ByVal ks As Variant)
    Dim cfg As Object, ln As Object, f As Object, i As Integer, rv As Integer, order As Variant
    On Error Resume Next
    Set cfg = Asm.ConfigurationManager.ActiveConfiguration
    If XNAMES = "" And XNOTE = "" Then
        Asm.CreateExplodedView
        Asm.ShowExploded2 True, cfg.Name
        XNAMES = "|"
    End If
    Asm.ClearSelection2 True
    Asm.SketchManager.Insert3DSketch True
    Asm.SketchManager.AddToDB = True
    Set ln = Nothing
    Set ln = Asm.SketchManager.CreateLine(0, 0, 0, dx * 0.05, dy * 0.05, dz * 0.05)
    Asm.SketchManager.AddToDB = False
    Asm.SketchManager.Insert3DSketch True
    Set f = Asm.FeatureByPositionReverse(0)
    If Not ln Is Nothing Then
        If TryStep(nm, dist, dx, dy, dz, ks, ln, -1, False, False) Then GoTo Done
        If TryStep(nm, dist, dx, dy, dz, ks, ln, -1, True, False) Then GoTo Done
    End If
    ' the move triad: most likely axis first
    If Abs(dx) >= Abs(dy) And Abs(dx) >= Abs(dz) Then
        order = Array(0, 1, 2)
    ElseIf Abs(dy) >= Abs(dz) Then
        order = Array(1, 0, 2)
    Else
        order = Array(2, 0, 1)
    End If
    For i = 0 To 2
        For rv = 0 To 1
            If TryStep(nm, dist, dx, dy, dz, ks, Nothing, order(i), rv = 1, i = 2 And rv = 1) Then GoTo Done
        Next rv
    Next i
    XNOTE = XNOTE & vbCrLf & "  - " & nm & ": add it by hand (" & CStr(dist) & " mm)"
Done:
    ' hide the direction sketch (delete it if the step does not use it)
    If Not f Is Nothing Then
        If f.GetTypeName2 = "3DProfileFeature" Then
            f.Name = nm & " Direction"
            Asm.ClearSelection2 True
            f.Select2 False, 0
            Asm.BlankSketch
            Asm.ClearSelection2 True
        End If
    End If
End Sub

' Remove explode steps SOLIDWORKS added by itself (an empty first step), keeping the ones made above.
Sub CleanSteps()
    Dim cfg As Object, i As Integer, st As Object
    On Error Resume Next
    Set cfg = Asm.ConfigurationManager.ActiveConfiguration
    For i = cfg.GetNumberOfExplodeSteps - 1 To 0 Step -1
        Set st = cfg.GetExplodeStep(i)
        If InStr(XNAMES, "|" & st.Name & "|") = 0 Then cfg.DeleteExplodeStep st.Name
    Next i
    Asm.EditRebuild3
End Sub

' ---------- assembly drawing ----------
' Isometric view (exploded if asked), optional standard 3 views, bill of materials and balloons.
Function AsmDrawing(ByVal apth As String, ByVal dpth As String, ByVal paper As Long, ByVal sn As Double, ByVal sd As Double, ByVal std3 As Boolean, ByVal iso As Boolean, ByVal expl As Boolean, ByVal bom As Boolean, ByVal bal As Boolean, ByVal title As String, ByVal drawnBy As String, ByVal dt As String) As String
    Dim tpl As String, Dwg As Object, sh As Object, pr As Variant, v As Object, er As Long, wr As Long, bt As String, tb As Object, ab As Object
    AsmDrawing = ""
    On Error Resume Next
    tpl = swApp.GetUserPreferenceStringValue(10)
    If tpl = "" Then AsmDrawing = "No drawing was made: set a default drawing template (Tools > Options > Default Templates).": Exit Function
    Set Dwg = swApp.NewDocument(tpl, paper, 0, 0)
    If Dwg Is Nothing Then AsmDrawing = "The drawing could not be created.": Exit Function
    Set sh = Dwg.GetCurrentSheet
    If sn > 0 Then sh.SetScale sn, sd, True, False
    pr = sh.GetProperties2
    If std3 Then Dwg.Create3rdAngleViews2 apth
    Set v = Nothing
    If iso Or Not std3 Then
        If std3 Then
            Set v = Dwg.CreateDrawViewFromModelView3(apth, "*Isometric", pr(5) * 0.72, pr(6) * 0.68, 0)
        Else
            Set v = Dwg.CreateDrawViewFromModelView3(apth, "*Isometric", pr(5) * 0.4, pr(6) * 0.5, 0)
        End If
        If Not v Is Nothing Then
            v.SetDisplayMode3 False, 2, False, True
            If expl Then v.ShowExploded True
        End If
    End If
    If v Is Nothing Then
        Set v = Dwg.GetFirstView
        If Not v Is Nothing Then Set v = v.GetNextView
    End If
    Dwg.EditRebuild3
    If bom And Not v Is Nothing Then
        bt = swApp.GetExecutablePath & "\\lang\\english\\bom-standard.sldbomtbt"
        If Dir(bt) = "" Then bt = ""
        ' top right corner of the table at the top right of the sheet (anchor type 2 = top right)
        Set tb = v.InsertBomTable4(False, pr(5) - 0.01, pr(6) - 0.01, 2, 1, v.ReferencedConfiguration, bt, False, 0, False)
        If tb Is Nothing Then AsmDrawing = AsmDrawing & vbCrLf & "Add the bill of materials with Insert > Tables > Bill of Materials."
    End If
    If bal And Not v Is Nothing Then
        Dwg.ClearSelection2 True
        Dwg.ActivateView v.Name
        Dwg.Extension.SelectByID2 v.Name, "DRAWINGVIEW", 0, 0, 0, False, 0, Nothing, 0
        Set ab = Dwg.CreateAutoBalloonOptions
        ab.IgnoreMultiple = True
        Dim bv As Variant
        bv = Dwg.AutoBalloon5(ab)
        If IsEmpty(bv) Then AsmDrawing = AsmDrawing & vbCrLf & "Add balloons with Insert > Annotations > Auto Balloon."
        Dwg.ClearSelection2 True
    End If
    Dwg.Extension.CustomPropertyManager("").Add3 "Description", 30, title, 2
    Dwg.Extension.CustomPropertyManager("").Add3 "DrawnBy", 30, drawnBy, 2
    Dwg.Extension.CustomPropertyManager("").Add3 "DrawnDate", 30, dt, 2
    Dwg.ForceRebuild3 False
    If Not Dwg.Extension.SaveAs(dpth, 0, 1, Nothing, er, wr) Then AsmDrawing = AsmDrawing & vbCrLf & "Save the drawing with File > Save As (.SLDDRW)."
End Function
`;function ln(c){const e=at(c.q,[1,0,0]),t=at(c.q,[0,1,0]),s=at(c.q,[0,0,1]);return[...e,...t,...s,c.t[0]/1e3,c.t[1]/1e3,c.t[2]/1e3,1,0,0,0]}function Rt(c,e){const t=[0,0,0];let s,n=0,i=c.p||t,o=t,a=0,l=t;return c.plane?(s=5,n=on[c.plane]):c.origin?s=6:c.k==="plane"?(s=0,o=c.n):c.k==="line"&&c.r>0?(s=3,o=c.d,a=c.r):c.k==="line"?(s=1,i=c.a||c.p,l=c.b||c.p):c.k==="circle"?(s=2,o=c.d,a=c.r,c.arc&&c.a&&(l=c.a)):s=4,`Array(${[e,s,n,...i.map(De),...o.map(je),De(a),...l.map(De)].join(", ")})`}function cn(c){const e=$t(c.name||"Assembly"),t=c.comps.map(h=>h.pid).filter((h,p,f)=>f.indexOf(h)===p&&c.parts[h]),s=[],n={},i=new Set;t.forEach((h,p)=>{let f=$t(c.parts[h].name||"Part"+(p+1));for(;i.has(f.toLowerCase());)f+="_";i.add(f.toLowerCase()),n[h]=f,s.push(es(c.parts[h],{sub:"BuildPart"+(p+1),save:f}))});const o=Qt.replace(/\n(Sub |Function )/,`
`+an+`
$1`),a=["' Classroom CAD -> SOLIDWORKS assembly macro","' In SOLIDWORKS: Tools > Macro > Run..., choose this file. Every part is rebuilt and saved in a new folder",`' "${e}" next to this macro, then the assembly is made from them with the same mates and saved there too.`],l=["Sub main()","    Set swApp = Application.SldWorks","    Set MU = swApp.GetMathUtility","    Dim fld As String, k As Integer, tpl As String, er As Long, wr As Long, pth As String","    fld = swApp.GetCurrentMacroPathName",'    fld = Left(fld, InStrRev(fld, "\\"))',`    ASMDIR = fld & ${ye(e)}`,"    k = 1",'    Do While Dir(ASMDIR, vbDirectory) <> ""',"        k = k + 1",`        ASMDIR = fld & ${ye(e+" (")} & k & ")"`,"    Loop","    MkDir ASMDIR",'    ASMDIR = ASMDIR & "\\"',"    NFAIL = 0","    NMFAIL = 0",'    AMSG = ""'];t.forEach((h,p)=>l.push(`    BuildPart${p+1}`,`    Dim P${p+1} As String`,`    P${p+1} = LASTP`)),l.push("","    ' ---- Assembly ----","    tpl = swApp.GetUserPreferenceStringValue(9)",'    If tpl = "" Then MsgBox "Set a default assembly template in SOLIDWORKS (Tools > Options > Default Templates) first. The parts were saved in " & ASMDIR, vbExclamation, "Classroom CAD": Exit Sub',"    Set Asm = swApp.NewDocument(tpl, 0, 0, 0)",'    If Asm Is Nothing Then MsgBox "Could not create a new assembly. The parts were saved in " & ASMDIR, vbExclamation, "Classroom CAD": Exit Sub',"    Asm.Extension.SetUserPreferenceInteger 263, 0, 4","    NCOMP = 0");const u={};c.comps.forEach(h=>{if(!n[h.pid])return;const p=t.indexOf(h.pid)+1,f="K_"+h.id;u[h.id]=f,l.push(`    Dim ${f} As Integer`,`    ${f} = AddComp(P${p}, Array(${ln(h.pose).map(je).join(", ")}), ${h.fixed?"True":"False"})`),l.push(`    If ${f} = 0 Then CUR = ${ye("adding "+h.name)}: Fail`)}),l.push("    Asm.EditRebuild3","    For k = 1 To NCOMP","        FixComp k, CFIX(k)","    Next k"),c.comps.forEach(h=>{h.hidden&&u[h.id]&&l.push(`    If ${u[h.id]} > 0 Then CMPS(${u[h.id]}).Visible = 0`)}),l.push("    NMATE = 0",'    MFAIL = ""');for(const h of c.mates){if(h.suppressed)continue;const p=h.a.c?u[h.a.c]:"0",f=h.b.c?u[h.b.c]:"0";if(p===void 0||f===void 0)continue;const m=h.type==="distance"?De(h.v||0):"0",g=h.type==="angle"?String((h.v||0)*Math.PI/180):"0";l.push(`    MateIt ${ye(h.name)}, ${nn[h.type]}, ${m}, ${g}, ${Rt(h.a,p)}, ${Rt(h.b,f)}`)}const r=(c.explode&&c.explode.steps||[]).map(h=>({...h,ks:h.comps.map(p=>u[p]).filter(Boolean)})).filter(h=>h.ks.length&&h.dist>0);if(l.push("    Asm.ClearSelection2 True","    Asm.EditRebuild3",'    XNOTE = ""','    XNAMES = ""',"    NXOK = 0"),r.length){l.push("    ' ---- Exploded view ----");for(const h of r)l.push(`    ExplodeStep ${ye(h.name)}, ${De(h.dist)}, ${je(h.dir[0])}, ${je(h.dir[1])}, ${je(h.dir[2])}, Array(${h.ks.join(", ")})`);l.push("    CleanSteps","    Asm.ShowExploded2 False, Asm.ConfigurationManager.ActiveConfiguration.Name","    Asm.EditRebuild3")}l.push('    Asm.ShowNamedView2 "*Isometric", 7',"    Asm.ViewZoomtofit2",`    pth = ASMDIR & FreeName(${ye(e)}, ".SLDASM") & ".SLDASM"`,'    If Not Asm.Extension.SaveAs(pth, 0, 1, Nothing, er, wr) Then pth = ""',"    Dim msg As String, dmsg As String");const d=c.drawing;if(d){const h={A:0,B:2,A4:6}[d.sheet]??0;let p=0,f=1;d.scale&&d.scale!=="auto"&&([p,f]=d.scale.split(":").map(Number));const m=[d.student,d.period?"Period "+d.period:""].filter(Boolean).join(", "),g=I=>I?"True":"False",y=d.views||{},k=!!(y.front&&y.front.on||y.top&&y.top.on||y.right&&y.right.on);l.push("    ' ---- Assembly drawing ----",`    If pth <> "" Then dmsg = AsmDrawing(pth, ASMDIR & FreeName(${ye(e)}, ".SLDDRW") & ".SLDDRW", ${h}, ${De(p)}, ${De(f)}, ${g(k)}, ${g(y.iso&&y.iso.on)}, ${g(d.exploded&&r.length)}, ${g(d.bom)}, ${g(d.balloons)}, ${ye(d.title||c.name||"")}, ${ye(m)}, ${ye(d.date||"")})`)}return l.push('    msg = "Done. The assembly has " & NCOMP & " component(s) and " & NMATE & " mate(s)."','    If pth <> "" Then msg = msg & vbCrLf & vbCrLf & "Saved the assembly and its parts in:" & vbCrLf & ASMDIR Else msg = msg & vbCrLf & vbCrLf & "The parts were saved in " & ASMDIR & ". Save the assembly with File > Save As (.SLDASM)."','    If NXOK > 0 Then msg = msg & vbCrLf & "Exploded view: " & NXOK & " step(s). Right-click the assembly in the ConfigurationManager > Explode to see it."','    If XNOTE <> "" Then msg = msg & vbCrLf & vbCrLf & "Explode steps to check:" & XNOTE','    If dmsg <> "" Then msg = msg & vbCrLf & vbCrLf & "Drawing:" & dmsg','    If NMFAIL > 0 Then msg = msg & vbCrLf & vbCrLf & NMFAIL & " mate(s) could not be added. Add them again in SOLIDWORKS:" & MFAIL','    If NFAIL > 0 Then msg = msg & vbCrLf & vbCrLf & NFAIL & " part item(s) could not be recreated:" & FAILS','    If AMSG <> "" Then msg = msg & vbCrLf & AMSG','    MsgBox msg, vbInformation, "Classroom CAD"',"End Sub",""),[...a,o,rn,...s,...l].join(`\r
`)}const _e=new Set(["fillet","chamfer"]),Lt=new Set(["lpattern","cpattern","mirror"]),hn=new Set(["extrude","cut","revolve","revcut","hole"]),ee=c=>String(c).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;"),dn=Math.PI/180,ft=[["M2",2.4,4.4,2.2,4.4],["M2.5",2.9,5.4,2.7,5.5],["M3",3.4,6.5,3.3,6.7],["M4",4.5,8.25,4.4,9],["M5",5.5,9.75,5.4,11.2],["M6",6.6,11,6.5,13.4],["M8",9,15,8.6,17.9],["M10",11,18,10.8,22.4],["M12",13.5,20,13,26.9],["M16",17.5,26,17.5,33.6],["M20",22,33,21.5,40.3]];function fn(c){if(!c._tm){const e=new ks;e.setAttribute("position",new Ss(c.positions,3)),e.computeBoundingSphere(),e.computeBoundingBox(),c._tm=new xs(e,new vs({side:Is}))}return c._tm}function ts(c,e,t,s){const n=s[0]-t[0],i=s[1]-t[1],o=n*n+i*i;let a=o>0?((c-t[0])*n+(e-t[1])*i)/o:0;return a=Math.max(0,Math.min(1,a)),[Math.hypot(c-t[0]-n*a,e-t[1]-i*a),a]}const kt=(c,e,t)=>[c[0]+(e[0]-c[0])*t,c[1]+(e[1]-c[1])*t,c[2]+(e[2]-c[2])*t];function ve(c,e,t,s,n={}){if(!e)return null;const i=c.vp,o=i.raycaster(t,s).intersectObject(fn(e),!1)[0]||null,a=i.axes().fwd,l=o?o.point.dot(a):-1/0,u=Math.max(.05,i.wpp*12),r=h=>h[0]*a.x+h[1]*a.y+h[2]*a.z>=l-u,d=h=>i.project(new Ie(h[0],h[1],h[2]));if(n.vertices){let h=null,p=8;for(const f of e.medges)if(f.kind!=="circle")for(const m of[f.a,f.b]){const g=d(m),y=Math.hypot(g[0]-t,g[1]-s);y<p&&r(m)&&(p=y,h=m)}if(h)return{vertex:h.slice()}}if(n.edges!==!1){let h=null,p=7;for(const f of e.medges){const m=f.pts.map(d);for(let g=1;g<m.length;g++){const[y,k]=ts(t,s,m[g-1],m[g]);y<p&&r(kt(f.pts[g-1],f.pts[g],k))&&(p=y,h=f)}}if(h)return{edge:h}}return o&&n.faces!==!1?{face:e.triFace[o.faceIndex],point:o.point.toArray()}:null}function un(c,e){const t=[e];if(e.kind==="circle")return t;const s=new Set([e]),n=[e],i=(l,u)=>w.len(w.sub(l,u))<.001,o=(l,u)=>{const r=l.pts;return u?w.unit(w.sub(r[1],r[0])):w.unit(w.sub(r[r.length-2],r[r.length-1]))},a=-Math.cos(8*dn);for(;n.length;){const l=n.shift();for(const u of[!0,!1]){const r=u?l.pts[0]:l.pts[l.pts.length-1],d=o(l,u);for(const h of c.medges){if(s.has(h)||h.kind==="circle"||h.kind==="curve")continue;let p=null;i(h.pts[0],r)?p=o(h,!0):i(h.pts[h.pts.length-1],r)&&(p=o(h,!1)),p&&w.dot(d,p)<a&&(s.add(h),t.push(h),n.push(h))}}}return t}const Gt=(c,e)=>JSON.stringify(c)===JSON.stringify(e);function jt(c){if(!c)return[];if(c.kind==="line"||c.kind==="edge")return[c.a,c.b];if(c.kind!=="circle"&&c.kind!=="arc"&&c.kind!=="round")return[];const e=w.unit(c.n);let t=c.a?w.sub(c.a,c.c):null;if(!t||w.len(t)<1e-9){const l=Math.abs(e[0])<.9?[1,0,0]:[0,1,0];t=w.cross(e,l)}t=w.unit(w.sub(t,w.mul(e,w.dot(t,e))));const s=w.cross(e,t);let n=2*Math.PI;if(c.kind==="arc"){const l=w.sub(c.a,c.c),u=w.sub(c.b,c.c);n=Math.atan2(w.dot(w.cross(l,u),e),w.dot(l,u)),n<=1e-9&&(n+=2*Math.PI)}const i=c.r||5,o=Math.max(8,Math.ceil(96*n/(2*Math.PI))),a=[];for(let l=0;l<=o;l++){const u=n*l/o;a.push(w.add(c.c,w.add(w.mul(t,i*Math.cos(u)),w.mul(s,i*Math.sin(u)))))}return a}function pn(c,e,t){if(e.edge){const s=e.edge;return s.kind==="line"?t?null:{kind:"edge",a:s.a.slice(),b:s.b.slice()}:s.kind==="circle"||s.kind==="arc"?{kind:"round",c:s.c.slice(),n:s.n.slice(),r:s.r}:null}if(e.face>=0){const s=c.faces[e.face];if(s.planar)return t?null:{kind:"edge",a:[0,0,0],b:s.n.slice(),face:!0};const n=c.medges.find(i=>(i.kind==="circle"||i.kind==="arc")&&i.faces.includes(e.face));if(n)return{kind:"round",c:n.c.slice(),n:n.n.slice(),r:n.r}}return null}function Pe(c,e){if(!e)return"";if(e.kind==="axis")return e.axis.toUpperCase()+" axis";if(e.kind==="edge")return e.face?"Face<1> (normal)":"Edge<1>";if(e.kind==="round")return"Axis of Edge<1>";if(e.kind==="std")return e.name+" Plane";if(e.kind==="face")return"Face<1>";if(e.kind==="plane"){const t=c.doc.features.find(s=>s.id===e.id);return t?t.name:"Plane"}return""}function mn(c){let e='<option value="">&lt;not specified&gt;</option>';for(const[t,s]of As){e+=`<optgroup label="${ee(t)}">`;for(const[n,i]of s)e+=`<option value="${ee(n)}"${c===n?" selected":""}>${ee(n)} (${i} kg/m³)</option>`;e+="</optgroup>"}return e}const gn={syncPlaneSketches(){const c=this.doc.features.map(t=>this.fe&&this.fe.f.id===t.id?this.fe.f:t),e={features:c};for(const t of this.doc.sketches){if(!t.refPlane)continue;const s=c.find(i=>i.id===t.refPlane),n=s&&ze(e,s);n&&(t.frame=n)}},planeFeatures(){const c=this.doc.features.filter(e=>e.type==="plane"&&!e.hidden).map(e=>this.fe&&this.fe.f.id===e.id?this.fe.f:e);return this.fe&&this.fe.isNew&&this.fe.f.type==="plane"&&c.push(this.fe.f),c},startSketchOnRefPlane(c){const e=this.doc.features.find(s=>s.id===c&&s.type==="plane");if(!e)return;const t=ze(this.doc,e);if(!t)return this.ui.message("The reference for "+e.name+" is missing, so it cannot be sketched on.");this.startSketch("Plane",t),this.sk.refPlane=c,this.autosave()},featureCommand(c){if(this.mode==="feature")return;this.mode==="measure"&&this.closeMeasure();const e=Te[c];if(!e)return;if(!e.sketch)return this.mode==="sketch"&&this.exitSketch(),this.mode==="pickPlane"&&this.cancelPickPlane(),c!=="plane"&&!(this.part&&this.part.mesh)?this.ui.message(`${e.label} needs a solid body. Create an Extruded Boss/Base or Revolved Boss/Base first.`):this.openFeature(c,null);const t=c==="hole";if(this.mode==="sketch"){const n=this.sk;if(this.featureOf(n.id)&&!this.pendingFeature){this.exitSketch();return}return this.pendingFeature=c,this.exitSketch()}this.mode==="pickPlane"&&this.cancelPickPlane();const s=this.treeSel||"";if(s.startsWith("sketch:"))return this.openFeature(c,s.slice(7));if(t&&(this.pendingTool="point"),s==="face"&&this.selFace>=0)return this.pendingFeature=c,this.startSketchOnFace(this.selFace);if(s.startsWith("plane:"))return this.pendingFeature=c,this.startSketch(s.slice(6));if(s.startsWith("feat:")){const n=this.doc.features.find(i=>i.id===s.slice(5));if(n&&n.type==="plane")return this.pendingFeature=c,this.startSketchOnRefPlane(n.id)}this.pendingFeature=c,this.mode="pickPlane",this.treeSel=null,this.afterChange(!1)},openFeature(c,e,t=null){const s=Te[c];let n,i=this.doc.features.length,o=null;if(s.sketch&&(o=this.doc.sketches.find(l=>l.id===e),!o))return;if(t)i=this.doc.features.findIndex(l=>l.id===t),n=JSON.parse(JSON.stringify(this.doc.features[i]));else{if(c==="hole"){if(!Object.values(o.points).some(u=>u.sp))return this.treeSel="sketch:"+e,this.afterChange(!1),this.ui.message(`${o.name} has no sketch points. The Hole Wizard puts a hole at each sketch point: edit the sketch and add points with the Point tool.`)}else if(s.sketch){const u=ps(o);if(u.error)return this.treeSel="sketch:"+e,this.afterChange(!1),this.ui.message(`${o.name} cannot be used for ${s.label}. ${u.error}`)}const l=this.doc.n;l[s.base]=(l[s.base]||0)+1,n={id:"f"+Math.random().toString(36).slice(2,9),type:c,name:s.base+l[s.base],p:ms(c)},s.sketch&&(n.sketch=e),this.prefillFeature(n,o)}this.mode="feature";const a={fillet:"edges",chamfer:"edges",lpattern:"dir1",cpattern:"axis",mirror:"plane",plane:"ref"}[c]||null;if(this.fe={type:c,index:i,f:n,isNew:!t,focus:a,tanprop:!0,hover:null,base:null},s.sketch||(this.fe.base=Ve(this.doc,{upTo:i})),this.treeSel=null,this.selFace=-1,this.selEdge=null,this.vp.clearHighlight("sel"),this.afterChange(!1),o){const l=new Ie(...We(o).n),u=Math.abs(l.dot(this.vp.axes().fwd))>.98;this.zoomFit(!0,u?gs("trimetric"):null)}},prefillFeature(c,e){const t=c.p,s=this.treeSel||"",n=this.part&&this.part.mesh;if(c.type==="revolve"||c.type==="revcut"){const o=mt(e,null);o&&(t.axis=o.id)}_e.has(c.type)&&n&&(this.selEdge?t.edges=[this.selEdge]:s==="face"&&this.selFace>=0&&(t.edges=n.medges.filter(o=>o.faces.includes(this.selFace)).map(et).filter(Boolean)));const i=this.doc.features.filter(o=>!["plane","fillet","chamfer"].includes(o.type));if(Lt.has(c.type)){const o=s.startsWith("feat:")?i.find(a=>a.id===s.slice(5)):null;if(o&&(t.seeds=[o.id]),c.type==="mirror"){if(s.startsWith("plane:"))t.plane={kind:"std",name:s.slice(6)};else if(s==="face"&&n&&n.faces[this.selFace]&&n.faces[this.selFace].planar){const a=n.faces[this.selFace];t.plane={kind:"face",n:a.n.slice(),d:a.d}}}}if(c.type==="plane"){if(s.startsWith("plane:"))t.ref={kind:"std",name:s.slice(6)};else if(s==="face"&&n&&n.faces[this.selFace]&&n.faces[this.selFace].planar){const o=n.faces[this.selFace];t.ref={kind:"face",n:o.n.slice(),d:o.d},t.d=10}else if(s.startsWith("feat:")){const o=this.doc.features.find(a=>a.id===s.slice(5)&&a.type==="plane");o&&(t.ref={kind:"plane",id:o.id})}}},updateFeatureParams(c){this.fe&&(Object.assign(this.fe.f.p,c),this.afterChange(!1))},okFeature(){const c=this.fe;if(!c)return;const e=this.featureError(c.f);if(e)return this.ui.message(`${c.f.name}: ${e}`);this.pushUndo();const t=c.f;if(c.isNew){t.seq=this.nextSeq(),this.doc.features.push(t);const s=t.sketch&&this.doc.sketches.find(n=>n.id===t.sketch);s&&(s.hidden=!0)}else this.doc.features[c.index]=t;this.fe=null,this.mode="idle",this.treeSel=null,this.afterChange()},cancelFeature(){const c=this.fe;if(c){if(c.isNew){const e=Te[c.type].base;this.doc.n[e]=Math.max(0,(this.doc.n[e]||1)-1)}this.fe=null,this.mode="idle",this.afterChange(!1)}},editFeature(c){if(this.mode!=="idle")return;const e=this.doc.features.find(t=>t.id===c);if(e&&e.type==="imported")return this.ui.message(`${e.name} is a body imported from ${e.p.file||"another file"}. It has no settings to edit, but you can sketch on its faces and add features to it.`);e&&this.openFeature(e.type,e.sketch,e.id)},featurePick(c,e){const t=this.fe,s=t.type,n=t.base&&t.base.mesh,i=t.f.p;if(_e.has(s)){const o=ve(this,n,c,e);if(!o)return;const l=(o.edge?t.tanprop?un(n,o.edge):[o.edge]:n.medges.filter(d=>d.faces.includes(o.face))).map(et).filter(Boolean);if(!l.length)return this.ui.message("That edge is not a straight line, circle or arc, so it cannot be used here.");let u=i.edges.slice();const r=d=>u.some(h=>Gt(h,d));if(o.edge&&r(l[0]))u=u.filter(d=>!l.some(h=>Gt(d,h)));else for(const d of l)r(d)||u.push(d);return this.updateFeatureParams({edges:u})}if(s==="plane"||s==="mirror"&&t.focus==="plane"){const o=s==="plane"?"ref":"plane",a=this.refPlaneAt(c,e);if(a&&a!==t.f.id)return this.updateFeatureParams({[o]:{kind:"plane",id:a}});const l=this.vp.pickAny(c,e);if(l&&l.plane)return this.updateFeatureParams({[o]:{kind:"std",name:l.plane}});const u=ve(this,n,c,e,{edges:!1});if(u&&u.face>=0){const r=n.faces[u.face];return r.planar?this.updateFeatureParams({[o]:{kind:"face",n:r.n.slice(),d:r.d}}):this.ui.message("Select a flat face or a plane.")}return}if(s==="lpattern"||s==="cpattern"){const o=ve(this,n,c,e);if(!o)return;const a=pn(n,o,s==="cpattern");if(!a)return this.ui.message(s==="cpattern"?"Select a round edge or a round face (its axis is used), or pick an axis in the list.":"Select a straight edge or a flat face for the direction, or pick an axis in the list.");const l=s==="cpattern"?"axis":t.focus==="dir2"?"dir2":"dir1";return this.updateFeatureParams({[l]:a})}},featureHover(c,e){const t=this.fe;if(!t||!t.base||!t.base.mesh||hn.has(t.type))return;const s=ve(this,t.base.mesh,c,e,{faces:!1}),n=s&&s.edge?s.edge:null;n!==t.hover&&(t.hover=n,this.render())},featureTreePick(c){const e=this.fe;if(!e)return!1;if(Lt.has(e.type)&&c.startsWith("feat:")){const s=c.slice(5),n=this.doc.features.findIndex(a=>a.id===s),i=this.doc.features[n];if(!i||i.id===e.f.id||!e.isNew&&n>=e.index)return!0;if(["plane","fillet","chamfer"].includes(i.type))return i.type==="plane"&&e.type==="mirror"&&this.updateFeatureParams({plane:{kind:"plane",id:s}}),!0;const o=e.f.p.seeds.includes(s)?e.f.p.seeds.filter(a=>a!==s):e.f.p.seeds.concat([s]);return this.updateFeatureParams({seeds:o}),!0}const t=e.type==="plane"?"ref":e.type==="mirror"?"plane":null;if(t&&c.startsWith("plane:"))return this.updateFeatureParams({[t]:{kind:"std",name:c.slice(6)}}),!0;if(t&&c.startsWith("feat:")){const s=this.doc.features.find(n=>n.id===c.slice(5));return s&&s.type==="plane"&&s.id!==e.f.id&&this.updateFeatureParams({[t]:{kind:"plane",id:s.id}}),!0}return e.type!=="extrude"&&e.type!=="cut"},refPlaneAt(c,e){for(const t of this.refPlaneHits||[])for(let s=0;s<4;s++){const[n]=ts(c,e,t.pts[s],t.pts[(s+1)%4]);if(n<6)return t.id}return null},drawModelOverlay(c){const e=this.vp,t=a=>e.project(new Ie(a[0],a[1],a[2])),s=(a,l,u,r="")=>{if(a.length<2)return;const d="M"+a.map(h=>{const p=t(h);return p[0].toFixed(1)+" "+p[1].toFixed(1)}).join("L");c.push(`<path d="${d}" stroke="${l}" stroke-width="${u}" fill="none" stroke-linecap="round"${r?` stroke-dasharray="${r}"`:""}/>`)};this.refPlaneHits=[];const n=this.doc.features.map(a=>this.fe&&this.fe.f.id===a.id?this.fe.f:a),i={features:this.fe&&this.fe.isNew?n.concat([this.fe.f]):n};for(const a of this.planeFeatures()){const l=ze(i,a);if(!l)continue;const u=50,d=[[-u,-u],[u,-u],[u,u],[-u,u]].map(([f,m])=>w.add(l.o,w.add(w.mul(l.u,f),w.mul(l.v,m)))).map(t),h=this.treeSel==="feat:"+a.id||this.hoverKey==="feat:"+a.id||this.fe&&this.fe.f.id===a.id||this.hoverRefPlane===a.id,p=d.map(f=>f[0].toFixed(1)+","+f[1].toFixed(1)).join(" ");c.push(`<polygon points="${p}" fill="${h?"#5fb0ff":"#9cc3ea"}" fill-opacity="${h?.28:.14}" stroke="${h?"#0a76e0":"#4f7fb8"}" stroke-width="${h?1.6:1}"/>`),c.push(`<text x="${(d[3][0]+4).toFixed(1)}" y="${(d[3][1]-4).toFixed(1)}" font-size="11" fill="#2c5fb0">${ee(a.name)}</text>`),this.refPlaneHits.push({id:a.id,pts:d})}const o=this.fe;if(o&&_e.has(o.type))for(const a of o.f.p.edges||[])s(jt(a),"#1f7ae0",3);if(o&&o.type==="lpattern"&&(s(this.axisPts(o.f.p.dir1),"#d6338c",2.5,"6 3"),o.f.p.dir2on&&s(this.axisPts(o.f.p.dir2),"#d6338c",2.5,"6 3")),o&&o.type==="cpattern"&&s(this.axisPts(o.f.p.axis),"#d6338c",2.5,"8 3 2 3"),o&&o.hover&&s(o.hover.pts,"#ff9a1f",3),!o&&this.selEdge&&s(jt(this.selEdge),"#1f7ae0",3),!o&&this.hoverEdge&&s(this.hoverEdge.pts,"#ff9a1f",2.5),this.mode==="measure"&&this.meas){for(const l of this.meas.items)if(l.edge&&s(l.edge.pts,"#d6338c",3),l.vertex){const u=t(l.vertex);c.push(`<circle cx="${u[0].toFixed(1)}" cy="${u[1].toFixed(1)}" r="4.5" fill="#d6338c"/>`)}if(this.meas.hover&&this.meas.hover.edge&&s(this.meas.hover.edge.pts,"#ff9a1f",2.5),this.meas.hover&&this.meas.hover.vertex){const l=t(this.meas.hover.vertex);c.push(`<circle cx="${l[0].toFixed(1)}" cy="${l[1].toFixed(1)}" r="4" fill="#ff9a1f"/>`)}const a=this.meas.result;if(a&&a.line){s(a.line,"#d6338c",1.4,"4 3");const l=t(kt(a.line[0],a.line[1],.5));c.push(`<g><rect x="${(l[0]+6).toFixed(1)}" y="${(l[1]-18).toFixed(1)}" width="${7*a.label.length+10}" height="18" rx="3" fill="#fff8d6" stroke="#b39a2a"/><text x="${(l[0]+11).toFixed(1)}" y="${(l[1]-5).toFixed(1)}" font-size="12" fill="#222">${ee(a.label)}</text></g>`)}}},axisPts(c){if(!c)return[];const e=this.vp.partBox(),t=e?e.min.distanceTo(e.max)*.7+10:80;if(c.kind==="axis"){const s={x:[1,0,0],y:[0,1,0],z:[0,0,1]}[c.axis];return[w.mul(s,-t),w.mul(s,t)]}if(c.kind==="round"){const s=w.unit(c.n);return[w.add(c.c,w.mul(s,-t/2)),w.add(c.c,w.mul(s,t/2))]}if(c.kind==="edge"&&c.face){const s=this.vp.partBox(),n=s?s.getCenter(new Ie).toArray():[0,0,0];return[n,w.add(n,w.mul(w.unit(c.b),t/2))]}return[c.a,c.b]},measureCommand(){if(this.mode==="measure")return this.closeMeasure();if(this.mode==="feature")return this.ui.message("Close the PropertyManager first (OK or Cancel).");if(this.mode==="sketch"&&this.exitSketch(),this.mode==="pickPlane"&&this.cancelPickPlane(),!(this.part&&this.part.mesh))return this.ui.message("There is nothing to measure yet. Create a solid feature first.");this.mode="measure",this.meas={items:[],result:null,hover:null},this.treeSel=null,this.selEdge=null,this.selFace=-1,this.vp.clearHighlight("sel"),this.afterChange(!1)},closeMeasure(){this.mode==="measure"&&(this.mode="idle",this.meas=null,this.vp.clearHighlight("sel"),this.afterChange(!1))},measurePick(c,e,t){const s=this.part&&this.part.mesh,n=ve(this,s,c,e,{vertices:!0}),i=this.meas;if(!n)i.items=[];else{const a=n.vertex?{vertex:n.vertex}:n.edge?{edge:n.edge}:{face:n.face},l=r=>r.vertex&&a.vertex&&w.len(w.sub(r.vertex,a.vertex))<1e-6||r.edge&&r.edge===a.edge||r.face!==void 0&&r.face===a.face,u=i.items.findIndex(l);u>=0?i.items.splice(u,1):i.items.length>=2&&!t?i.items=[a]:i.items.push(a),i.items.length>2&&(i.items=i.items.slice(-2))}const o=i.items.find(a=>a.face!==void 0);this.vp.setHighlight("sel",o?o.face:-1),i.result=xn(s,i.items),this.ui.update(),this.render()},measureHover(c,e){const t=ve(this,this.part&&this.part.mesh,c,e,{vertices:!0}),s=this.meas,n=t&&(t.vertex||t.edge)?t:null,i=a=>a?a.vertex?a.vertex.join():a.edge:null;let o=i(n)!==i(s.hover);s.hover=n,o=this.vp.setHighlight("hover",t&&t.face>=0?t.face:-1)||o,o&&this.render()},editMaterial(){const c=this.doc.material?this.doc.material.name:"";this.ui.ask("Material",`<p>Choose the material for ${ee(this.doc.name)} (from the SOLIDWORKS Materials library):</p><select data-dlg="mat" class="dlgsel">${mn(c)}</select>`,[{label:"Apply",value:"ok"},{label:"Cancel",value:"no"}]).then(e=>{if(e!=="ok")return;const t=this.ui.dialogVals&&this.ui.dialogVals.mat;this.pushUndo();const s=t?us(t):null;s?this.doc.material={name:s.name,density:s.density}:delete this.doc.material,this.afterChange()})},featurePMHtml(c){const e=this.fe,t=e.f,s=t.p,n=Te[t.type],i=t.sketch?this.doc.sketches.find(f=>f.id===t.sketch):null,o=this.featureError(t),a=(f,m,g="mm",y="")=>`<div class="prm depth">${y?`<span class="dic">${y}</span>`:""}<input type="text" data-act="${f}" value="${g==="mm"?Y(m)+At():bt(m)+g}"></div>`,l=(f,m,g)=>`<select data-act="${f}">${m.map(([y,k])=>`<option value="${ee(y)}"${y===g?" selected":""}>${ee(k)}</option>`).join("")}</select>`,u=(f,m,g)=>`<label class="chk"><input type="checkbox" data-act="${f}" ${m?"checked":""}> ${g}</label>`,r=(f,m)=>`<span class="pm-btn small${m?" on":""}" data-act="${f}" title="Reverse Direction">${bs.reverse}</span>`,d=(f,m,g)=>`<div class="listbox small selbox${e.focus===f?" focus":""}" data-act="fx-focus" data-arg="${f}">${m.length?m.join(""):`<div class="empty">${g}</div>`}</div>`;let h=c.pmHead(n.icon,e.isNew?n.label:ee(t.name));o&&(h+=`<div class="group msg err"><div class="gtitle">Message</div><div class="gbody">${ee(o)}</div></div>`);const p=t.type;if(p==="revolve"||p==="revcut"){const f=Object.values(i.entities).filter(y=>y.type==="line").sort((y,k)=>(k.construction?1:0)-(y.construction?1:0)),m=mt(i,s.axis),g=[["","— select —"],...f.map(y=>[y.id,y.name+(y.construction?" (centerline)":"")])];h+=c.group("Axis of Revolution",l("fx-axis",g,m?m.id:"")+'<div class="note">Use a centerline in the sketch. The profile must stay on one side of it.</div>'),h+=c.group("Direction 1",`<div class="endrow">${r("fx-rev",s.rev)}${l("fx-end1",[["blind","Blind"],["midPlane","Mid Plane"]],s.end1)}</div>`+a("fx-angle",s.angle,"°","∠")),h+=c.group("Selected Contours",`<div class="listbox small"><div class="li">${ee(i.name)}</div></div>`)}else if(p==="hole"){const f=[["simple","Hole"],["cbore","Counterbore"],["csink","Countersink"]];h+=c.group("Hole Type",`<div class="radios">${f.map(([k,I])=>`<label class="chk"><input type="radio" name="htype" data-act="fx-htype" value="${k}" ${s.htype===k?"checked":""}> ${I}</label>`).join("")}</div><div class="prm"><span>Standard</span><input type="text" value="ANSI Metric" readonly></div>`);const m=ft.find(k=>Math.abs(k[1]-s.dia)<1e-6);h+=c.group("Hole Specifications",`<div class="prm"><span>Size</span>${l("fx-size",[["","Custom"],...ft.map(k=>[k[0],k[0]])],m?m[0]:"")}</div>`+a("fx-dia",s.dia,"mm","⌀")+(s.htype==="cbore"?a("fx-cbdia",s.cbDia,"mm","⌴⌀")+a("fx-cbdepth",s.cbDepth,"mm","⌴↧"):"")+(s.htype==="csink"?a("fx-csdia",s.csDia,"mm","⌵⌀")+a("fx-csangle",s.csAngle,"°","⌵∠"):""));let g=`<div class="endrow">${r("fx-rev",s.rev)}${l("fx-end",[["blind","Blind"],["throughAll","Through All"]],s.end)}</div>`;s.end==="blind"&&(g+=a("fx-depth",s.depth,"mm","D")+u("fx-tip",s.tip,"Drill point (118°)")),h+=c.group("End Condition",g);const y=Object.values(i.points).filter(k=>k.sp).length;h+=c.group("Positions",`<div class="note">${y} hole${y===1?"":"s"}, one at each sketch point in ${ee(i.name)}. To move or add holes, Edit Sketch.</div>`)}else if(_e.has(p)){const f=s.edges.map((m,g)=>`<div class="li" data-act="fx-rm" data-arg="edges:${g}">Edge&lt;${g+1}&gt; <span class="x">✕</span></div>`);if(p==="fillet")h+=c.group("Fillet Type",'<label class="chk"><input type="radio" checked> Constant Size Fillet</label>'),h+=c.group("Items To Fillet",d("edges",f,"Click edges or faces of the model")+u("fx-tanprop",e.tanprop,"Tangent propagation")),h+=c.group("Fillet Parameters",'<div class="prm"><span>Symmetric</span></div>'+a("fx-r",s.r,"mm","R"));else{h+=c.group("Chamfer Type",`<label class="chk"><input type="radio" name="cm" data-act="fx-cmode" value="angleDist" ${s.mode==="angleDist"?"checked":""}> Angle Distance</label><label class="chk"><input type="radio" name="cm" data-act="fx-cmode" value="distDist" ${s.mode==="distDist"?"checked":""}> Distance Distance</label>`),h+=c.group("Items To Chamfer",d("edges",f,"Click edges or faces of the model")+u("fx-tanprop",e.tanprop,"Tangent propagation"));let m=a("fx-d",s.d,"mm","D1");m+=s.mode==="distDist"?a("fx-d2",s.d2,"mm","D2"):a("fx-cangle",s.angle,"°","∠"),m+=u("fx-flip",s.flip,"Flip direction"),h+=c.group("Chamfer Parameters",m)}}else if(p==="lpattern"||p==="cpattern"){const f=g=>{const y=[["x","X axis (Right)"],["y","Y axis (Up)"],["z","Z axis (Front)"]];return g&&g.kind!=="axis"&&y.push(["sel",Pe(this,g)]),y},m=g=>g&&g.kind==="axis"?g.axis:"sel";if(p==="lpattern"){let g=d("dir1",[`<div class="li">${ee(Pe(this,s.dir1))}</div>`],"");g+=`<div class="endrow">${r("fx-rev1",s.rev1)}${l("fx-dir1",f(s.dir1),m(s.dir1))}</div>`+a("fx-d1",s.d1,"mm","↔")+a("fx-n1",s.n1,"","#"),h+=c.group("Direction 1",g+'<div class="note">Click the box, then an edge or a flat face, or choose an axis.</div>');let y=u("fx-dir2on",s.dir2on,"Direction 2");s.dir2on&&(y+=d("dir2",[`<div class="li">${ee(Pe(this,s.dir2))}</div>`],"")+`<div class="endrow">${r("fx-rev2",s.rev2)}${l("fx-dir2",f(s.dir2),m(s.dir2))}</div>`+a("fx-d2",s.d2,"mm","↔")+a("fx-n2",s.n2,"","#")),h+=`<div class="group"><div class="gbody">${y}</div></div>`}else{let g=d("axis",[`<div class="li">${ee(Pe(this,s.axis))}</div>`],"");g+=`<div class="endrow">${r("fx-rev",s.rev)}${l("fx-axis3",f(s.axis),m(s.axis))}</div>`,g+=a("fx-cangle",s.angle,"°","∠")+a("fx-n",s.n,"","#")+u("fx-equal",s.equal,"Equal spacing"),h+=c.group("Parameters",g+'<div class="note">Click a round edge or round face to use its axis, or choose an axis.</div>')}h+=this.seedGroup(c)}else p==="mirror"?(h+=c.group("Mirror Face/Plane",d("plane",[`<div class="li">${ee(Pe(this,s.plane))}</div>`],"")+l("fx-plane",this.planeOptions(s.plane),this.planeVal(s.plane))+'<div class="note">Choose a plane, or click a flat face of the model.</div>'),h+=this.seedGroup(c)):p==="plane"&&(h+=c.group("First Reference",d("ref",[`<div class="li">${ee(Pe(this,s.ref))}</div>`],"")+l("fx-ref",this.planeOptions(s.ref,t.id),this.planeVal(s.ref))+`<div class="endrow">${r("fx-pflip",s.flip)}<span class="note">Flip offset</span></div>`+a("fx-pd",s.d,"mm","↦")+'<div class="note">Offset distance from a plane or a flat face (click a face, or choose a plane).</div>'));return h},seedGroup(c){const e=this.fe,t=e.isNew?this.doc.features.length:e.index,n=this.doc.features.slice(0,t).filter(i=>!["plane","fillet","chamfer"].includes(i.type)).map(i=>`<label class="chk"><input type="checkbox" data-act="fx-seed" value="${i.id}" ${e.f.p.seeds.includes(i.id)?"checked":""}> ${ee(i.name)}</label>`).join("");return c.group(e.type==="mirror"?"Features to Mirror":"Features to Pattern",n||'<div class="empty">No features yet</div>')},planeOptions(c,e=null){const t=[["std:Front","Front Plane"],["std:Top","Top Plane"],["std:Right","Right Plane"]],s=this.fe&&!this.fe.isNew?this.fe.index:this.doc.features.length;for(const n of this.doc.features.slice(0,s))n.type==="plane"&&n.id!==e&&t.push(["plane:"+n.id,n.name]);return c&&c.kind==="face"&&t.push(["face","Face<1> (selected)"]),t},planeVal(c){return c?c.kind==="std"?"std:"+c.name:c.kind==="plane"?"plane:"+c.id:"face":""},featurePMEvent(c,e,t){const s=e.target.closest("[data-act]");if(!s)return!1;const n=s.dataset.act;if(!n.startsWith("fx-"))return!1;const i=this.fe;if(!i)return!0;const o=i.f.p,a=r=>this.updateFeatureParams(r),l=(r=!1)=>ys(s.value,r),u=(r,d)=>!isFinite(r)||r<=0?(c.message(`Enter ${d} greater than 0.`),c.update(),!1):!0;if(!t){switch(n){case"fx-rev":case"fx-rev1":case"fx-rev2":case"fx-pflip":{const r={"fx-rev":"rev","fx-rev1":"rev1","fx-rev2":"rev2","fx-pflip":"flip"}[n];return a({[r]:!o[r]}),!0}case"fx-focus":return i.focus=s.dataset.arg,c.update(),!0;case"fx-rm":{if(!e.target.closest(".x"))return!0;const[r,d]=s.dataset.arg.split(":"),h=o[r].slice();return h.splice(+d,1),a({[r]:h}),!0}}return!0}switch(n){case"fx-axis":a({axis:s.value||null});break;case"fx-end1":a({end1:s.value});break;case"fx-end":a({end:s.value});break;case"fx-tip":a({tip:s.checked});break;case"fx-htype":a({htype:s.value});break;case"fx-size":{const r=ft.find(d=>d[0]===s.value);r&&a({dia:r[1],cbDia:r[2],cbDepth:r[3],csDia:r[4]});break}case"fx-tanprop":i.tanprop=s.checked;break;case"fx-cmode":a({mode:s.value});break;case"fx-flip":a({flip:s.checked});break;case"fx-dir2on":a({dir2on:s.checked}),s.checked&&(i.focus="dir2");break;case"fx-equal":a({equal:s.checked});break;case"fx-dir1":case"fx-dir2":case"fx-axis3":{if(s.value==="sel")break;const r={"fx-dir1":"dir1","fx-dir2":"dir2","fx-axis3":"axis"}[n];a({[r]:{kind:"axis",axis:s.value}});break}case"fx-plane":case"fx-ref":{const r=n==="fx-plane"?"plane":"ref",d=s.value;d.startsWith("std:")?a({[r]:{kind:"std",name:d.slice(4)}}):d.startsWith("plane:")&&a({[r]:{kind:"plane",id:d.slice(6)}});break}case"fx-seed":{const r=s.value;a({seeds:s.checked?o.seeds.concat([r]):o.seeds.filter(d=>d!==r)});break}case"fx-n":case"fx-n1":case"fx-n2":{const r=Math.round(l("count"));if(!(r>=1&&r<=400)){c.message("Enter a number of instances from 1 to 400 (the count includes the original)."),c.update();break}a({[n.slice(3)]:r});break}case"fx-angle":case"fx-cangle":case"fx-csangle":{const r=l(!0);if(!u(r,"an angle"))break;const d=n==="fx-csangle"?170:360;if(r>d){c.message(`Enter an angle up to ${d}°.`),c.update();break}a({[n==="fx-csangle"?"csAngle":"angle"]:r});break}case"fx-pd":{const r=l();if(!isFinite(r)||r<0){c.message("Enter an offset distance of 0 or more."),c.update();break}a({d:r});break}default:{const r={"fx-r":"r","fx-d":"d","fx-d2":"d2","fx-d1":"d1","fx-dia":"dia","fx-cbdia":"cbDia","fx-cbdepth":"cbDepth","fx-csdia":"csDia","fx-depth":"depth"}[n];if(!r)break;const d=l();if(!u(d,"a value"))break;i.type==="lpattern"&&n==="fx-d2"?a({d2:d}):a({[r]:d})}}return!0},measurePMHtml(c){const e=this.meas;let t=c.pmHead("measure","Measure",!1,!0);const s=e.result,n=s?`<pre class="measure">${ee(s.text)}</pre>`:'<div class="empty">Click a vertex, edge or face. Click a second item to measure the distance or angle between them. Click empty space to clear.</div>';return t+=c.group("Results",n),t+=c.group("Units",'<div class="note">Millimeters, degrees</div>'),t}};function yn(c){Object.assign(c.prototype,gn)}function bn(c,e,t,s){const n=w.sub(t,e),i=w.sub(s,e),o=w.sub(c,e),a=w.dot(n,o),l=w.dot(i,o);if(a<=0&&l<=0)return e;const u=w.sub(c,t),r=w.dot(n,u),d=w.dot(i,u);if(r>=0&&d<=r)return t;const h=a*d-r*l;if(h<=0&&a>=0&&r<=0)return w.add(e,w.mul(n,a/(a-r)));const p=w.sub(c,s),f=w.dot(n,p),m=w.dot(i,p);if(m>=0&&f<=m)return s;const g=f*l-a*m;if(g<=0&&l>=0&&m<=0)return w.add(e,w.mul(i,l/(l-m)));const y=r*m-f*d;if(y<=0&&d-r>=0&&f-m>=0)return w.add(t,w.mul(w.sub(s,t),(d-r)/(d-r+(f-m))));const k=1/(y+g+h);return w.add(e,w.add(w.mul(n,g*k),w.mul(i,h*k)))}function An(c,e,t){const s=w.sub(t,e),n=w.dot(s,s),i=n>0?Math.max(0,Math.min(1,w.dot(w.sub(c,e),s)/n)):0;return w.add(e,w.mul(s,i))}function zt(c,e){if(e.vertex)return{samples:[e.vertex],closest:()=>e.vertex};if(e.edge){const o=e.edge.pts,a=[];for(let u=1;u<o.length;u++)for(let r=0;r<8;r++)a.push(kt(o[u-1],o[u],r/8));return a.push(o[o.length-1]),{samples:a,closest:u=>{let r=o[0],d=1/0;for(let h=1;h<o.length;h++){const p=An(u,o[h-1],o[h]),f=w.len(w.sub(p,u));f<d&&(d=f,r=p)}return r}}}const t=c.faces[e.face].tris,s=(o,a)=>{const l=c.tv[o*3+a]*3;return[c.pos[l],c.pos[l+1],c.pos[l+2]]},n=[];for(const o of t){const a=s(o,0),l=s(o,1),u=s(o,2);n.push(a,l,u,w.mul(w.add(w.add(a,l),u),1/3))}return{samples:n,closest:o=>{let a=null,l=1/0;for(const u of t){const r=bn(o,s(u,0),s(u,1),s(u,2)),d=w.len(w.sub(r,o));d<l&&(l=d,a=r)}return a}}}function kn(c,e,t){const s=zt(c,e),n=zt(c,t);let i=null;const o=(a,l,u)=>{for(const r of a){const d=l.closest(r),h=w.len(w.sub(d,r));(!i||h<i.d)&&(i={d:h,line:u?[d,r]:[r,d]})}};return o(s.samples,n,!1),o(n.samples,s,!0),i}const Wt=c=>Math.abs(c)<5e-7?"0.00":c.toFixed(2),Fe=c=>Math.abs(c)<5e-7?"0.000":c.toFixed(3),Q=c=>Fe(c/Ce())+" "+At();function Sn(c,e){return c.faces[e].area}function Xt(c,e){return e.edge&&e.edge.kind==="line"?{line:!0,u:w.unit(w.sub(e.edge.b,e.edge.a))}:e.face!==void 0&&c.faces[e.face].planar?{plane:!0,u:c.faces[e.face].n}:null}function xn(c,e){if(!c||!e.length)return null;const t=[];let s=null,n="";if(e.length===1){const h=e[0];if(h.vertex)t.push(`X: ${Q(h.vertex[0])}`,`Y: ${Q(h.vertex[1])}`,`Z: ${Q(h.vertex[2])}`);else if(h.edge){const p=h.edge;p.kind==="line"?t.push(`Length: ${Q(p.len)}`):p.kind==="circle"?t.push(`Diameter: ${Q(2*p.r)}`,`Radius: ${Q(p.r)}`,`Circumference: ${Q(2*Math.PI*p.r)}`,`Center: ${p.c.map(f=>Fe(f/Ce())).join(", ")}`):p.kind==="arc"?t.push(`Radius: ${Q(p.r)}`,`Arc length: ${Q(p.len)}`,`Angle: ${Wt(p.sweep)}°`,`Center: ${p.c.map(f=>Fe(f/Ce())).join(", ")}`):t.push(`Length: ${Q(p.len)}`)}else{const p=c.faces[h.face];if(t.push(`Area: ${Fe(Sn(c,h.face)/Ce()**2)} ${At()}²`),p.planar)t.push(`Normal: ${p.n.map(Fe).join(", ")}`);else{const f=c.medges.find(m=>(m.kind==="circle"||m.kind==="arc")&&m.faces.includes(h.face));f&&t.push(`Radius: ${Q(f.r)}`,`Diameter: ${Q(2*f.r)}`)}}return{text:t.join(`
`)}}const[i,o]=e,a=Xt(c,i),l=Xt(c,o);if(a&&l&&a.plane&&l.plane&&Math.abs(Math.abs(w.dot(a.u,l.u))-1)<1e-6){const h=c.faces[i.face],p=c.faces[o.face],f=w.dot(h.n,p.n)>0?1:-1,m=Math.abs(h.d-f*p.d);t.push(`Normal Distance: ${Q(m)}`),n=Fe(m/Ce())}else{const h=kn(c,i,o);if(i.vertex&&o.vertex){const p=w.sub(o.vertex,i.vertex);t.push(`Distance: ${Q(h.d)}`,`dX: ${Q(Math.abs(p[0]))}`,`dY: ${Q(Math.abs(p[1]))}`,`dZ: ${Q(Math.abs(p[2]))}`)}else t.push(`${h.d<1e-6?"Distance (touching)":"Minimum Distance"}: ${Q(h.d)}`);s=h.line,n=Fe(h.d/Ce())}if(a&&l){let h=Math.acos(Math.max(-1,Math.min(1,Math.abs(w.dot(a.u,l.u)))))*180/Math.PI;a.plane!==l.plane&&(h=90-h),t.push(`Angle: ${Wt(h)}°`)}const u=h=>h.edge&&(h.edge.kind==="circle"||h.edge.kind==="arc")?h.edge.c:null,r=u(i)||i.vertex,d=u(o)||o.vertex;return(u(i)||u(o))&&r&&d&&t.push(`Center Distance: ${Q(w.len(w.sub(r,d)))}`),{text:t.join(`
`),line:s,label:n}}const ut={A:{w:279.4,h:215.9,label:"A (ANSI) Landscape, 11 x 8.5 in",css:"11in 8.5in"},B:{w:431.8,h:279.4,label:"B (ANSI) Landscape, 17 x 11 in",css:"17in 11in"},A4:{w:297,h:210,label:"A4 Landscape",css:"A4 landscape"}},Ye=[[5,1],[4,1],[3,1],[2,1],[1,1],[1,2],[1,2.5],[1,4],[1,5],[1,10],[1,20],[1,50]],Ht=c=>{const e=Math.hypot(c[0],c[1],c[2]);return[c[0]/e,c[1]/e,c[2]/e]},te=(c,e)=>c[0]*e[0]+c[1]*e[1]+c[2]*e[2],vn=(c,e)=>[c[1]*e[2]-c[2]*e[1],c[2]*e[0]-c[0]*e[2],c[0]*e[1]-c[1]*e[0]],re={front:{d:[0,0,1],r:[1,0,0],label:"Front"},top:{d:[0,1,0],r:[1,0,0],label:"Top"},right:{d:[1,0,0],r:[0,0,-1],label:"Right"},iso:{d:Ht([1,1,1]),r:Ht([1,0,-1]),label:"Isometric"}};for(const c of Object.values(re))c.u=vn(c.d,c.r);const K={vis:.5,hid:.3,ctr:.25,dim:.25,thin:.25,border:.7},pt={hid:[2,1],ctr:[6,1.5,1.5,1.5]},ae=3.5;function In(c,e=!1){const t=e&&c.explode&&c.explode.steps&&c.explode.steps.length>0;return{sheet:"A",scale:"auto",views:{front:{on:!t},top:{on:!t},right:{on:!t},iso:{on:!0}},off:{front:[0,0],top:[0,0],right:[0,0],iso:[0,0]},hidden:!e,centerMarks:!e,modelItems:!e,exploded:t,bom:e,balloons:e,dims:[],places:{},hide:{},student:"",period:"",title:c.name,date:new Date().toLocaleDateString()}}const j=(c,e)=>[c[0]-e[0],c[1]-e[1]],W=(c,e)=>[c[0]+e[0],c[1]+e[1]],L=(c,e)=>[c[0]*e,c[1]*e],se=c=>Math.hypot(c[0],c[1]),ie=c=>{const e=se(c)||1;return[c[0]/e,c[1]/e]};function Ut(c,e,t=3){const s=ie(j(c,e)),n=[-s[1],s[0]],i=j(c,L(s,t));return{t:"tri",pts:[c,W(i,L(n,t/6)),j(i,L(n,t/6))]}}const Fn=c=>/[0-9]/.test(c)?.556:c==="."||c===","||c===" "||c===":"?.278:c==="Ø"?.778:c==="°"?.4:/[A-Z]/.test(c)?.667:.5,Ne=(c,e)=>[...String(c)].reduce((t,s)=>t+Fn(s),0)*e;function Tn(c){if(c._adj)return c._adj;const e=c.pos.length/3,t=new Map,s=c.tv;for(let n=0;n<s.length/3;n++)for(let i=0;i<3;i++){const o=s[n*3+i],a=s[n*3+(i+1)%3],l=o<a?o*e+a:a*e+o,u=t.get(l);u?u.push(n):t.set(l,[n])}return c._adj={m:t,nv:e},c._adj}function Dn(c,e,t){const{pos:s,tv:n}=c,i=s.length/3,o=new Float64Array(i),a=new Float64Array(i),l=new Float64Array(i);let u=1/0,r=-1/0,d=1/0,h=-1/0;for(let S=0;S<i;S++){const b=[s[S*3],s[S*3+1],s[S*3+2]];o[S]=te(b,e.r),a[S]=te(b,e.u),l[S]=te(b,e.d),u=Math.min(u,o[S]),r=Math.max(r,o[S]),d=Math.min(d,a[S]),h=Math.max(h,a[S])}const p=Math.max(64,Math.min(256,Math.round(Math.sqrt(n.length/18)))),f=(r-u)/p||1,m=(h-d)/p||1,g=Array.from({length:p*p},()=>[]),y=(S,b,T)=>Math.max(0,Math.min(p-1,Math.floor((S-b)/T))),k=n.length/3;for(let S=0;S<k;S++){const b=n[S*3],T=n[S*3+1],F=n[S*3+2],P=(o[T]-o[b])*(a[F]-a[b])-(o[F]-o[b])*(a[T]-a[b]);if(Math.abs(P)<1e-10*t*t)continue;const O=y(Math.min(o[b],o[T],o[F]),u,f),E=y(Math.max(o[b],o[T],o[F]),u,f),C=y(Math.min(a[b],a[T],a[F]),d,m),A=y(Math.max(a[b],a[T],a[F]),d,m);for(let x=O;x<=E;x++)for(let v=C;v<=A;v++)g[v*p+x].push(S)}const I=t*2e-5+1e-6;return(S,b,T)=>{if(S<u||S>r||b<d||b>h)return!1;for(const F of g[y(b,d,m)*p+y(S,u,f)]){const P=n[F*3],O=n[F*3+1],E=n[F*3+2],C=(a[O]-a[E])*(o[P]-o[E])+(o[E]-o[O])*(a[P]-a[E]),A=((a[O]-a[E])*(S-o[E])+(o[E]-o[O])*(b-a[E]))/C,x=((a[E]-a[P])*(S-o[E])+(o[P]-o[E])*(b-a[E]))/C,v=1-A-x,M=1e-7;if(!(A<=M||x<=M||v<=M)&&A*l[P]+x*l[O]+v*l[E]>T+I)return!0}return!1}}function wn(c,e,t){const s=re[e],n=F=>[te(F,s.r),te(F,s.u)],i=[1/0,1/0,-1/0,-1/0];for(let F=0;F<c.pos.length;F+=3){const P=n([c.pos[F],c.pos[F+1],c.pos[F+2]]);i[0]=Math.min(i[0],P[0]),i[1]=Math.min(i[1],P[1]),i[2]=Math.max(i[2],P[0]),i[3]=Math.max(i[3],P[1])}const o=Math.max(1,i[2]-i[0],i[3]-i[1]),a=Dn(c,s,o),l=Math.max(o/300,.02),u=[],r=[],d=[],h=c.medges.map(F=>F.pts),p=c.medges.map(F=>F.tag),{m:f,nv:m}=Tn(c),g=c.tn;for(const[F,P]of f){if(P.length!==2)continue;const[O,E]=P,C=c.triFace[O];if(C!==c.triFace[E]||c.faces[C].planar)continue;const A=g[O*3]*s.d[0]+g[O*3+1]*s.d[1]+g[O*3+2]*s.d[2],x=g[E*3]*s.d[0]+g[E*3+1]*s.d[1]+g[E*3+2]*s.d[2];if(A*x>0)continue;const v=Math.floor(F/m),M=F%m;h.push([[c.pos[v*3],c.pos[v*3+1],c.pos[v*3+2]],[c.pos[M*3],c.pos[M*3+1],c.pos[M*3+2]]]),p.push(c.faces[C].tag)}const y=[],k=[];h.forEach((F,P)=>{let O=null;const E=()=>{O&&O.pts.length>1&&(O.v?(u.push(O.pts),r.push(p[P])):d.push(O.pts)),O=null};for(let C=1;C<F.length;C++){const A=F[C-1],x=F[C],v=n(A),M=n(x),V=se(j(M,v));if(V<1e-9)continue;const J=Math.max(1,Math.ceil(V/l));for(let U=0;U<J;U++){const z=(U+.5)/J,fe=[A[0]+(x[0]-A[0])*z,A[1]+(x[1]-A[1])*z,A[2]+(x[2]-A[2])*z],X=n(fe),pe=!a(X[0],X[1],te(fe,s.d)),D=W(v,L(j(M,v),U/J)),N=W(v,L(j(M,v),(U+1)/J));(!O||O.v!==pe)&&(E(),O={v:pe,pts:[D]}),O.pts.push(N)}}E()});for(const F of c.medges)if(F.kind==="line"){const P=n(F.a),O=n(F.b);y.push(P,O),se(j(O,P))>1e-6&&k.push([P,O])}else F.kind==="arc"&&y.push(n(F.a),n(F.b));const I=[],S=[],b=[];for(const F of c.medges){if(F.kind!=="circle"&&F.kind!=="arc")continue;const P=n(F.c),O=Math.abs(te(F.n,s.d));if(O>.999)if(I.push({c:P,r:F.r,arc:F.kind==="arc"}),!S.some(E=>se(j(E.c,P))<.001))S.push({c:P,r:F.r});else{const E=S.find(C=>se(j(C.c,P))<.001);E.r=Math.max(E.r,F.r)}else if(O<.001&&e!=="iso"){const E=ie(n(F.n)),C=[-E[1],E[0]],A=P[0]*C[0]+P[1]*C[1];let x=b.find(v=>Math.abs(Math.abs(v.a[0]*E[0]+v.a[1]*E[1])-1)<1e-6&&Math.abs(v.off-(P[0]*v.nn[0]+P[1]*v.nn[1]))<.001);x||b.push(x={a:E,nn:C,off:A,ts:[],r:0,c:P}),x.ts.push(P[0]*x.a[0]+P[1]*x.a[1]),x.r=Math.max(x.r,F.r)}}const T=b.filter(F=>F.ts.length>=2).map(F=>{const P=Math.min(...F.ts),O=Math.max(...F.ts),E=L(F.nn,F.off);return[W(E,L(F.a,P)),W(E,L(F.a,O))]});return{vis:u,visTag:r,hid:t&&e!=="iso"?d:[],bb:i,verts:y,segs:k,circles:I,marks:e==="iso"?[]:S,axes:T,V:s}}class En{constructor(e){this.app=e,this.el=null,this.cache=new Map,this.tool=null,this.pick=[],this.sel=null,this.hover=null,this.vb=null,this.layout=null}get host(){return this.app.asm?this.app.asm.doc:this.app.doc}get dw(){return this.host.drawing}source(){const e=this.app;return e.asm?e.asm.drawingSource():{asm:!1,name:e.doc.name,key:e.partKey,mesh:e.part?e.part.mesh:null,exMesh:null,bom:[]}}open(){const e=this.app,t=e.asm;if(t&&t.cmd&&t.cancelCmd(),!this.source().mesh)return e.ui.message(t?"There are no visible components to make a drawing of. Insert components first.":"There is no solid to make a drawing of. Create a feature first.");const s=this.host;s.drawing||(s.drawing=In(s,!!t));const n=s.drawing;n.title||(n.title=s.name),e.mode="drawing",e.treeSel=null,this.el||this.build(),this.el.hidden=!1,this.vb=null,this.tool=null,this.pick=[],this.sel=null,e.ui.tab="Drawing",e.afterChange(!1),this.render()}close(){const e=this.app;e.mode==="drawing"&&(e.mode=e.asm?"assembly":"idle",this.el&&(this.el.hidden=!0),e.ui.tab=e.asm?"Assembly":"Features",e.afterChange())}build(){const e=this.app.gfx,t=document.createElement("div");t.id="drawing",t.innerHTML='<svg xmlns="http://www.w3.org/2000/svg"></svg>',e.appendChild(t),this.el=t,this.svg=t.querySelector("svg");let s=null;t.addEventListener("pointerdown",i=>{i.stopPropagation(),this.app.ui.closeMenus();const o=this.toPaper(i);if(i.button===1||i.button===0&&i.shiftKey){s={kind:"pan",x:i.clientX,y:i.clientY},t.setPointerCapture(i.pointerId);return}if(i.button!==0)return;if(this.tool==="dim")return this.dimClick(o);const a=this.dimAt(o);if(a){this.sel=a.key,s={kind:"dim",key:a.key,view:a.view,moved:!1},t.setPointerCapture(i.pointerId),this.render();return}this.sel=null;const l=this.viewAt(o);l&&(s={kind:"view",view:l,p:o,start:this.dw.off[l].slice(),moved:!1},t.setPointerCapture(i.pointerId)),this.render()}),t.addEventListener("pointermove",i=>{i.stopPropagation();const o=this.toPaper(i);if(!s){if(this.tool==="dim"){const a=this.itemAt(o);this.hover=a,this.mouse=o,this.render()}return}if(s.kind==="pan"){const a=this.vb.w/this.svg.clientWidth;return this.vb.x-=(i.clientX-s.x)*a,this.vb.y-=(i.clientY-s.y)*a,s.x=i.clientX,s.y=i.clientY,this.applyVB()}if(s.kind==="dim"){const a=this.layout.views[s.view];return a?(s.moved=!0,this.dw.places[s.key]=a.toView(o),this.render()):void 0}if(s.kind==="view"){const a=o[0]-s.p[0],l=o[1]-s.p[1];s.moved=!0;const u=this.dw.off,r=s.view;r==="front"||r==="iso"?u[r]=[s.start[0]+a,s.start[1]+l]:r==="top"?u.top=[s.start[0],s.start[1]+l]:r==="right"&&(u.right=[s.start[0]+a,s.start[1]]),this.render()}});const n=i=>{s&&(s.kind==="view"||s.kind==="dim")&&s.moved&&this.app.autosave(),s=null};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),t.addEventListener("wheel",i=>{i.preventDefault(),i.stopPropagation();const o=this.toScreenPaper(i),a=Math.exp(i.deltaY*.0015),l=this.vb;l.x=o[0]-(o[0]-l.x)*a,l.y=o[1]-(o[1]-l.y)*a,l.w*=a,l.h*=a,this.applyVB()},{passive:!1}),t.addEventListener("contextmenu",i=>{i.preventDefault(),i.stopPropagation();const o=this.toPaper(i),a=this.dimAt(o);a&&(this.sel=a.key),this.render(),this.app.ui.dropdown([{label:"Smart Dimension",icon:"smartDim",run:()=>this.setTool("dim")},{label:"Delete Dimension",run:()=>this.deleteSel(),disabled:()=>!this.sel},"-",{label:"Zoom to Sheet",icon:"zoomFit",key:"F",run:()=>this.fit()},{label:"Print...",run:()=>this.print()},{label:"Save as PDF",run:()=>this.downloadPDF()},"-",{label:"Close Drawing",icon:"cancel",run:()=>this.close()}],i.clientX,i.clientY)})}sheet(){return ut[this.dw.sheet]||ut.A}fit(){const e=this.sheet(),t=this.el.getBoundingClientRect(),s=t.width/Math.max(1,t.height);let n=e.w*1.06,i=e.h*1.06;n/i<s?n=i*s:i=n/s,this.vb={x:e.w/2-n/2,y:e.h/2-i/2,w:n,h:i},this.applyVB()}applyVB(){const e=this.vb;this.svg.setAttribute("viewBox",`${e.x} ${e.y} ${e.w} ${e.h}`)}toScreenPaper(e){const t=this.svg.getBoundingClientRect(),s=Math.max(this.vb.w/t.width,this.vb.h/t.height),n=this.vb.x+this.vb.w/2-t.width/2*s,i=this.vb.y+this.vb.h/2-t.height/2*s;return[n+(e.clientX-t.left)*s,i+(e.clientY-t.top)*s]}toPaper(e){const t=this.toScreenPaper(e);return[t[0],this.sheet().h-t[1]]}geom(e){const t=this.src||this.source(),s=e==="iso"&&this.dw.exploded&&t.exMesh,n=t.key+"|"+e+"|"+this.dw.hidden+"|"+!!s;return this.cache.has(n)||(this.cache.size>12&&this.cache.clear(),this.cache.set(n,wn(s?t.exMesh:t.mesh,e,this.dw.hidden))),this.cache.get(n)}bomSize(){const e=this.src;if(!e||!e.asm||!this.dw.bom||!e.bom.length)return null;const t=[14,Math.max(40,...e.bom.map(s=>Ne(s.name,2.5)+4)),Math.max(28,...e.bom.map(s=>Ne(s.material||"",2.5)+4)),12];return{cw:t,w:t.reduce((s,n)=>s+n,0),h:(e.bom.length+1)*6}}computeLayout(){const e=this.dw,t=this.sheet();this.src=this.source();const s=this.bomSize(),n=s?{...t,w:t.w-s.w-6}:t,i={};for(const x of Object.keys(re))e.views[x]&&e.views[x].on&&(i[x]=this.geom(x));const o=x=>i[x]?i[x].bb[2]-i[x].bb[0]:0,a=x=>i[x]?i[x].bb[3]-i[x].bb[1]:0,l=10,u=40,r=15,d=n.w-2*l-3*r,h=n.h-2*l-u-3*r,p=Math.max(Math.max(o("front"),o("top"))+Math.max(o("right"),o("iso")),1),f=Math.max(a("front")+a("top"),a("right")+a("iso"),1);let m;if(e.scale==="auto"){const x=Math.min(d/p,h/f),v=Ye.find(([M,V])=>M/V<=x)||Ye[Ye.length-1];m=v[0]/v[1],this.scaleLabel=v[0]+":"+v[1]}else{const[x,v]=e.scale.split(":").map(Number);m=x/v,this.scaleLabel=e.scale}const g=l+r,y=l+u+r,k=[g+m*Math.max(o("front"),o("top"))/2,y+m*Math.max(a("front"),a("right"))/2],I=x=>i[x]?[(i[x].bb[0]+i[x].bb[2])/2,(i[x].bb[1]+i[x].bb[3])/2]:[0,0],S={},b=(x,v)=>{if(!i[x])return;const M=W(v,e.off[x]||[0,0]);S[x]={name:x,g:i[x],o:M,s:m,P:V=>[M[0]+V[0]*m,M[1]+V[1]*m],toView:V=>[(V[0]-M[0])/m,(V[1]-M[1])/m],box:[M[0]+i[x].bb[0]*m,M[1]+i[x].bb[1]*m,M[0]+i[x].bb[2]*m,M[1]+i[x].bb[3]*m]}},T=j(k,L(I("front"),m));b("front",T);const F=e.off.front||[0,0],P=k[1]+m*Math.max(a("front"),a("right"))/2+r+m*a("top")/2;b("top",[T[0]+F[0],P-I("top")[1]*m]);const O=k[0]+m*Math.max(o("front"),o("top"))/2+r+m*o("right")/2;b("right",[O-I("right")[0]*m,T[1]+F[1]]);const E=k[0]+m*Math.max(o("front"),o("top"))/2,A=Object.keys(i).length===1&&i.iso?[n.w/2,l+u+(n.h-2*l-u)/2]:[Math.max(O,E+r+m*o("iso")/2),Math.max(P,k[1]+m*Math.max(a("front"),a("right"))/2+r+m*a("iso")/2)];return b("iso",j(A,L(I("iso"),m))),this.layout={s:m,views:S},this.layout}viewAt(e){for(const[t,s]of Object.entries(this.layout.views)){const n=s.box;if(e[0]>n[0]-3&&e[0]<n[2]+3&&e[1]>n[1]-3&&e[1]<n[3]+3)return t}return null}primitives(){const e=this.dw,t=this.sheet(),s=this.computeLayout(),n=[],i=(l,u,r=null,d={})=>n.push({t:"pl",pts:l,w:u,dash:r,...d}),o=(l,u,r,d=ae,h="middle",p={})=>n.push({t:"txt",x:l,y:u,s:d,str:String(r),a:h,...p});i([[10,10],[t.w-10,10],[t.w-10,t.h-10],[10,t.h-10],[10,10]],K.border),this.titleBlock(n,i,o),this.dimItems=[];for(const l of Object.values(s.views)){const u=l.g;for(const r of u.hid)i(r.map(l.P),K.hid,pt.hid);for(const r of u.vis)i(r.map(l.P),K.vis);if(e.centerMarks){for(const r of u.marks){const d=l.P(r.c),h=r.r*l.s,p=Math.min(2.5,h*.4),f=h+2.5;i([[d[0]-p,d[1]],[d[0]+p,d[1]]],K.ctr),i([[d[0],d[1]-p],[d[0],d[1]+p]],K.ctr),h>2&&(i([[d[0]+p+1,d[1]],[d[0]+f,d[1]]],K.ctr),i([[d[0]-p-1,d[1]],[d[0]-f,d[1]]],K.ctr),i([[d[0],d[1]+p+1],[d[0],d[1]+f]],K.ctr),i([[d[0],d[1]-p-1],[d[0],d[1]-f]],K.ctr))}for(const[r,d]of u.axes){const h=l.P(r),p=l.P(d),f=ie(j(p,h));i([j(h,L(f,3)),W(p,L(f,3))],K.ctr,pt.ctr)}}o((l.box[0]+l.box[2])/2,l.box[1]-7,re[l.name].label.toUpperCase()+(l.name==="iso"?"":" VIEW"),2.5,"middle",{muted:!0,noPdf:!1})}const a=this.src;e.modelItems&&!a.asm&&this.modelItems(n,s),a.asm&&(e.bom&&this.bomTable(n,i,o),e.balloons&&this.balloons(n,s));for(const l of e.dims)this.userDim(n,s,l);if(this.tool==="dim"){for(const l of this.pick)this.itemPrims(n,l,"#1f7ae0");if(this.hover&&this.itemPrims(n,this.hover,"#ff8a00"),this.pick.length&&this.mouse){const l=this.dimFromPick(this.pick,this.mouse);l&&this.userDim(n,s,l,"#1f7ae0")}}return n}titleBlock(e,t,s){const n=this.dw,i=this.sheet(),o=this.app,a=i.w-10,l=a-150,u=10,r=u+40;((S,b,T,F)=>t([[S,b],[T,b],[T,F],[S,F],[S,b]],K.thin))(l,u,a,r);const h=[l,l+60,l+105,a],p=[u,u+10,u+20,u+30,r];for(const S of p.slice(1,-1))t([[l,S],[a,S]],K.thin);for(const S of h.slice(1,-1))t([[S,u],[S,r]],K.thin);const f=(S,b,T,F,P=!1)=>{s(h[S]+1.5,p[b]+7.2,T,1.8,"start",{muted:!0}),s(h[S]+2,p[b]+2.4,F,P?4:3,"start")};f(0,3,"NAME",n.student||""),f(1,3,"PERIOD",n.period||""),f(2,3,"DATE",n.date||"");const m=this.src&&this.src.asm,g=this.host;f(0,2,"TITLE",n.title||g.name,!0),f(1,2,"MATERIAL",m?"SEE BILL OF MATERIALS":o.doc.material?o.doc.material.name:"<not specified>"),f(2,2,"SCALE",this.scaleLabel),f(0,1,m?"ASSEMBLY / FILE":"PART / FILE",g.name),f(1,1,"UNITS",Qe().words.toUpperCase()),f(2,1,"SHEET","1 OF 1"),f(0,0,"TOLERANCES UNLESS NOTED","X.X ±0.5   X.XX ±0.25   ANG ±1°"),f(1,0,"PROJECTION","THIRD ANGLE");const y=h[2]+12,k=p[0]+5,I=S=>{const b=[];for(let T=0;T<=36;T++)b.push([y+S*Math.cos(T*Math.PI/18),k+S*Math.sin(T*Math.PI/18)]);return b};t(I(3.5),K.thin),t(I(1.8),K.thin),t([[y+7,k-1.8],[y+15,k-3.5],[y+15,k+3.5],[y+7,k+1.8],[y+7,k-1.8]],K.thin),t([[y-5,k],[y+17,k]],K.ctr,pt.ctr),s(h[3]-2,p[0]+2.4,"Classroom CAD",1.8,"end",{muted:!0})}bomTable(e,t,s){const n=this.bomSize();if(!n)return;const i=this.sheet(),o=i.w-10,a=o-n.w,l=i.h-10,u=l-n.h;t([[a,u],[o,u],[o,l],[a,l],[a,u]],K.thin),t([[a,l-6],[o,l-6]],K.vis);const r=[a];for(const h of n.cw)r.push(r[r.length-1]+h);for(const h of r.slice(1,-1))t([[h,u],[h,l]],K.thin);["ITEM NO.","PART NUMBER","MATERIAL","QTY."].forEach((h,p)=>s((r[p]+r[p+1])/2,l-4.2,h,2.5)),this.src.bom.forEach((h,p)=>{const f=l-6*(p+2);p&&t([[a,f+6],[o,f+6]],K.thin),s((r[0]+r[1])/2,f+1.8,h.item,2.5),s(r[1]+2,f+1.8,h.name,2.5,"start"),s(r[2]+2,f+1.8,h.material||"",2.5,"start"),s((r[3]+r[4])/2,f+1.8,h.qty,2.5)})}balloons(e,t){const s=t.views.iso?"iso":t.views.front?"front":Object.keys(t.views)[0],n=t.views[s];if(!n)return;const i=n.g,o=this.dw,a=n.P([(i.bb[0]+i.bb[2])/2,(i.bb[1]+i.bb[3])/2]),l=4,u=[];for(const r of this.src.bom){const d="bl:"+r.pid;if(o.hide[d])continue;let h=null;for(const k of r.comps){const I=[];if(i.vis.forEach((b,T)=>{i.visTag[T]===k&&I.push(b[Math.floor(b.length/2)])}),!I.length)continue;const S=I.reduce((b,T)=>[b[0]+T[0]/I.length,b[1]+T[1]/I.length],[0,0]);h=I.reduce((b,T)=>se(j(T,S))<se(j(b,S))?T:b,I[0]);break}if(!h)continue;const p=n.P(h);let f;if(o.places[d])f=n.P(o.places[d]);else{let k=j(p,a);k=se(k)<1e-6?ie([1,1]):ie(k);const I=n.box;let S=1/0;k[0]>1e-9&&(S=Math.min(S,(I[2]-p[0])/k[0])),k[0]<-1e-9&&(S=Math.min(S,(I[0]-p[0])/k[0])),k[1]>1e-9&&(S=Math.min(S,(I[3]-p[1])/k[1])),k[1]<-1e-9&&(S=Math.min(S,(I[1]-p[1])/k[1])),isFinite(S)||(S=0),f=W(p,L(k,S+8)),f[1]<I[1]&&f[1]>I[1]-11&&(f=[f[0],I[1]-11-l]);for(let b=0;b<20&&u.some(T=>se(j(T,f))<2*l+1.5);b++)f=W(f,L([-k[1],k[0]],2*l+2))}u.push(f);const m=this.sel===d?"#1f7ae0":null,g=ie(j(p,f));se(j(p,f))>l&&e.push({t:"pl",pts:[W(f,L(g,l)),p],w:K.dim,col:m});const y=(k,I)=>Array.from({length:37},(S,b)=>[I[0]+k*Math.cos(b*Math.PI/18),I[1]+k*Math.sin(b*Math.PI/18)]);e.push({t:"tri",pts:y(.6,p),col:m}),e.push({t:"pl",pts:y(l,f),w:K.dim,col:m}),e.push({t:"txt",x:f[0],y:f[1]-1.2,s:ae,str:String(r.item),a:"middle",col:m}),this.dimItems.push({key:d,view:s,box:[f[0]-l,f[1]-l,f[0]+l,f[1]+l]})}}pushDim(e,t,s,n,i=null){if(!n)return;const o=this.sel===t,a=i||(o?"#1f7ae0":null);for(const r of n.lines)e.push({t:"pl",pts:r,w:K.dim,col:a});for(const r of n.arrows)e.push({...Ut(r[0],r[1]),col:a});const l=n.text;e.push({t:"txt",x:l[0],y:l[1]-ae/2+.3,s:ae,str:n.label,a:"middle",col:a,bg:!0});const u=Ne(n.label,ae)/2+1;this.dimItems.push({key:t,view:s,box:[l[0]-u,l[1]-ae/2-1,l[0]+u,l[1]+ae/2+1]})}modelItems(e,t){const s=this.app,n=s.doc,i=this.dw,o=["front","top","right"],a=u=>o.find(r=>t.views[r]&&Math.abs(te(u,re[r].d))>.999),l=new Set;for(const u of n.features){if(!u.sketch||l.has(u.sketch))continue;l.add(u.sketch);const r=n.sketches.find(p=>p.id===u.sketch);if(!r)continue;const d=We(r),h=a(d.n);if(h){const p=t.views[h],f=g=>[d.o[0]+d.u[0]*g[0]+d.v[0]*g[1],d.o[1]+d.u[1]*g[0]+d.v[1]*g[1],d.o[2]+d.u[2]*g[0]+d.v[2]*g[1]],m=g=>{const y=f(g);return[te(y,re[h].r),te(y,re[h].u)]};for(const g of r.constraints){if(!g.dim||g.driven)continue;const y="sk:"+r.id+":"+g.id;if(i.hide[y])continue;let k=g;const I=i.places[y];if(I){const T=[re[h].r,re[h].u].reduce((P,O,E)=>[P[0]+O[0]*I[E],P[1]+O[1]*I[E],P[2]+O[2]*I[E]],[0,0,0]),F=[T[0]-d.o[0],T[1]-d.o[1],T[2]-d.o[2]];k={...g,off:void 0,pos:{x:te(F,d.u),y:te(F,d.v)}}}let S;try{S=s.overlay.dimShapes(r,k)}catch{continue}const b=T=>p.P(m(T));this.pushDim(e,y,h,{lines:S.lines.map(([T,F])=>[b(T),b(F)]).concat(S.arc?[S.arc.map(b)]:[]),arrows:S.arrows.map(([T,F])=>[b(T),b(F)]),text:b(S.text),label:S.label.replace(/^\((.*)\)$/,"$1")})}}if((u.type==="extrude"||u.type==="cut")&&u.p.end1!=="throughAll"&&u.p.end1!=="throughAllBoth"){const p="fd:"+u.id,f=["front","right","top"].find(m=>t.views[m]&&Math.abs(te(d.n,re[m].d))<1e-6);if(f&&!i.hide[p]){const m=t.views[f],g=re[f],[y,k]=Fs(u.type,u.p,1e4),I=[te(d.n,g.r),te(d.n,g.u)],S=[te(d.o,g.r),te(d.o,g.u)],b=[-I[1],I[0]],T=m.g,F=[[T.bb[0],T.bb[1]],[T.bb[2],T.bb[1]],[T.bb[0],T.bb[3]],[T.bb[2],T.bb[3]]],P=Math.max(...F.map(X=>X[0]*b[0]+X[1]*b[1])),O=X=>W(S,L(I,Pn([S[0],S[1]],I)*0+X)),E=O(y),C=O(k),A=i.places[p],x=A?A[0]*b[0]+A[1]*b[1]:P+12/m.s,v=X=>X[0]*b[0]+X[1]*b[1],M=W(E,L(b,x-v(E))),V=W(C,L(b,x-v(C))),J=W(E,L(b,P+1.5/m.s-v(E))),U=W(C,L(b,P+1.5/m.s-v(C))),z=m.P,fe=(X,pe)=>[z(X),W(z(pe),L(ie(j(z(pe),z(X))),2))];this.pushDim(e,p,f,{lines:[fe(J,M),fe(U,V),[z(M),z(V)]],arrows:[[z(M),z(V)],[z(V),z(M)]],text:W(L(W(z(M),z(V)),.5),L(ie([b[0]*m.s,b[1]*m.s]),3)),label:Y(Math.abs(k-y))})}}if(u.type==="hole"){const p="hc:"+u.id,f=a(d.n);if(f&&!i.hide[p]){const m=t.views[f],g=Object.values(r.points).filter(x=>x.sp),y=g[0],k=[d.o[0]+d.u[0]*y.x+d.v[0]*y.y,d.o[1]+d.u[1]*y.x+d.v[1]*y.y,d.o[2]+d.u[2]*y.x+d.v[2]*y.y],I=m.P([te(k,re[f].r),te(k,re[f].u)]),S=u.p,b=S.dia/2*m.s;ie([1,1]);const T=i.places[p],F=T?m.P(T):[I[0]+b+6,m.box[3]+4],P=W(I,L(ie(j(F,I)),b));let E=(g.length>1?g.length+"X ":"")+"Ø"+Y(S.dia)+(S.end==="throughAll"?" THRU ALL":" X "+Y(S.depth)+" DEEP");S.htype==="cbore"&&(E+="  CBORE Ø"+Y(S.cbDia)+" X "+Y(S.cbDepth)),S.htype==="csink"&&(E+="  CSK Ø"+Y(S.csDia)+" X "+bt(S.csAngle)+"°");const C=Ne(E,ae),A=[F[0]-1,F[1]];this.pushDim(e,p,f,{lines:[[P,A]],arrows:[[P,A]],text:[F[0]+C/2+1,F[1]+ae/2],label:E})}}}}setTool(e){this.tool=this.tool===e?null:e,this.pick=[],this.hover=null,this.app.ui.update(),this.render()}itemAt(e){const t=this.layout,s=this.viewAt(e);if(!s||s==="iso")return null;const n=t.views[s],i=n.g,o=2;let a=null,l=o;for(const u of i.verts){const r=se(j(n.P(u),e));r<l*.9&&(l=r,a={k:"pt",view:s,p:u})}if(a)return a;for(const u of i.circles){const r=Math.abs(se(j(n.P(u.c),e))-u.r*n.s);r<l&&(l=r,a={k:"circ",view:s,c:u.c,r:u.r,arc:u.arc})}for(const[u,r]of i.segs){const d=n.P(u),h=n.P(r),p=j(h,d),f=Math.max(0,Math.min(1,((e[0]-d[0])*p[0]+(e[1]-d[1])*p[1])/(se(p)**2||1))),m=se(j(W(d,L(p,f)),e));m<l&&(l=m,a={k:"seg",view:s,a:u,b:r})}return a}itemPrims(e,t,s){const n=this.layout.views[t.view];if(n)if(t.k==="pt"){const i=n.P(t.p);e.push({t:"pl",pts:[[i[0]-1,i[1]-1],[i[0]+1,i[1]-1],[i[0]+1,i[1]+1],[i[0]-1,i[1]+1],[i[0]-1,i[1]-1]],w:.6,col:s,screen:!0})}else if(t.k==="seg")e.push({t:"pl",pts:[n.P(t.a),n.P(t.b)],w:.8,col:s,screen:!0});else{const i=[];for(let o=0;o<=48;o++)i.push(n.P([t.c[0]+t.r*Math.cos(o*Math.PI/24),t.c[1]+t.r*Math.sin(o*Math.PI/24)]));e.push({t:"pl",pts:i,w:.8,col:s,screen:!0})}}dimFromPick(e,t){const s=e[0].view,n=this.layout.views[s];if(!n)return null;const i=n.toView(t),o=e[0];if(e.length===1)return o.k==="circ"?{view:s,kind:o.arc?"rad":"dia",c:o.c,r:o.r,place:i}:o.k==="seg"?this.linDef(s,o.a,o.b,i,!0):null;const a=e[1],l=d=>d.k==="pt"?d.p:d.k==="circ"?d.c:null;if(o.k==="seg"&&a.k==="seg"){const d=ie(j(o.b,o.a)),h=[-d[1],d[0]],p=L(W(a.a,a.b),.5);(p[0]-o.a[0])*h[0]+(p[1]-o.a[1])*h[1];const f=W(o.a,L(d,(p[0]-o.a[0])*d[0]+(p[1]-o.a[1])*d[1]));return{view:s,kind:"lin",p1:f,p2:p,orient:"a",place:i}}if(o.k==="seg"||a.k==="seg"){const d=o.k==="seg"?o:a,h=l(o.k==="seg"?a:o);if(!h)return null;const p=ie(j(d.b,d.a)),f=W(d.a,L(p,(h[0]-d.a[0])*p[0]+(h[1]-d.a[1])*p[1]));return{view:s,kind:"lin",p1:f,p2:h,orient:"a",place:i}}const u=l(o),r=l(a);return!u||!r?null:this.linDef(s,u,r,i,!1)}linDef(e,t,s,n,i){const o=[Math.min(t[0],s[0]),Math.min(t[1],s[1])],a=[Math.max(t[0],s[0]),Math.max(t[1],s[1])],l=a[0]-o[0],u=a[1]-o[1];let r="a";return u<1e-6?r="h":l<1e-6?r="v":n[0]>o[0]&&n[0]<a[0]&&(n[1]>a[1]||n[1]<o[1])?r="h":n[1]>o[1]&&n[1]<a[1]&&(n[0]>a[0]||n[0]<o[0])&&(r="v"),{view:e,kind:"lin",p1:t,p2:s,orient:r,place:n}}dimShape(e,t){const s=e.views[t.view];if(!s)return null;const n=s.P,i=n(t.place);if(t.kind==="dia"||t.kind==="rad"){const S=n(t.c),b=t.r*s.s,T=ie(j(i,S)),F=W(S,L(T,b)),P=(t.kind==="dia"?"Ø":"R")+Y(t.kind==="dia"?2*t.r:t.r),O=Ne(P,ae),E=W(i,[(T[0]>=0,0),0]),C=[[F,i]],A=[[F,i]];if(t.kind==="dia"){const x=j(S,L(T,b));se(j(i,S))<b&&(C[0]=[x,F],A.push([x,F]))}return{lines:C,arrows:A,text:[E[0]+(T[0]>=0?O/2+1:-O/2-1),E[1]+ae/2],label:P}}const o=n(t.p1),a=n(t.p2);let l,u,r;if(t.orient==="h")l=[o[0],i[1]],u=[a[0],i[1]];else if(t.orient==="v")l=[i[0],o[1]],u=[i[0],a[1]];else{r=ie(j(a,o));const S=[-r[1],r[0]],b=(i[0]-o[0])*S[0]+(i[1]-o[1])*S[1];l=W(o,L(S,b)),u=W(a,L(S,b))}const d=se(j(u,l))/s.s,h=(S,b)=>{const T=j(b,S);if(se(T)<.5)return null;const F=ie(T);return[W(S,L(F,1)),W(b,L(F,2))]},p=[h(o,l),h(a,u),[l,u]].filter(Boolean),f=ie(j(u,l)),m=(i[0]-l[0])*f[0]+(i[1]-l[1])*f[1],g=se(j(u,l));let y=W(l,L(f,Math.max(0,Math.min(g,m))));(m<0||m>g)&&(y=W(l,L(f,m)),p.push([m<0?l:u,y]));const k=[-f[1],f[0]],I=k[1]<0?L(k,-1):k;return y=W(y,L(I,ae/2+.6)),{lines:p,arrows:[[l,u],[u,l]],text:y,label:Y(d)}}userDim(e,t,s,n=null){const i=this.dimShape(t,s);if(i){if(n){for(const o of i.lines)e.push({t:"pl",pts:o,w:K.dim,col:n,screen:!0});for(const o of i.arrows)e.push({...Ut(o[0],o[1]),col:n,screen:!0});e.push({t:"txt",x:i.text[0],y:i.text[1]-ae/2+.3,s:ae,str:i.label,a:"middle",col:n,screen:!0});return}this.pushDim(e,s.id,s.view,i)}}dimClick(e){const t=this.itemAt(e),s=this.pick;if(t&&(!s.length||s.length===1&&t.view===s[0].view&&s[0].k!=="circ")){if(s.length&&JSON.stringify(s[0])===JSON.stringify(t))return;s.push(t),this.render();return}if(!s.length)return;const n=this.dimFromPick(s,e);this.pick=[],n&&(this.app.pushUndo(),n.id="u"+Math.random().toString(36).slice(2,8),this.dw.dims.push(n),this.app.autosave()),this.render()}dimAt(e){for(const t of this.dimItems||[]){const s=t.box;if(e[0]>=s[0]&&e[0]<=s[2]&&e[1]>=s[1]&&e[1]<=s[3])return t}return null}deleteSel(){if(!this.sel)return;this.app.pushUndo();const e=this.dw;e.dims.some(t=>t.id===this.sel)?e.dims=e.dims.filter(t=>t.id!==this.sel):e.hide[this.sel]=!0,this.sel=null,this.app.autosave(),this.render()}key(e){const t=e.key;if(t==="Escape")return this.tool?this.setTool(null):this.sel?(this.sel=null,this.render()):void 0;if(t==="Delete"||t==="Backspace")return e.preventDefault(),this.deleteSel();if(t==="f"||t==="F")return this.fit();if(t==="d"||t==="D")return this.setTool("dim")}render(){if(!this.el||this.el.hidden||!this.dw)return;this.vb||this.fit();const e=this.sheet(),t=this.primitives(),s=i=>(e.h-i).toFixed(3),n=[`<rect x="0" y="0" width="${e.w}" height="${e.h}" fill="#fff"/>`];for(const i of t){const o=i.col||(i.muted?"#555":"#000");if(i.t==="pl"){const a="M"+i.pts.map(l=>l[0].toFixed(3)+" "+s(l[1])).join("L");n.push(`<path d="${a}" fill="none" stroke="${o}" stroke-width="${i.w}"${i.dash?` stroke-dasharray="${i.dash.join(" ")}"`:""} stroke-linecap="round" stroke-linejoin="round"/>`)}else if(i.t==="tri")n.push(`<path d="M${i.pts.map(a=>a[0].toFixed(3)+" "+s(a[1])).join("L")}Z" fill="${o}"/>`);else if(i.t==="txt"){const a=i.a==="start"?"start":i.a==="end"?"end":"middle",l=String(i.str).replace(/&/g,"&amp;").replace(/</g,"&lt;");n.push(`<text x="${i.x.toFixed(3)}" y="${s(i.y)}" font-size="${i.s}" text-anchor="${a}" fill="${o}"${i.bg?' paint-order="stroke" stroke="#fff" stroke-width="0.8"':""}>${l}</text>`)}}this.svg.innerHTML=n.join(""),this.applyVB()}print(){const e=this.sheet();this.sel=null,this.tool=null,this.render();let t=document.getElementById("print-style");t||(t=document.createElement("style"),t.id="print-style",document.head.appendChild(t)),t.textContent=`@page { size: ${e.css}; margin: 0; } @media print { body * { visibility: hidden !important; } #drawing-print, #drawing-print * { visibility: visible !important; } #drawing-print { position: fixed; left: 0; top: 0; width: ${e.w}mm; height: ${e.h}mm; } }`;const s=document.createElement("div");s.id="drawing-print";const n=this.svg.cloneNode(!0);n.setAttribute("viewBox",`0 0 ${e.w} ${e.h}`),n.setAttribute("width",e.w+"mm"),n.setAttribute("height",e.h+"mm"),s.appendChild(n),document.body.appendChild(s);const i=()=>{s.remove(),window.removeEventListener("afterprint",i)};window.addEventListener("afterprint",i),window.print(),setTimeout(i,6e4)}downloadPDF(){this.sel=null,this.tool=null,this.render();const e=Mn(this.sheet(),this.primitives().filter(t=>!t.screen),this.dw.title||this.host.name);this.app.download(e,(this.host.name||"Drawing")+" Drawing.pdf","application/pdf")}pmHtml(e){const t=this.dw,s=u=>String(u).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;"),n=(u,r,d)=>`<label class="chk"><input type="checkbox" data-act="${u}" ${r?"checked":""}> ${d}</label>`,i=(u,r,d)=>`<div class="prm"><span>${d}</span><input type="text" data-act="${u}" value="${s(r||"")}"></div>`;this.layout||this.computeLayout();let o=e.pmHead("drawing","Drawing",!1,!0);o+=e.group("Sheet",`<select data-act="dw-sheet">${Object.entries(ut).map(([u,r])=>`<option value="${u}"${t.sheet===u?" selected":""}>${r.label}</option>`).join("")}</select>`);const a=["auto",...Ye.map(([u,r])=>u+":"+r)];o+=e.group("Scale",`<select data-act="dw-scale">${a.map(u=>`<option value="${u}"${t.scale===u?" selected":""}>${u==="auto"?"Automatic ("+(this.scaleLabel||"")+")":u}</option>`).join("")}</select>`),o+=e.group("Standard 3 View",["front","top","right","iso"].map(u=>n("dw-view-"+u,t.views[u].on,re[u].label+(u==="iso"?"":" view"))).join("")+'<div class="pm-btn wide" data-act="dw-reset">Reset view positions</div>');const l=this.src||this.source();return l.asm?(o+=e.group("Assembly",(l.exMesh?n("dw-ex",t.exploded,"Exploded isometric view"):'<div class="note">Make an Exploded View (Assembly tab) to show the isometric view exploded.</div>')+n("dw-bom",t.bom,"Bill of Materials")+n("dw-bal",t.balloons,"Balloons (item numbers)")+'<div class="note">Drag a balloon to move it; click it and press Delete to remove it (Reset view positions brings it back).</div>'),o+=e.group("Display",n("dw-hidden",t.hidden,"Hidden lines visible (dashed)")+n("dw-cm",t.centerMarks,"Center marks and centerlines"))):o+=e.group("Display",n("dw-hidden",t.hidden,"Hidden lines visible (dashed)")+n("dw-cm",t.centerMarks,"Center marks and centerlines")+n("dw-mi",t.modelItems,"Model Items (import dimensions)")),o+=e.group("Annotation",`<div class="pm-btn wide${this.tool==="dim"?" on":""}" data-act="dw-dim">Smart Dimension (D)</div><div class="note">Click a circle, a line, or two points/lines in a view, then click where to place the dimension. Click a dimension and press Delete to remove it. Drag views and dimensions to move them.</div>`),o+=e.group("Title Block",i("dw-student",t.student,"Name")+i("dw-period",t.period,"Period")+i("dw-title",t.title,"Title")+i("dw-date",t.date,"Date")),o+=e.group("Output",'<div class="pm-btn wide" data-act="dw-print">Print...</div><div class="pm-btn wide" data-act="dw-pdf">Save as PDF</div><div class="pm-btn wide" data-act="dw-close">Close Drawing</div>'),o}pmEvent(e,t,s){const n=t.target.closest("[data-act]");if(!n||!n.dataset.act.startsWith("dw-"))return!1;const i=n.dataset.act,o=this.dw,a=this.app;return s?(a.pushUndo(),i==="dw-sheet"?(o.sheet=n.value,this.vb=null):i==="dw-scale"?o.scale=n.value:i.startsWith("dw-view-")?o.views[i.slice(8)].on=n.checked:i==="dw-hidden"?o.hidden=n.checked:i==="dw-cm"?o.centerMarks=n.checked:i==="dw-mi"?o.modelItems=n.checked:i==="dw-ex"?o.exploded=n.checked:i==="dw-bom"?o.bom=n.checked:i==="dw-bal"?o.balloons=n.checked:i==="dw-student"?o.student=n.value.slice(0,60):i==="dw-period"?o.period=n.value.slice(0,20):i==="dw-title"?o.title=n.value.slice(0,60):i==="dw-date"&&(o.date=n.value.slice(0,30)),a.autosave(),this.render(),e.update(),!0):(i==="dw-dim"?this.setTool("dim"):i==="dw-print"?this.print():i==="dw-pdf"?this.downloadPDF():i==="dw-close"?this.close():i==="dw-reset"&&(a.pushUndo(),o.off={front:[0,0],top:[0,0],right:[0,0],iso:[0,0]},o.places={},o.hide={},a.autosave(),this.render()),!0)}}function Pn(c,e){return c[0]*e[0]+c[1]*e[1]}function Kt(c){let e="";for(const t of String(c)){let s=t.charCodeAt(0);t==="–"&&(s=150),s>255&&(s=63);const n=String.fromCharCode(s);e+=n==="("||n===")"||n==="\\"?"\\"+n:n}return"("+e+")"}function Mn(c,e,t){const s=2.834645669291339,n=(c.w*s).toFixed(2),i=(c.h*s).toFixed(2),o=f=>(f*s).toFixed(2),a=["1 J 1 j"];for(const f of e){const m=f.muted?"0.33":"0";if(f.t==="pl")a.push(`${m} G ${o(f.w)} w ${f.dash?"["+f.dash.map(o).join(" ")+"] 0 d":"[] 0 d"}`),a.push(f.pts.map((g,y)=>`${o(g[0])} ${o(g[1])} ${y?"l":"m"}`).join(" ")+" S");else if(f.t==="tri")a.push(`${m} g `+f.pts.map((g,y)=>`${o(g[0])} ${o(g[1])} ${y?"l":"m"}`).join(" ")+" h f");else if(f.t==="txt"){const g=f.s*s,y=Ne(f.str,f.s),k=f.a==="start"?f.x:f.a==="end"?f.x-y:f.x-y/2;f.bg&&a.push(`1 g ${o(k-.4)} ${o(f.y-.6)} ${o(y+.8)} ${o(f.s*.9)} re f`),a.push(`BT /F1 ${g.toFixed(2)} Tf ${m} g ${o(k)} ${o(f.y)} Td ${Kt(f.str)} Tj ET`)}}const l=a.join(`
`),u=["<< /Type /Catalog /Pages 2 0 R >>","<< /Type /Pages /Kids [3 0 R] /Count 1 >>",`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${n} ${i}] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>`,"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",`<< /Length ${l.length} >>
stream
${l}
endstream`,`<< /Title ${Kt(t||"Drawing")} /Producer (Classroom CAD) >>`];let r=`%PDF-1.4
%âãÏÓ
`;const d=[];u.forEach((f,m)=>{d.push(r.length),r+=`${m+1} 0 obj
${f}
endobj
`});const h=r.length;r+=`xref
0 ${u.length+1}
0000000000 65535 f 
`+d.map(f=>String(f).padStart(10,"0")+` 00000 n 
`).join(""),r+=`trailer
<< /Size ${u.length+1} /Root 1 0 R /Info 6 0 R >>
startxref
${h}
%%EOF
`;const p=new Uint8Array(r.length);for(let f=0;f<r.length;f++)p[f]=r.charCodeAt(f)&255;return p}const Cn=String.raw`' Classroom CAD - send a SOLIDWORKS part or assembly to Classroom CAD
' 1. Open the part or assembly in SOLIDWORKS.
' 2. Tools > Macro > Run..., choose this file.
' 3. A file "<name>.ccad" (part) or "<name>.ccasm" (assembly) is saved next to it. Open it in Classroom CAD
'    with File > Open.
' The part or assembly is not changed.
Option Explicit
Dim swApp As Object
Dim Part As Object
Dim XF As Variant
Dim NOTES As String

' ---------- JSON helpers ----------
Function N(ByVal v As Double) As String
    Dim s As String
    If Abs(v) < 0.000000001 Then v = 0
    s = Trim(Str(Round(v, 9)))
    If Left(s, 1) = "." Then s = "0" & s
    If Left(s, 2) = "-." Then s = "-0" & Mid(s, 2)
    N = s
End Function

Function J(ByVal s As String) As String
    Dim i As Long, ch As String, c As Long, r As String
    For i = 1 To Len(s)
        ch = Mid(s, i, 1)
        c = AscW(ch) And &HFFFF&
        If ch = "\" Then
            r = r & "\\"
        ElseIf ch = """" Then
            r = r & "\"""
        ElseIf c < 32 Then
            r = r & " "
        ElseIf c > 126 Then
            r = r & "\u" & Right("000" & Hex(c), 4)
        Else
            r = r & ch
        End If
    Next i
    J = """" & r & """"
End Function

Function B(ByVal v As Boolean) As String
    If v Then B = "true" Else B = "false"
End Function

' model point (m) -> "[x,y,z]" in mm
Function P3(ByVal x As Double, ByVal y As Double, ByVal z As Double) As String
    P3 = "[" & N(x * 1000#) & "," & N(y * 1000#) & "," & N(z * 1000#) & "]"
End Function

Function V3(ByVal x As Double, ByVal y As Double, ByVal z As Double) As String
    V3 = "[" & N(x) & "," & N(y) & "," & N(z) & "]"
End Function

' sketch point (m, sketch coordinates) -> world "[x,y,z]" mm, using XF (sketch-to-model)
Function SW3(ByVal x As Double, ByVal y As Double, ByVal z As Double) As String
    Dim s As Double
    s = XF(12)
    SW3 = P3((x * XF(0) + y * XF(3) + z * XF(6)) * s + XF(9), (x * XF(1) + y * XF(4) + z * XF(7)) * s + XF(10), (x * XF(2) + y * XF(5) + z * XF(8)) * s + XF(11))
End Function

Function ObjId(ByVal o As Object) As String
    Dim v As Variant
    ObjId = ""
    On Error Resume Next
    v = o.GetID
    If Not IsEmpty(v) Then ObjId = v(0) & "_" & v(1)
End Function

' sketch segment id (lines and arcs are numbered separately, so the type is part of the id)
Function SegId(ByVal o As Object) As String
    SegId = "s"
    On Error Resume Next
    SegId = "s" & o.GetType & "_" & ObjId(o)
End Function

Function PtJ(ByVal p As Object) As String
    PtJ = "{""id"":" & J("p" & ObjId(p)) & ",""w"":" & SW3(p.X, p.Y, p.Z) & "}"
End Function

' ---------- model references (edges, axes, planes, faces) ----------
Function EdgeJ(ByVal ed As Object) As String
    Dim c As Object, sv As Object, ev As Object, p As Variant, a As Variant, bb As Variant
    EdgeJ = "{""k"":""other""}"
    On Error Resume Next
    Set c = ed.GetCurve
    Set sv = ed.GetStartVertex
    Set ev = ed.GetEndVertex
    If c.IsLine Then
        a = sv.GetPoint: bb = ev.GetPoint
        EdgeJ = "{""k"":""line"",""a"":" & P3(a(0), a(1), a(2)) & ",""b"":" & P3(bb(0), bb(1), bb(2)) & "}"
    ElseIf c.IsCircle Then
        p = c.CircleParams
        If sv Is Nothing Then
            EdgeJ = "{""k"":""circle"",""c"":" & P3(p(0), p(1), p(2)) & ",""n"":" & V3(p(3), p(4), p(5)) & ",""r"":" & N(p(6) * 1000#) & "}"
        Else
            a = sv.GetPoint: bb = ev.GetPoint
            EdgeJ = "{""k"":""arc"",""c"":" & P3(p(0), p(1), p(2)) & ",""n"":" & V3(p(3), p(4), p(5)) & ",""r"":" & N(p(6) * 1000#) & ",""a"":" & P3(a(0), a(1), a(2)) & ",""b"":" & P3(bb(0), bb(1), bb(2)) & "}"
        End If
    End If
End Function

Function RefJ(ByVal o As Object) As String
    Dim c As Object, v As Variant, t As Variant, nm As String, tn As String, sk As Object, sp As Object, ep As Object
    RefJ = "null"
    If o Is Nothing Then Exit Function
    On Error Resume Next
    ' a feature (reference plane / axis picked in the tree)
    tn = ""
    tn = o.GetTypeName2
    If tn <> "" Then
        nm = o.Name
        Set o = o.GetSpecificFeature2
    End If
    ' edge
    Set c = Nothing
    Set c = o.GetCurve
    If Not c Is Nothing Then RefJ = EdgeJ(o): Exit Function
    ' reference axis
    v = Empty
    v = o.GetRefAxisParams
    If Not IsEmpty(v) Then RefJ = "{""k"":""axis"",""a"":" & P3(v(0), v(1), v(2)) & ",""b"":" & P3(v(3), v(4), v(5)) & "}": Exit Function
    ' reference plane
    v = Empty
    v = o.Transform.ArrayData
    If Not IsEmpty(v) Then RefJ = "{""k"":""plane"",""name"":" & J(nm) & ",""o"":" & P3(v(9), v(10), v(11)) & ",""n"":" & V3(v(6), v(7), v(8)) & "}": Exit Function
    ' planar face
    v = Empty
    v = o.Normal
    If Not IsEmpty(v) Then
        t = o.GetClosestPointOn(0, 0, 0)
        RefJ = "{""k"":""face"",""n"":" & V3(v(0), v(1), v(2)) & ",""o"":" & P3(t(0), t(1), t(2)) & "}"
        Exit Function
    End If
    ' sketch line
    Set sk = Nothing
    Set sk = o.GetSketch
    If Not sk Is Nothing Then
        XF = sk.ModelToSketchTransform.Inverse.ArrayData
        Set sp = o.GetStartPoint2: Set ep = o.GetEndPoint2
        RefJ = "{""k"":""axis"",""a"":" & SW3(sp.X, sp.Y, sp.Z) & ",""b"":" & SW3(ep.X, ep.Y, ep.Z) & "}"
    End If
End Function

Function FeatList(ByVal arr As Variant) As String
    Dim i As Long, s As String
    s = "["
    If Not IsEmpty(arr) Then
        For i = 0 To UBound(arr)
            If i > 0 Then s = s & ","
            s = s & J(arr(i).Name)
        Next i
    End If
    FeatList = s & "]"
End Function

Function EdgeList(ByVal arr As Variant) As String
    Dim i As Long, s As String
    s = "["
    If Not IsEmpty(arr) Then
        For i = 0 To UBound(arr)
            If i > 0 Then s = s & ","
            s = s & EdgeJ(arr(i))
        Next i
    End If
    EdgeList = s & "]"
End Function

' ---------- sketches ----------
Function EntJ(ByVal o As Object, ByVal k As Long) As String
    Dim s As String
    s = "{""k"":" & k
    On Error Resume Next
    If k = 2 Or k = 11 Or k = 25 Then
        s = s & ",""id"":" & J("p" & ObjId(o)) & ",""w"":" & SW3(o.X, o.Y, o.Z)
    ElseIf k = 3 Or k = 4 Or k = 10 Or k = 24 Then
        s = s & ",""id"":" & J(SegId(o))
    End If
    EntJ = s & "}"
End Function

Function SketchJ(ByVal f As Object) As String
    Dim sk As Object, s As String, v As Variant, i As Long, sg As Object, first As Boolean
    Dim rels As Variant, r As Object, ents As Variant, ets As Variant, k As Long
    Set sk = f.GetSpecificFeature2
    XF = sk.ModelToSketchTransform.Inverse.ArrayData
    s = "{""t"":""sketch"",""name"":" & J(f.Name) & ",""o"":" & P3(XF(9), XF(10), XF(11)) & ",""u"":" & V3(XF(0), XF(1), XF(2)) & ",""v"":" & V3(XF(3), XF(4), XF(5)) & ",""n"":" & V3(XF(6), XF(7), XF(8))
    If sk.Is3D Then SketchJ = s & ",""is3d"":true}": Exit Function
    On Error Resume Next
    s = s & ",""status"":" & sk.GetConstrainedStatus
    On Error GoTo 0
    s = s & ",""pts"":["
    v = sk.GetSketchPoints2
    If Not IsEmpty(v) Then
        For i = 0 To UBound(v)
            If i > 0 Then s = s & ","
            s = s & PtJ(v(i))
        Next i
    End If
    s = s & "],""segs"":["
    v = sk.GetSketchSegments
    first = True
    If Not IsEmpty(v) Then
        For i = 0 To UBound(v)
            Set sg = v(i)
            If Not first Then s = s & ","
            first = False
            s = s & "{""id"":" & J(SegId(sg)) & ",""type"":" & sg.GetType & ",""cons"":" & B(sg.ConstructionGeometry)
            If sg.GetType = 0 Then
                s = s & ",""a"":" & J("p" & ObjId(sg.GetStartPoint2)) & ",""b"":" & J("p" & ObjId(sg.GetEndPoint2))
            ElseIf sg.GetType = 1 Then
                s = s & ",""m"":" & J("p" & ObjId(sg.GetCenterPoint2)) & ",""a"":" & J("p" & ObjId(sg.GetStartPoint2)) & ",""b"":" & J("p" & ObjId(sg.GetEndPoint2)) & ",""r"":" & N(sg.GetRadius * 1000#) & ",""circle"":" & B(sg.IsCircle <> 0) & ",""rot"":" & sg.GetRotationDir
            End If
            s = s & "}"
        Next i
    End If
    s = s & "],""rels"":["
    rels = sk.RelationManager.GetRelations(0)
    If Not IsEmpty(rels) Then
        For i = 0 To UBound(rels)
            Set r = rels(i)
            If i > 0 Then s = s & ","
            s = s & "{""t"":" & r.GetRelationType & ",""e"":["
            ents = r.GetEntities
            ets = r.GetEntitiesType
            If Not IsEmpty(ents) Then
                For k = 0 To UBound(ents)
                    If k > 0 Then s = s & ","
                    s = s & EntJ(ents(k), ets(k))
                Next k
            End If
            s = s & "]}"
        Next i
    End If
    s = s & "],""dims"":["
    Dim dd As Object, an As Object, dm As Object, ae As Variant, at As Variant, pos As Variant, kk As Long
    first = True
    Set dd = f.GetFirstDisplayDimension
    Do While Not dd Is Nothing
        Set dm = dd.GetDimension2(0)
        Set an = dd.GetAnnotation
        If Not first Then s = s & ","
        first = False
        s = s & "{""name"":" & J(dm.FullName) & ",""type"":" & dd.Type2 & ",""v"":" & N(dm.SystemValue) & ",""driven"":" & B(dm.DrivenState = 1)
        pos = an.GetPosition
        If Not IsEmpty(pos) Then s = s & ",""p"":" & P3(pos(0), pos(1), pos(2))
        s = s & ",""e"":["
        ae = an.GetAttachedEntities3
        at = an.GetAttachedEntityTypes
        If Not IsEmpty(ae) Then
            For kk = 0 To UBound(ae)
                If kk > 0 Then s = s & ","
                s = s & EntJ(ae(kk), at(kk))
            Next kk
        End If
        s = s & "]}"
        Set dd = f.GetNextDisplayDimension(dd)
    Loop
    SketchJ = s & "]}"
End Function

Function SubSketch(ByVal f As Object) As String
    Dim sf As Object
    SubSketch = ""
    Set sf = f.GetFirstSubFeature
    Do While Not sf Is Nothing
        If sf.GetTypeName2 = "ProfileFeature" Then SubSketch = sf.Name: Exit Function
        Set sf = sf.GetNextSubFeature
    Loop
End Function

' ---------- features ----------
Function FeatJ(ByVal f As Object, ByVal tn As String) As String
    Dim d As Object, s As String
    s = "{""t"":" & J(tn) & ",""name"":" & J(f.Name)
    Set d = f.GetDefinition
    Select Case tn
    Case "Extrusion", "Boss", "BossThin", "ICE", "Cut", "CutThin"
        s = s & ",""sketch"":" & J(SubSketch(f)) & ",""boss"":" & B(d.IsBossFeature) & ",""thin"":" & B(d.IsThinFeature)
        s = s & ",""end1"":" & d.GetEndCondition(True) & ",""d1"":" & N(d.GetDepth(True) * 1000#) & ",""both"":" & B(d.BothDirections)
        s = s & ",""end2"":" & d.GetEndCondition(False) & ",""d2"":" & N(d.GetDepth(False) * 1000#) & ",""rev"":" & B(d.ReverseDirection) & ",""flip"":" & B(d.FlipSideToCut) & ",""merge"":" & B(d.Merge)
        s = s & ",""contours"":" & ContourJ(d)
    Case "Revolution", "RevCut", "RevolutionThin", "RevCutThin"
        s = s & ",""sketch"":" & J(SubSketch(f)) & ",""angle"":" & N(d.GetRevolutionAngle(True) * 180# / 3.14159265358979) & ",""angle2"":" & N(d.GetRevolutionAngle(False) * 180# / 3.14159265358979) & ",""type"":" & d.Type & ",""rev"":" & B(d.ReverseDirection) & ",""thin"":" & B(d.IsThinFeature)
        d.AccessSelections Part, Nothing
        s = s & ",""axis"":" & J(SegId(d.Axis)) & ",""axisRef"":" & RefJ(d.Axis)
        d.ReleaseSelectionAccess
    Case "HoleWzd"
        s = s & ",""htype"":" & d.Type & ",""end"":" & d.EndCondition & ",""dia"":" & N(HoleVal(d, 1) * 1000#) & ",""depth"":" & N(HoleVal(d, 2) * 1000#)
        s = s & ",""cbDia"":" & N(d.CounterBoreDiameter * 1000#) & ",""cbDepth"":" & N(d.CounterBoreDepth * 1000#) & ",""csDia"":" & N(d.CounterSinkDiameter * 1000#) & ",""csAngle"":" & N(d.CounterSinkAngle * 180# / 3.14159265358979)
        Dim sf As Object
        Set sf = f.GetFirstSubFeature
        Do While Not sf Is Nothing
            If sf.GetTypeName2 = "ProfileFeature" Then s = s & ",""pos"":" & SketchJ(sf): Exit Do
            Set sf = sf.GetNextSubFeature
        Loop
    Case "Fillet"
        d.AccessSelections Part, Nothing
        s = s & ",""ftype"":" & d.Type & ",""r"":" & N(d.DefaultRadius * 1000#) & ",""edges"":" & FilletEdges(d)
        d.ReleaseSelectionAccess
    Case "Chamfer"
        d.AccessSelections Part, Nothing
        s = s & ",""ctype"":" & d.Type & ",""d1"":" & N(d.GetEdgeChamferDistance(0) * 1000#) & ",""d2"":" & N(d.GetEdgeChamferDistance(1) * 1000#) & ",""angle"":" & N(d.EdgeChamferAngle * 180# / 3.14159265358979) & ",""edges"":" & EdgeList(d.Edges)
        d.ReleaseSelectionAccess
    Case "LPattern"
        d.AccessSelections Part, Nothing
        s = s & ",""n1"":" & d.D1TotalInstances & ",""s1"":" & N(d.D1Spacing * 1000#) & ",""rev1"":" & B(d.D1ReverseDirection) & ",""dir1"":" & RefJ(d.D1Axis)
        s = s & ",""dir2on"":" & B(d.IsDirection2Specified) & ",""n2"":" & d.D2TotalInstances & ",""s2"":" & N(d.D2Spacing * 1000#) & ",""rev2"":" & B(d.D2ReverseDirection)
        If d.IsDirection2Specified Then s = s & ",""dir2"":" & RefJ(d.D2Axis)
        s = s & ",""seeds"":" & FeatList(d.PatternFeatureArray)
        d.ReleaseSelectionAccess
    Case "CirPattern"
        d.AccessSelections Part, Nothing
        s = s & ",""n"":" & d.TotalInstances & ",""spacing"":" & N(d.Spacing * 180# / 3.14159265358979) & ",""equal"":" & B(d.EqualSpacing) & ",""rev"":" & B(d.ReverseDirection) & ",""axis"":" & RefJ(d.Axis) & ",""seeds"":" & FeatList(d.PatternFeatureArray)
        d.ReleaseSelectionAccess
    Case "MirrorPattern"
        d.AccessSelections Part, Nothing
        s = s & ",""plane"":" & RefJ(d.Plane) & ",""seeds"":" & FeatList(d.PatternFeatureArray)
        d.ReleaseSelectionAccess
    Case "MBimport", "BaseBody"
        ' the shape is filled in later, with the rollback bar just after this feature (see PartDump)
        s = s & ",""mesh"":@@MESH:" & f.Name & "@@"
    Case "RefPlane"
        Dim t As Variant
        t = f.GetSpecificFeature2.Transform.ArrayData
        s = s & ",""o"":" & P3(t(9), t(10), t(11)) & ",""n"":" & V3(t(6), t(7), t(8))
    End Select
    FeatJ = s & "}"
End Function

' Sketch segments of the contours picked for an extrude ("Selected Contours"), or null when the whole sketch is used.
Function ContourJ(ByVal d As Object) As String
    Dim v As Variant, e As Variant, i As Long, k As Long, s As String
    ContourJ = "null"
    On Error Resume Next
    If d.GetContoursCount < 1 Then Exit Function
    d.AccessSelections Part, Nothing
    v = d.Contours
    If Not IsEmpty(v) Then
        s = "["
        For i = 0 To UBound(v)
            e = Empty
            e = v(i).GetSketchSegments
            ' a region (rather than a contour) is picked: use the whole sketch
            If Not IsArray(e) Then d.ReleaseSelectionAccess: Exit Function
            For k = 0 To UBound(e)
                If Len(s) > 1 Then s = s & ","
                s = s & J(SegId(e(k)))
            Next k
        Next i
        ContourJ = s & "]"
    End If
    d.ReleaseSelectionAccess
End Function

' Edges a fillet rounds: the picked edges, the edges of picked faces, and for a face fillet the edges where the
' two face sets meet.
Function FilletEdges(ByVal d As Object) As String
    Dim col As New Collection, v As Variant, f1 As Variant, f2 As Variant, i As Long, k As Long, m As Long, ee As Variant, e2 As Variant, s As String
    On Error Resume Next
    v = d.Edges
    If IsArray(v) Then
        For i = 0 To UBound(v)
            col.Add v(i)
        Next i
    End If
    If d.Type = 2 Then
        ' face fillet: where the two face sets meet
        f1 = Empty: f2 = Empty
        f1 = d.GetFaces(1)
        f2 = d.GetFaces(2)
        If IsArray(f1) And IsArray(f2) Then
            For i = 0 To UBound(f1)
                ee = Empty
                ee = f1(i).GetEdges
                If IsArray(ee) Then
                    For k = 0 To UBound(ee)
                        For m = 0 To UBound(f2)
                            e2 = Empty
                            e2 = f2(m).GetEdges
                            If HasSame(e2, ee(k)) Then col.Add ee(k)
                        Next m
                    Next k
                End If
            Next i
        End If
    ElseIf col.Count = 0 Then
        ' faces picked for a constant-radius fillet: all their edges
        f1 = Empty
        f1 = d.GetFaces(0)
        If Not IsArray(f1) Then f1 = d.GetFaces(1)
        If IsArray(f1) Then
            For i = 0 To UBound(f1)
                ee = Empty
                ee = f1(i).GetEdges
                If IsArray(ee) Then
                    For k = 0 To UBound(ee)
                        col.Add ee(k)
                    Next k
                End If
            Next i
        End If
    End If
    s = "["
    For i = 1 To col.Count
        If i > 1 Then s = s & ","
        s = s & EdgeJ(col(i))
    Next i
    FilletEdges = s & "]"
End Function

Function HasSame(ByVal arr As Variant, ByVal o As Object) As Boolean
    Dim i As Long
    HasSame = False
    If Not IsArray(arr) Then Exit Function
    For i = 0 To UBound(arr)
        If swApp.IsSame(arr(i), o) = 1 Then HasSame = True: Exit Function
    Next i
End Function

' hole diameter (k = 1) or depth (k = 2); the property used depends on the hole type
Function HoleVal(ByVal d As Object, ByVal k As Integer) As Double
    Dim v As Double
    On Error Resume Next
    v = 0
    If k = 1 Then
        v = d.HoleDiameter
        If v <= 0 Then v = d.ThruHoleDiameter
        If v <= 0 Then v = d.TapDrillDiameter
        If v <= 0 Then v = d.Diameter
    Else
        v = d.HoleDepth
        If v <= 0 Then v = d.ThruHoleDepth
        If v <= 0 Then v = d.TapDrillDepth
        If v <= 0 Then v = d.Depth
    End If
    HoleVal = v
End Function

' The solid bodies of Part as one polygon mesh ({"v":[x,y,z,...] mm,"f":[n,i1..in, n,...]}): used for imported
' bodies (STEP, IGES...), which have no sketches or features to rebuild. Facets share vertices along edges, and
' round faces are split finely enough (5 degrees) to be recognised as round in Classroom CAD.
Function MeshJ() As String
    Dim bodies As Variant, b As Variant, t As Object, nv As Long, nf As Long, i As Long, k As Long, off As Long
    Dim p As Variant, fins As Variant, vv As Variant, vs() As String, ts() As String, sv As String, st As String
    MeshJ = "null"
    On Error Resume Next
    bodies = Part.GetBodies2(0, True)
    If Not IsArray(bodies) Then Exit Function
    off = 0
    For Each b In bodies
        Set t = Nothing
        Set t = b.GetTessellation(Empty)
        If Not t Is Nothing Then
            t.NeedFaceFacetMap = False
            t.NeedVertexNormal = False
            t.NeedVertexParams = False
            t.MatchType = 0
            t.CurveChordAngleTolerance = 5# * 3.14159265358979 / 180#
            t.SurfacePlaneAngleTolerance = 5# * 3.14159265358979 / 180#
            t.Tessellate
            nv = t.GetVertexCount
            nf = t.GetFacetCount
            If nv > 0 And nf > 0 Then
                ReDim vs(nv - 1)
                For i = 0 To nv - 1
                    p = t.GetVertexPoint(i)
                    vs(i) = N(p(0) * 1000#) & "," & N(p(1) * 1000#) & "," & N(p(2) * 1000#)
                Next i
                ReDim ts(nf - 1)
                For i = 0 To nf - 1
                    ' a facet is a polygon: its vertex count, then its vertices in order
                    fins = t.GetFacetFins(i)
                    ts(i) = CStr(UBound(fins) + 1)
                    For k = 0 To UBound(fins)
                        vv = t.GetFinVertices(fins(k))
                        ts(i) = ts(i) & "," & (vv(0) + off)
                    Next k
                Next i
                If sv <> "" Then sv = sv & ","
                sv = sv & Join(vs, ",")
                If st <> "" Then st = st & ","
                st = st & Join(ts, ",")
                off = off + nv
            End If
        End If
    Next b
    If off > 0 Then MeshJ = "{""v"":[" & sv & "],""f"":[" & st & "]}"
End Function

Function MassJ() As String
    Dim mp As Object, c As Variant
    MassJ = "null"
    On Error Resume Next
    Set mp = Part.Extension.CreateMassProperty
    If mp Is Nothing Then Exit Function
    mp.UseSystemUnits = True
    c = mp.CenterOfMass
    MassJ = "[" & N(mp.Volume * 1000000000#) & "," & N(c(0) * 1000#) & "," & N(c(1) * 1000#) & "," & N(c(2) * 1000#) & "]"
End Function

Function Skip(ByVal tn As String) As Boolean
    Skip = (Right(tn, 6) = "Folder" Or tn = "OriginProfileFeature" Or tn = "RefAxis" Or tn = "RefPoint" Or tn = "CoordSys" Or tn = "DetailCabinet" Or tn = "Comments" Or tn = "Attribute" Or tn = "3DProfileFeature" Or tn = "SketchBlockDef" Or tn = "LiveSection" Or InStr(tn, "Light") > 0 Or tn = "Camera")
End Function

' Title without the extension.
Function BaseTitle(ByVal doc As Object) As String
    Dim t As String
    t = doc.GetTitle
    If LCase(Right(t, 7)) = ".sldprt" Or LCase(Right(t, 7)) = ".sldasm" Then t = Left(t, Len(t) - 7)
    BaseTitle = t
End Function

' ---------- assemblies ----------
' Geometry of a mate reference, in the component's own (part) coordinates.
Function GeomJ(ByVal o As Object) As String
    Dim sf As Object, c As Object, v As Variant, t As Variant, tn As String, nm As String
    GeomJ = "{""k"":""other""}"
    If o Is Nothing Then Exit Function
    On Error Resume Next
    ' face
    Set sf = Nothing
    Set sf = o.GetSurface
    If Not sf Is Nothing Then
        If sf.IsPlane Then
            v = o.Normal
            t = o.GetClosestPointOn(0, 0, 0)
            GeomJ = "{""k"":""face"",""n"":" & V3(v(0), v(1), v(2)) & ",""o"":" & P3(t(0), t(1), t(2)) & "}"
        ElseIf sf.IsCylinder Then
            v = sf.CylinderParams
            GeomJ = "{""k"":""cyl"",""c"":" & P3(v(0), v(1), v(2)) & ",""d"":" & V3(v(3), v(4), v(5)) & ",""r"":" & N(v(6) * 1000#) & "}"
        End If
        Exit Function
    End If
    ' edge
    Set c = Nothing
    Set c = o.GetCurve
    If Not c Is Nothing Then GeomJ = EdgeJ(o): Exit Function
    ' vertex
    v = Empty
    v = o.GetPoint
    If IsArray(v) Then GeomJ = "{""k"":""vertex"",""p"":" & P3(v(0), v(1), v(2)) & "}": Exit Function
    ' a feature: reference plane, axis or the origin
    tn = ""
    tn = o.GetTypeName2
    If tn = "OriginProfileFeature" Then GeomJ = "{""k"":""origin""}": Exit Function
    If tn <> "" Then
        nm = o.Name
        Set o = o.GetSpecificFeature2
    End If
    v = Empty
    v = o.GetRefAxisParams
    If IsArray(v) Then GeomJ = "{""k"":""axis"",""a"":" & P3(v(0), v(1), v(2)) & ",""b"":" & P3(v(3), v(4), v(5)) & "}": Exit Function
    v = Empty
    v = o.Transform.ArrayData
    If IsArray(v) Then GeomJ = "{""k"":""refplane"",""name"":" & J(nm) & ",""o"":" & P3(v(9), v(10), v(11)) & ",""n"":" & V3(v(6), v(7), v(8)) & "}": Exit Function
    ' sketch point
    Err.Clear
    v = Array(o.X, o.Y, o.Z)
    If Err.Number = 0 Then GeomJ = "{""k"":""point"",""p"":" & P3(v(0), v(1), v(2)) & "}"
End Function

Function NumsJ(ByVal v As Variant) As String
    Dim i As Long, s As String
    s = "["
    If IsArray(v) Then
        For i = 0 To UBound(v)
            If i > 0 Then s = s & ","
            s = s & N(v(i))
        Next i
    End If
    NumsJ = s & "]"
End Function

Function MateJ(ByVal f As Object) As String
    Dim mt As Object, s As String, i As Long, me2 As Object, cp As Object, d As Object, v As Double, cn As String
    On Error Resume Next
    Set mt = f.GetSpecificFeature2
    s = "{""name"":" & J(f.Name) & ",""tn"":" & J(f.GetTypeName2) & ",""sup"":" & B(f.IsSuppressed)
    If mt Is Nothing Then MateJ = s & "}": Exit Function
    s = s & ",""type"":" & mt.Type & ",""align"":" & mt.Alignment & ",""flip"":" & B(mt.Flipped)
    v = 0
    Set d = Nothing
    Set d = f.GetDefinition
    If Not d Is Nothing Then
        If mt.Type = 5 Then v = d.Distance * 1000#
        If mt.Type = 6 Then v = d.Angle * 180# / 3.14159265358979
    End If
    If v = 0 And (mt.Type = 5 Or mt.Type = 6) Then
        v = mt.DisplayDimension2(0).GetDimension2(0).SystemValue
        If mt.Type = 5 Then v = v * 1000# Else v = v * 180# / 3.14159265358979
    End If
    s = s & ",""v"":" & N(v) & ",""ents"":["
    For i = 0 To mt.GetMateEntityCount - 1
        Set me2 = mt.MateEntity(i)
        If i > 0 Then s = s & ","
        Set cp = Nothing
        Set cp = me2.ReferenceComponent
        cn = ""
        ' the assembly's own planes / origin: no component
        If Not cp Is Nothing Then
            If Not cp.IsRoot Then cn = cp.Name2
        End If
        ' gt: geometry type (0 point, 1 line, 2 circle, 3 plane, 4 cylinder, 5 sphere, 6 set, 7 cone); ep in the assembly (m)
        s = s & "{""gt"":" & me2.ReferenceType & ",""st"":" & me2.ReferenceType2 & ",""comp"":" & IIf(cn = "", "null", J(cn)) & ",""ep"":" & NumsJ(me2.EntityParams) & ",""g"":" & GeomJ(me2.Reference) & "}"
    Next i
    MateJ = s & "]}"
End Function

Function AsmDump(ByVal asm As Object) As String
    Dim v As Variant, i As Long, c As Object, md As Object, key As String, s As String, ps As String, keys As String, a As Variant, k As Integer
    Dim f As Object, sf As Object, first As Boolean, pc As Object, nsub As Long
    asm.ResolveAllLightWeightComponents False
    s = "{""format"":""sw-asm-dump"",""version"":1,""name"":" & J(BaseTitle(asm)) & ",""comps"":["
    ps = ""
    keys = "|"
    first = True
    v = asm.GetComponents(False)
    If IsArray(v) Then
        For i = 0 To UBound(v)
            Set c = v(i)
            Set md = Nothing
            If Not c.IsSuppressed Then Set md = c.GetModelDoc2
            If Not md Is Nothing Then
                If md.GetType = 1 Then
                    key = LCase(md.GetPathName)
                    If key = "" Then key = LCase(md.GetTitle)
                    If InStr(keys, "|" & key & "|") = 0 Then
                        keys = keys & key & "|"
                        Set Part = md
                        If ps <> "" Then ps = ps & ","
                        ps = ps & J(key) & ":" & PartDump(BaseTitle(md))
                    End If
                    a = c.Transform2.ArrayData
                    Set pc = Nothing
                    On Error Resume Next
                    Set pc = c.GetParent
                    On Error GoTo 0
                    If Not first Then s = s & ","
                    first = False
                    s = s & "{""name"":" & J(c.Name2) & ",""part"":" & J(key) & ",""fixed"":" & B(c.IsFixed) & ",""hidden"":" & B(c.Visible = 0) & ",""sub"":" & B(Not pc Is Nothing)
                    ' rotation rows are the component's x, y and z axes in the assembly; t in mm
                    s = s & ",""rot"":["
                    For k = 0 To 8
                        If k > 0 Then s = s & ","
                        s = s & N(a(k))
                    Next k
                    s = s & "],""t"":" & P3(a(9), a(10), a(11)) & "}"
                    If Not pc Is Nothing Then nsub = nsub + 1
                End If
            End If
        Next i
    End If
    s = s & "],""mates"":["
    first = True
    Set f = asm.FirstFeature
    Do While Not f Is Nothing
        If f.GetTypeName2 = "MateGroup" Then
            Set sf = f.GetFirstSubFeature
            Do While Not sf Is Nothing
                If Not first Then s = s & ","
                first = False
                s = s & MateJ(sf)
                Set sf = sf.GetNextSubFeature
            Loop
        End If
        Set f = f.GetNextFeature
    Loop
    AsmDump = s & "],""parts"":{" & ps & "}}"
End Function

' Write the file next to the document (or the macro, for an unsaved document) and say where.
Sub WriteOut(ByVal doc As Object, ByVal title As String, ByVal ext As String, ByVal s As String)
    Dim fld As String, pth As String, k As Integer, fn As Integer
    fld = doc.GetPathName
    If fld = "" Then fld = swApp.GetCurrentMacroPathName
    fld = Left(fld, InStrRev(fld, "\"))
    pth = fld & title & ext
    k = 1
    Do While Dir(pth) <> ""
        k = k + 1
        pth = fld & title & " (" & k & ")" & ext
    Loop
    fn = FreeFile
    Open pth For Output As #fn
    Print #fn, s
    Close #fn
    MsgBox "Saved " & pth & vbCrLf & vbCrLf & "Open it in Classroom CAD with File > Open.", vbInformation, "Classroom CAD"
End Sub

Sub main()
    Dim doc As Object
    Set swApp = Application.SldWorks
    Set doc = swApp.ActiveDoc
    If doc Is Nothing Then MsgBox "Open a part or an assembly first, then run this macro again.", vbExclamation, "Classroom CAD": Exit Sub
    If doc.GetType = 2 Then
        WriteOut doc, BaseTitle(doc), ".ccasm", AsmDump(doc)
        Exit Sub
    End If
    If doc.GetType <> 1 Then MsgBox "This macro works on parts (.SLDPRT) and assemblies (.SLDASM). Open one, then run it again.", vbExclamation, "Classroom CAD": Exit Sub
    Set Part = doc
    WriteOut doc, BaseTitle(doc), ".ccad", PartDump(BaseTitle(doc))
End Sub

' The dump of the part in Part (see the file header).
Function PartDump(ByVal title As String) As String
    Dim f As Object, tn As String, s As String, nPlanes As Integer, first As Boolean
    Dim names() As String, nn As Long, i As Long
    Dim cfg As String, db As String, mat As String
    cfg = Part.ConfigurationManager.ActiveConfiguration.Name
    mat = Part.GetMaterialPropertyName2(cfg, db)

    s = "{""format"":""sw-dump"",""version"":1,""name"":" & J(title) & ",""file"":" & J(Part.GetPathName) & ",""material"":" & J(mat) & ",""items"":["
    first = True
    nn = 0
    ReDim names(0)
    Set f = Part.FirstFeature
    Do While Not f Is Nothing
        tn = f.GetTypeName2
        If tn = "RefPlane" Then nPlanes = nPlanes + 1
        If tn = "ProfileFeature" Then
            If Not first Then s = s & ","
            first = False
            s = s & SketchJ(f)
        ElseIf tn = "RefPlane" And nPlanes <= 3 Then
            ' Front, Top and Right planes
        ElseIf Not Skip(tn) Then
            If Not first Then s = s & ","
            first = False
            s = s & FeatJ(f, tn)
            If tn <> "RefPlane" Then
                nn = nn + 1
                ReDim Preserve names(nn)
                names(nn) = f.Name
            End If
        End If
        Set f = f.GetNextFeature
    Loop
    s = s & "],""mass"":{"
    ' volume and center of mass after each feature (the rollback bar is put back at the end)
    For i = 1 To nn
        Part.FeatureManager.EditRollback 4, names(i)
        If i > 1 Then s = s & ","
        s = s & J(names(i)) & ":" & MassJ()
        If InStr(s, "@@MESH:" & names(i) & "@@") > 0 Then s = Replace(s, "@@MESH:" & names(i) & "@@", MeshJ())
    Next i
    Part.FeatureManager.EditRollback 1, ""
    PartDump = s & "}}"
End Function
`,Jt="classroom-cad-doc",qt="classroom-cad-asm",_t="classroom-cad-active",Yt=c=>Te[c.type]?Te[c.type].icon:"extrude";function xe(c){c.features=Array.isArray(c.features)?c.features:[],c.n=c.n||{};let e=c.n.seq||0;for(const t of c.sketches)t.seq===void 0&&(t.seq=++e);for(const t of c.features)t.seq===void 0&&(t.seq=++e);return c.n.seq=e,Zt(c),c}class ss{constructor(){this.doc=xe(this.loadLocal()||this.blankDoc()),this.part=null,this.partKey=null,this.asm=null,this.asmHold=null,this.fe=null,this.pendingFeature=null,this.selFace=-1,this.hoverFace=-1,this.hoverSketch=null,this.mode="idle",this.sk=null,this.sel=[],this.treeSel=null,this.hoverKey=null,this.hoverPlane=null,this.pendingTool=null,this.undoStack=[],this.redoStack=[],this.showRelations=!0,this.showPlanes=!1,this.status=null,this.dirty=!1,this.mouse=null,this.gfx=document.getElementById("graphics"),this.overlay=new Ts(document.getElementById("overlay"),this),this.editor=new Zs(this),this.drawing=new En(this),this.vp=new Ds(document.getElementById("gfx-canvas"),()=>this.overlay.render()),Tt(this.doc.units),this.ui=new ws(this);for(const e of this.doc.sketches)e.status=Oe(e).full?"full":"under";this.bindGraphics(),this.bindKeys(),this.updatePlanes(),this.ui.update(),this.zoomFit(!1),Es({locateFile:()=>Ps}).then(e=>{e.setup(),Ms(e);const t=this.loadLocalAssembly();return Cs([this.doc,t]).then(()=>{if(this.kernelReady=!0,t)return this.openAssembly(t,!1);this.afterChange(!1),this.part&&this.part.mesh&&this.zoomFit(!1)})}).catch(()=>this.ui.message("The 3D modelling engine could not be loaded, so features cannot be built. Reload the page to try again."))}blankDoc(){return{name:"Part1",sketches:[],features:[],n:{sketch:0,seq:0},meta:rt()}}nextSeq(){return this.doc.n.seq=(this.doc.n.seq||0)+1,this.doc.n.seq}featureOf(e){return this.doc.features.find(t=>t.sketch===e)||null}loadLocal(){try{const e=localStorage.getItem(Jt);if(!e)return null;const t=JSON.parse(e);return t&&Array.isArray(t.sketches)?t:null}catch{return null}}loadLocalAssembly(){try{if(localStorage.getItem(_t)!=="assembly")return null;const e=JSON.parse(localStorage.getItem(qt)||"null");return lt(e)?e:null}catch{return null}}activeAssembly(){return this.asm?this.asm:this.asmHold?this.asmHold.asm:null}autosave(){try{const e=this.asmHold,t=this.activeAssembly();e&&(e.asm.doc.parts[e.pid]=this.doc),localStorage.setItem(Jt,JSON.stringify(e?e.prevDoc:this.doc)),t&&localStorage.setItem(qt,JSON.stringify(t.doc)),localStorage.setItem(_t,t?"assembly":"part"),Ns([e?e.prevDoc:this.doc,t?t.doc:null])}catch{}}resetToBlankPart(e){this.dropAssembly(),this.leaveModes(),this.doc=xe(this.blankDoc()),e&&(this.doc.name=e),this.undoStack=[],this.redoStack=[],this.dirty=!1,this.afterChange(),this.autosave(),this.vp.setView("isometric"),this.zoomFit()}newDoc(){const e=this.activeAssembly(),t=e?e.doc.name:this.doc.name;this.ui.ask("New Document",`<p>What do you want to make?</p><p class="note">Unsaved changes to ${String(t).replace(/[<&]/g,"_")} will be lost (use File › Save first to keep them).</p>`,[{label:"Part",value:"part"},{label:"Assembly",value:"asm"},{label:"Cancel",value:"no"}]).then(s=>{if(s==="part")this.dropAssembly(),this.leaveModes(),this.doc=xe(this.blankDoc()),this.undoStack=[],this.redoStack=[],this.dirty=!1,this.afterChange(),this.vp.setView("isometric"),this.zoomFit();else if(s==="asm"){if(!this.kernelReady)return this.ui.message("The 3D modelling engine is still loading. Wait a moment, then try again.");this.openAssembly(Os(),!0),this.asm.insertCommand()}})}openAssembly(e,t=!0){(this.mode==="sketch"||this.mode==="feature")&&(this.leaveModes(),this.partKey=null),this.dropAssembly(),this.leaveModes(),Zt(e),this.asm=new Bs(this,e),this.mode="assembly",this.treeSel=null,this.undoStack=[],this.redoStack=[],this.dirty=!1,this.ui.tab="Assembly",this.afterChange(),t&&this.vp.setView("isometric",!1),this.zoomFit(!1)}dropAssembly(){const e=this.asmHold;e&&(this.doc=e.prevDoc,this.asmHold=null,e.asm.dispose()),this.asm&&(this.asm.dispose(),this.asm=null),this.mode==="assembly"&&(this.mode="idle"),this.partKey=null}closeAssembly(){if(!this.asm)return;const e=()=>{this.dropAssembly(),this.leaveModes(),this.undoStack=[],this.redoStack=[],this.dirty=!1,this.afterChange(),this.zoomFit(!1)};if(!this.dirty)return e();this.ui.ask("Close Assembly",`Close ${this.asm.doc.name}? Unsaved changes will be lost (use File › Save first to keep them).`,[{label:"Close",value:"yes"},{label:"Cancel",value:"no"}]).then(t=>t==="yes"&&e())}asmPartDoc(){return this.asmHold?null:this.doc}openComponentPart(e){const t=this.asm;if(!t)return;const s=t.comp(e);if(s){t.cmd&&t.cancelCmd(),this.asmHold={asm:t,pid:s.pid,prevDoc:this.doc,undo:this.undoStack,redo:this.redoStack,dirty:this.dirty},t.detach(),this.asm=null,this.leaveModes(),this.doc=xe(t.doc.parts[s.pid]);for(const n of this.doc.sketches)n.status=Oe(n).full?"full":"under";this.undoStack=[],this.redoStack=[],this.partKey=null,this.ui.tab="Features",this.afterChange(!1),this.zoomFit(!1),this.ui.message(`You are editing the part ${this.doc.name}. Changes apply to every copy of it in ${t.doc.name}.

When you are done, choose File > Return to Assembly.`)}}returnToAssembly(){const e=this.asmHold;if(e){if(this.mode==="sketch"||this.mode==="feature"||this.mode==="pickPlane")return this.ui.message("Finish or cancel the sketch or feature you are editing first, then return to the assembly.");this.leaveModes(),e.asm.doc.parts[e.pid]=this.doc,this.doc=e.prevDoc,this.undoStack=e.undo,this.redoStack=e.redo,this.asmHold=null,this.asm=e.asm,this.asm.attach(),this.mode="assembly",this.partKey=null,this.dirty=!0,this.ui.tab="Assembly",this.afterChange(),this.zoomFit(!1)}}pickPartFile(e){const t=document.createElement("input");t.type="file",t.accept=".ccad,.json",t.onchange=()=>{const s=t.files[0];s&&s.text().then(n=>{try{let i=JSON.parse(n);Dt(i);let o=null;if(lt(i)||wt(i))return this.ui.message("That is an assembly file. Choose a part (.ccad) file to insert.");if(Et(i)){const a=Pt(i);i=a.doc,o=a.notes}if(!i||!Array.isArray(i.sketches))throw new Error("bad");i=xe(i),i.name=o&&i.name?i.name:s.name.replace(/\.(ccad|json)$/i,""),e(i),o&&o.length&&this.ui.message(`Opened from SOLIDWORKS. A few things need a look:

• `+o.join(`
• `))}catch{this.ui.message('That file could not be opened. Choose a .ccad part file saved from Classroom CAD, or one made by the "Send to Classroom CAD" macro in SOLIDWORKS.')}})},t.click()}askName(e){const t=String(Mt()).replace(/[&<"]/g,"");this.ui.ask("Your Name",`<p>Type your first and last name. It is saved in your files so your teacher knows they are yours.</p><input type="text" data-dlg="name" value="${t}" style="width:100%;box-sizing:border-box" maxlength="60">`,[{label:"OK",value:"ok"},{label:"Cancel",value:"no"}]).then(s=>{const n=(this.ui.dialogVals&&this.ui.dialogVals.name?this.ui.dialogVals.name:"").trim();s==="ok"&&n&&Vs(n),e&&e()}),setTimeout(()=>{const s=document.querySelector(".dialog [data-dlg=name]");s&&s.focus()},20)}saveFile(e=!1,t=!1){if(!Mt()&&!t)return this.askName(()=>this.saveFile(e,!0));if($s(this.asm?this.asm.doc:this.doc),this.asm){const i=this.asm.doc,o=l=>{i.name=l||i.name,this.download(JSON.stringify(Ot(i),null,1),i.name+".ccasm","application/json"),this.dirty=!1,this.autosave(),this.ui.update()};if(!e)return o();const a=window.prompt("File name:",i.name);a&&o(a.replace(/[\\/:*?"<>|]/g,"_"));return}const s=i=>{this.doc.name=i||this.doc.name;const o=new Blob([JSON.stringify(Ot(this.doc),null,1)],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(o),a.download=this.doc.name+".ccad",document.body.appendChild(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(a.href),2e3),this.dirty=!1,this.autosave(),this.ui.update()};if(!e)return s();const n=window.prompt("File name:",this.doc.name);n&&s(n.replace(/[\\/:*?"<>|]/g,"_"))}download(e,t,s){const n=new Blob([e],{type:s}),i=document.createElement("a");i.href=URL.createObjectURL(n),i.download=t,document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(i.href),2e3)}readyForExport(){return this.asm?(this.ui.message("Exporting works on parts. Right-click a component and choose Open Part to export that part, or close the assembly (File › Close Assembly)."),!1):this.mode==="sketch"||this.mode==="feature"||this.mode==="pickPlane"?(this.ui.message("Finish or cancel the sketch or feature you are editing first, then export."),!1):!0}async exportSolidWorks(){if(this.asm)return this.exportSolidWorksAssembly();if(!this.readyForExport())return;if(!this.doc.sketches.length)return this.ui.message("There is nothing to export yet.");const e=es(this.doc);this.download(e,this.doc.name+".swb","text/plain");const t=String(this.doc.name).replace(/[&<>"]/g,"_");this.ui.ask("Export for SOLIDWORKS","Saved "+t+".swb.<br><br>To open it in SOLIDWORKS:<br>1. Copy the file to the SOLIDWORKS computer (Google Drive works).<br>2. In SOLIDWORKS choose <b>Tools &gt; Macro &gt; Run...</b> and pick the .swb file (if it is not listed, change the file type box to the .swb / Basic macro type or All Files).<br>3. The part is rebuilt with the same sketches, relations, dimensions and features. Then use <b>File &gt; Save As</b> to save it as a .SLDPRT.",[{label:"OK",value:"ok"}])}exportSolidWorksAssembly(){const e=this.asm;if(e.cmd)return this.ui.message("Finish or cancel the command you are using ("+(e.cmd==="mate"?"Mate":"Insert Components")+") first, then export.");const t=e.doc;if(!t.comps.length)return this.ui.message("There is nothing to export yet. Insert some components first.");const s=t.comps.filter(o=>!t.parts[o.pid]||!t.parts[o.pid].sketches.length);if(s.length)return this.ui.message("These components have no geometry, so they cannot be exported: "+s.map(o=>o.name).join(", "));const n=cn(t);this.download(n,t.name+".swb","text/plain");const i=String(t.name).replace(/[&<>"]/g,"_");this.ui.ask("Export Assembly for SOLIDWORKS","Saved "+i+".swb.<br><br>To open it in SOLIDWORKS:<br>1. Copy the file to the SOLIDWORKS computer (Google Drive works) and put it in the folder where you want the assembly.<br>2. In SOLIDWORKS choose <b>Tools &gt; Macro &gt; Run...</b> and pick the .swb file.<br>3. Every part is rebuilt and saved, then the assembly is made with the same positions and mates. Everything is saved in a new folder <b>"+i+"</b> next to the macro (this takes a minute or two).",[{label:"OK",value:"ok"}])}exportSTL(){if(!this.readyForExport())return;const e=this.part&&this.part.mesh;if(!e)return this.ui.message("There is no solid to export yet. Make an Extruded Boss/Base first.");this.download(sn(e,this.doc.name),this.doc.name+".stl","model/stl")}getSolidWorksMacro(){this.download(Cn,"Send to Classroom CAD.swb","text/plain"),this.ui.message(`Saved "Send to Classroom CAD.swb".

In SOLIDWORKS: open your part or assembly, then choose Tools > Macro > Run and pick this file. It saves a .ccad file (part) or .ccasm file (assembly) next to it, and tells you where. Then in Classroom CAD choose File > Open and pick that file.

Sketches, relations, dimensions and these features come across: extrudes and cuts, revolves, Hole Wizard holes, fillets, chamfers, linear and circular patterns, mirrors and reference planes. Imported bodies (parts made from STEP files, like VEX parts) come across as solid bodies you can mate to and add features to. For assemblies, the component positions, Fix/Float and these mates come across too: coincident, parallel, perpendicular, tangent, concentric, distance and angle.`)}openFile(){const e=document.createElement("input");e.type="file",e.accept=".ccad,.ccasm,.json",e.onchange=()=>{const t=e.files[0];t&&t.text().then(s=>{let n=null;try{let i=JSON.parse(s);if(Dt(i),wt(i)){if(!this.kernelReady)throw new Error("kernel");const o=Rs(i);if(o.doc.meta=rt("solidworks"),!o.doc.comps.length)return this.ui.message("That SOLIDWORKS assembly has no part components Classroom CAD can open.");for(const a of Object.values(o.doc.parts))xe(a);this.openAssembly(o.doc),this.ui.message(o.notes.length?`Opened from SOLIDWORKS. A few things need a look:

• `+o.notes.join(`
• `):"Opened from SOLIDWORKS. All "+o.doc.comps.length+" components and "+o.doc.mates.length+" mates came across.");return}if(lt(i)){if(!this.kernelReady)throw new Error("kernel");return i.name=t.name.replace(/\.(ccasm|ccad|json)$/i,""),this.openAssembly(i)}if(Et(i)){if(!this.kernelReady)throw new Error("kernel");const o=Pt(i);i=o.doc,i.meta=rt("solidworks"),n=o.notes}if(!i||!Array.isArray(i.sketches))throw new Error("bad");this.dropAssembly(),this.leaveModes(),this.doc=xe(i),this.doc.name=n&&i.name?i.name:t.name.replace(/\.(ccad|json)$/i,"");for(const o of this.doc.sketches)o.status=Oe(o).full?"full":"under";this.undoStack=[],this.redoStack=[],this.dirty=!1,this.afterChange(),this.zoomFit(),n&&this.ui.message(n.length?`Opened from SOLIDWORKS. A few things need a look:

• `+n.join(`
• `):"Opened from SOLIDWORKS. Everything came across.")}catch(i){i&&i.message==="kernel"?this.ui.message("The 3D modelling engine is still loading. Wait a moment, then open the file again."):this.ui.message('That file could not be opened. Choose a .ccad file saved from Classroom CAD, or one made by the "Send to Classroom CAD" macro in SOLIDWORKS.')}})},e.click()}setDocUnits(e){const t=this.asm?this.asm.doc:this.doc;(t.units||"mm")!==e&&(this.pushUndo(),e==="mm"?delete t.units:t.units=e,this.afterChange(),this.ui.message("Units are now "+Qe(e).title+". Dimensions are shown in "+Qe(e).words+", and a number typed without a unit means "+Qe(e).words+". You can always type a unit, for example 25mm or 1in."))}snapshot(){return this.asm?JSON.stringify({asm:this.asm.doc}):JSON.stringify({doc:this.doc,skId:this.sk?this.sk.id:null,mode:this.mode==="sketch"?"sketch":"idle"})}restore(e){const t=JSON.parse(e);if(t.asm)return this.asm?(t.asm.meta=this.asm.doc.meta,this.asm.setDoc(t.asm),this.ui.closeModify(),this.afterChange()):void 0;if(this.asm)return;const s=this.doc.meta;this.doc=xe(t.doc),s&&(this.doc.meta=s),this.sk=t.mode==="sketch"&&this.doc.sketches.find(n=>n.id===t.skId)||null,this.mode=this.sk?"sketch":this.mode==="drawing"&&this.doc.drawing?"drawing":"idle",this.mode!=="drawing"&&this.drawing.el&&(this.drawing.el.hidden=!0),this.fe=null,this.meas=null,this.selEdge=null,this.pendingFeature=null,this.editor.reset(),this.sel=[],this.ui.closeModify(),this.afterChange()}pushUndo(){const e=this.activeAssembly();Ls(e?e.doc:this.doc),this.undoStack.push(this.snapshot()),this.undoStack.length>150&&this.undoStack.shift(),this.redoStack=[],this.dirty=!0}undo(){const e=this.undoStack.pop();e&&(this.redoStack.push(this.snapshot()),this.restore(e))}redo(){const e=this.redoStack.pop();e&&(this.undoStack.push(this.snapshot()),this.restore(e))}afterChange(e=!0){if(Tt((this.asm?this.asm.doc:this.doc).units),this.asm){e&&this.autosave(),this.asm.refresh(),this.mode==="drawing"&&this.drawing.render();return}this.sk?(this.status=Oe(this.sk),this.sk.status=this.status.full?"full":"under"):this.status=null,this.syncPlaneSketches(),e&&this.autosave(),this.rebuildPart(),this.updatePlanes(),this.ui.update(),this.render(),this.mode==="drawing"&&this.drawing.render()}rebuildPart(e=!1){const t=this.doc;let s=null,n=null;if(this.mode==="sketch"&&this.sk){const a=t.features.findIndex(l=>l.sketch===this.sk.id);a>=0&&(s=a)}this.mode==="feature"&&this.fe&&(n={index:this.fe.index,feature:this.fe.f});const i=new Set(t.features.map(a=>a.sketch).filter(Boolean));n&&i.add(n.feature.sketch);const o=JSON.stringify([s,n,t.features,t.sketches.filter(a=>i.has(a.id)).map(a=>[a.id,a.plane,a.frame,a.points,a.entities])]);!e&&o===this.partKey&&this.part&&this.part.ready||(this.part=Ve(t,{upTo:s,override:n}),this.part.ready&&(this.partKey=o,this.selFace=-1,this.hoverFace=-1,this.hoverEdge=null,this.vp.setPart(this.part.mesh,!!n)))}featureError(e){const t=this.part&&this.part.results[e.id];return t?t.error:null}render(){this.vp.render()}rebuild(){this.sk&&Me(this.sk),this.partKey=null,this.afterChange()}updatePlanes(){for(const e of["Front","Top","Right"]){const t="plane:"+e,s=this.treeSel===t||this.hoverKey===t||this.hoverPlane===e,n=this.mode==="pickPlane"||this.showPlanes||s;this.vp.setPlaneState(e,n,s)}}togglePlanes(){this.showPlanes=!this.showPlanes,this.updatePlanes(),this.render()}toggleRelations(){this.showRelations=!this.showRelations,this.render()}sketchCommand(){if(this.mode!=="feature"){if(this.mode==="measure"&&this.closeMeasure(),this.mode==="sketch")return this.exitSketch();if(this.mode==="pickPlane")return this.cancelPickPlane();if(this.treeSel&&this.treeSel.startsWith("sketch:"))return this.editSketch(this.treeSel.slice(7));if(this.treeSel&&this.treeSel.startsWith("feat:")){const e=this.doc.features.find(t=>t.id===this.treeSel.slice(5));if(e&&e.type==="plane")return this.startSketchOnRefPlane(e.id)}if(this.treeSel&&this.treeSel.startsWith("plane:"))return this.startSketch(this.treeSel.slice(6));if(this.treeSel==="face"&&this.selFace>=0)return this.startSketchOnFace(this.selFace);this.mode="pickPlane",this.afterChange(!1)}}startSketchOnFace(e){const t=this.part&&this.part.mesh&&this.part.mesh.faces[e];if(t){if(!t.planar)return this.ui.message("Select a flat (planar) face to sketch on. Curved faces cannot hold a sketch.");this.startSketch("Face",Ct(t.n,t.d))}}toolCommand(e){if(this.mode==="sketch"){this.editor.setTool(this.editor.tool===e?null:e);return}this.pendingTool=e,this.sketchCommand()}cancelPickPlane(){this.mode="idle",this.pendingTool=null,this.pendingFeature=null,this.hoverPlane=null,this.vp.clearHighlight("hover"),this.afterChange(!1)}startSketch(e,t=null){this.pushUndo(),this.doc.n=this.doc.n||{sketch:0},this.doc.n.sketch=(this.doc.n.sketch||0)+1;const s=Gs("Sketch"+this.doc.n.sketch,e,t);s.seq=this.nextSeq(),this.doc.sketches.push(s),this.vp.clearHighlight("hover"),this.vp.clearHighlight("sel"),this.enterSketch(s,!0),this.vp.setViewFrame(t?s:e)}editSketch(e){const t=this.doc.sketches.find(s=>s.id===e);t&&this.enterSketch(t,!1)}enterSketch(e,t){this.mode="sketch",this.sk=e,e.hidden=!1,this.backup={json:JSON.stringify(e),isNew:t},this.sel=[],this.treeSel=null,this.hoverPlane=null,this.editor.reset();const s=this.pendingTool;this.pendingTool=null,this.afterChange(),s&&this.editor.setTool(s),this.gfxFocus()}exitSketch(e=!1){if(this.mode!=="sketch")return;const t=(s=!0)=>{const n=this.sk;this.ui.closeModify(),this.mode="idle",this.sk=null,this.sel=[],this.editor.reset();const i=this.pendingFeature;this.pendingFeature=null,this.afterChange(),i&&s&&this.doc.sketches.includes(n)&&this.openFeature(i,n.id)};if(!e)return t();this.ui.ask("Exit Sketch","Discard the changes made to "+this.sk.name+" and exit the sketch?",[{label:"Discard Changes and Exit",value:"yes"},{label:"Cancel",value:"no"}]).then(s=>{s==="yes"&&(this.pushUndo(),this.backup.isNew?this.doc.sketches=this.doc.sketches.filter(n=>n!==this.sk):Ze(this.sk,JSON.parse(this.backup.json)),t(!1))})}leaveModes(){this.drawing.el&&(this.drawing.el.hidden=!0),this.mode="idle",this.sk=null,this.fe=null,this.meas=null,this.selEdge=null,this.pendingFeature=null,this.selFace=-1,this.sel=[],this.treeSel=null,this.pendingTool=null,this.editor.reset(),this.ui.closeModify()}deleteSketch(e){const t=this.doc.sketches.find(i=>i.id===e);if(!t)return;const s=this.doc.features.filter(i=>i.sketch===e),n=s.length?`<p>${s.map(i=>i.name).join(", ")} ${s.length>1?"use":"uses"} this sketch and will also be deleted.</p>`:"";this.ui.ask("Confirm Delete",`Delete ${t.name}?${n}`,[{label:"Yes",value:"yes"},{label:"No",value:"no"}]).then(i=>{i==="yes"&&(this.pushUndo(),this.doc.sketches=this.doc.sketches.filter(o=>o!==t),this.doc.features=this.doc.features.filter(o=>o.sketch!==e),this.sk===t&&this.leaveModes(),this.treeSel=null,this.afterChange())})}deleteFeature(e){const t=this.doc.features.find(o=>o.id===e);if(!t)return;const s=this.doc.sketches.find(o=>o.id===t.sketch),n=this.doc.features.some(o=>o!==t&&o.sketch===t.sketch),i=s&&!n?`<label class="chk"><input type="checkbox" data-dlg="absorbed"> Also delete absorbed features (${s.name})</label>`:"";this.ui.ask("Confirm Delete",`<p>Delete ${t.name}?</p>${i}`,[{label:"Yes",value:"yes"},{label:"No",value:"no"}]).then(o=>{if(o!=="yes")return;const a=!!(this.ui.dialogChecks&&this.ui.dialogChecks.absorbed);this.pushUndo(),this.doc.features=this.doc.features.filter(l=>l!==t),s&&a?this.doc.sketches=this.doc.sketches.filter(l=>l!==s):s&&!n&&(s.hidden=!1,s.seq=t.seq-.5),this.treeSel=null,this.afterChange()})}deleteCmd(){if(this.asm)return this.asm.deleteCmd();if(this.mode==="sketch")this.editor.deleteSelection();else{if(this.mode!=="idle")return;this.treeSel&&this.treeSel.startsWith("sketch:")?this.deleteSketch(this.treeSel.slice(7)):this.treeSel&&this.treeSel.startsWith("feat:")&&this.deleteFeature(this.treeSel.slice(5))}}checkMyPart(e=!1){if(!this.kernelReady)return this.ui.message("The 3D modelling engine is still loading. Wait a moment, then try again.");if(this.mode==="sketch"||this.mode==="feature"||this.mode==="pickPlane")return this.ui.message("Finish or cancel the sketch or feature you are editing first, then check your part.");const t=r=>String(r).replace(/&/g,"&amp;").replace(/</g,"&lt;"),s=Nt(this.doc.assignment)?this.doc.assignment:js(this.doc,this.doc.name);if(e||!s){const r=zs.map(d=>`<option value="${d.id}"${d.id===s?" selected":""}>${t(d.title)}</option>`).join("");return this.ui.ask("Check My Part",`<p>Which drawing is this part for?</p><select data-dlg="asg" style="width:100%">${r}</select>`,[{label:"Check",value:"ok"},{label:"Cancel",value:"no"}]).then(d=>{if(d!=="ok")return;const h=this.ui.dialogVals.asg;this.doc.assignment!==h&&(this.doc.assignment=h,this.dirty=!0,this.autosave(),this.ui.update()),this.checkMyPart(!1)})}this.doc.assignment!==s&&(this.doc.assignment=s,this.autosave());const n=Nt(s),i=Ws(this.doc,s),o=i.score===4,a=i.items.map(r=>`<li class="${r.ok?"ok":"no"}"><span>${r.ok?"✓":"✗"}</span>${t(r.text)}</li>`).join(""),l=i.feedback.length?`<div class="cmp-h">What to fix</div><ul class="cmp-fix">${i.feedback.map(r=>`<li>${t(r)}</li>`).join("")}</ul>`:"",u=o?'<div class="cmp-score ok">Your part matches the drawing and every sketch is fully defined. Ready to hand in!</div>':`<div class="cmp-score">Rubric score now: <b>${i.score} / 4</b></div>`;this.ui.ask("Check My Part — "+n.title,`<div class="cmp">${u}<ul class="cmp-list">${a}</ul>${l}<p class="note">The check compares your solid with the drawing in any orientation, so the plane you started on does not matter.</p></div>`,[{label:"Close",value:"ok"},{label:"Different Drawing...",value:"pick"}]).then(r=>r==="pick"&&this.checkMyPart(!0))}massProperties(){if(this.asm)return this.asm.massProps();this.mode==="sketch"&&this.exitSketch();const e=this.part&&this.part.props;if(!e)return this.ui.message("There is no solid body in this part yet. Create an Extruded Boss/Base first, then use Mass Properties.");this.ui.showMassProps(e,this.doc.name,this.doc.material||null)}treeClick(e,t){if(this.asm)return this.asm.treeClick(e,t);const s=t.getBoundingClientRect();if(!(this.mode==="feature"&&!e.startsWith("expand:")&&this.featureTreePick(e))){if(e==="material")return this.mode!=="idle"?void 0:this.editMaterial();if(e.startsWith("plane:")){if(this.mode==="pickPlane")return this.startSketch(e.slice(6));this.treeSel=this.treeSel===e?null:e,this.afterChange(!1),this.treeSel&&this.mode==="idle"&&this.ui.contextBar(s.right+4,s.top-2,[{icon:"sketch",title:"Sketch",run:()=>this.startSketch(e.slice(6))},{icon:"viewOrient",title:"Normal To",run:()=>this.vp.setView(e.slice(6).toLowerCase())}]);return}if(e.startsWith("sketch:")){const n=e.slice(7);if(this.mode==="sketch"||this.mode==="feature")return;if(this.mode==="pickPlane"&&this.pendingFeature){const o=this.pendingFeature;return this.cancelPickPlane(),this.openFeature(o,n)}this.treeSel=e,this.selFace=-1,this.afterChange(!1);const i=this.doc.sketches.find(o=>o.id===n);this.ui.contextBar(s.right+4,s.top-2,[{icon:"sketch",title:"Edit Sketch",run:()=>this.editSketch(n)},{icon:"hideShow",title:i&&i.hidden?"Show":"Hide",run:()=>this.toggleHide(n)}]);return}if(e.startsWith("feat:")){const n=e.slice(5),i=this.doc.features.find(a=>a.id===n);if(!i)return;if(this.mode==="pickPlane"&&i.type==="plane")return this.startSketchOnRefPlane(n);if(this.mode!=="idle")return;this.treeSel=e,this.selFace=-1,this.selEdge=null,this.afterChange(!1);const o=[{icon:Yt(i),title:"Edit Feature",run:()=>this.editFeature(n)}];i.sketch&&o.push({icon:"sketch",title:"Edit Sketch",run:()=>this.editSketch(i.sketch)}),i.type==="plane"&&o.push({icon:"sketch",title:"Sketch",run:()=>this.startSketchOnRefPlane(n)},{icon:"viewOrient",title:"Normal To",run:()=>this.viewCmd("normal")}),this.ui.contextBar(s.right+4,s.top-2,o);return}if(e.startsWith("expand:")){const n=e.slice(7);this.ui.expanded[n]=!this.ui.expanded[n],this.ui.update();return}this.treeSel=null,this.afterChange(!1)}}treeDbl(e){if(this.asm)return this.asm.treeDbl(e);e.startsWith("sketch:")&&this.mode==="idle"&&this.editSketch(e.slice(7)),e.startsWith("feat:")&&this.mode==="idle"&&this.editFeature(e.slice(5))}treeContext(e,t,s){if(this.asm)return this.asm.treeContext(e,t,s);if(e.startsWith("feat:")){const n=e.slice(5),i=this.doc.features.find(a=>a.id===n);if(!i)return;this.treeSel=e,this.afterChange(!1);const o=()=>this.mode!=="idle";this.ui.dropdown([{label:"Edit Feature",icon:Yt(i),run:()=>this.editFeature(n),disabled:o},...i.sketch?[{label:"Edit Sketch",icon:"sketch",run:()=>this.editSketch(i.sketch),disabled:o}]:[],...i.type==="plane"?[{label:"Sketch",icon:"sketch",run:()=>this.startSketchOnRefPlane(n),disabled:o}]:[],{label:"Rename",run:()=>this.renameFeature(n)},"-",{label:"Delete...",run:()=>this.deleteFeature(n),disabled:o}],t,s);return}if(e.startsWith("sketch:")){const n=e.slice(7),i=this.doc.sketches.find(o=>o.id===n);this.treeSel=e,this.afterChange(!1),this.ui.dropdown([{label:"Edit Sketch",icon:"sketch",run:()=>this.editSketch(n),disabled:()=>this.mode==="sketch"},{label:i.hidden?"Show":"Hide",icon:"hideShow",run:()=>this.toggleHide(n)},{label:"Rename",run:()=>this.renameSketch(n)},"-",{label:"Delete...",run:()=>this.deleteSketch(n),disabled:()=>this.mode==="sketch"}],t,s)}else e==="material"?this.ui.dropdown([{label:"Edit Material...",icon:"material",run:()=>this.editMaterial(),disabled:()=>this.mode!=="idle"}],t,s):e.startsWith("plane:")&&this.ui.dropdown([{label:"Sketch",icon:"sketch",run:()=>this.startSketch(e.slice(6)),disabled:()=>this.mode==="sketch"},{label:"Normal To",icon:"viewOrient",run:()=>this.vp.setView(e.slice(6).toLowerCase())}],t,s)}renameSketch(e){const t=this.doc.sketches.find(n=>n.id===e),s=window.prompt("Rename sketch:",t.name);s&&(this.pushUndo(),t.name=s.trim()||t.name,this.afterChange())}renameFeature(e){const t=this.doc.features.find(n=>n.id===e),s=window.prompt("Rename feature:",t.name);s&&(this.pushUndo(),t.name=s.trim()||t.name,this.afterChange())}toggleHide(e){const t=this.doc.sketches.find(s=>s.id===e);t&&(this.pushUndo(),t.hidden=!t.hidden,this.afterChange())}hoverTree(e){e!==this.hoverKey&&(this.hoverKey=e,this.updatePlanes(),this.render())}viewCmd(e){if(e==="normal"){let t=null;if(this.sk)t=this.sk.frame?this.sk:this.sk.plane;else if(this.treeSel&&this.treeSel.startsWith("plane:"))t=this.treeSel.slice(6);else if(this.treeSel&&this.treeSel.startsWith("sketch:"))t=this.doc.sketches.find(s=>s.id===this.treeSel.slice(7));else if(this.treeSel&&this.treeSel.startsWith("feat:")){const s=this.doc.features.find(n=>n.id===this.treeSel.slice(5));s&&s.type==="plane"&&(t=ze(this.doc,s))}else if(this.treeSel==="face"&&this.selFace>=0){const s=this.part.mesh.faces[this.selFace];if(!s.planar)return this.ui.message("Normal To needs a flat (planar) face.");t=Ct(s.n,s.d)}return t?this.vp.setViewFrame(t):this.ui.message("Select a plane or a flat face, or open a sketch, to use Normal To.")}this.vp.setView(e)}rotatePivot(e,t){const s=this.asm?this.asm.pickPoint(e,t):this.vp.pickPoint(e,t);if(s)return s.clone();if(this.sk){const i=this.vp.planePoint(this.sk,e,t);if(i)return ct(this.sk,i.x,i.y)}const n=this.worldPoints();return n.length?new Xs().setFromPoints(n).getCenter(new Ie):null}worldPoints(){if(this.asm)return this.asm.worldPoints();const e=[];for(const s of this.doc.sketches)if(!(s.hidden&&s!==this.sk)){for(const n of Object.values(s.points))(!n.origin||s===this.sk)&&e.push(ct(s,n.x,n.y));for(const n of Object.values(s.entities)){if(n.type==="line")continue;const i=s.points[n.c];for(const[o,a]of[[1,1],[-1,-1],[1,-1],[-1,1]])e.push(ct(s,i.x+o*n.r,i.y+a*n.r))}}const t=this.vp.partBox();if(t)for(const s of[t.min.x,t.max.x])for(const n of[t.min.y,t.max.y])for(const i of[t.min.z,t.max.z])e.push(new Ie(s,n,i));return e}zoomFit(e=!0,t=null){const s=this.worldPoints();s.length<2&&s.push(new Ie(-110,-110,0),new Ie(110,110,0)),this.vp.fit(s,e,t)}gfxFocus(){this.gfx.focus({preventScroll:!0})}local(e){const t=this.gfx.getBoundingClientRect();return[e.clientX-t.left,e.clientY-t.top]}sketchPoint(e,t){return this.sk?this.vp.planePoint(this.sk,e,t):null}bindGraphics(){const e=this.gfx;let t=null;e.addEventListener("contextmenu",n=>n.preventDefault()),document.addEventListener("contextmenu",n=>{(!n.target.closest||!n.target.closest("input[type=text], input:not([type]), textarea, [contenteditable=true]"))&&n.preventDefault()},!0),e.addEventListener("pointerdown",n=>{if(n.target.closest(".modify, #headsup, #confirm-corner, #flyout-tree"))return;this.gfxFocus(),this.ui.closeMenus();const[i,o]=this.local(n);if(n.button===1||n.button===0&&n.shiftKey){n.preventDefault();let h="rotate";n.ctrlKey?h="pan":n.button===1&&n.shiftKey&&(h="zoom"),t={kind:h,x:i,y:o,x0:i,y0:o,id:n.pointerId,shiftClick:n.button===0&&!n.ctrlKey,moved:!1,pivot:h==="rotate"?this.rotatePivot(i,o):null},e.setPointerCapture(n.pointerId);return}if(this.asm)return this.asm.down(n,i,o);if(n.button===2)return this.contextMenu(n,i,o);if(n.button!==0)return;if(e.setPointerCapture(n.pointerId),this.mode==="sketch"){this.editor.down(i,o,this.sketchPoint(i,o),n);return}if(this.mode==="feature")return this.featurePick(i,o);if(this.mode==="measure")return this.measurePick(i,o,n.ctrlKey||n.metaKey);const l=this.overlay.sketchAt(i,o),u=l?null:this.refPlaneAt(i,o),r=this.vp.pickAny(i,o);if(this.mode==="pickPlane"){if(l&&this.pendingFeature){const h=this.pendingFeature;return this.cancelPickPlane(),this.openFeature(h,l)}u?this.startSketchOnRefPlane(u):r&&r.plane?this.startSketch(r.plane):r&&r.face>=0&&this.startSketchOnFace(r.face);return}this.selFace=-1,this.selEdge=null;const d=!l&&!u&&this.part&&this.part.mesh?ve(this,this.part.mesh,i,o,{faces:!1}):null;if(l?this.treeSel="sketch:"+l:u?this.treeSel="feat:"+u:d&&d.edge&&et(d.edge)?(this.treeSel="edge",this.selEdge=et(d.edge)):r&&r.plane?this.treeSel="plane:"+r.plane:r&&r.face>=0?(this.treeSel="face",this.selFace=r.face):this.treeSel=null,this.vp.setHighlight("sel",this.selFace),this.afterChange(!1),this.treeSel==="edge"){const h=this.gfx.getBoundingClientRect();this.ui.contextBar(h.left+i+12,h.top+o-40,[{icon:"fillet",title:"Fillet",run:()=>this.featureCommand("fillet")},{icon:"chamfer",title:"Chamfer",run:()=>this.featureCommand("chamfer")}],!0)}if(this.treeSel==="face"){const h=this.gfx.getBoundingClientRect();this.part.mesh.faces[this.selFace].planar&&this.ui.contextBar(h.left+i+12,h.top+o-40,[{icon:"sketch",title:"Sketch",run:()=>this.startSketchOnFace(this.selFace)},{icon:"viewOrient",title:"Normal To",run:()=>this.viewCmd("normal")}],!0)}}),e.addEventListener("pointermove",n=>{const[i,o]=this.local(n);if(this.mouse=[i,o],t){if(!t.moved&&Math.hypot(i-t.x0,o-t.y0)<4)return;t.moved=!0;const m=i-t.x,g=o-t.y;t.x=i,t.y=o,t.kind==="rotate"?this.vp.rotate(m,g,t.pivot):t.kind==="pan"?this.vp.pan(m,g):this.vp.zoomAt(e.clientWidth/2,e.clientHeight/2,Math.exp(g*.01));return}if(this.asm)return this.asm.move(n,i,o);if(this.mode==="sketch"){const m=this.sketchPoint(i,o);this.ui.setCoords(m),this.editor.move(i,o,m);return}if(n.buttons)return;if(this.mode==="feature")return this.featureHover(i,o);if(this.mode==="measure")return this.measureHover(i,o);const a=this.overlay.sketchAt(i,o),l=a?null:this.refPlaneAt(i,o),u=this.mode==="idle"&&!a&&!l&&this.part&&this.part.mesh?ve(this,this.part.mesh,i,o,{faces:!1}):null,r=u&&u.edge?u.edge:null,d=a||l||r?null:this.vp.pickAny(i,o),h=d&&d.plane?d.plane:null;let p=d&&d.face>=0?d.face:-1;this.mode==="pickPlane"&&p>=0&&!this.part.mesh.faces[p].planar&&(p=-1);let f=this.vp.setHighlight("hover",p);(l!==this.hoverRefPlane||r!==this.hoverEdge)&&(this.hoverRefPlane=l,this.hoverEdge=r,f=!0),h!==this.hoverPlane&&(this.hoverPlane=h,this.updatePlanes(),f=!0),a!==this.hoverSketch&&(this.hoverSketch=a,f=!0),f&&this.render()});const s=n=>{if(t&&t.id===n.pointerId){const i=t;if(t=null,i.shiftClick&&!i.moved&&this.mode==="sketch"){const[o,a]=this.local(n),l=this.sketchPoint(o,a);this.editor.down(o,a,l,{shiftKey:!0,ctrlKey:!1,metaKey:!1}),this.editor.up(o,a,l)}return}if(this.asm){const[i,o]=this.local(n);return this.asm.up(n,i,o)}if(this.mode==="sketch"&&n.button===0){const[i,o]=this.local(n);this.editor.up(i,o,this.sketchPoint(i,o))}};e.addEventListener("pointerup",s),e.addEventListener("pointercancel",()=>t=null),e.addEventListener("pointerleave",()=>{this.mouse=null,this.vp.clearHighlight("hover"),this.hoverSketch=null,this.hoverEdge=null,this.hoverRefPlane=null,this.asm&&this.asm.leave(),this.fe&&(this.fe.hover=null),this.render()}),e.addEventListener("dblclick",n=>{if(this.mode!=="sketch"||n.target.closest(".modify"))return;const[i,o]=this.local(n);this.editor.dbl(i,o)}),e.addEventListener("wheel",n=>{n.preventDefault();const[i,o]=this.local(n),a=n.ctrlKey?Math.exp(n.deltaY*.01):Math.exp(-n.deltaY*.0015);this.vp.zoomAt(i,o,a)},{passive:!1})}contextMenu(e,t,s){const n=this.editor;if(this.mode==="sketch"){(n.tool==="line"||n.tool==="centerline")&&n.endChain();const u=(d,h,p)=>({label:d,icon:h,run:()=>n.setTool(p)}),r=[{label:"Select",run:()=>n.setTool(null)},"-",u("Smart Dimension","smartDim","dim"),u("Line","line","line"),u("Corner Rectangle","cornerRect","cornerRect"),u("Circle","circle","circle"),u("Trim Entities","trim","trim"),"-",{label:"Display/Delete Relations",icon:"displayRel",run:()=>n.setTool("displayRel")},{label:"Construction Geometry",icon:"construction",run:()=>n.toggleConstruction(),disabled:()=>!this.sel.some(d=>d.k==="ent")},{label:"Delete",run:()=>n.deleteSelection(),disabled:()=>!this.sel.length},"-",{label:"Zoom to Fit",icon:"zoomFit",key:"F",run:()=>this.zoomFit()},{label:"Exit Sketch",icon:"exitSketch",run:()=>this.exitSketch()}];this.ui.dropdown(r,e.clientX,e.clientY);return}if(this.mode==="measure"){this.ui.dropdown([{label:"Clear Selections",run:()=>this.measurePick(-1e4,-1e4,!1)},{label:"Close Measure",icon:"cancel",run:()=>this.closeMeasure()}],e.clientX,e.clientY);return}if(this.mode==="feature"){this.ui.dropdown([{label:"OK",icon:"ok",run:()=>this.okFeature()},{label:"Cancel",icon:"cancel",run:()=>this.cancelFeature()},"-",{label:"Zoom to Fit",icon:"zoomFit",key:"F",run:()=>this.zoomFit()}],e.clientX,e.clientY);return}const i=this.vp.pickAny(t,s),o=i&&i.plane,a=i&&i.face>=0?i.face:-1,l=a>=0&&this.part.mesh.faces[a].planar;a>=0&&(this.treeSel="face",this.selFace=a,this.vp.setHighlight("sel",a),this.afterChange(!1)),this.ui.dropdown([{label:"Sketch",icon:"sketch",run:()=>o?this.startSketch(o):l?this.startSketchOnFace(a):this.sketchCommand(),disabled:()=>a>=0&&!l},...l?[{label:"Normal To",icon:"viewOrient",run:()=>this.viewCmd("normal")}]:[],"-",{label:"Extruded Boss/Base",icon:"extrude",run:()=>this.featureCommand("extrude")},{label:"Extruded Cut",icon:"cut",run:()=>this.featureCommand("cut")},...this.part&&this.part.mesh?[{label:"Fillet",icon:"fillet",run:()=>this.featureCommand("fillet")}]:[],"-",{label:"Zoom to Fit",icon:"zoomFit",key:"F",run:()=>this.zoomFit()},{label:"View Planes",run:()=>this.togglePlanes(),checked:()=>this.showPlanes},{label:"Measure",icon:"measure",run:()=>this.measureCommand()},{label:"Mass Properties",icon:"massProps",run:()=>this.massProperties()}],e.clientX,e.clientY)}bindKeys(){window.addEventListener("keydown",e=>{const t=(e.target.tagName||"").toLowerCase();if(t==="input"||t==="textarea"||t==="select"||document.querySelector(".dialog-back"))return;const s=e.key,n=e.ctrlKey||e.metaKey;if(this.mode==="drawing"&&!n&&!e.altKey)return this.drawing.key(e);const i={1:"front",2:"back",3:"left",4:"right",5:"top",6:"bottom",7:"isometric",8:"normal"};if(n&&i[s])return e.preventDefault(),this.viewCmd(i[s]);if(n&&(s==="z"||s==="Z"))return e.preventDefault(),this.undo();if(n&&(s==="y"||s==="Y"))return e.preventDefault(),this.redo();if(n&&(s==="b"||s==="B"))return e.preventDefault(),this.rebuild();if(n&&(s==="q"||s==="Q"))return e.preventDefault(),this.rebuildPart(!0),this.afterChange(!1);if(n&&(s==="s"||s==="S"))return e.preventDefault(),this.saveFile();if(n&&(s==="o"||s==="O"))return e.preventDefault(),this.openFile();if(s.startsWith("Arrow")){if(e.preventDefault(),n){const l={ArrowLeft:[-40,0],ArrowRight:[40,0],ArrowUp:[0,-40],ArrowDown:[0,40]}[s];return this.vp.pan(-l[0],-l[1])}const o=e.shiftKey?90:15;if(e.altKey&&(s==="ArrowLeft"||s==="ArrowRight"))return this.vp.rotateScreen("z",s==="ArrowLeft"?o:-o);if(s==="ArrowLeft")return this.vp.rotateScreen("y",-o);if(s==="ArrowRight")return this.vp.rotateScreen("y",o);if(s==="ArrowUp")return this.vp.rotateScreen("x",-o);if(s==="ArrowDown")return this.vp.rotateScreen("x",o)}if(!(n||e.altKey)){if(s==="Escape")return this.ui.closeMenus(),this.ui.modifyBox?this.ui.closeModify():this.asm?this.asm.escape():this.mode==="feature"?this.cancelFeature():this.mode==="pickPlane"?this.cancelPickPlane():this.mode==="measure"?this.closeMeasure():(this.selFace=-1,this.selEdge=null,this.vp.clearHighlight("sel"),this.mode==="sketch"?this.editor.escape():(this.treeSel=null,this.afterChange(!1)));if(s==="Delete"||s==="Backspace")return e.preventDefault(),this.deleteCmd();if(s==="Enter"){if(this.asm)return this.asm.cmd?this.asm.okCmd():null;if(this.mode==="feature")return this.okFeature();if(this.mode==="sketch"&&this.editor.tool==="offset")return this.editor.applyOffset();if(this.mode==="sketch"&&this.editor.tool==="mirrorEnt")return this.editor.applyMirror();const o=this.editor.lastTool;o&&!this.editor.tool&&this.toolCommand(o);return}if(s===" "){e.preventDefault();const o=this.mouse,a=this.gfx.getBoundingClientRect();return this.ui.viewMenu(null,a.left+(o?o[0]:a.width/2),a.top+(o?o[1]:a.height/2))}if(s==="f"||s==="F")return this.zoomFit();if(s==="z")return this.vp.zoomAt(this.vp.w/2,this.vp.h/2,1.25);if(s==="Z")return this.vp.zoomAt(this.vp.w/2,this.vp.h/2,.8)}})}}yn(ss);window.app=new ss;new URLSearchParams(location.search).has("final")?Ft(()=>import("./finalexam-CIBZTaJ7.js").then(c=>c.a),__vite__mapDeps([0,1,2]),import.meta.url).then(c=>c.startFinal(window.app)):new URLSearchParams(location.search).has("practice")&&Ft(()=>import("./finalpractice-C2l6n-lr.js"),__vite__mapDeps([3,1,2,0]),import.meta.url).then(c=>c.startPractice(window.app));
