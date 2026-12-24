(()=>{
const base=$('field'),top=$('traces'),art=$('art'),motion=$('motion');
const ctx=base.getContext('2d'),fx=top.getContext('2d');
const {sin,cos,PI,pow}=Math,tau=2*PI;
let W,H,dpr,S,X,Y,seed,particles=[],frame,visible=true,active=!matchMedia('(prefers-reduced-motion: reduce)').matches;
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
function noise(){return rand()+rand()+rand()-1.5}
function point(t,a,j){
 const u=a+t+.53*sin(2*t+a*.6)+.17*sin(3*t-1);
 const r=.73+.12*sin(2*t-.6)+(.292+.065*sin(3*t+1.6)+j)*cos(u)+.017*sin(3*u+2*t);
 const z=(.33+j)*sin(u)+.235*sin(2*t+.3)+.015*sin(3*u+t);
 const x=r*cos(t),y=r*sin(t);
 const v=.72*y+.694*z;
 const depth=(z*.72-y*.694);
 const scale=S*(1+depth*.1);
 return [X+(.71*x+.704*v)*scale,Y+(-.704*x+.71*v)*scale,depth]
}
function draw(){
 seed=41;particles=[];
 W=art.clientWidth;H=art.clientHeight;dpr=Math.min(2,window.devicePixelRatio||1);
 for(const c of [base,top]){c.width=W*dpr;c.height=H*dpr;c.getContext('2d').scale(dpr,dpr)}
 let mobile=W<=760;
 X=W*(mobile?.59:.739);Y=H*(mobile?.55:.505);S=mobile?W*.474:Math.min(W*.274,H*.408);
 ctx.globalCompositeOperation='lighter';
 for(let i=0;i<1300;i++){
 const x=rand()*W,y=rand()*H;
 ctx.fillStyle='rgba(134,206,255,'+rand()*.41+')';const size=rand()**3*1.35+.25;ctx.fillRect(x,y,size,size)
 }
 // Long streamlines through the wake.
 for(let i=0;i<154;i++){
 let k=noise(),b=noise();
 ctx.beginPath();ctx.moveTo(X-S*3,Y+S*(.48+k*.27));
 ctx.bezierCurveTo(X-S*1.5,Y+S*(1.15+k*.3),X-S*.22,Y+S*(.59+b*.19),X+S*(.22+b*.11),Y+S*(.03+k*.11));
 ctx.bezierCurveTo(X+S*.88,Y-S*(.77+b*.23), X+S*1.06,Y-S*(.62+k*.2),X+S*2,Y-S*(.59+k*.26));
 ctx.lineWidth=.25+rand()*.48;ctx.strokeStyle='rgba(20,133,250,'+(.012+rand()*.145)+')';ctx.stroke()
 }
 const colors=['9,81,224','11,134,253','17,174,255','62,224,255','157,249,255'];
 function stream(a,j,col,bold){
 const start=tau*rand(), length=bold?1.3+rand()*2.9:.57+rand()*1.93;
 const count=Math.floor(length*100);
 const first=point(start,a,j),last=point(start+length,a,j);
 let g=ctx.createLinearGradient(first[0],first[1],last[0],last[1]);
 const op=(bold?.3+rand()*.64:.14+rand()*.43)*(.76+first[2]*.27);
 g.addColorStop(0,'rgba('+col+',0)');g.addColorStop(.52,'rgba('+col+','+op+')');g.addColorStop(1,'rgba('+col+',0)');
 ctx.beginPath();ctx.moveTo(first[0],first[1]);
 for(let k=1;k<=count;k++){const p=point(start+length*k/count,a,j);ctx.lineTo(p[0],p[1])}
 ctx.lineWidth=(bold?.67+rand()*.84:.39+rand()*.56)*Math.max(.7,S/400);ctx.strokeStyle=g;ctx.stroke()
 }
 for(let i=0;i<1540;i++){
 let a=rand()*tau,j=noise()*.12;
 stream(a,j,colors[Math.floor(rand()*3)],i%28===0)
 }
 for(let m=0;m<11;m++){
 const a=m*tau/14+.64,c=colors[[4,2,1,3,2,4,0,1,3,1,0,3,2,1][m]];
 for(let i=0;i<96;i++)stream(a+noise()*.075,noise()*.015,c,i%15===0)
 }
 for(let i=0;i<30500;i++){
 const a=rand()*tau,t=rand()*tau,j=noise()*(rand()**3*.62+.028);
 const [x,y,z]=point(t,a,j);
 let size=(.26+rand()**4*1.55)*(1+.44*z)*Math.max(.65,S/375);
 ctx.fillStyle='rgba('+colors[i%5]+','+(.1+rand()*.77)+')';ctx.fillRect(x,y,size,size);
 if(i%34===0)particles.push({a,t,j,w:.032+.16*rand(),size:.45+rand()**4*1.4})
 }
 const glow=document.createElement('canvas');glow.width=base.width/6;glow.height=base.height/6;
 const g=glow.getContext('2d');g.drawImage(base,0,0,glow.width,glow.height);
 ctx.save();ctx.globalAlpha=.48;ctx.filter='blur(8px)';ctx.drawImage(glow,0,0,W,H);ctx.globalAlpha=.42;ctx.filter='blur(32px)';ctx.drawImage(glow,0,0,W,H);ctx.restore();
}
let prev=0;
function animate(now){
 frame=0;if(!active||!visible||document.hidden)return;
 if(now-prev>32){
 let dt=Math.min(.06,(now-prev)/1000);prev=now;fx.clearRect(0,0,W,H);
 fx.globalCompositeOperation='lighter';
 for(let k=0;k<particles.length;k++){
 const p=particles[k];p.t+=dt*p.w;
 const [x,y,z]=point(p.t,p.a,p.j),s=p.size*(.94+.34*z);
 fx.fillStyle=k%3?'#3ac5ffbb':'#dcffff';fx.fillRect(x,y,s,s);
 if(k%11===0){const q=point(p.t-.044,p.a,p.j);fx.beginPath();fx.moveTo(q[0],q[1]);fx.lineTo(x,y);fx.strokeStyle='#7edfff75';fx.lineWidth=.62;fx.stroke()}
 }
 }
 frame=requestAnimationFrame(animate)
}
function state(){
 cancelAnimationFrame(frame);frame=requestAnimationFrame(animate);
 motion.setAttribute('aria-label',active?'Pause animation':'Play animation');
 motion.innerHTML='<svg viewBox="0 0 16 16" width="15" height="15" fill="currentColor"><path d="'+(active?'M3 2h3v12H3zM10 2h3v12h-3z':'M4 1 15 8 4 15z')+'"/></svg>';
}
motion.onclick=()=>{active=!active;state()};
new IntersectionObserver(([e])=>{visible=e.isIntersecting;state()}).observe(art);
document.addEventListener('visibilitychange',state);
let timer;new ResizeObserver(()=>{if(W!==art.clientWidth||H!==art.clientHeight){clearTimeout(timer);timer=setTimeout(draw,120)}}).observe(art);
draw();state()
})();
