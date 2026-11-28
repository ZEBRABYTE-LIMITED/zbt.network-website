/* Interactive ASCII Earth globe from source HAR supplied in conversation.
   Only globe renderer/geometry: no React, OpenAI branding, links or fonts. */
(()=>{
"use strict";
const xh=2.2,Pv=8,eg=.005,oa=1.2;function tg(r,b){const T=r[0],f=r.at(-1);if(r.length<2||b-f.time>=100)return{lon:0,tilt:0};const N=Math.max(8,b-T.time)/1e3,D=(f.lon-T.lon)/N,U=(f.tilt-T.tilt)/N,C=Math.min(1,Pv/(Math.hypot(D,U)||1));return{lon:D*C,tilt:U*C}}function lg(r,b,T){if(T<=0)return!1;if(Math.hypot(b.lon,b.tilt)<eg)return b.lon=b.tilt=0,!1;const f=Math.exp(-xh*T/1e3),N=(1-f)/xh;r.lon+=b.lon*N;const D=r.tilt+b.tilt*N;return r.tilt=Math.max(-oa,Math.min(oa,D)),b.lon*=f,b.tilt=D===r.tilt?b.tilt*f:0,!0}const Ie=168,Jt=84,Xh=180,hl=[5600,5600,14e3,7200],Jr=1800,Gh=4400,Au=hl.reduce((r,b)=>r+b,0),kt=Math.PI*2,ag=[[[-168,70],[-148,71],[-132,62],[-123,54],[-126,47],[-124,40],[-117,32],[-109,29],[-104,23],[-97,20],[-91,18],[-86,15],[-83,9],[-78,9],[-80,19],[-83,25],[-81,31],[-76,36],[-73,42],[-66,46],[-59,49],[-55,55],[-64,59],[-70,62],[-81,60],[-90,66],[-105,72],[-125,73],[-145,72]],[[-81,12],[-75,9],[-69,10],[-61,6],[-52,5],[-48,1],[-50,-8],[-42,-13],[-38,-20],[-43,-23],[-46,-29],[-52,-34],[-57,-39],[-63,-43],[-67,-54],[-72,-51],[-74,-42],[-72,-33],[-75,-24],[-70,-17],[-75,-9],[-79,0]],[[-52,60],[-43,60],[-36,66],[-21,71],[-25,78],[-40,83],[-55,80],[-61,72],[-57,66]],[[-18,36],[-8,37],[0,35],[10,37],[20,33],[31,31],[35,23],[43,12],[51,11],[49,2],[43,-10],[39,-17],[35,-23],[30,-29],[22,-35],[17,-34],[12,-27],[12,-17],[9,-7],[4,4],[-5,5],[-11,9],[-16,15],[-17,24]],[[-10,36],[-9,43],[-5,48],[-4,54],[2,58],[6,55],[10,59],[5,61],[10,70],[22,71],[29,66],[39,68],[51,68],[60,72],[78,73],[96,77],[115,73],[135,72],[155,67],[179,68],[179,52],[166,58],[153,56],[143,50],[139,44],[131,42],[129,37],[122,37],[121,31],[114,23],[108,21],[105,12],[100,5],[96,16],[92,22],[88,22],[83,17],[79,8],[75,8],[72,20],[67,24],[59,24],[55,27],[51,27],[47,30],[44,38],[38,37],[33,41],[28,39],[23,40],[19,45],[14,43],[10,44],[5,43],[1,41],[-5,36]],[[-180,68],[-169,68],[-160,63],[-164,58],[-172,58],[-180,60]],[[112,-11],[119,-13],[126,-12],[132,-14],[137,-12],[143,-15],[146,-20],[153,-27],[151,-34],[145,-39],[136,-35],[129,-33],[122,-35],[115,-32],[113,-25],[113,-17]],[[47,-13],[50,-16],[49,-23],[45,-26],[43,-19]],[[130,32],[133,34],[137,35],[141,42],[145,44],[143,37],[139,34],[135,31]],[[-8,50],[-5,57],[-2,58],[1,54],[0,51]],[[100,6],[102,7],[104,4],[105,2],[105,0],[102,0],[101,3]],[[172,-34],[174,-34],[176,-36],[179,-37],[178,-39],[176,-40],[175.5,-42],[174,-42.5],[173,-40],[172,-38]],[[173,-40],[174,-41],[172,-43],[170,-45],[168,-47],[166,-46],[167,-44],[169,-42],[171,-41]],[[-180,-69],[-140,-72],[-100,-70],[-60,-72],[-20,-70],[20,-72],[60,-70],[100,-72],[140,-70],[180,-69],[180,-90],[-180,-90]]];function ng(r,b,T){let f=!1;for(let N=0,D=T.length-1;N<T.length;D=N++){const[U,C]=T[N],[z,H]=T[D];C>b!=H>b&&r<(z-U)*(b-C)/(H-C)+U&&(f=!f)}return f}function kr(r,b,T=0){let f=Math.imul(r+T*37,374761393)+Math.imul(b+T*19,668265263);return f=Math.imul(f^f>>>13,1274126177),((f^f>>>16)>>>0)/4294967295}function Hh(r){const b=new Uint8Array(Ie*Jt);let T=new Uint8Array(b.length);for(let f=0;f<Jt;f+=1){const N=90-(f+.5)/Jt*180;for(let D=0;D<Ie;D+=1){const U=(D+.5)/Ie*360-180,C=f*Ie+D,z=ag.some(H=>ng(U,N,H));b[C]=z?1:0,T[C]=kr(D,f,r+8)<(z?.31:.22)?1:0}}return{land:b,get cells(){return T},step(){const f=new Uint8Array(T.length);for(let N=0;N<Jt;N+=1)for(let D=0;D<Ie;D+=1){let U=0;for(let z=-1;z<=1;z+=1)for(let H=-1;H<=1;H+=1){if(H===0&&z===0)continue;let M=N+z,y=D+H;M<0&&(M=-M-1,y+=Ie/2),M>=Jt&&(M=2*Jt-M-1,y+=Ie/2),y=(y+Ie)%Ie,U+=T[M*Ie+y]}const C=N*Ie+D;f[C]=U===3||T[C]&&U===2?1:0}T=f}}}function jh(r,b,T){return Math.round(r+(b-r)*T)}function wh(r){return[0,1].map(b=>{const T=r==="dark"?b?[228,160,137]:[169,115,101]:b?[159,57,43]:[164,95,80],f=r==="dark"?b?[153,221,169]:[95,164,112]:b?[39,112,68]:[79,132,83];return Array.from({length:21},(N,D)=>Array.from({length:5},(U,C)=>{const z=r==="dark"?.5+C*.13:.72+C*.09;return`rgb(${T.map((M,y)=>Math.min(255,Math.round(jh(M,f[y],D/20)*z))).join(",")})`}))})}const ug={light:wh("light"),dark:wh("dark")},ig=Object.fromEntries(["light","dark"].map(r=>{const b=r==="dark"?[95,164,112]:[79,132,83],T=r==="dark"?[176,255,209]:[0,92,38];return[r,Array.from({length:21},(f,N)=>`rgb(${b.map((D,U)=>jh(D,T[U],N/20)).join(",")})`)]})),cg={light:["#c0dce9","#a7cfdf","#8dbfd2","#73afc5","#5b9fb9"],dark:["#315664","#427082","#548b9c","#6ca7b6","#89c2cd"]},og=["@","#","X","*","+","%"],rg=["+",":","x","*",".","+","o",";"],fg=["+",":","*","o"],sg=[".",".",":",",",".","'"];function ra(r,b,T){return Math.max(b,Math.min(T,r))}function mt(r,b,T){const f=ra((T-r)/(b-r),0,1);return f*f*(3-2*f)}function Bh(r,b){const T=Math.cos(b);return[T*Math.sin(r),Math.sin(b),T*Math.cos(r)]}function $r(r,b){return r[0]*b[0]+r[1]*b[1]+r[2]*b[2]}const Lh=[[-122.42,37.77],[-77.04,38.91],[-75.7,45.42],[-.13,51.51],[103.82,1.35],[126.98,37.56],[139.69,35.68],[149.13,-35.28],[174.78,-41.29]];let tc;function dg(r){if(tc)return tc;const b=new Array(r.land.length);for(let T=0;T<Jt;T+=1){const f=Math.PI/2-(T+.5)/Jt*Math.PI;for(let N=0;N<Ie;N+=1){const D=(N+.5)/Ie*kt-Math.PI;b[T*Ie+N]=Bh(D,f)}}return tc=Lh.map(([T,f])=>{const N=Bh(T*Math.PI/180,f*Math.PI/180);let D=0,U=-2;for(let Y=0;Y<b.length;Y+=1){if(!r.land[Y])continue;const x=$r(N,b[Y]);x>U&&(U=x,D=Y)}const C=b[D],z=new Float32Array(r.land.length);for(let Y=0;Y<z.length;Y+=1)z[Y]=Math.acos(ra($r(C,b[Y]),-1,1));const H=Math.hypot(C[0],C[2]),M=[C[2]/H,0,-C[0]/H],y=[C[1]*M[2]-C[2]*M[1],C[2]*M[0]-C[0]*M[2],C[0]*M[1]-C[1]*M[0]];return{vector:C,distances:z,tangent:M,bitangent:y}}),tc}function Zh(r){const b=dg(r),T=b.map((U,C)=>C<4?.32:.28),f=new Float32Array(r.land.length);let N=0;for(let U=0;U<f.length;U+=1)f[U]=Math.min(...b.map((C,z)=>C.distances[U]-T[z])),r.land[U]&&(N=Math.max(N,f[U]));const D=b.map((U,C)=>C===0?hl[0]*.28:C===1?hl[0]+hl[1]*.85:hl[0]+hl[1]+(C<4?.34:.8)*hl[2]);return{nodes:b,radii:T,reach:f,extent:N,arrivals:D}}function lc(r,b,T){return 1-mt(0,T,Math.abs(r-b))}function Wr(r){let b=0;for(let T=0;T<hl.length;T+=1){const f=hl[T];if(r<b+f)return{wave:T,progress:(r-b)/f};b+=f}return{wave:hl.length-1,progress:1}}function Vh(r,b){return((b-r+Math.PI)%kt+kt)%kt-Math.PI}function Tu(r,b,T){const f=mt(.08,.92,T),N=Vh(r.lon,b.lon);return{lon:r.lon+N*f,tilt:r.tilt+(b.tilt-r.tilt)*f}}function zn(r){const[b,T]=Lh[r];return{lon:b*Math.PI/180,tilt:T*Math.PI/180}}function mg(r){const{wave:b,progress:T}=Wr(r);if(b===0)return zn(0);if(b===1)return Tu(zn(0),zn(1),T);const f={lon:-.58,tilt:.75},N={lon:2.18,tilt:0};if(b===2)return T<.48?Tu(zn(1),f,T/.42):Tu(f,N,(T-.48)/.36);const D={lon:-.9,tilt:.08};return r>Au?Tu(D,zn(0),(r-Au)/Gh):Tu(N,D,(T-.1)/.75)}function ic(r,b,T,f,N){const D=Math.sin(b.lon),U=Math.cos(b.lon),C=Math.sin(b.tilt),z=Math.cos(b.tilt),H=r[0]*U-r[2]*D,M=r[0]*D+r[2]*U,y=r[1]*z-M*C,Y=r[1]*C+M*z;return{x:T+H*N,y:f-y*N,z:Y}}function hg(r,b,T,f,N,D,U,C,z,H){if(C<=0||z<=0)return;const M=Math.acos(ra($r(b,T),-1,1)),y=Math.sin(M);if(Math.abs(y)<1e-4)return;const Y=48;let x=!1;r.beginPath();for(let J=0;J<=Y;J+=1){const $=C*J/Y,Q=Math.sin((1-$)*M)/y,P=Math.sin($*M)/y,ve=[b[0]*Q+T[0]*P,b[1]*Q+T[1]*P,b[2]*Q+T[2]*P],Ne=ic(ve,f,N,D,U);Ne.z>0?(x?r.lineTo(Ne.x,Ne.y):r.moveTo(Ne.x,Ne.y),x=!0):x=!1}r.save(),r.globalAlpha=z,r.strokeStyle=H==="dark"?"#d1e9b4":"#317d4e",r.lineWidth=Math.max(.8,U/270),r.shadowColor=H==="dark"?"#a5d997":"#80b78b",r.shadowBlur=8,r.stroke(),r.restore()}function yg(r,b,T,f,N,D,U,C,z){if(U<=0)return;const H=ic(b.vector,T,f,N,D);if(H.z<=0)return;const M=Math.max(3,Math.min(5,D/65)),y=r.createRadialGradient(H.x,H.y,0,H.x,H.y,M*4);C?(y.addColorStop(0,z==="dark"?"rgba(255,125,103,.65)":"rgba(210,82,60,.42)"),y.addColorStop(1,z==="dark"?"rgba(255,125,103,0)":"rgba(210,82,60,0)")):(y.addColorStop(0,z==="dark"?"rgba(202,239,166,.6)":"rgba(48,133,77,.35)"),y.addColorStop(1,z==="dark"?"rgba(202,239,166,0)":"rgba(48,133,77,0)")),r.save(),r.globalAlpha=U*mt(0,.13,H.z),r.fillStyle=y,r.beginPath(),r.arc(H.x,H.y,M*4,0,kt),r.fill(),r.fillStyle=C?z==="dark"?"#ff9278":"#c74e39":z==="dark"?"#e2f2c5":"#247849",r.beginPath(),r.arc(H.x,H.y,M*.58,0,kt),r.fill(),r.restore()}function vg(r,b,T,f,N,D,U,C,z){const{node:H,front:M,strength:y}=b;if(M<=0||M>=Math.PI||y<=.04)return;const Y=140,x=Math.cos(M),J=Math.sin(M),$=C*.055*y,Q=[];for(let P=0;P<=Y;P+=1){const ve=P/Y*kt,Ne=Math.cos(ve)*J,Oe=Math.sin(ve)*J,Ue=H.vector[0]*x+H.tangent[0]*Ne+H.bitangent[0]*Oe,He=H.vector[1]*x+H.tangent[1]*Ne+H.bitangent[1]*Oe,F=H.vector[2]*x+H.tangent[2]*Ne+H.bitangent[2]*Oe,ue=Math.asin(ra(He,-1,1)),We=Math.atan2(Ue,F),Ge=Math.min(Ie-1,Math.floor((We+Math.PI)/kt*Ie)),xe=Math.min(Jt-1,Math.max(0,Math.floor((Math.PI/2-ue)/Math.PI*Jt)))*Ie+Ge;if(!f.land[xe]||b.union&&H.distances[xe]-T.radii[b.index]>T.reach[xe]+.06){Q.push(null);continue}const ut=[Ue,He,F],te=ic(ut,N,D,U,C),ee=ic(ut,N,D,U,C+$);Q.push(te.z>.04?{flat:te,raised:ee}:null)}r.save(),r.lineCap="round",r.setLineDash([2,2.4]);for(let P=0;P<2;P+=1){r.beginPath();let ve=!1;for(const Ne of Q){if(!Ne){ve=!1;continue}const Oe=P===0?Ne.flat.x+1:Ne.raised.x,Ue=P===0?Ne.flat.y+2:Ne.raised.y-$*.28;ve?r.lineTo(Oe,Ue):r.moveTo(Oe,Ue),ve=!0}r.globalAlpha=y*(P===0?.54:.95),r.strokeStyle=P===0?z==="dark"?"#072313":"#406d48":z==="dark"?"#c9ffdb":"#075d2d",r.lineWidth=P===0?2.6:1.45,r.stroke()}r.restore()}function gg(r,b,T,f,N,D,U,C){r.clearRect(0,0,b,T);const z=b/2,H=T/2,M=Math.min(b,T)*.455,{wave:y,progress:Y}=Wr(N),x=U.nodes.slice(1).map((te,ee)=>{const R=ee===0?1:2;return y<R?0:y>R?1:ee===0?mt(.08,.85,Y):ee<3?mt(.03,.34,Y):mt(.48,.8,Y)}),J=[1,...x.map(te=>mt(.55,1,te))],$=U.nodes.map((te,ee)=>{const R=N-U.arrivals[ee];return R<0?0:.015+(U.radii[ee]-.015)*mt(0,Jr,R)}),Q=U.nodes.flatMap((te,ee)=>{const R=N-U.arrivals[ee];if(R<0||R>=Jr)return[];const Z=mt(0,180,R)*(1-mt(1250,Jr,R));return[{node:te,front:$[ee],strength:Z}]}),P=(U.extent+.23)*mt(0,.96,Y),ve=y===3?mt(0,.06,Y)*(1-mt(.9,1,Y)):0,Ne=ve>0?U.nodes.flatMap((te,ee)=>[0,.13,.26].flatMap((R,Z)=>P>=R?[{node:te,index:ee,union:!0,front:U.radii[ee]+P-R,strength:ve*[1,.5,.25][Z]}]:[])):[],Oe=[...Q,...Ne],Ue=Math.max(7.5,Math.min(12,b/58)),He=Ue*.61,F=Ue*1.04;r.font=`${Ue}px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`,r.textAlign="center",r.textBaseline="middle";const ue=Math.ceil(M*2/F),We=Math.ceil(M*2/He),Ge=f.cells,je=Math.sin(D.tilt),xe=Math.cos(D.tilt);for(let te=0;te<=ue;te+=1){const ee=H+(te-ue/2)*F,R=(ee-H)/M;for(let Z=0;Z<=We;Z+=1){const V=z+(Z-We/2)*He,ce=(V-z)/M,fe=ce*ce+R*R;if(fe>=.995)continue;const Pe=Math.sqrt(1-fe),Se=-R*xe+Pe*je,Be=Pe*xe+R*je,m=Math.asin(ra(Se,-1,1));let O=Math.atan2(ce,Be)+D.lon;O=((O+Math.PI)%kt+kt)%kt-Math.PI;const q=Math.min(Ie-1,Math.floor((O+Math.PI)/kt*Ie)),j=Math.min(Jt-1,Math.max(0,Math.floor((Math.PI/2-m)/Math.PI*Jt))),ne=j*Ie+q,se=f.land[ne],de=Ge[ne],G=kr(q,j,12);if(!se&&!de&&G<.12)continue;const k=Math.max(0,Math.min(4,Math.floor((.46+Math.max(0,-ce*.3-R*.32+Pe*.72)*.54)*5))),Nt=se?de?og:rg:de?fg:sg;let yl=Nt[Math.floor(kr(q,j,21)*Nt.length)%Nt.length];if(se){let zt=0,Qe=0;if(y===3&&Y>=1)zt=1;else for(let I=0;I<U.nodes.length;I+=1)$[I]<=0||(zt=Math.max(zt,1-mt($[I]-.035,$[I]+.035,U.nodes[I].distances[ne])));for(const I of Q)Qe=Math.max(Qe,lc(I.node.distances[ne],I.front,.055)*I.strength);if(y===3){const I=U.reach[ne];zt=Math.max(zt,1-mt(P-.035,P+.035,I)),ve>0&&(Qe=Math.max(Qe,ve*Math.max(lc(I,P,.055),P>=.13?lc(I,P-.13,.055)*.5:0,P>=.26?lc(I,P-.26,.055)*.25:0)))}const Le=y===0&&Y<.23&&U.nodes[0].distances[ne]<.09;if(Le&&(yl=G>.5?"@":"*"),r.fillStyle=Le?C==="dark"?"rgb(255,145,119)":"rgb(190,70,49)":ug[C][de][Math.round(zt*20)][k],!Le&&Qe>.12){yl=Qe>.6?"@":Qe>.3?"#":"+";const I=M*.045*Qe;r.fillStyle=C==="dark"?"#102b1a":"#719779",r.fillText(yl,V+ce*I*.3+1,ee+R*I*.3+2),r.fillStyle=ig[C][Math.round(Qe*20)],r.fillText(yl,V+ce*I,ee+R*I-I*.4);continue}}else r.fillStyle=cg[C][k];r.fillText(yl,V,ee)}}const ut=y===3?.82*(1-mt(.02,.62,Y)):.82;for(let te=0;te<x.length;te+=1){const ee=te===0?0:te<3?1:3;hg(r,U.nodes[ee].vector,U.nodes[te+1].vector,D,z,H,M,x[te],ut,C)}for(const te of Oe)vg(r,te,U,f,D,z,H,M,C);for(let te=0;te<U.nodes.length;te+=1)yg(r,U.nodes[te],D,z,H,M,J[te]*(y===3?1-mt(.08,.55,Y)*.7:1),te===0&&y===0&&Y<.3,C)}
function mountAsciiGlobe(canvas, options={}) {
  if (!canvas) return () => {};
  const ctx = canvas.getContext('2d', {alpha:true});
  if (!ctx) return () => {};
  const theme = options.theme === 'light' ? 'light' : 'dark';
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reduced=media.matches;
  let cycle=0, planet=Hh(0), nodes=Zh(planet), elapsed=reduced?Au:0, accumulated=0;
  let lastTime=performance.now(), lastDraw=0, width=0,height=0,dirty=true,frame=0;
  let dragging=null,holdUntil=0,alive=true;
  const orientation=zn(0),velocity={lon:0,tilt:0};
  let verifiedSources=[];
  // Receives only verified public DShield observations from zbt-live-intel.js.
  window.zbtSetObservedNetworkCountries=function(points){
    verifiedSources=Array.isArray(points)?points.filter(p=>Number.isFinite(p.latitude)&&Number.isFinite(p.longitude)
      &&p.latitude>=-90&&p.latitude<=90&&p.longitude>=-180&&p.longitude<=180).slice(0,5):[];
    dirty=true;
  };
  function drawVerifiedNetworkSources(now) {
    if(!verifiedSources.length)return;
    const radius=Math.min(width,height)*.455;
    for(let i=0;i<verifiedSources.length;i++){
      const item=verifiedSources[i];
      const direction=Bh(item.longitude*Math.PI/180,item.latitude*Math.PI/180);
      const projected=ic(direction,orientation,width/2,height/2,radius);
      if(projected.z<=.14)continue;
      const intensity=reduced?1:(.74+.26*Math.sin(now*.0014+i*1.9));
      const halo=5+intensity*5;
      ctx.save();
      ctx.globalAlpha=.83*mt(.12,.35,projected.z);
      ctx.strokeStyle='#b65a45';
      ctx.fillStyle='#b65a45';
      ctx.lineWidth=1.3;
      ctx.beginPath();ctx.arc(projected.x,projected.y,halo,0,Math.PI*2);ctx.stroke();
      ctx.beginPath();ctx.arc(projected.x,projected.y,2.6,0,Math.PI*2);ctx.fill();
      ctx.restore();
    }
  }
  function resize(){
    const rect=canvas.getBoundingClientRect();
    width=rect.width;height=rect.height;
    const scale=Math.min(devicePixelRatio||1,2);
    canvas.width=Math.max(1,Math.round(width*scale));
    canvas.height=Math.max(1,Math.round(height*scale));
    ctx.setTransform(scale,0,0,scale,0,0);
    dirty=true;
  }
  function restart(){
    cycle+=1;planet=Hh(cycle);nodes=Zh(planet);
    elapsed=0;accumulated=0;
  }
  function tick(time){
    frame=0;
    if(!alive)return;
    const delta=Math.min(100,Math.max(0,time-lastTime));
    lastTime=time;
    if(!reduced){
      elapsed+=delta;accumulated+=delta;
      const moving=!dragging&&lg(orientation,velocity,delta);
      if(moving||dragging)dirty=true;
      if(!dragging&&!moving&&time>=holdUntil){
        const target=mg(elapsed),ease=1-Math.exp(-delta/450);
        orientation.lon+=Vh(orientation.lon,target.lon)*ease;
        orientation.tilt+=(target.tilt-orientation.tilt)*ease;
        dirty=true;
      }
      while(accumulated>=Xh){planet.step();accumulated-=Xh}
      if(elapsed>=Au+Gh)restart();
      if(time-lastDraw>=34)dirty=true;
    }
    if(dirty&&width&&height){
      gg(ctx,width,height,planet,elapsed,orientation,nodes,theme);
      drawVerifiedNetworkSources(time);
      dirty=false;lastDraw=time;
    }
    frame=requestAnimationFrame(tick);
  }
  function down(e){
    if(dragging||e.isPrimary===false||(e.pointerType==='mouse'&&e.button!==0))return;
    velocity.lon=velocity.tilt=0;
    dragging={id:e.pointerId,x:e.clientX,y:e.clientY,samples:[{...orientation,time:e.timeStamp}]};
    holdUntil=performance.now()+6000;
    canvas.setPointerCapture?.(e.pointerId);
    canvas.style.cursor='grabbing';
  }
  function move(e){
    if(!dragging||dragging.id!==e.pointerId)return;
    const rect=canvas.getBoundingClientRect();
    const factor=3.5/Math.max(200,Math.min(rect.width,rect.height));
    orientation.lon-=(e.clientX-dragging.x)*factor;
    orientation.tilt=ra(orientation.tilt+(e.clientY-dragging.y)*factor,-oa,oa);
    dragging.x=e.clientX;dragging.y=e.clientY;
    dragging.samples.push({...orientation,time:e.timeStamp});
    while(dragging.samples.length>2&&dragging.samples[1].time<e.timeStamp-90)
      dragging.samples.shift();
    dirty=true;
  }
  function end(e){
    if(!dragging||dragging.id!==e.pointerId)return;
    const inertia=e.type==='pointerup'&&!reduced?tg(dragging.samples,e.timeStamp):{lon:0,tilt:0};
    velocity.lon=inertia.lon;velocity.tilt=inertia.tilt;
    dragging=null;holdUntil=performance.now()+6000;
    canvas.style.cursor='grab';
    if(canvas.hasPointerCapture?.(e.pointerId))canvas.releasePointerCapture(e.pointerId);
    dirty=true;
  }
  function key(e){
    if(e.key==='ArrowLeft')orientation.lon-=.14;
    else if(e.key==='ArrowRight')orientation.lon+=.14;
    else if(e.key==='ArrowUp')orientation.tilt=ra(orientation.tilt+.14,-oa,oa);
    else if(e.key==='ArrowDown')orientation.tilt=ra(orientation.tilt-.14,-oa,oa);
    else return;
    e.preventDefault();
    velocity.lon=velocity.tilt=0;holdUntil=performance.now()+6000;dirty=true;
  }
  function reduce(e){
    reduced=e.matches;velocity.lon=velocity.tilt=0;
    Object.assign(orientation,zn(0));
    if(reduced)elapsed=Au;else restart();
    lastTime=performance.now();dirty=true;
  }
  resize();
  const observer=window.ResizeObserver?new ResizeObserver(resize):null;
  observer?.observe(canvas);
  if(!observer)window.addEventListener('resize',resize);
  media.addEventListener?.('change',reduce);
  for(const [name,callback] of [['pointerdown',down],['pointermove',move],['pointerup',end],['pointercancel',end],['lostpointercapture',end],['keydown',key]])
    canvas.addEventListener(name,callback);
  frame=requestAnimationFrame(tick);
  return()=>{
    alive=false;cancelAnimationFrame(frame);observer?.disconnect();
    if(!observer)window.removeEventListener('resize',resize);
    media.removeEventListener?.('change',reduce);
    for(const [name,callback] of [['pointerdown',down],['pointermove',move],['pointerup',end],['pointercancel',end],['lostpointercapture',end],['keydown',key]])
      canvas.removeEventListener(name,callback);
  };
}
const globeCanvas=document.getElementById('zbt-ascii-globe');
if(globeCanvas)mountAsciiGlobe(globeCanvas,{theme:'dark'});

})();
