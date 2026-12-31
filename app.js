const $=s=>document.querySelector(s), el=(t,h,p)=>{const e=document.createElement(t);e.innerHTML=h;p.append(e);return e};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// Чтобы поставить фото зала: PHOTO.vip='photos/vip.jpg'
const PHOTO={};
const PCS=[['Standart','Intel Core i3-12100F','NVIDIA GeForce RTX 3060','16 GB','Samsung Odyssey G40B','#35d6ff'],['VIP','Intel Core i5-12400F','NVIDIA GeForce RTX 3080','16 GB','Acer Nitro XV275K, 27″, 144 Гц','#9b6bff'],['Super VIP','Intel Core i5-12400F','NVIDIA GeForce RTX 4070 Ti','32 GB','ASUS ROG Strix XG27AQM, 4K','#ff4fa3']];
const Z=[['Standart / Standart+','st','40','#35d6ff',['40 мест','RTX 3060','16 GB'],'Просторные общие залы для игры с друзьями.'],['VIP','vip','VIP','#9b6bff',['2 зала','Шумоизоляция','Кулер','Диван'],'Отдельная комната для своей команды.'],['Super VIP','svip','4070','#ff4fa3',['2 зала','Свой кондиционер','Зарядка','Вода','Диван'],'Максимум мощности и комфорта.'],['PS5, зал 1','tv','PS5','#3b82ff',['Samsung 65″','4K','60 Гц'],'Диван, большой экран и PlayStation 5.'],['PS5, зал 2','tv','PS5','#22e0a1',['Samsung 65″','4K','60 Гц'],'Второй отдельный зал с PlayStation 5.'],['Кинозал','cin','4K','#ffb454',['Sony VPL-XW5000ES','MK Sound M40T','Elite Screens','4 реклайнера'],'Большой экран, своя атмосфера.'],['Lounge','lou','25','#ff6b5a',['До 25 человек','Проектор','Экран','PS5'],'Пространство для ваших событий.']];
const zone=(z,b)=>{const card=$('#stage');card.classList.remove('swap');card.offsetWidth;card.classList.add('swap');[...$('#ztabs').children].forEach(x=>x.classList.toggle('on',x==b));const s=$('#stage'),d=s.querySelector('div');s.style.setProperty('--c',z[3]);s.style.backgroundImage=PHOTO[z[1]]?`url(${PHOTO[z[1]]})`:'';d.style.animation='none';d.offsetWidth;d.style.animation='';$('#zbig').textContent=z[2];$('#zname').textContent=z[0];$('#ztext').textContent=z[5];$('#chips').innerHTML=z[4].map(t=>`<span>${t}</span>`).join('')};
Z.forEach(z=>{const b=el('button',z[0],$('#ztabs'));b.onclick=()=>zone(z,b)});zone(Z[0],$('#ztabs').firstChild);
$('#stage').onpointermove=e=>{if(calm||e.pointerType!='mouse')return;const s=$('#stage'),r=s.getBoundingClientRect();s.style.transform=`perspective(1200px) rotateY(${(e.clientX-r.left)/r.width*5-2.5}deg) rotateX(${2.5-(e.clientY-r.top)/r.height*5}deg)`};$('#stage').onpointerleave=()=>$('#stage').style.transform='';
const label=()=>$('#plabel').textContent=[...document.querySelectorAll('#price .seg .on')].map(b=>b.textContent).join(', ');
document.querySelectorAll('#price .seg button').forEach(b=>b.onclick=()=>{[...b.parentNode.children].forEach(x=>x.classList.toggle('on',x==b));label()});label();
[['Час за 1 ₽','С 16:00 до 17:00 в Standart и Standart+.'],['3 часа за 100 ₽','При первом посещении, в основной зал.'],['5 часов в подарок','Имениннику. Нужен паспорт или свидетельство о рождении.'],['Бонус за пополнение','500 → +150, 700 → +250, 1000 → +450, 1500 → +750, 3000 → +1500 ₽.'],['«Волна», −10%','Постоянная скидка по программе лояльности.'],['Часы за отзыв','1 час за отзыв, 2 часа за отзыв с фото.'],['Такси на баланс','Вернём стоимость поездки по условиям акции.']].forEach(a=>el('div',`<h3>${a[0]}</h3><p>${a[1]}</p>`,$('#promos')));
let seat;for(let i=1;i<=10;i++){const b=el('button',i,$('#seats'));b.type='button';b.onclick=()=>{seat=i;[...$('#seats').children].forEach(x=>x.classList.toggle('on',x==b))}}
el('p','Схема мест условная.',$('#seats')).className='note';
$('#book').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),r=$('#result');r.hidden=false;r.textContent=`Тестовое подтверждение: ${f.get('h')}, ${f.get('d').split('-').reverse().join('.')} в ${f.get('t')}, часов: ${f.get('n')}, место: ${seat||'любое'}. Стоимость: уточнить.`};
// кольцо акций
const ring=$('#promos'),cards=[...ring.children];let ang=0,speed=.12,px=null,see=0;
function spin(t){requestAnimationFrame(spin);if(!see)return;if(px===null&&!calm)ang+=speed;const w=cards[0].offsetWidth,R=w*1.2,step=360/cards.length;
cards.forEach((c,i)=>{const a=ang+i*step,k=Math.cos(a*Math.PI/180);c.style.transform=`translateZ(${-R}px) rotateY(${a}deg) translateZ(${R}px) translateY(${calm?0:Math.sin(t/700+i*1.7)*12}px)`;c.style.opacity=.35+.65*Math.max(0,k);c.style.zIndex=Math.round(k*100)+100})}
new IntersectionObserver(e=>see=e[0].isIntersecting).observe(ring);requestAnimationFrame(spin);
ring.onpointerdown=e=>{px=e.clientX;ring.setPointerCapture(e.pointerId)};ring.onpointermove=e=>{if(px!==null){ang+=(e.clientX-px)*.3;px=e.clientX}};ring.onpointerup=ring.onpointercancel=()=>px=null;
ring.onpointerenter=e=>{if(e.pointerType=='mouse')speed=.03};ring.onpointerleave=()=>speed=.12;
// скользящий индикатор меню
const pill=()=>{const x=$('nav a.active');if(x){$('#pill').style.left=x.offsetLeft+'px';$('#pill').style.width=x.offsetWidth+'px'}};
new MutationObserver(pill).observe($('nav'),{subtree:true,attributeFilter:['class']});addEventListener('resize',pill);document.fonts.ready.then(pill);pill();
// появление и меню
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);setTimeout(()=>e.target.classList.remove('rv','in'),1200)}}),{threshold:.08});
document.querySelectorAll('section h2,section:not(.hero)>p,#lab,#stage,.seg:not(#names),.ring,.past,#book,.rv').forEach(e=>{e.classList.add('rv');io.observe(e)});
const spy=new IntersectionObserver(es=>es.forEach(e=>{const l=$(`nav a[href="#${e.target.id}"]`);if(e.isIntersecting&&l)document.querySelectorAll('nav a').forEach(x=>x.classList.toggle('active',x==l))}),{rootMargin:'-45% 0px -50%'});
document.querySelectorAll('section').forEach(s=>spy.observe(s));
// 3D
// переход 420 мс: всегда стартует с текущей прозрачности, поэтому быстрые нажатия не накладываются
function mix(u,target,now){if(u.a===undefined){u.to=target;u.from=target;u.t0=0;return target}
if(u.to!==target){u.from=u.a;u.to=target;u.t0=now}
const k=calm?1:Math.min(1,(now-u.t0)/420),e=target?1-(1-k)**2:k*k;return u.from+(u.to-u.from)*e}
let view=0,sx=0,T,scene,cam,ren,pcs=[],cur=null,apart=false,sel=null,spread=0,onscreen=false,yaw=0,zoomK=1,clock=0;
const load=()=>load.p||(load.p=new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';s.onload=ok;s.onerror=no;document.head.append(s)}));
function build(p,i){const pc=new T.Group(),parts=[],fans=[],col=p[5];
const std=(c,o)=>new T.MeshStandardMaterial(Object.assign({color:c,metalness:.75,roughness:.3},o));
const led=c=>new T.MeshBasicMaterial({color:c||col});
const add=(g,geo,m,x=0,y=0,z=0)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);g.add(o);return o};
const box=(g,w,h,d,m,x,y,z)=>{const s=new T.Shape(),r=Math.min(w,h)*.12,a=w/2,b=h/2;s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.quadraticCurveTo(a,-b,a,-b+r);s.lineTo(a,b-r);s.quadraticCurveTo(a,b,a-r,b);s.lineTo(-a+r,b);s.quadraticCurveTo(-a,b,-a,b-r);s.lineTo(-a,-b+r);s.quadraticCurveTo(-a,-b,-a+r,-b);const e=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:.015,bevelThickness:.015,bevelSegments:2});e.translate(0,0,-d/2);return add(g,e,m,x,y,z)};
const fan=(g,r,x,y,z,flat)=>{const f=new T.Group(),rot=new T.Group();f.position.set(x,y,z);add(f,new T.TorusGeometry(r,r*.07,10,40),led());add(f,new T.TorusGeometry(r*1.13,r*.06,8,40),std('#15151a'));
const s=new T.Shape();s.moveTo(0,0);s.quadraticCurveTo(r*.3,r*.5,r*.82,r*.34);s.quadraticCurveTo(r*.95,0,r*.7,-r*.12);s.quadraticCurveTo(r*.35,0,0,0);const geo=new T.ShapeGeometry(s);
for(let k=0;k<9;k++){const h=new T.Group();h.rotation.z=k*Math.PI*2/9;add(h,geo,std('#8a8fa8',{side:2,transparent:true,opacity:.85,emissive:col,emissiveIntensity:.25})).rotation.x=.35;rot.add(h)}
add(rot,new T.CylinderGeometry(r*.22,r*.22,.1,24),std('#222')).rotation.x=Math.PI/2;f.add(rot);fans.push(rot);if(flat)f.rotation.x=Math.PI/2;g.add(f);return f};
const part=(name,info,home,out,draw)=>{const g=new T.Group();draw(g);g.userData={name,info,home:new T.Vector3(...home),out:new T.Vector3(...out),pc};g.position.copy(g.userData.home);pc.add(g);parts.push(g)};
const dark=std('#1b1b22'),steel=std('#b9bcc8');
part('Корпус','Защищает детали и направляет поток воздуха.',[0,0,0],[0,0,-3],g=>{box(g,4.4,4.6,.1,dark,0,0,-1.05);[2.3,-2.3].forEach(y=>box(g,4.6,.18,2.3,dark,0,y,0));[-2.25,2.25].forEach(x=>[-1.05,1.05].forEach(z=>box(g,.1,4.5,.1,steel,x,0,z)));[2.19,-2.19].forEach(y=>box(g,4.2,.03,.03,led(),0,y,1.13));[-1.5,1.5].forEach(x=>box(g,.6,.18,1.8,std('#111'),x,-2.48,0))});
part('Стеклянная панель','Закрытый корпус со стеклом: детали и подсветку видно.',[0,0,1.1],[-3.8,0,1.5],g=>{add(g,new T.BoxGeometry(4.45,4.45,.03),std('#9fb6ff',{transparent:true,opacity:.09,metalness:1,roughness:.05}))});
part('Вентиляторы корпуса','Прогоняют воздух через корпус.',[2.05,0,0],[3.9,0,0],g=>[1.35,0,-1.35].forEach(y=>fan(g,.55,0,y,0).rotation.y=-Math.PI/2));
part('Материнская плата','Связывает все комплектующие между собой.',[-.35,.35,-.9],[0,0,-1.3],g=>{box(g,2.9,3.2,.08,std('#10231f'));for(let k=0;k<14;k++)box(g,.04,.5+k%4*.3,.02,std('#2f8f7a'),-1.2+k*.18,-.9+k%3*.25,.06);box(g,.45,1.3,.25,steel,-1.15,.8,.15);box(g,.9,.45,.18,dark,.6,-1.1,.12)});
part(p[1],'Процессор выполняет расчёты игры и системы.',[-.55,.95,-.78],[-2.6,1.9,.9],g=>{box(g,.72,.72,.05,std('#1f5c45'));box(g,.56,.56,.09,steel,0,0,.06);box(g,.3,.3,.01,std('#d8b45a'),0,0,.12)});
part('Охлаждение процессора','Радиатор и вентилятор отводят тепло от процессора.',[-.55,.95,-.35],[-.4,3.2,1.6],g=>{for(let k=0;k<14;k++)box(g,.95,.025,.55,steel,0,-.46+k*.071,0);[-.3,0,.3].forEach(x=>add(g,new T.CylinderGeometry(.04,.04,1.15,10),std('#c97b45'),x,0,0));fan(g,.43,0,0,.36)});
part('Оперативная память '+p[3],'Хранит данные, к которым игре нужен быстрый доступ.',[.55,.95,-.62],[2.4,2,.9],g=>[-.04,.24].forEach(x=>{box(g,.12,1.45,.36,dark,x);box(g,.13,1.35,.08,led(),x,0,.23)}));
part(p[2],'Видеокарта формирует изображение и во многом определяет FPS.',[-.25,-.55,-.15],[.1,-.3,2.9],g=>{box(g,3.1,.34,1.15,std('#23232c'));box(g,3.1,.05,1.17,steel,0,.22,0);box(g,2.8,.07,.03,led(),0,.02,.6);[-1,0,1].forEach(x=>fan(g,.4,x,-.2,0,1))});
part('Накопитель','Хранит систему и игры.',[.35,-.25,-.8],[3,-.9,1],g=>{box(g,1.1,.3,.06,dark);box(g,.3,.22,.03,steel,-.2,0,.05);box(g,.25,.22,.03,steel,.2,0,.05)});
part('Блок питания','Подаёт электричество всем комплектующим.',[-1,-1.75,-.2],[-2,-3,1],g=>{box(g,1.9,.85,1.5,dark);fan(g,.32,0,0,.78);box(g,.5,.08,.02,led(),.6,.3,.79)});
const lamp=new T.PointLight(col,1.6,8);lamp.position.set(0,0,.3);scene.add(lamp);
const ring=add(pc,new T.RingGeometry(2.6,2.75,64),new T.MeshBasicMaterial({color:col,transparent:true,opacity:.6,side:2}),0,-2.75,0);ring.rotation.x=-Math.PI/2;
pc.userData={i,parts,fans,ring,lamp};scene.add(pc);return pc}
const fade=(o,k)=>o.traverse(m=>{if(m.material){const u=m.material.userData;if(u.o==null){u.o=m.material.opacity;u.t=m.material.transparent}m.material.transparent=u.t||k<1;m.material.opacity=u.o*k}});
function ui(){const on=cur!=null;$('aside').hidden=!on;[...$('#names').children].forEach((b,i)=>b.classList.toggle('on',i===cur));pcs.forEach((pc,i)=>{pc.visible=!on||i===cur;pc.userData.parts.forEach(q=>fade(q,sel&&q!=sel?.15:1))});if(!on)return;const p=PCS[cur];
$('#vt').textContent=sel?sel.userData.name:p[0];$('#vp').textContent=sel?sel.userData.info:apart?'Выберите деталь.':`${p[2]}, ${p[1]}, ${p[3]}. Монитор: ${p[4]}. Нажмите на компьютер ещё раз.`;
$('#parts').innerHTML='';if(apart)pcs[cur].userData.parts.forEach(q=>{const b=el('button',q.userData.name,$('#parts'));b.className='btn'+(q===sel?' on':'');b.onclick=()=>{sel=q;ui()}})}
function focus(i){if(cur!==i){cur=i;apart=false;sel=null;yaw=-.5;zoomK=1}else apart=true;ui()}
$('#assemble').onclick=()=>{apart=false;sel=null;ui()};$('#close').onclick=()=>{cur=null;apart=false;sel=null;ui()};
const look={x:0,y:0,z:0},eye={x:0,y:3,z:30};
function tick(){requestAnimationFrame(tick);if(!onscreen)return;const h=$('#scene'),w=h.clientWidth,H=h.clientHeight;if(h.firstChild.width!=Math.floor(w*ren.getPixelRatio())){ren.setSize(w,H);cam.aspect=w/H;cam.updateProjectionMatrix()}
if(!calm)clock+=.016;spread+=((apart?1:0)-spread)*.055;const tall=cam.aspect<1,shown=cur===null?view:cur,now=performance.now();
[...$('#names').children].forEach((b,i)=>b.classList.toggle('on',cur===null?tall&&i===view:i===cur));pcs.forEach((pc,i)=>{const on=cur===i,a=i-1;const x=on?0:tall?(i-view)*9:a*5.6,y=on?0:tall?0:Math.sin(clock*1.4+i*2)*.15,z=on?0:tall?0:-Math.abs(a)*1.8;if(tall){const u=pc.userData,v=mix(u,i===shown?1:0,now);
if(v!==u.a||v<1){u.a=v;fade(pc,v);if(sel&&on)u.parts.forEach(q=>fade(q,q===sel?v:v*.15))}
const out=1-u.a,side=i<shown?-1:1;pc.visible=u.a>.01;pc.position.set(side*out*.9,-out*.2,-out*1.2);pc.scale.setScalar(1-out*.07)}else{pc.scale.setScalar(1);pc.userData.a=undefined;
pc.position.x+=(x-pc.position.x)*.07;pc.position.y+=(y-pc.position.y)*.07;pc.position.z+=(z-pc.position.z)*.07}
pc.rotation.y+=((on?yaw:-.45-(tall?0:a*.25)+Math.sin(clock*.6+i)*.35)-pc.rotation.y)*.08;pc.userData.ring.scale.setScalar(1+Math.sin(clock*2+i)*.04);pc.userData.ring.visible=!(on&&apart);
pc.userData.s=(pc.userData.s||0)+((on&&apart?1:0)-(pc.userData.s||0))*.08;pc.userData.fans.forEach(f=>{if(!calm)f.rotation.z-=.22});pc.userData.parts.forEach(q=>q.position.lerpVectors(q.userData.home,q.userData.out,pc.userData.s))});
const k=Math.max(1,1.25/cam.aspect);let t={x:0,y:0,z:0},d=cur==null?(tall?11/Math.min(1,cam.aspect*1.15):17*Math.max(1,1.7/cam.aspect)):(apart?16:10.5)*k*zoomK;
if(sel){pcs[cur].updateMatrixWorld();t=sel.getWorldPosition(new T.Vector3());d=6.5*k*zoomK}
for(const n of 'xyz')look[n]+=(t[n]-look[n])*.07;eye.x+=(look.x-eye.x)*.07;eye.y+=(look.y+(cur==null?1.5:1)-eye.y)*.07;eye.z+=(look.z+d-eye.z)*.05;
cam.position.set(eye.x,eye.y,eye.z);cam.lookAt(look.x,look.y,look.z);pcs.forEach(pc=>{const u=pc.userData,v=u.a===undefined?(pc.visible?1:0):u.a;u.lamp.position.copy(pc.position);u.lamp.position.z+=.3;u.lamp.intensity=1.6*v+(u.a===undefined?0:Math.sin(Math.PI*v)*1.2)});
ren.render(scene,cam)}
function control(){const c=ren.domElement,pts=new Map;let moved=0,gap=0;const zoom=d=>zoomK=Math.min(1.6,Math.max(.6,zoomK+d));
c.style.touchAction='pan-y';
c.onpointerdown=e=>{sx=e.clientX;c.setPointerCapture(e.pointerId);pts.set(e.pointerId,e);if(pts.size==1)moved=0};
c.onpointermove=e=>{const o=pts.get(e.pointerId);if(!o)return;pts.set(e.pointerId,e);if(pts.size>1){const[a,b]=[...pts.values()],n=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);if(gap)zoom((gap-n)*.004);gap=n;moved=99;return}const dx=e.clientX-o.clientX;moved+=Math.abs(dx)+Math.abs(e.clientY-o.clientY);yaw+=dx*.008};
c.onpointerup=c.onpointercancel=e=>{pts.delete(e.pointerId);gap=0;if(e.type!='pointerup')return;if(moved>8){if(cur===null&&cam.aspect<1&&Math.abs(e.clientX-sx)>40)view=Math.max(0,Math.min(2,view+(e.clientX<sx?1:-1)));return}const b=c.getBoundingClientRect(),ray=new T.Raycaster;ray.setFromCamera({x:(e.clientX-b.left)/b.width*2-1,y:1-(e.clientY-b.top)/b.height*2},cam);
const hit=ray.intersectObjects(pcs.filter(p=>p.visible&&!(p.userData.a<.5)),true).find(h=>h.object.parent&&!(h.object.material.opacity<.12));if(!hit)return;let o=hit.object;while(o.parent&&!o.userData.parts&&!o.userData.pc)o=o.parent;const pc=o.userData.pc||o;
if(!apart)focus(pc.userData.i);else if(o.userData.pc){sel=o;ui()}};
c.onwheel=e=>{if(cur!=null&&apart){e.preventDefault();zoom(e.deltaY*.001)}}}
PCS.forEach((p,i)=>el('button',p[0],$('#names')).onclick=()=>{if(cur===null&&innerWidth<900&&view!==i)view=i;else{view=i;focus(i)}});
const boot=new IntersectionObserver(async e=>{onscreen=e[0].isIntersecting;if(!onscreen||T!==undefined)return;T=null;try{await load();T=THREE;ren=new T.WebGLRenderer({antialias:true,alpha:true});ren.setPixelRatio(Math.min(devicePixelRatio,1.5));$('#scene').append(ren.domElement);
scene=new T.Scene();cam=new T.PerspectiveCamera(40,1,.1,100);scene.add(new T.HemisphereLight(0xcdd4ff,0x14101f,.9));const d=new T.DirectionalLight(0xffffff,.9);d.position.set(5,7,9);scene.add(d);pcs=PCS.map(build);control();ui();ren.compile(scene,cam);tick()}
catch(err){console.error(err);$('#scene').textContent='3D не загрузилось. Проверьте интернет.'}},{rootMargin:'200px'});
boot.observe($('#lab'));
// меню на телефоне
const burger=$('#burger'),menu=v=>{document.body.classList.toggle('menu',v);burger.setAttribute('aria-expanded',v)};
burger.onclick=()=>menu(!document.body.classList.contains('menu'));$('nav').addEventListener('click',()=>menu(false));addEventListener('keydown',e=>e.key=='Escape'&&menu(false));addEventListener('scroll',()=>menu(false),{passive:true});
document.querySelectorAll('.dock a').forEach(x=>x.addEventListener('click',()=>{if(x.dataset.pc)view=+x.dataset.pc;else $('#ztabs').children[3].click()}));
// бронирование: свои списки, календарь и время
{const f=$('#book'),sheet=$('#sheet'),sel=f.querySelector('select'),V=n=>f.querySelector(`[name=${n}]`),pad=n=>String(n).padStart(2,'0'),iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`,box=$('#fields');
const field=(t,fn)=>{const w=el('div',`<span>${t}</span>`,box),b=el('button','',w);w.className='field';b.type='button';b.onclick=fn;return b};
const show=()=>{const d=V('d').value;hall.textContent=sel.value;date.textContent=d?new Date(d+'T00:00').toLocaleDateString('ru',{day:'numeric',month:'long',weekday:'short'}):'Выберите дату';time.textContent=V('t').value||'Выберите время';num.textContent=V('n').value};
const open=title=>{sheet.innerHTML=`<header><b>${title}</b><button type="button" aria-label="Закрыть">✕</button></header>`;sheet.querySelector('button').onclick=()=>sheet.close();if(!sheet.open)sheet.showModal()};
const opt=(g,t,on,off,fn)=>{const b=el('button',t,g);b.type='button';b.disabled=off;if(on)b.className='on';b.onclick=fn;return b};
const done=()=>{sheet.close();show()};
const hall=field('Зал',()=>{open('Зал');const g=el('div','',sheet);g.className='list';[...sel.options].forEach(o=>opt(g,o.text,o.value==sel.value,false,()=>{sel.value=o.value;done()}))});
let month;
const calendar=()=>{open('Дата');const now=new Date(),today=iso(now),y=month.getFullYear(),m=month.getMonth(),bar=el('div','',sheet);bar.className='bar';
opt(bar,'‹',false,month<=new Date(now.getFullYear(),now.getMonth(),1),()=>{month=new Date(y,m-1,1);calendar()});el('strong',month.toLocaleDateString('ru',{month:'long',year:'numeric'}),bar);opt(bar,'›',false,false,()=>{month=new Date(y,m+1,1);calendar()});
const g=el('div','',sheet);g.className='cal';'пн вт ср чт пт сб вс'.split(' ').forEach(d=>el('small',d,g));for(let i=(month.getDay()+6)%7;i--;)el('i','',g);
for(let d=1;d<=new Date(y,m+1,0).getDate();d++){const v=iso(new Date(y,m,d)),b=opt(g,d,v==V('d').value,v<today,()=>{V('d').value=v;if(late(V('t').value))V('t').value='';done()});if(v==today)b.classList.add('today')}};
const late=t=>{const n=new Date();return V('d').value==iso(n)&&t<=`${pad(n.getHours())}:${pad(n.getMinutes())}`};
const date=field('Дата',()=>{month=V('d').value?new Date(V('d').value+'T00:00'):new Date();month.setDate(1);calendar()});
const time=field('Время',()=>{open('Время');const g=el('div','',sheet);g.className='times';for(let i=0;i<48;i++){const t=pad(i>>1)+':'+(i%2?'30':'00');opt(g,t,t==V('t').value,late(t),()=>{V('t').value=t;done()})}g.querySelector('.on')?.scrollIntoView({block:'center'})});
const w=el('div','<span>Часов</span>',box);w.className='field';const st=el('div','',w);st.className='step';const step=k=>{V('n').value=Math.min(12,Math.max(1,+V('n').value+k));show()};
opt(st,'−',false,false,()=>step(-1));const num=el('b','',st);opt(st,'+',false,false,()=>step(1));
sheet.onclick=e=>{if(e.target===sheet)sheet.close()};
const send=f.onsubmit;f.onsubmit=e=>{e.preventDefault();if(!V('d').value)return date.click();if(!V('t').value||late(V('t').value))return time.click();send(e)};show()}
// скользящий индикатор переключателей
for(const box of [$('#names'),$('#ztabs')]){let last;const move=()=>{const b=box.querySelector('button.on');box.style.setProperty('--o',b?1:0);if(!b||!b.offsetWidth)return;
box.style.setProperty('--x',b.offsetLeft+'px');box.style.setProperty('--y',b.offsetTop+'px');box.style.setProperty('--w',b.offsetWidth+'px');box.style.setProperty('--h',b.offsetHeight+'px');
if(b!==last&&box.id==='ztabs')box.scrollTo({left:b.offsetLeft-(box.clientWidth-b.offsetWidth)/2,behavior:calm?'auto':'smooth'});last=b};
new MutationObserver(move).observe(box,{subtree:true,attributeFilter:['class']});new ResizeObserver(move).observe(box);document.fonts.ready.then(move);move()}
// Cybernetic Core
(async()=>{const host=$('#core');try{await load()}catch(e){return}
const T=THREE,PI=Math.PI,small=innerWidth<900;let R;try{R=new T.WebGLRenderer({antialias:true,alpha:true})}catch(e){return}
let ratio=Math.min(devicePixelRatio,small?1.3:1.6);R.setPixelRatio(ratio);R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=.95;R.outputEncoding=T.sRGBEncoding;host.append(R.domElement);
const S=new T.Scene(),C=new T.PerspectiveCamera(30,1,.1,100),core=new T.Group();S.add(core);
const env=new T.Scene();env.background=new T.Color('#030408');[[0,9,2,10,2,1.6,'#dfeaff'],[-9,0,3,1,12,2,'#3f8cff'],[9,1,1,1.5,10,1.3,'#bfe9ff'],[3,4,9,7,.5,1.2,'#ffffff'],[-3,-8,3,9,1.5,.6,'#1746c8'],[0,2,-9,12,3,.8,'#6fa8ff']].forEach(([x,y,z,w,h,i,c])=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);env.add(m)});
S.environment=new T.PMREMGenerator(R).fromScene(env,.02).texture;
const mat=(c,r)=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:1,envMapIntensity:1.1});
const chrome=mat('#c3cbd8',.1),silver=mat('#7d8796',.3),gun=mat('#39414f',.34),black=mat('#12151c',.42);
const mesh=(p,g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);p.add(o);return o};
const leds=[];const led=(radius,c)=>{const m=new T.MeshBasicMaterial({color:c,transparent:true});leds.push({m,radius,base:new T.Color(c)});return m};
const arc=(r1,r2,a,d)=>{const s=new T.Shape();s.absarc(0,0,r2,0,a);s.absarc(0,0,r1,a,0,true);const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:.025,bevelThickness:.025,bevelSegments:2,curveSegments:small?10:22});g.translate(0,0,-d/2);return g};
const layers=[];
// уровень = кольцо из панелей, болтов, зубцов и светящихся дорожек
function level(r,w,n,speed,z,d,color,tx,ty,delay){const o=new T.Group(),spin=new T.Group();o.add(spin);core.add(o);const step=PI*2/n,plate=arc(r-w,r,step*.82,d),inlay=arc(r-w*.62,r-w*.48,step*.55,.02),bolt=new T.CylinderGeometry(w*.11,w*.11,d+.1,6),parts=[];
for(let i=0;i<n;i++){const s=new T.Group();s.rotation.z=i*step;spin.add(s);const p=new T.Group();s.add(p);parts.push(p);mesh(p,plate,[gun,silver,black,gun][i%4]);
mesh(p,inlay,led(r,color),0,0,d/2+.04).rotation.z=step*.13;[.12,.7].forEach(f=>{const q=step*f;mesh(p,bolt,chrome,Math.cos(q)*(r-w*.25),Math.sin(q)*(r-w*.25)).rotation.x=PI/2});
if(i%3==0){const q=step*.41,b=mesh(p,new T.BoxGeometry(w*.75,w*.32,d*2.1),black,Math.cos(q)*(r-w*.5),Math.sin(q)*(r-w*.5));b.rotation.z=q;mesh(b,new T.BoxGeometry(w*.55,w*.05,.02),led(r,'#dff4ff'),0,0,d*1.06)}}
mesh(o,new T.TorusGeometry(r+.05,.022,8,128),chrome);mesh(o,new T.TorusGeometry(r-w-.04,.014,8,128),silver);
const ticks=new T.InstancedMesh(new T.BoxGeometry(.035,.11,.07),silver,n*7),u=new T.Object3D();for(let i=0;i<n*7;i++){const q=i*PI*2/(n*7);u.position.set(Math.cos(q)*(r+.11),Math.sin(q)*(r+.11),0);u.rotation.z=q-PI/2;u.updateMatrix();ticks.setMatrixAt(i,u.matrix)}spin.add(ticks);
o.position.z=z;layers.push({o,spin,parts,speed,z,tx,ty,delay})}
level(3.15,.34,12,.06,-.6,.2,'#2f86ff',.1,0,1);level(2.55,.24,9,-.13,-.15,.16,'#52d8ff',-.22,.18,.75);level(2.02,.3,6,.2,.2,.22,'#1e5bff',.28,-.2,.55);level(1.48,.17,16,-.34,.45,.12,'#8ce9ff',-.35,-.3,.4);level(1.08,.2,5,.55,.65,.16,'#3aa0ff',0,0,.25);
// шесть силовых захватов
const claws=[];for(let i=0;i<6;i++){const g=new T.Group();g.rotation.z=i*PI/3+PI/6;core.add(g);const c=new T.Group();g.add(c);claws.push(c);const s=new T.Shape();[[2.3,-.16],[3.05,-.34],[3.7,-.22],[3.78,0],[3.7,.22],[3.05,.34],[2.3,.16]].forEach(([x,y],k)=>k?s.lineTo(x,y):s.moveTo(x,y));
const geo=new T.ExtrudeGeometry(s,{depth:.18,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:2});mesh(c,geo,i%2?gun:silver,0,0,-1.05);mesh(c,new T.BoxGeometry(.75,.035,.03),led(3.2,'#52d8ff'),3.05,0,-.8);
[-.12,.12].forEach(y=>mesh(c,new T.CylinderGeometry(.035,.035,1.5,8),chrome,1.75,y,-.95).rotation.z=PI/2);mesh(c,new T.CylinderGeometry(.14,.14,.4,16),black,3.45,0,-.95).rotation.x=PI/2}
// энергетическое ядро: шейдер, стеклянная клетка, гироскоп
const U={t:{value:0},p:{value:0}},heart=mesh(core,new T.IcosahedronGeometry(.46,small?3:5),new T.ShaderMaterial({uniforms:U,vertexShader:'varying vec3 n,q;void main(){n=normalize(normalMatrix*normal);q=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float t,p;varying vec3 n,q;void main(){float f=pow(1.-abs(n.z),1.6);float v=sin(q.x*14.+t*2.)*sin(q.y*12.-t*1.6)*sin(q.z*13.+t);float l=smoothstep(.12,.0,abs(v));vec3 c=mix(vec3(.01,.06,.25),vec3(.05,.45,1.),f)+vec3(.35,.95,1.)*l*(.7+p)+vec3(.6,.9,1.)*pow(max(n.z,0.),8.)*(.45+p*.5);gl_FragColor=vec4(c,1.);}'}),0,0,.7);
const shell=mesh(core,new T.SphereGeometry(.68,40,28),new T.MeshStandardMaterial({color:'#8fc4ff',metalness:1,roughness:.03,transparent:true,opacity:.14,envMapIntensity:2.2,depthWrite:false}),0,0,.7);
const gyro=[0,1,2].map(i=>mesh(core,new T.TorusGeometry(.74+i*.07,.018,8,80),i==1?led(.7,'#9ff0ff'):chrome,0,0,.7));
const cv=document.createElement('canvas');cv.width=cv.height=128;const x=cv.getContext('2d'),gr=x.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(120,200,255,.55)');gr.addColorStop(.35,'rgba(40,110,255,.18)');gr.addColorStop(1,'rgba(20,60,200,0)');x.fillStyle=gr;x.fillRect(0,0,128,128);
const glowMat=new T.SpriteMaterial({map:new T.CanvasTexture(cv),blending:T.AdditiveBlending,depthWrite:false}),halo=new T.Sprite(glowMat);halo.position.z=.8;core.add(halo);
const lamp=new T.PointLight('#48b4ff',1.4,6);lamp.position.z=1.2;core.add(lamp);
const key=new T.DirectionalLight('#e8f1ff',.8);key.position.set(-4,5,7);const rim=new T.DirectionalLight('#2f7bff',1.6);rim.position.set(5,-2,-3);S.add(key,rim);
// энергетическая волна и световые шлейфы
const wave=mesh(core,new T.TorusGeometry(1,.012,6,128),new T.MeshBasicMaterial({color:'#7fdcff',transparent:true,blending:T.AdditiveBlending}),0,0,.5);
const trails=[2.3,2.85,3.45].map((r,i)=>mesh(core,new T.TorusGeometry(r,.012,6,80,.9),new T.MeshBasicMaterial({color:i==1?'#ffffff':'#3aa0ff',transparent:true,opacity:.75,blending:T.AdditiveBlending}),0,0,.3-i*.2));
const float=[];for(let i=0;i<(small?5:7);i++){const s=mesh(core,i%3?arc(.2,.42,.45,.08):new T.OctahedronGeometry(.13),[chrome,gun,silver][i%3]);s.userData={a:i*PI*2/(small?5:7),r:3.75+i%3*.28};float.push(s)}
const cloud=(n,sx,sy,size,color)=>{const p=new Float32Array(n*3);for(let i=0;i<n;i++){p[i*3]=(Math.random()-.5)*sx;p[i*3+1]=(Math.random()-.5)*sy;p[i*3+2]=(Math.random()-.5)*6}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));const o=new T.Points(g,new T.PointsMaterial({color,size,transparent:true,opacity:.7,blending:T.AdditiveBlending,depthWrite:false}));S.add(o);return o};
const dust=cloud(small?100:240,30,16,.03,'#9fc8ff'),near=cloud(small?30:60,9,9,.045,'#52d8ff');
let mx=0,my=0,hover=0,lit=0,hit=9,time=0,age=calm?9:0,seen=true,last=0,W=0,H=0,slow=0;
host.onpointermove=host.onpointerdown=e=>{const b=host.getBoundingClientRect();mx=(e.clientX-b.left)/b.width-.5;my=(e.clientY-b.top)/b.height-.5;hover=Math.hypot(mx*b.width,my*b.height)<b.height*.35?1:0};host.onpointerleave=()=>{mx=my=hover=0};host.onclick=()=>hit=0;
new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(host);
// камера смотрит строго в центр, дистанция считается от свободного места между колонками
const fit=()=>{W=host.clientWidth;H=host.clientHeight;R.setSize(W,H);C.aspect=W/H;const side=W>900?W*.04+Math.min(320,Math.max(190,W*.2))+16:W*.02;const px=Math.min(H*.46,W/2-side);C.position.set(0,0,3.95*(H/2)/(px*Math.tan(PI/12)));C.lookAt(0,0,0);C.updateProjectionMatrix()};
(function frame(t){requestAnimationFrame(frame);const raw=(t-last)/1000||0;last=t;if(!seen||raw>.5)return;const dt=Math.min(raw,.05)*(calm?.2:1);
if(W!=host.clientWidth||H!=host.clientHeight)fit();
if(ratio>1&&raw>.034&&++slow>90){ratio=1;R.setPixelRatio(1);R.setSize(W,H)}
time+=dt;age+=dt;hit+=dt;lit+=(hover-lit)*.05;const flash=Math.max(0,1-hit/1.6),pulse=.5+.5*Math.sin(time*1.4),front=hit<1.6?hit*2.8:(time%6)*1.5;
const ease=d=>{const k=Math.min(1,Math.max(0,(age-d)/1.8));return 1-(1-k)**3};
layers.forEach((l,i)=>{const e=ease(l.delay);l.o.visible=age>l.delay;l.o.scale.setScalar(.4+.6*e);l.o.position.z=l.z-(1-e)*3;l.o.rotation.x=l.tx*Math.sin(time*.22+i)+(1-e)*1.4+my*.12*i/4;l.o.rotation.y=l.ty*Math.cos(time*.18+i)+mx*.12*i/4;l.spin.rotation.z=time*l.speed+(1-e)*2;
l.parts.forEach((p,j)=>{p.position.x=Math.max(0,Math.sin(time*.8+j*2+i))**6*.09+flash*.12*Math.sin(flash*PI)})});
claws.forEach((c,i)=>{const e=ease(1.2+i*.08);c.visible=age>1.2;c.position.x=(1-e)*2+Math.max(0,Math.sin(time*.7+i*1.05))**4*.1+flash*.15});
leds.forEach(l=>{const w=Math.max(0,1-Math.abs(front-l.radius)*2.2);l.m.color.copy(l.base).multiplyScalar(.55+w*1.1+lit*.2+flash*.4);l.m.opacity=ease(1.4)*(.75+w*.25)});
U.t.value=time;U.p.value=pulse*.35+flash*.8+lit*.25;heart.scale.setScalar(ease(0)*(1+pulse*.05+flash*.15));heart.rotation.y=time*.4;shell.visible=age>.6;
gyro.forEach((g,i)=>{g.visible=age>.8;g.rotation.set(time*(.5+i*.2),time*(i-1)*.6+i,i)});
halo.scale.setScalar((2.2+pulse*.3+lit*.4+flash*1.4)*ease(0));lamp.intensity=ease(0)*(1.1+pulse*.5+lit*.6+flash*2);
wave.scale.setScalar(Math.max(.01,front));wave.material.opacity=Math.max(0,.55-front*.14)*ease(2);
trails.forEach((o,i)=>{o.visible=age>2;o.rotation.z=time*(i%2?-.5:.35)+i*2});
float.forEach((s,i)=>{const u=s.userData,q=u.a+time*.05,r=u.r+(1-ease(1.5))*5;s.position.set(Math.cos(q)*r,Math.sin(q)*r,Math.sin(time*.5+i*2)*.9-.4);s.rotation.set(time*.3+i,time*.22,q)});
dust.rotation.z=time*.008;near.rotation.z=-time*.04;
core.rotation.z=Math.sin(time*.12)*.18;core.rotation.y+=(mx*.35+Math.sin(time*.2)*.12-core.rotation.y)*.04;core.rotation.x+=(my*.25+Math.min(.5,scrollY/(H||1)*.6)-core.rotation.x)*.04;
R.render(S,C)})(0)})();
// панель на телефоне получает фон только после первого экрана
{const h=()=>document.body.classList.toggle('past-hero',scrollY>$('#top').offsetHeight-70);addEventListener('scroll',h,{passive:true});h()}
