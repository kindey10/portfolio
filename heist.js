(()=>{
 const stage=document.querySelector('.heist')
 const car=stage.querySelector('.little-car')
 // Keep the cockpit expressions independent of the peeking driver.
 const helmet=stage.querySelector('#helmet').cloneNode(true)
 helmet.removeAttribute('id')
 helmet.classList.add('pilot')
 car.querySelector('.cockpit').append(helmet)
 const wheels=car.querySelectorAll('.rotor')
 const streaks=car.querySelector('.speed-lines')
 const quiet=matchMedia('(prefers-reduced-motion: reduce)')
 let visible=false,frame=0,previous=0
 function spin(){
  const {width,left}=car.getBoundingClientRect()
  if(width>0){
   const distance=left-stage.getBoundingClientRect().left
   wheels.forEach((wheel,i)=>wheel.setAttribute('transform','rotate('+(distance*180/(Math.PI*width*(i ? .091 : .1)))+')'))
   streaks.style.opacity=Math.min(.9,Math.abs(distance-previous)*.4)
   previous=distance
  }
  frame=requestAnimationFrame(spin)
 }
 function update(){
  cancelAnimationFrame(frame)
  stage.classList.toggle('running',visible)
  if(visible&&!quiet.matches)frame=requestAnimationFrame(spin)
 }
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()}).observe(stage)
 quiet.addEventListener('change',update)
})()
