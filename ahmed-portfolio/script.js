(()=>{
const root=document.documentElement,$=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
addEventListener('load',()=>setTimeout(()=>$('#loader').classList.add('done'),1500));
// glow + cursor
const cur=$('#cursor');let mx=innerWidth/2,my=innerHeight/2,cx=mx,cy=my;
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;root.style.setProperty('--x',mx+'px');root.style.setProperty('--y',my+'px')});
(function follow(){cx+=(mx-cx)*.18;cy+=(my-cy)*.18;cur.style.left=cx+'px';cur.style.top=cy+'px';requestAnimationFrame(follow)})();
$$('a,button').forEach(el=>{el.addEventListener('mouseenter',()=>cur.classList.add('big'));el.addEventListener('mouseleave',()=>cur.classList.remove('big'))});
// embers
const cv=$('#embers'),ctx=cv.getContext('2d');let P=[];
function size(){cv.width=innerWidth;cv.height=innerHeight}size();addEventListener('resize',size);
for(let i=0;i<70;i++)P.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*2+.5,s:Math.random()*.6+.2,g:Math.random()<.5});
(function draw(){ctx.clearRect(0,0,cv.width,cv.height);
 P.forEach(p=>{p.y-=p.s;p.x+=Math.sin(p.y/40)*.3;
  const d=Math.hypot(p.x-mx,p.y-my);if(d<120){p.x+=(p.x-mx)/d*2;p.y+=(p.y-my)/d*2}
  if(p.y<-5){p.y=cv.height+5;p.x=Math.random()*cv.width}
  ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.fillStyle=p.g?'rgba(245,215,122,.8)':'rgba(230,57,70,.8)';ctx.shadowBlur=10;ctx.shadowColor=ctx.fillStyle;ctx.fill()});
 requestAnimationFrame(draw)})();
// card glow + tilt
$$('.proj').forEach(c=>{c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
 c.style.setProperty('--px',x+'px');c.style.setProperty('--py',y+'px');
 c.style.transform=`perspective(700px) rotateY(${(x/r.width-.5)*10}deg) rotateX(${(.5-y/r.height)*10}deg)`});
 c.addEventListener('pointerleave',()=>c.style.transform='')});
// reveal
const rv=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rv.unobserve(e.target)}}),{threshold:.15});
$$('.reveal').forEach(el=>rv.observe(el));
// section colors
const links=$$('nav a');
const so=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const s=e.target;
 root.style.setProperty('--glow',s.dataset.glow);root.style.setProperty('--bg',s.dataset.bg);
 links.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+s.id));
 if(s.id==='skills'){s.classList.add('on');s.querySelectorAll('.ring').forEach(r=>r.querySelector('.fg').style.strokeDashoffset=327-327*r.dataset.v/100)}
 if(s.id==='about')s.querySelectorAll('[data-count]').forEach(count)}),{threshold:.45});
$$('section').forEach(s=>so.observe(s));
function count(el){if(el.dataset.done)return;el.dataset.done=1;const end=+el.dataset.count,t0=performance.now();
 (function t(n){const p=Math.min(1,(n-t0)/1300);el.textContent=Math.round(end*p);if(p<1)requestAnimationFrame(t)})(t0)}
// filters
$$('.filters button').forEach(b=>b.onclick=()=>{$$('.filters button').forEach(x=>x.classList.remove('on'));b.classList.add('on');
 $$('.proj').forEach(p=>p.classList.toggle('hide',b.dataset.f!=='all'&&p.dataset.cat!==b.dataset.f))});
// typing
const words=['مطوّر ويب','Front-End Developer','بحوّل أفكارك لمواقع'],ty=$('#typed');let w=0,i=0,del=false;
(function type(){const wd=words[w];ty.textContent=wd.slice(0,i);
 if(!del&&i<wd.length)i++;else if(del&&i>0)i--;else if(!del){del=true;return setTimeout(type,1500)}else{del=false;w=(w+1)%words.length}
 setTimeout(type,del?40:90)})();
// progress + to top
const bar=$('#progress'),upBtn=$('#toTop');
addEventListener('scroll',()=>{bar.style.width=scrollY/(document.body.scrollHeight-innerHeight)*100+'%';upBtn.classList.toggle('show',scrollY>600)},{passive:true});
upBtn.onclick=()=>scrollTo({top:0});
// menu
$('#menu').onclick=()=>$('#nav').classList.toggle('open');links.forEach(a=>a.onclick=()=>$('#nav').classList.remove('open'));
// form -> whatsapp
$('#form').onsubmit=e=>{e.preventDefault();const msg=`أهلاً أحمد، أنا ${$('#fn').value}\n${$('#fm').value}`;
 open('https://wa.me/201093400570?text='+encodeURIComponent(msg),'_blank')};
// side path that draws as you scroll
const secs=[...$$('section')],fg=$('#railFg'),bgp=$('#railBg'),spark=$('#spark'),dots=$('#dots'),rail=$('#rail');
const L=fg.getTotalLength();fg.style.strokeDasharray=L;fg.style.strokeDashoffset=L;
const names={home:'البداية',about:'عنّي',skills:'المهارات',services:'الخدمات',projects:'المشاريع',why:'ليه أنا',process:'طريقة الشغل',faq:'أسئلة',contact:'تواصل'};
secs.forEach((s,i)=>{const li=document.createElement('li');li.style.top=(i/(secs.length-1)*100)+'%';li.innerHTML=`<a href="#${s.id}" aria-label="${names[s.id]||s.id}"></a><span>${names[s.id]||s.id}</span>`;dots.appendChild(li)});
function railUpdate(){const p=Math.min(1,Math.max(0,scrollY/(document.body.scrollHeight-innerHeight)));
 fg.style.strokeDashoffset=L*(1-p);
 const pt=bgp.getPointAtLength(L*p),H=rail.clientHeight,W=rail.clientWidth;
 spark.style.top=pt.y/1000*H+'px';spark.style.left=pt.x/40*W+'px';
 let cur=0;secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.5)cur=i});
 dots.querySelectorAll('li').forEach((li,i)=>li.classList.toggle('on',i===cur))}
addEventListener('scroll',railUpdate,{passive:true});addEventListener('resize',railUpdate);railUpdate();
$('#year').textContent=new Date().getFullYear();
})();
