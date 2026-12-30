;(()=>{
const dock=$('#mapDock'),map=document.createElement('div'),reduced=matchMedia('(prefers-reduced-motion: reduce)')
map.id='circuit'
map.innerHTML=`<div class="caption"><span>Suzuka</span><b id="destination">01 · Home</b><small>Click to navigate</small></div>
<svg viewBox="0 0 540 310" aria-label="Suzuka circuit" role="img">
<defs><path id="road" d="M390 124 L480 230 C503 257 487 286 467 282 C451 279 443 243 424 238 C408 234 403 235 397 208 C391 182 364 198 352 184 C338 167 370 145 339 130 Q300 112 274 142 L256 165 Q252 170 243 170 L222 171 Q209 172 207 156 L196 104 Q193 93 205 72 C214 54 201 50 194 66 C177 108 154 119 108 99 C73 84 78 33 53 33 C12 33 10 54 43 79 Q69 103 122 120 L204 147 Q230 155 250 138 L291 104 Q300 95 307 101 Q313 108 324 101 Q352 83 390 124Z"/></defs>
<g fill="none" stroke-linecap="round"><use href="#road" stroke="#584578" stroke-width="16"/><use href="#road" stroke="#130e24" stroke-width="11"/><use href="#road" stroke="#d4baff" stroke-width="3"/><path d="M185 141L211 149" stroke="#0b0918" stroke-width="13"/><path d="M185 141L211 149" stroke="#decaff" stroke-width="3"/></g>
</svg><div id="pins"></div><img id="racer" src="car.webp" alt="" aria-hidden="true" draggable="false" fetchpriority="high">`
dock.append(map)
const road=$('#road'),lengthLap=road.getTotalLength(),racer=$('#racer'),names=['Home','About','Education','Experience','Skills','Projects','Achievements','Leadership','Hobbies','Contact']
const at=x=>road.getPointAtLength(((x%1)+1)%1*lengthLap)
const stops=[.025,.133,.225,.345,.39,.5,.645,.765,.835,.965]
let position=0,frame=0,travel=false,selected=0
const mapDialog=document.createElement('dialog');mapDialog.setAttribute("aria-label","Suzuka circuit navigation");mapDialog.id='route';mapDialog.innerHTML='<button aria-label="Close map">×</button>';document.body.append(mapDialog)
const routes=document.createElement('div')
routes.id='routeLinks'
mapDialog.append(routes)
names.forEach((name,i)=>{
 const button=btn('#routeLinks','',()=>drive(i))
 button.innerHTML='<small>'+String(i+1).padStart(2,'0')+'</small>'+name
})
function label(i){$('#destination').textContent=String(i+1).padStart(2,'0')+' · '+names[i]}
// One renderer owns the car. Keep the curve in SVG coordinates and move only the compositor layer.
let scale=0,goal=0,last=0,journey=null,velocity=0,heading=0
const points=Array.from({length:1801},(_,i)=>at(i/1800))
function point(x){
 const n=(x-Math.floor(x))*1800,i=Math.floor(n),a=points[i],b=points[i+1]||points[0]
 return {x:a.x+(b.x-a.x)*(n-i),y:a.y+(b.y-a.y)*(n-i)}
}
function draw(x){
 position=x
 const p=point(x),a=point(x-.004),b=point(x+.004)
 const d=Math.atan2(b.y-a.y,b.x-a.x)-heading
 heading+=Math.atan2(Math.sin(d),Math.cos(d))
 racer.style.transform='translate3d('+p.x*scale+'px,'+p.y*scale+'px,0) translate(-50%,-50%) rotate('+heading+'rad)'
}
function resizeMap(){scale=map.getBoundingClientRect().width/540;draw(position)}
new ResizeObserver(resizeMap).observe(map)
function mark(i){
 selected=i;label(i)
 Array.from(routes.children).forEach((el,n)=>el.setAttribute('aria-current',String(i===n)))
 $('#progress').ariaLabel='Open Suzuka circuit navigation, '+names[i]
 all('#pins button').forEach((b,n)=>b.classList.toggle('here',n===i))
}
const compact=matchMedia('(max-width:960px)'),content=$('main')
const offset=()=>compact.matches?content.getBoundingClientRect().top:0
const scroller=()=>compact.matches?content:document.documentElement
const pageY=()=>scroller().scrollTop
function destinationY(i){
 return Math.min(scroller().scrollHeight-scroller().clientHeight,Math.max(0,Math.round(pageY()+sections[i].getBoundingClientRect().top-offset())))
}
function sync(){
 if(journey)return
 const y=pageY()+offset()
 let j=0
 while(j<stops.length-1 && sections[j+1].getBoundingClientRect().top+pageY()<=y+1)j++
 const start=sections[j].getBoundingClientRect().top+pageY(),end=sections[j+1]?sections[j+1].getBoundingClientRect().top+pageY():start+1
 const t=Math.max(0,Math.min(1,(y-start)/(end-start)))
 goal=stops[j]+t*((stops[j+1]??stops[j])-stops[j])
 if(Math.abs(pageY()-destinationY(selected))<=1)goal=stops[selected]
 if(current>=0&&selected!==current)mark(current)
 if(!frame){last=performance.now();frame=requestAnimationFrame(tick)}
}
function ease(t){return t*t*(3-2*t)}
function tick(now){
 const dt=Math.max(0,Math.min(32,now-last));last=now
 if(journey){
  const trip=journey
  trip.time+=dt
  const t=reduced.matches?1:Math.min(1,trip.time/trip.duration)
  // For a pin, arrive first and park through every frame of page travel.
  const roadTime=trip.pin?Math.min(1,t/.58):t
  const pageTime=trip.pin?Math.max(0,(t-.58)/.42):t
  if(roadTime===1 && mapDialog.open)mapDialog.close()
  draw(roadTime===1?stops[trip.i]:trip.from+trip.delta*ease(roadTime))
  if(pageTime>0)scroller().scrollTo({top:trip.y+(destinationY(trip.i)-trip.y)*ease(pageTime),behavior:'instant'})
  if(t===1){
   goal=stops[trip.i];journey=null;travel=false;frame=0
   const hash='#'+sections[trip.i].id
   if(location.hash!==hash)history.pushState(null,'',hash)
   mark(trip.i);return
  }
 }else{
  const gap=goal-position
  if(reduced.matches||Math.abs(gap)<.00006){velocity=0;draw(goal);frame=0;return}
  const speed=Math.sign(gap)*Math.min(.00075,Math.abs(gap)/85)
  velocity+=(speed-velocity)*(1-Math.exp(-dt/48))
  draw(position+Math.sign(gap)*Math.min(Math.abs(gap),Math.max(0,Math.sign(gap)*velocity)*dt))
 }
 frame=requestAnimationFrame(tick)
}
function drive(i,pin=true){
 cancelAnimationFrame(frame);travel=true;mark(i);velocity=0
 let delta=stops[i]-position
 if(pin&&delta<-.0001)delta+=1
 journey={i,pin,delta,from:position,time:0,y:pageY(),duration:pin?1300+Math.abs(delta)*2100:540+Math.abs(delta)*1720}
 last=performance.now();frame=requestAnimationFrame(tick)
}
stops.forEach((x,i)=>{
 const p=at(x),b=btn('#pins',i+1,()=>drive(i))
 b.style.left=p.x/5.4+'%';b.style.top=p.y/3.1+'%';b.ariaLabel='Drive to '+names[i]
 b.onfocus=b.onmouseenter=()=>{if(!travel)label(i)}
 b.onblur=b.onmouseleave=()=>label(selected)
})
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]')
 if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
 const i=sections.findIndex(el=>a.hash==='#'+el.id)
 if(i>=0){e.preventDefault();drive(i,false)}
})
function interrupt(){
 if(!journey)return
 journey=null;travel=false;cancelAnimationFrame(frame);frame=0;sync()
}
for(const event of ['wheel','touchstart','pointerdown','keydown','popstate'])addEventListener(event,interrupt,{passive:true})
content.addEventListener('scroll',()=>{if(compact.matches){update();sync()}},{passive:true})
compact.addEventListener('change',()=>{
 const i=Math.max(0,current)
 interrupt()
 scroller().scrollTo({top:destinationY(i),behavior:'instant'})
 resizeMap();sync()
})
mark(0);resizeMap();draw(stops[0]);sync()
for(const event of ['scroll','resize','load'])addEventListener(event,sync,{passive:true})
$('#progress').setAttribute('aria-haspopup','dialog')
$('#progress').onclick=()=>{nav.onclick();sync();mapDialog.insertBefore(map,routes);mapDialog.showModal();mapDialog.scrollTop=0;resizeMap();$('#route>button').focus()}
mapDialog.querySelector('button').onclick=()=>mapDialog.close()
mapDialog.onclose=()=>{dock.append(map);resizeMap();if(journey?.pin&&journey.time<journey.duration*.58)interrupt()}
})()
