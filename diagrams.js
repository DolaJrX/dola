// Original illustrations for the three fields.
function diagram(canvas) {
 const ctx=canvas.getContext('2d');
 const {sin,cos,exp,PI}=Math,tau=2*PI;
 const W=canvas.clientWidth,H=canvas.clientHeight,scale=Math.min(W/450,H/260);
 const dpr=Math.min(window.devicePixelRatio || 1,2);
 canvas.width=W*dpr; canvas.height=H*dpr;
 ctx.scale(dpr,dpr); ctx.translate(W/2,H/2); ctx.scale(scale,scale);
 let seed=15;
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 function line(n,point,color,width=1){
  ctx.beginPath();
  for(let i=0;i<=n;i++){const [x,y]=point(i/n);if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y)}
  ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()
 }
 function dot(x,y,r,alpha=1){
  ctx.fillStyle='rgba(158,240,255,'+alpha+')';ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fill();
 }
 for(let i=0;i<600;i++)dot(random()*680-340,random()*340-170,random()*.86,random()*.56);
 ctx.globalCompositeOperation='lighter';
 if(canvas.dataset.art==='aero'){
  ctx.rotate(-.08);
  for(let i=-25;i<=25;i++){
   const k=i+.5,q=Math.abs(k),s=Math.sign(k);
   function point(t){
    const x=t*690-345, g=exp(-(((x+44)/108)**2));
    return [x,k*5.7+g*(s*26*exp(-q/10)-15)+sin(x/62+q*.16)*q*.52]
   }
   line(160,point,'hsla('+(s>0?218:191)+',98%,63%,'+(.13+.68*exp(-q/12))+')',.85);
   for(let j=0;j<13;j++){const [x,y]=point(random());dot(x,y,random()*1.25,random()*.7)}
  }
  ctx.beginPath();ctx.moveTo(-113,-4);ctx.bezierCurveTo(-104,-49,5,-25,137,0);
  ctx.bezierCurveTo(8,-13,-116,39,-113,-4);
  ctx.shadowBlur=14;ctx.shadowColor='#258aff';ctx.strokeStyle='#a2f6ff';ctx.lineWidth=1.6;ctx.stroke()
 }else if(canvas.dataset.art==='math'){
  // A torus knot projected into the plane.
  for(let j=0;j<55;j++){
   const a=tau*j/55;
   function knot(t){
    const u=t*tau,r=86+35*cos(3*u)+15*cos(a+5*u);
    const x=r*cos(2*u),y=r*sin(2*u),z=45*sin(3*u)+15*sin(a+5*u);
    return [x*1.08,.72*y+.68*z]
   }
   line(420,knot,'hsla('+(205+20*sin(a))+',100%,60%,'+(j%8===0?.73:.21)+')',j%8===0?1.3:.85);
   for(let k=0;k<40;k++){const [x,y]=knot(random());dot(x+random()*5,y+random()*5,random()*.78,random()*.66)}
  }
 }else{
  const columns=[4,7,9,7,4].map((n,i)=>Array.from({length:n},(_,j)=>[(i-2)*71,(j-(n-1)/2)*26]));
  columns.slice(1).forEach((col,i)=>col.forEach(([x,y])=>columns[i].forEach(([x0,y0])=>{
   const high=random()>.9;
   line(1,t=>[x0+(x-x0)*t,y0+(y-y0)*t],high?'#47dbffbf':'#2877e66b',high?1.2:.78)
  })));
  for(const col of columns)for(const [x,y] of col){
   ctx.shadowBlur=14;ctx.shadowColor='#09acff';dot(x,y,7,.14);dot(x,y,3.2,.9);dot(x,y,1.6);
  }
 }
}
document.querySelectorAll('.diagram').forEach(canvas=>{
 diagram(canvas);
 if('ResizeObserver' in window)new ResizeObserver(()=>diagram(canvas)).observe(canvas)
});
