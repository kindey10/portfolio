(()=>{
 const shelf=document.querySelector('#cabinet')
 const scene=shelf.querySelector('svg')
 const parts=Object.fromEntries([...scene.querySelectorAll('[id]')].map(el=>[el.id,el]))
 const quiet=matchMedia('(prefers-reduced-motion: reduce)')
 const clamp=t=>Math.min(1,Math.max(0,t))
 const ease=t=>.5-.5*Math.cos(Math.PI*clamp(t))
 const mix=(a,b,k)=>a+(b-a)*k
 const move=(id,x,y,a=0,sx=1,sy=sx)=>parts[id].setAttribute('transform','translate('+x+' '+y+') rotate('+a+') scale('+sx+' '+sy+')')
 // Two connected links. Knees bend forward, elbows back and down.
 function link(id,a,b,c,e){
  move(id,a,b,Math.atan2(a-c,e-b)*180/Math.PI,1,Math.hypot(c-a,e-b)/26)
 }
 // Project each target onto a fixed reach circle before solving the elbow.
 function arm(j,x,y,tx,ty){
  const length=14.5
  const dx=tx-x,dy=ty-y,d=Math.hypot(dx,dy)||.001
  const reach=Math.min(d,2*length-.4)
  const ux=dx/d,uy=dy/d
  const bend=Math.sqrt(length*length-reach*reach/4)
  const ex=x+ux*reach/2-uy*bend,ey=y+uy*reach/2+ux*bend
  const wx=x+ux*reach,wy=y+uy*reach
  link('upper'+j,x,y,ex,ey)
  link('lower'+j,ex,ey,wx,wy)
  return [wx,wy]
 }
 // Each stop is choreographed on one clock, including the return with the steps.
 function draw(seconds){
  const t=seconds%71.5
  const ramp=(a,b)=>ease((t-a)/(b-a))
  const hold=(a,b,c,d)=>ramp(a,b)-ramp(c,d)
  const arc=(a,b)=>{const f=clamp((t-a)/(b-a));return 4*f*(1-f)}
  const trips=[[0,3,-54,84],[13.2,17,84,252],[26,29.5,252,393],[35.6,40,393,675],[41,47,675,412],[59,64,412,685],[64.5,65.5,685,577],[66.3,69,577,122],[70,71.5,122,-65]]
  let x=-54,walk=0,dir=1
  for(const [a,b,from,to] of trips){
   if(t<a)break
   const u=clamp((t-a)/(b-a))
   // Cruise between short acceleration and braking intervals.
   const f=u<.2?u*u/.32:u>.8?1-(1-u)*(1-u)/.32:(u-.1)/.8
   x=mix(from,to,f)
   walk=Math.min(1,u*5,(1-u)*5)
   dir=Math.sign(to-from)
  }
  const facing=t>=64?-1:1
  parts.badge.style.opacity=facing<0?1:0
  const run=t>=66.3?walk:0
  const grab=hold(68.95,69.4,69.57,69.99)
  const picked=ramp(69.48,69.98)
  const phase=facing*x*Math.PI/(t>=66.3?47:31),step=walk*Math.sin(phase)
  const kneel=hold(4.35,5.47,11.6,12.9)
  const look=hold(2.9,3.6,4.28,5.25)+hold(16.6,17.65,18.45,19.25)+hold(29.3,30.3,31.85,32.55)+hold(33.7,34.8,35.2,35.85)+hold(47,47.9,48.55,49.1)
  const jump=arc(32.52,33.35)
  const crouch=hold(31.98,32.4,32.4,32.63)+hold(33.26,33.46,33.46,33.96)
  const carry=hold(40,41,47,48.15)+hold(58.12,59,63.7,64)
  const climbing=hold(48,48.55,57.5,58.15)
  const ascend=t<54?clamp((t-48.55)/2.8):1-clamp((t-54.85)/2.8)
  const stairs=ascend*3
  const heights=[0,0],lift=[0,0]
  for(let n=0;n<3;n++){
   const f=ease(stairs-n)
   heights[n%2]+=(n===0?18:36)*f
   lift[n%2]+=Math.sin(Math.PI*f)
  }
  heights[1]+=18*ease(stairs-2)
  const rise=(heights[0]+heights[1])/2
  const offset=rise*.055+hold(7.96,8.92,11.55,12.6)*8+hold(13.2,17,26,29.5)*8
  const bounce=jump*27
  move('stair',x+38*carry,225-11*carry,0)
  parts.stair.style.opacity=t>=40&&t<64?1:0
  move('floorShadow',x+offset,225,0,1-.38*jump-.4*ascend,1)
  const spray=hold(5.15,6,7.32,8)
  const put=ramp(7.25,8.12)
  const first=hold(7.96,8.92,10.97,11.78)
  const second=hold(18.45,19.6,21.9,22.85)
  const touch=hold(23.23,23.9,24.55,25.23)
  const reach=hold(30.36,31.32,31.65,32.29)+hold(32.36,32.73,33.15,33.6)
  const high=hold(51.23,51.95,53.7,54.48)
  const wipe=first+second+touch+high
  const angle=2*Math.PI*(t*.89+.07*Math.sin(4*t))
  const breath=Math.sin(t*3.05)
  const nod=hold(11.27,11.54,11.55,11.85)+hold(25,25.3,25.3,25.65)+hold(54,54.3,54.3,54.65)
  const hip=188+14*grab-5*run*Math.abs(Math.cos(phase))+16*kneel+11*crouch+1.55*walk*Math.cos(phase*2)-rise-bounce
  const lean=3+run*10+grab*16+6*kneel+13*wipe+2*wipe*Math.sin(angle)-look*7+8*crouch+4*climbing
  const shoulder=lean*.41
  move('polisher',x+offset,0,0,facing,1)
  move('body',0,hip,lean,1,1+breath*.022)
  move('head',shoulder-6,hip-24+breath*.8+nod*2+3*grab,6+14*grab+7*run-17*look-8*spray-7*wipe+step*3+wipe*2*Math.cos(angle)+nod*10+10*crouch-9*reach,1.26)
  const smile=hold(10.9,11.1,11.91,12.16)+hold(24.7,24.9,25.56,25.8)+hold(53.92,54.12,54.72,54.98)
  const blush=hold(33.35,33.7,35.05,35.64)
  const blink=Math.pow(Math.max(0,Math.cos(t*2.21)),140)
  move('pupils',look*.7,-look,0,1,1-.97*blink)
  parts.pupils.style.opacity=(1-smile)*(.94+.06*blush+.06*hold(64.6,65.35,66.35,66.8))
  parts.happy.style.opacity=smile
  parts.rose.style.opacity=.05+.7*blush+.54*smile
  parts.idea.style.opacity=hold(65.4,65.56,66.07,66.22)+hold(34.62,34.85,35.26,35.53)+hold(22.62,22.84,23.12,23.38)
  for(let j=0;j<2;j++){
   const sign=j?1:-1
   // Fold the shins underneath the same suit, keeping both knees on the shelf.
   const fold=ease((kneel-.12)/.88)
   const footX=mix(sign*(6+step*(10+run*5))-jump*(j?7:16),j?-14:-21,fold)+lift[j]*5+(heights[j]-rise)*.055-5*fold*first
   const footY=219-(7+8*run)*Math.max(0,sign*Math.cos(phase)*dir*facing)*walk-7*fold-heights[j]-2*climbing-5*lift[j]-bounce-jump*(j?4:11)
   const ax=sign*4,dx=footX-ax,dy=footY-hip,d=Math.hypot(dx,dy)||1
   const bend=Math.sqrt(Math.max(0,16*16-d*d/4))
   const kneeX=mix(ax+dx/2+dy*bend/d,12+sign*3,fold)
   const kneeY=mix(hip+dy/2-dx*bend/d,217,fold)
   link('shin'+j,kneeX,kneeY,footX,footY)
   link('thigh'+j,ax-5*fold,hip-2*fold,kneeX,kneeY)
   move('foot'+j,footX,footY,93*fold-sign*step*12+35*jump,.85)
  }
  // Leave the bottle at the first stop while Kindey works down the shelf.
  const stow=ramp(8.1,8.7)
  const bx=mix(16+step*6+15*spray,17,put)
  const by=mix(hip+4-34*spray,211,put)
  let farX=mix(bx-3,15,Math.max(first,stow)),farY=mix(by-4,hip+3,Math.max(first,stow))
  const grip=Math.min(1,carry+climbing+hold(46.95,47.5,48.4,48.7)+hold(57,57.8,58.8,59))
  farX=mix(farX,21-offset+5*carry,grip)
  farY=mix(farY,Math.max(129,hip-23+9*Math.sin(stairs*Math.PI)),grip)
  const returning=ramp(68.99,69.4)
  const heldX=21+(8+step*4)*picked,heldY=mix(211,hip-12+step*4,picked)
  farX=mix(farX,heldX,returning);farY=mix(farY,heldY-5,returning)
  const palm=arm(0,shoulder+6,hip-18,farX,farY)
  move('palm',...palm)
  // The bottle stays in world coordinates when the character turns around.
  move('sprayer',mix(x+bx,101,put)+picked*(x-heldX-101),t<64?by:heldY,-9*spray-9*step*picked,.61)
  const pulse=(t-6)/.64,puff=pulse-Math.floor(pulse)
  parts.mist.style.opacity=pulse>0&&pulse<2?Math.sin(Math.PI*puff):0
  move('mist',15,-20,0,.2+1.35*puff)
  move('trigger',0,0,pulse>0&&pulse<2?14*Math.sin(Math.PI*puff):0)
  // Targets in cabinet coordinates keep the cloth on the painted metal.
  let hx=10-step*11+11*kneel,hy=hip+5-7*kneel
  hx=mix(hx,19-offset+5*carry,grip);hy=mix(hy,Math.max(129,hip-6-7*Math.sin(stairs*Math.PI)),grip)
  hx=mix(hx,28,reach);hy=mix(hy,hip-41,reach)
  const rub=(cx,cy,f)=>{
   hx=mix(hx,cx-x-offset,f)
   hy=mix(hy,cy,f)
  }
  rub(125+3*Math.cos(angle),166+4*Math.sin(angle),first)
  rub(292+3*Math.cos(angle*.72),151+5*Math.sin(angle*.72),second)
  rub(291,166+3*Math.sin(angle*2),touch)
  rub(447+3*Math.cos(angle),99+4*Math.sin(angle),high)
  // Swing the cloth around the visor instead of pulling it through the shoulder.
  const liftArm=Math.max(reach,wipe)
  hx+=10*Math.sin(Math.PI*liftArm)
  const [wx,wy]=arm(1,shoulder+2,hip-18,hx,hy)
  move('wrist',wx+2,wy,9*wipe*Math.sin(angle)-12*step-9*reach)
  move('rag',1,0,7*step+4*Math.sin(phase-1)*walk,.78,.86)
  const [cx,cy,start]=t<16?[137,152,10.4]:t<22.7?[297,143,21.37]:t<30?[305,158,24.1]:[465,97,53.12]
  move('gleam',cx,cy)
  Array.from(parts.gleam.children).forEach((el,j)=>{
   const f=clamp((t-start-j*.36)/1.22)
   el.setAttribute('transform','translate('+[23,-11,6][j]+' '+[6,-13,-24][j]+') rotate('+(f*65-30)+') scale('+Math.sin(Math.PI*f)*(j ? .48 : .8)+')')
  })
 }
 let elapsed=0,previous=0,frame=0,visible=false
 function tick(now){
  if(previous)elapsed+=Math.min(80,now-previous)/1000
  previous=now
  draw(elapsed+2.2)
  frame=requestAnimationFrame(tick)
 }
 function update(){
  cancelAnimationFrame(frame);previous=0
  if(quiet.matches)draw(10.95)
  else if(visible&&!document.hidden)frame=requestAnimationFrame(tick)
 }
 draw(2.2)
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;update()}).observe(shelf)
 quiet.addEventListener('change',update)
 document.addEventListener('visibilitychange',update)
})()
