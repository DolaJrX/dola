
const $=s=>document.getElementById(s);
const el=(tag,c,t)=>{const n=document.createElement(tag);n.className=c;n.textContent=t;return n};
const urlOK=u=>{try{return new URL(u).protocol==='https:'}catch{return false}};
function thumb(kind){
 let s='<svg class="thumbnail" viewBox="0 0 320 158" fill="none" aria-hidden="true">';
 for(let i=0;i<42;i++){
 let y=i*3.1+15;
 if(kind==='flow')s+='<path d="M-5 '+y+' C105 '+(y+70)+' 183 '+(-95+i*7)+' 330 '+(y+16)+'" stroke="hsl('+(181+i*1.3)+' 88% 70%)" stroke-width=".92"/>';
 if(kind==='bars')s+='<rect x="'+(14+7*i)+'" y="'+(139-100*Math.pow(Math.sin(i*.112-1),4)-18*Math.cos(i*1.1))+'" width="4" height="142" fill="hsl('+(238-i*1.4)+' 85% 70%)"/>';
 }
 if(kind==='signal')for(let j=0;j<20;j++){
 let path='';for(let i=0;i<=160;i++){let y=(i<43?111:i<98?37:i<130?89:57)+11*Math.sin(i*1.6+j)*Math.cos(i*3.78+j*.4)+j-10;path+=(i?'L':'M')+2*i+' '+y.toFixed(1)}
 s+='<path stroke="hsl('+(179+j*3)+' 90% 70%)" opacity=".7" d="'+path+'"/>'}
 return s+'</svg>';
}

function fitHeading(){
 const title=$('name');
 title.style.fontSize='';
 const ctx=document.createElement('canvas').getContext('2d'),css=getComputedStyle(title);
 const size=parseFloat(css.fontSize);
 ctx.font=css.fontWeight+' '+size+'px '+css.fontFamily;
 const width=Math.max(...(title.textContent+'.').split('\n').map(s=>ctx.measureText(s).width+parseFloat(css.letterSpacing)*s.length));
 if(width>title.clientWidth*.99)title.style.fontSize=Math.max(32,size*title.clientWidth*.99/width)+'px';
}


function renderPage(data){
 const brand=data.name.replace(/\s+/g,' ').trim();
 $('credit').textContent='© '+new Date().getFullYear()+' '+brand;
 for(const id of ['name','eyebrow','lead','place','workTitle','bio','contactTitle']){
  if($(id))$(id).textContent=data[id];
 }
 if($('name')){
  document.title=brand+' | '+data.eyebrow;
  document.querySelector('meta[name=description]').content=data.lead;
  $('name').classList.toggle('end',/[.!?]$/.test(data.name.trim()));
  fitHeading();window.addEventListener('resize',fitHeading);
  if(['#about','#contact'].includes(location.hash))location.replace('about.html'+location.hash);
 }
 if($('clock')){
  $('place').parentNode.hidden=!data.place;
  $('clock').hidden=true;
  if(data.zone)try{
   const fmt=new Intl.DateTimeFormat('en-GB',{timeZone:data.zone,timeStyle:'medium'});
   const tick=()=>$('clock').textContent=fmt.format(new Date());
   tick();setInterval(tick,1000);$('clock').hidden=false
  }catch{}
 }
 if($('list')){

 data.projects.slice(0,3).forEach((p,i)=>{
 const b=el('button','project',''),body=el('div','',''),detail=el('div','detail','');
 b.innerHTML=thumb(p.art);body.append(el('span','tag',p.category),el('h3','',p.title),el('p','',p.summary));
 const plus=el('span','plus','+');plus.setAttribute('aria-hidden','true');b.append(body,plus);
 detail.hidden=true;detail.id='detail'+i;detail.append(el('p','',p.detail));
 if(urlOK(p.url)){const a=el('a','','View project');a.href=p.url;a.target='_blank';a.rel='noopener noreferrer';detail.append(a)}
 b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls',detail.id);
 b.onclick=()=>{detail.hidden=!detail.hidden;b.setAttribute('aria-expanded',String(!detail.hidden))};
 $('list').append(b,detail);
 });

 }
 if($('links')){

 for(const [name,url] of [['Email',data.email],['LinkedIn',data.linkedin],['GitHub',data.github]]){
 if(name==='Email'?!/^[^\s?@]+@[^\s?@]+\.[^\s?@]+$/.test(url):!urlOK(url))continue;
 const a=el('a','pill'+($('links').children.length?'':' primary'),name);
 a.href=name==='Email'?'mailto:'+url:url;if(name!=='Email'){a.target='_blank';a.rel='noopener noreferrer'}$('links').append(a);
 }

  $('contact').hidden=!$('links').children.length;
 }
 const subject=$('subject');
 if(subject){
  const entries=data.projects.filter(p=>p.field===subject.dataset.field);
  if(!entries.length)subject.append(el('p','lead','Projects coming soon.'));
  entries.forEach(p=>{
   const article=document.createElement('article'),body=document.createElement('div');
   article.innerHTML=thumb(p.art);
   body.append(el('span','tag',p.category),el('h2','',p.title),el('p','',p.detail||p.summary));
   if(urlOK(p.url))body.append(externalLink('View project',p.url));
   article.append(body);subject.append(article);
  })
 }
 if($('studies')&&data.research.length){
  $('studies').replaceChildren();
  data.research.forEach(p=>{
   const article=document.createElement('article');
   article.append(el('h2','',p.title),el('p','lead',p.summary));
   if(urlOK(p.url))article.append(externalLink('Read more',p.url));
   $('studies').append(article)
  })
 }
}
function externalLink(label,url){
 const a=el('a','pill',label);
 a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a
}
renderPage(portfolio);
