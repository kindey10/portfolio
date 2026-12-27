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
function label(i){$('#destination').textContent=String(i+1).padStart(2,'0')+' · '+names[i]}
function draw(x){position=x;let p=at(x),a=at(x-.003),b=at(x+.003);racer.style.left=p.x/5.4+'%';racer.style.top=p.y/3.1+'%';racer.style.transform='translate(-50%,-50%) rotate('+Math.atan2(b.y-a.y,b.x-a.x)+'rad)'}
function mark(i){selected=i;label(i);all('#pins button').forEach((b,n)=>b.classList.toggle('here',n===i))}
function drive(i){
cancelAnimationFrame(frame);travel=true;mark(i)
const start=position,delta=(stops[i]-start+2)%1,ms=reduced.matches||delta<.001?0:520+delta*1350,begin=performance.now()
function animate(now){let k=ms?Math.min(1,(now-begin)/ms):1;draw(start+delta*k*k*(3-2*k));if(k<1){frame=requestAnimationFrame(animate);return}
draw(stops[i]);travel=false;if(mapDialog.open)mapDialog.close();location.hash=sections[i].id;sections[i].scrollIntoView({behavior:reduced.matches?'instant':'smooth'})}
frame=requestAnimationFrame(animate)}
stops.forEach((x,i)=>{let p=at(x),b=btn('#pins',i+1,()=>drive(i));b.style.left=p.x/5.4+'%';b.style.top=p.y/3.1+'%';b.ariaLabel='Drive to '+names[i];b.onfocus=b.onmouseenter=()=>{if(!travel)label(i)};b.onblur=b.onmouseleave=()=>label(selected)})
function sync(){if(travel)return;let i=Math.max(current,0);if(i!==selected){mark(i);draw(stops[i])}}
mark(0);draw(stops[0]);sync();addEventListener('scroll',sync,{passive:true})
$('#progress').onclick=()=>{nav.onclick();sync();mapDialog.append(map);mapDialog.showModal();$('#route>button').focus()}
mapDialog.querySelector('button').onclick=()=>mapDialog.close()
mapDialog.onclose=()=>{cancelAnimationFrame(frame);travel=false;dock.append(map);mark(Math.max(current,0));draw(stops[selected])}
