(function(){
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var intro=document.getElementById('intro'),body=document.body;
// headline word split
var h=document.getElementById('headline');
h.innerHTML=h.textContent.split(' ').map(function(w,i){return '<span class="w" style="animation-delay:'+(i*0.07)+'s">'+w+'</span>'}).join(' ');
function start(){body.classList.add('go')}
function finish(){intro.classList.add('done');intro.setAttribute('aria-hidden','true');start();try{sessionStorage.setItem('seen','1')}catch(e){}}
var seen=false;try{seen=sessionStorage.getItem('seen')}catch(e){}
if(reduce||seen){intro.classList.add('done');intro.setAttribute('aria-hidden','true');start()}
else{
  var n=intro.querySelector('.intro-name');
  n.innerHTML='NIMAI ROUL'.split('').map(function(c,i){return '<span style="animation-delay:'+(0.2+i*0.09)+'s">'+(c===' '?'&nbsp;':c)+'</span>'}).join('');
  var t=setTimeout(finish,3600);
  document.getElementById('skip').addEventListener('click',function(){clearTimeout(t);finish()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){clearTimeout(t);finish()}});
}
// scroll variable
addEventListener('scroll',function(){document.documentElement.style.setProperty('--sy',scrollY)},{passive:true});
// reveal
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll('.block,.scene-head').forEach(function(el){el.classList.add('rv');io.observe(el)});
// particles
var cv=document.getElementById('bg');
if(!reduce&&cv){
  var cx=cv.getContext('2d'),W,H,P=[],mx=-999,my=-999;
  function size(){W=cv.width=innerWidth;H=cv.height=innerHeight;var n=Math.min(70,Math.round(W*H/22000));P=[];for(var i=0;i<n;i++)P.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.25})}
  size();addEventListener('resize',size);
  addEventListener('pointermove',function(e){mx=e.clientX;my=e.clientY});
  (function loop(){cx.clearRect(0,0,W,H);
    for(var i=0;i<P.length;i++){var p=P[i];p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
      var dx=p.x-mx,dy=p.y-my,d=Math.sqrt(dx*dx+dy*dy);if(d<120){p.x+=dx/d*.8;p.y+=dy/d*.8}
      cx.fillStyle='rgba(79,154,162,.8)';cx.beginPath();cx.arc(p.x,p.y,1.6,0,6.3);cx.fill();
      for(var j=i+1;j<P.length;j++){var q=P[j],ax=p.x-q.x,ay=p.y-q.y,dd=ax*ax+ay*ay;if(dd<14000){cx.strokeStyle='rgba(79,154,162,'+(0.35*(1-dd/14000))+')';cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(q.x,q.y);cx.stroke()}}}
    requestAnimationFrame(loop)})();
}
// projects: only real screenshots; statuses from what is verified
var PR=[
 {id:'nrcx',name:'NR CX Technologies',type:'web',img:'nrcx',url:'https://nrcxtechnologies.netlify.app',badge:'Live website',text:'Customer support and business process company: voice and non-voice support, MIS, QA and WFM/RTM. Positioned as a NR Group company.'},
 {id:'nrnext',name:'NR Next',type:'web',img:'nrnext',url:'https://nrnext.netlify.app',badge:'Live website, early-stage initiative',text:'A future-focused technology and innovation initiative. Its site states it is at an early, exploratory stage.'},
 {id:'findmehub',name:'FindMeHub',type:'web',img:'findmehub',url:'https://findmehub.online',badge:'Live website',text:'Anonymous peer-to-peer text and video chat, listed on its own site as by NR Next.'},
 {id:'vybe',name:'VYBE',type:'phone',img:'vybe',url:'https://vybeonline.netlify.app',badge:'Android app in development',text:'Social application concept with an Android app, a web experience and an admin portal. Screenshot: the app launch screen.',note:'The web link could not be checked from my side. It opens in a new tab.'},
 {id:'nexor',name:'NEXOR',type:'phone',img:'nexor',badge:'Android prototype',text:'Personal assistant prototype exploring voice interaction and AI-assisted mobile workflows. Screenshot: the assistant home screen.'},
 {id:'pennyx',name:'PENNYX',type:'phone',img:'pennyx',badge:'Android app in development',text:'Personal finance and expense-tracking product, shown as an NR Next product. Screenshot: the sign-in screen.'},
 {id:'golocal',name:'GoLocal',type:'phone',img:'golocal',badge:'Android prototype',text:'Local mobility app screen with a map, ride, private bus and local train options for West Bengal. Screenshot: the home screen.'},
 {id:'nrgroup',name:'NR Group HQ',type:'none',url:'https://nrgrouphq.netlify.app',badge:'Status to be confirmed',text:'Group-level site for the NR ventures.',note:'Screenshot pending. I could not load this site to verify it.'}
];
var pk=document.querySelector('.picker'),dv=document.getElementById('device'),inf=document.getElementById('info');
function show(i){
  var p=PR[i];
  [].forEach.call(pk.children,function(b,k){b.setAttribute('aria-selected',k===i)});
  var vis='';
  if(p.type==='phone')vis='<div class="phone"><img src="assets/img/'+p.img+'.jpg" alt="'+p.name+' app screenshot"></div>';
  else if(p.type==='web')vis='<div class="browser"><div class="bar"><i></i><i></i><i></i><span>'+p.url.replace('https://','')+'</span></div><img src="assets/img/'+p.img+'.jpg" alt="'+p.name+' website screenshot"></div>';
  else vis='<div class="empty" style="color:#aab6ca;border-color:#2a3d63">Real screenshot pending</div>';
  dv.innerHTML=vis;
  inf.innerHTML='<span class="badge">'+p.badge+'</span><h3>'+p.name+'</h3><p>'+p.text+'</p>'+(p.url?'<p><a class="btn" href="'+p.url+'" target="_blank" rel="noopener">Visit site</a></p>':'')+(p.note?'<p class="pending">'+p.note+'</p>':'');
}
PR.forEach(function(p,i){var b=document.createElement('button');b.type='button';b.setAttribute('role','tab');b.textContent=p.name;b.addEventListener('click',function(){show(i)});pk.appendChild(b)});
show(0);
var gm=document.getElementById('galmain'),gc=document.getElementById('galcap');
document.querySelectorAll('#gal .thumbs button').forEach(function(b){b.addEventListener('click',function(){gm.src=b.dataset.src;gc.textContent=b.dataset.cap;document.querySelectorAll('#gal .thumbs button').forEach(function(x){x.setAttribute('aria-pressed',x===b)})})});
fetch('/api/cv?status=1').then(function(r){return r.json()}).then(function(d){if(d.exists){document.getElementById('cvbtn').hidden=false;document.getElementById('cvoff').hidden=true}}).catch(function(){});
})();
