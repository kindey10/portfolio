const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)], sections=all('section'),nav=$('nav'),toggle=$('#toggle'),modal=$('dialog'),link=(url,t)=>'<a class="outline" target="_blank" rel="noopener" href="'+url+'">'+t+'</a>',github='https://github.com/kindey10'
all('.social').forEach(el=>el.innerHTML=Object.entries({github,linkedin:'https://linkedin.com/in/kindey10',leetcode:'https://leetcode.com/u/kindey_10',youtube:'https://www.youtube.com/@kindey10',mail:'mailto:kindey2004@gmail.com'}).map(([n,u])=>'<a aria-label="'+n+'" href="'+u+'" target="_blank">'+icons[n]+'</a>').join(''))
all('[data-icon]').forEach(e=>e.innerHTML=icons[e.dataset.icon]+e.innerHTML)
nav.innerHTML=sections.map(({id},i)=>'<a href="#'+id+'"><small>'+String(i+1).padStart(2,'0')+'</small>'+id+'<span>Ready</span></a>').join('')
toggle.onclick=()=>toggle.setAttribute('aria-expanded',nav.classList.toggle('open'))
nav.onclick=()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded',false)}
let current=-1
function update(){let i=sections.findLastIndex(s=>s.getBoundingClientRect().top<innerHeight*.46);if(i===current)return;current=i;$('#count').textContent=String(i+1).padStart(2,'0')+' / 10';all('nav a').forEach((a,n)=>{a.classList.toggle('active',i===n);a.lastChild.textContent=i===n?'Current':'Ready'})}
window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);update()
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches,idx=0
document.body.classList.toggle("paused",paused)
setInterval(()=>{if(!paused)$('#role').textContent=['Software Developer','ML Researcher','Open Source Contributor','Creative Lead'][++idx%4]},3300)
function show(t,body){$('dialog article').innerHTML='<h3 id="detail">'+t+'</h3>'+body;modal.showModal();modal.scrollTop=0}
$('#close').onclick=()=>modal.close();modal.onclick=e=>{if(e.target===modal){let r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}}
function btn(parent,label,action){let b=document.createElement('button');b.innerHTML=label;b.onclick=action;$(parent).append(b);return b}
const schools=[
['2021','Kendriya Vidyalaya, Memaura','Class X · CBSE · Uttar Pradesh','97%','English, Hindi, Mathematics, Science and Social Studies.','House Captain and Class IX basketball captain.'],
['2023','Kendriya Vidyalaya, Mandovi','Class XII · CBSE · Goa','92%','Physics, Chemistry, Mathematics and Computer Science.',''],
['2023–2027','Banasthali Vidyapith','B.Tech · Computer Science Engineering · Rajasthan','8.17 CGPA','Data structures, algorithms, operating systems, databases and computer networks.','Creative Lead at MSC-BV, drama sub-core at Mayukh ’26 and report writer at Women’s Youth Parliament.']]
const car=$('#car');let last=-1
schools.forEach(([y],i)=>btn('#years',y,()=>{car.value=i*50;car.oninput()}))
car.oninput=()=>{let n=Math.round(car.value/50);if(n===last)return;last=n;let [y,t,d,g,s,a]=schools[n];car.setAttribute('aria-valuetext',t+' '+y);all('#years button').forEach((b,i)=>b.classList.toggle('on',n===i));$('#school').innerHTML='<strong>'+g+'</strong><h3>'+t+'</h3>'+d+'<p>'+s+'</p>'+a};car.oninput()
function rows(id,list){$(id).innerHTML=list.map(([title,role,date,body])=>'<details><summary><b>'+title+'</b><span>'+role+'</span><small>'+date+'</small>'+icons.plus+'</summary><p>'+body+'</p></details>').join('')}
function feature(title,sub,visual,points,stack,actions=''){
show(title,'<div class="feature"><div>'+visual+'</div><article><em>'+sub+'</em><p>'+points[0]+'</p><ul>'+points.slice(1).map(p=>'<li>'+p+'</li>').join('')+'</ul><div class="tech">'+stack.split(' · ').map(s=>'<span>'+s+'</span>').join('')+'</div><div class=buttons>'+actions+'</div></article></div>')}
function preview(f,t){return '<a target="_blank" href="'+f+'"><img src="'+f+'" alt="'+t+'"></a>'}
const jobs=[
['IIRS · ISRO','Remote Sensing & ML Research Intern','Jun – Dec 2026',null,'Dehradun · 1 June – 15 December 2026','Python · Google Earth Engine · Sentinel-2 · scikit-learn · PyTorch',[
'I studied how satellite observations could flag persistent forest loss in Udham Singh Nagar, Uttarakhand. Seasonal changes can look like tree loss in a single image.',
'I processed 7.18 million valid pixels across eight years, combining vegetation, bare soil and built-up indices with checks for persistence and nearby changes.',
'The screening identified 15,886 candidate patches covering 74.74 km². These are areas for follow-up, not confirmed cases of encroachment.',
'I compared four model configurations on 1,000 samples using five spatial folds. The multi-index random forest averaged an F1 score of 78.04%.']],
['SAG · DRDO','Quantum Computing Research Intern','May – Jul 2025',null,'Scientific Analysis Group, New Delhi · 13 May – 10 July 2025','Python · Qiskit · Aer',[
'I built reversible arithmetic circuits and compared ways to express the same operation with different sequences of quantum gates.',
'I checked the simulated outputs and tracked circuit depth as I changed the design.',
'I also simulated the BB84 and coherent one-way quantum communication protocols in Python.']],
['OTAmation Tech Labs','IoT Strategy & Development Intern','Jul – Oct 2024',null,'Indore · Embedded development','C++ · ESPHome · SPI · RFID',[
'I developed firmware for an RFID door lock using a Wemos D1 Mini controller and an RC522 card reader.',
'I debugged communication between the reader and controller over SPI and worked on the firmware’s memory use.',
'I reduced firmware memory use to work within the limits of the controller.']],
['InternsElite','Artificial Intelligence Intern','Jan – Mar 2024',null,'3 January – 10 March 2024','Artificial intelligence',[
'I completed an AI internship during my first year at Banasthali. I later explored the field through browser-based object detection in Vision-46 and satellite time-series analysis at IIRS.']],
['Social Summer of Code','Open Source Participant','Season 3','ssoc.webp','Social Summer of Code · Season 3','Open source · Git · GitHub',[
'I participated in the third season of Social Summer of Code. My wider open-source work includes contributions to Quinn across software design, cloud operations and reliability testing.']]]
jobs.forEach(([n,r,d,f,s,k,p],i)=>{
 const logo=['isro.webp','drdo.webp','ota.svg','interns.webp','p15.webp'][i]
 const art='<div class="brandpic"><img loading="lazy" src="'+logo+'" alt=""></div>'
 btn('#jobs',art+'<b>'+n+'</b><span>'+r+'</span><small>'+d+'</small>',()=>feature(r,n+' · '+s,art,p,k,f?link(f,'Certificate'):''))
})
const groups=[
['Languages',[
 ['Python','IIRS · ISRO|SAG · DRDO','I processed satellite images and simulated quantum circuits.'],
 ['JavaScript','Vision-46|VeritAz','I connected browser camera input to object detection and built video checks for a Chrome extension.'],
 ['C++','OTAmation Tech Labs','I wrote firmware for an RFID lock and debugged the card reader connection.'],
 ['SQL','Sanskrit Setu|BreatheESG','I worked with relational data for pronunciation practice and record reviews.'],
 ['TypeScript','Programming practice','Types for function inputs, objects and API responses.'],
 ['Java','Programming practice','Classes, collections and object-oriented programming.'],
 ['C','Programming practice','Pointers, arrays and memory management.']]],
['Frontend & deployment',[
 ['React','F1 PitWall|BreatheESG','I built dashboard panels and a review interface for submitted records.'],
 ['HTML','Vision-46','I structured the controls for camera access and text recognition.'],
 ['CSS','Portfolio','I used media queries to adapt the sidebar and project grid to smaller screens.'],
 ['Web Speech API','Vision-46','I turned recognised text and object labels into spoken feedback.'],
 ['Three.js','F1 PitWall','I used a 3D scene to show race replays.'],
 ['Vercel','Vision-46|BreatheESG','I deployed the accessibility app and review console frontend.'],
 ['Render','BreatheESG','I deployed the API separately from the React frontend.']]],
['Backend & databases',[
 ['FastAPI','F1 PitWall','I served race data and handled non-blocking session loading.'],
 ['WebSockets','F1 PitWall','I streamed telemetry to the dashboard during replays.'],
 ['Django','BreatheESG','I built a backend for ingesting and reviewing operational data.'],
 ['Django REST Framework','BreatheESG','I implemented five endpoints for three sources of operational data.'],
 ['Node.js','API take-home project','I built a service that checks permissions before executing requests.'],
 ['Express','API take-home project','I routed requests and validated their inputs with Zod.'],
 ['REST APIs','BreatheESG|F1 PitWall','I built endpoints for CSV ingestion and race session loading.'],
 ['PostgreSQL','Sanskrit Setu','I worked with learner data for pronunciation feedback.'],
 ['SQLite','BreatheESG','I stored submitted records and review decisions.'],
 ['MySQL','Database practice','Relational tables, joins and SQL queries.'],
 ['RBAC','API take-home project','I restricted actions according to the caller’s role and permissions.']]],
['ML & data',[
 ['PyTorch','IIRS · ISRO','I trained temporal networks on satellite observations and verified saved checkpoints.'],
 ['scikit-learn','IIRS · ISRO','I evaluated random forests using five spatial folds.'],
 ['Google Earth Engine','IIRS · ISRO','I processed eight years of Sentinel-2 imagery.'],
 ['CNN','IIRS · ISRO','I compared a temporal CNN-LSTM with other models for forest change screening.'],
 ['LSTM','IIRS · ISRO','I modelled changes in satellite observations over time.'],
 ['Random Forest','IIRS · ISRO','I compared vegetation-only and multi-index models using spatial cross-validation.'],
 ['Feature Engineering','IIRS · ISRO','I combined vegetation, soil and built-up indices to screen for persistent change.'],
 ['TensorFlow','Machine learning practice','Building and training neural networks.'],
 ['NumPy','Data analysis practice','Numerical arrays and vectorised operations.'],
 ['pandas','Data analysis practice','Cleaning, grouping and comparing tabular observations.'],
 ['Rasterio','Geospatial analysis practice','Reading raster bands and working with georeferenced data.'],
 ['Qiskit','SAG · DRDO','I simulated reversible circuits and compared circuit depth.']]],
['Computer vision',[
 ['TensorFlow.js','Vision-46','I ran a pretrained detection model directly in the browser.'],
 ['COCO-SSD','Vision-46','I identified objects in frames from the camera.'],
 ['Object Detection','Vision-46','I filtered repeated detections to reduce unnecessary voice alerts.'],
 ['Tesseract.js','Vision-46','I extracted printed text from camera images.'],
 ['OCR','Vision-46','I connected text recognition to spoken feedback.'],
 ['Computer Vision','Sanskrit Setu','I mapped lip movements to visemes for pronunciation feedback.'],
 ['MediaPipe','Facial landmark analysis','I worked with face landmarks to track visible movements.'],
 ['OpenCV','Computer vision practice','Image processing and frame analysis.']]],
['Cloud & tools',[
 ['Git','Quinn|Personal projects','I tracked source changes and managed contributions.'],
 ['GitHub','Open source|Personal projects','I maintain project repositories and share code.'],
 ['Cloud & DevOps','Quinn','I contributed to cloud operations and software reliability work.'],
 ['AWS','Cloud fundamentals','Compute, storage and deployment concepts.'],
 ['Azure','Cloud fundamentals','Cloud services and application hosting.'],
 ['Docker','Development tools','Container images and reproducible environments.'],
 ['GitHub Actions','Automation practice','Workflow triggers and automated checks.'],
 ['CI/CD','DevOps practice','Automating build, test and deployment steps.'],
 ['Linux','Development tools','Shell commands, processes and file permissions.'],
 ['Postman','API testing practice','Sending requests and inspecting responses.']]],
['Engineering & testing',[
 ['System Design','Quinn|F1 PitWall','I considered component dependencies and separated replay processing from the dashboard.'],
 ['Testing','Quinn','I checked how code changes affected existing behaviour.'],
 ['Unit Testing','Testing practice','Checking individual functions against expected results and edge cases.'],
 ['API Testing','API practice','Checking inputs, error responses and permissions.'],
 ['Debugging','OTAmation Tech Labs','I debugged SPI communication between a reader and its controller.'],
 ['RFID','OTAmation Tech Labs','I programmed a door lock to check RFID cards before granting access.'],
 ['OOP','Programming practice','Classes, encapsulation and inheritance.']]],
['Computer science',[
 ['Data Structures and Algorithms','C++ practice','I solve problems involving trees, graphs and dynamic programming.'],

 ['Database Management Systems','B.Tech coursework','Relational design, normalisation and transactions.'],
 ['Operating Systems','B.Tech coursework','Processes, memory management and scheduling.'],
 ['Computer Networks','B.Tech coursework','Protocols, routing and client-server communication.'],
 ['Software Engineering','B.Tech coursework','Design, implementation, testing and maintenance.']]]
]
groups.forEach(([title,items],i)=>{
 $('#stack').insertAdjacentHTML('beforeend','<article><h3>'+title+'</h3><div class=chips id=s'+i+'></div></article>')
 items.forEach(([name,places,detail])=>btn('#s'+i,name,()=>show(name,'<p><strong>'+places.split('|').join(' · ')+'</strong></p><p>'+detail+'</p>')))
})
const projects=[
['F1 PitWall','FastAPI · React · Three.js','I extended a race replay engine with ten dashboard panels. WebSockets stream telemetry, and cached Apache Arrow sessions let the dashboard reuse previously processed race data.','kindey-f1-pitwall-ai'],
['Vision-46','TensorFlow.js · OCR · Web Speech','A browser-based assistant that identifies objects and reads text aloud. I filtered repeated detections so the same object wouldn’t trigger a constant stream of voice alerts. Winner at HackVerse 2025.','Vision-46','https://vision-46-9ba1.vercel.app/'],
['VeritAz','JavaScript · Chrome · Canvas','Our HackCelestia project checks live media and chat for signs of manipulation. I worked on six analysis modules, event-driven chat processing and a 40-frame video baseline.','Veritas'],
['BreatheESG','Django REST · React · SQLite','I built a review tool with five REST endpoints for three sources of operational data. It validates records before approval and locks completed reviews. The frontend runs on Vercel and the API on Render.','Breathe_Esg_review','https://breathe-esg-review.vercel.app/'],
['Sanskrit Setu','Computer vision · PostgreSQL','I co-developed a Sanskrit tutor that compares facial landmarks with the mouth shapes associated with speech sounds to give pronunciation feedback. Indian patent application 202611080620 was published on 14 August 2026.'],
['Quinn','Open source · DevOps · Testing','As an open-source contributor, I worked on system design, cloud operations and software reliability testing.']]
const projectPhotos=[[11,12,13,14],[5,2,3,4],[9,7,8,6],[10],[1],[15]]
const captions=['','Sanskrit Setu login and lesson path','Testing text recognition with a handwritten sign','Demonstrating Vision-46 to the judges','Presenting the live camera view','Vision-46 team and browser interface','Our HackCelestia team with the first-place trophies','VeritAz analysing a video call and a suspicious chat message','HackCelestia prize presentation','VeritAz extension by Team AZTECH','BreatheESG data review console','WebGL circuit replay','First-person cockpit view','Driver telemetry comparison','Race session selection','Social Summer of Code contributor badge']
const photo=n=>'p'+n+'.webp'
function gallery(nums,labels=captions){
 const src=n=>labels===captions?photo(n):n
 const full=n=>'<a href="'+src(n)+'" target="_blank" rel="noopener" aria-label="Enlarge image"><img alt="'+labels[n]+'" src="'+src(n)+'"></a><figcaption>'+labels[n]+'</figcaption>'
 const markup='<figure class="gallery">'+full(nums[0])+'</figure>'
 if(nums.length===1)return markup
 return markup+'<div class="thumbs">'+nums.map((n,i)=>'<button aria-label="'+labels[n]+'" aria-pressed="'+(i===0)+'" data-pick="'+i+'"><img src="'+src(n)+'" alt=""></button>').join('')+'</div>'
}
modal.addEventListener('click',e=>{
 const pick=e.target.closest('[data-pick]');if(!pick)return
 const fig=$('dialog .gallery'),url=pick.querySelector('img').src,alt=pick.getAttribute('aria-label')
 fig.querySelector('a').href=url;fig.querySelector('img').src=url;fig.querySelector('img').alt=alt;fig.querySelector('figcaption').textContent=alt
 all('dialog [data-pick]').forEach(b=>b.setAttribute('aria-pressed',b===pick))
})
const results={
1:['HackVerse 2025','First place',3,'image(5).webp','gMmJy_KU'],
2:['HackCelestia 2026','First place',6,null,'gUkKZTV7'],
4:['Technoverse 2026','Third place',1,'image(4).webp']}
const summaries=[
'A race replay dashboard that lets you follow the field, switch to a driver’s cockpit and compare laps without losing your place.',
'Our team built a browser assistant that describes nearby objects and reads printed text aloud. I worked on the text-to-speech component.',
'Team AZTECH built a Chrome extension that flags suspicious media, messages and links during a video call. It gives users signals to investigate before they trust a request.',
'A full-stack review console that lets analysts trace each activity record from the original upload to an approved entry for environmental reporting.',
'We designed a Sanskrit tutor that pairs vocabulary and sentence practice with visual feedback on pronunciation.',
'I contributed to Quinn, an open-source project, across system design, cloud operations and software reliability testing.']
const notes=[
['I extended a replay engine with ten React panels. A FastAPI service streams session telemetry over WebSockets so the car positions and timing displays follow the same replay clock.',
'Three.js renders the circuit in WebGL. In cockpit view, the steering wheel displays speed, braking, throttle, tyre and DRS data for the selected driver.',
'Overlaying two drivers’ traces makes it possible to compare braking points and gear changes. Cached Apache Arrow sessions avoid processing the same race again.'],
['TensorFlow.js runs COCO-SSD on the camera feed to identify objects. Tesseract.js extracts text when the user wants to read a sign or document.',
'I used the Web Speech API to turn results into spoken cues. Filtering repeated detections avoids announcing the same object on every frame.',
'For our live demo, we held a handwritten sign in front of a laptop camera and showed the audience how the assistant responded.'],
['Six modules cover live video, audio, media files, chat, screenshots and URLs. The extension processes incoming messages as they appear.',
'I used the Canvas API to sample video frames and establish a 40-frame baseline for comparing changes over time.',
'Our demo paired the live video feed with a simulated urgent account alert in chat. The extension highlights the message so the user can review it in context.'],
['I built five ingestion endpoints with Django REST Framework for three operational data sources. The console preserves raw values alongside standardised ones.',
'Validation separates failed rows from records an analyst can review. The example dashboard shows 25 source rows, with 16 ready for review and nine that failed validation.',
'Reviewers can approve or reject entries and lock approved records after sign-off. The React frontend runs on Vercel and the API on Render.'],
['The interface separates guided lessons from practice. Learners can follow a sequence of exercises and revisit individual sounds.',
'The articulation component tracks landmarks around the mouth and compares them with visemes, the visible shapes associated with speech sounds. PostgreSQL supports the learning data.',
'Indian patent application 202611080620, “Sanskrit Pronunciation and Lexical Learning System Using Viseme-Based Articulation Assessment”, was published on 14 August 2026.'],
['I took part in design discussions about how components interact and what a change in one part of the system means for the rest.',
'My contribution included cloud and DevOps work alongside reliability testing. I focused on checking how changes affected existing behaviour.',
'The badge shown here recognises my participation in Social Summer of Code, Season 3.']]
const stacks=['FastAPI · React · WebSockets · Three.js · Apache Arrow','TensorFlow.js · COCO-SSD · Tesseract.js · Web Speech API','JavaScript · Chrome Extensions · Canvas API','Django REST Framework · React · SQLite · Vercel · Render','Computer vision · Visemes · PostgreSQL','System design · DevOps · Testing']
function proofs(i){
 const a=results[i];if(!a)return i===5?'<button data-doc="ssoc.webp">SSOC certificate</button>':''
 return (a[3]?'<button data-doc="'+a[3]+'">Certificate</button>':'')+(a[4]?link('https://lnkd.in/p/'+a[4],'Post'):'')
}
function openProject(i,award=false){
 const [t,s,p,r,l]=projects[i],a=results[i],imgs=[...projectPhotos[i]]
 if(award)imgs.unshift(...imgs.splice(imgs.indexOf(a[2]),1))
 const win=a?'<p class="result">'+a[1]+' · '+a[0]+' with '+t+'</p>':''
 show(award?a[0]+' · '+t:t,'<div class="feature project"><div>'+gallery(imgs)+'</div><article>'+win+'<p class="summary">'+summaries[i]+'</p><ul>'+notes[i].map(n=>'<li>'+n+'</li>').join('')+'</ul><div class=tech>'+stacks[i].split(' · ').map(n=>'<span>'+n+'</span>').join('')+'</div><div class="proof actions">'+(r?link(github+'/'+r,'GitHub'):'')+(l?link(l,'Live demo'):'')+proofs(i)+'</div></article></div>')
}
projects.forEach(([t,s],i)=>btn('#work','<img loading="lazy" class="projectpic" src="'+photo(projectPhotos[i][0])+'" alt=""><b>'+t+'</b><small>'+s+'</small><span>'+summaries[i]+'</span>',()=>openProject(i)))
rows('#roles',[
['Creative Lead','Microsoft Student Chapter · BV','2026–27','I lead a 12-member team across design, content and social media, coordinating event campaigns with technical and operations leads.'],
['Drama Team Sub-Core','Mayukh ’26','Jan – Feb 2026','As a member of the drama sub-core team, I helped coordinate the cultural programme for Mayukh ’26, Banasthali’s annual festival.'],
['Technical Content Strategist','AlgoByte Banasthali','Oct 2023 – Oct 2024','I planned and edited technical content for the student chapter.'],
['Report Writer','Women’s Youth Parliament','Feb 2024','I wrote a report on the proceedings of the Women’s Youth Parliament held at Banasthali Vidyapith on 17 and 18 February 2024.'],
['Radio Jockey & Technician','90.4 MHz','Campus radio','I hosted programmes on 90.4 MHz and supported the technical side of campus radio broadcasts.']])
const documents={
'image(5).webp':['HackVerse 2025','Our team won first place with Vision-46 at Banasthali Vidyapith on 9–10 March 2025.'],
'image(4).webp':['Technoverse 2026','We placed third with Sanskrit Setu at the ACM Student Chapter event on 21 February 2026.'],
'ssoc.webp':['Social Summer of Code','My Season 3 participation certificate recognises my involvement in the open-source programme.'],
'image(7).webp':['Women’s Youth Parliament','I documented the proceedings as a report writer at Banasthali Vidyapith on 17–18 February 2024.'],
'sheideates.webp':['She Ideates','My entry reached the top 15 out of 200. This certificate records my participation in the GeeksforGeeks ideathon.'],
'myntra.webp':['Myntra HackerRamp','Our team advanced to the third round of WeForShe 2024. This certificate covers participation in Phase 1.'],
'azure.webp':['Azure Ideathon','Microsoft Azure recognised my participation and contribution to the ideathon at Banasthali Vidyapith.'],
'bobble.webp':['Bobble AI Hackathon','I took part in Hackathon 24, an innovation event with Bobble AI and the Atal Incubation Centre at Banasthali.']}
function cert(f){
 const [name,info]=documents[f]
 $('#paper article').innerHTML='<h3 id="docTitle">'+name+'</h3><p>'+info+'</p><img src="'+f+'" alt="'+name+' certificate">'+link(f,'Full size')
 $('#paper').showModal();$('#paper').scrollTop=0
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-doc]');if(b)cert(b.dataset.doc)})
;[1,2,4].forEach(i=>{
 const [event,place]=results[i]
 const name=event.split(' ')[0], project=projects[i][0]
 const trophy=btn('#awards','<i>'+(i===4?'3rd':'1st')+'</i><span><b>'+name+'</b><small>'+project+'</small></span>',()=>openProject(i,true))
 trophy.setAttribute('aria-label',event+' · '+place+' · '+project+' · View details')
 trophy.title=event+' · '+place

})
;[['Smart India Hackathon','Top 5 · Internal round, 2024'],['She Ideates','Top 15 of 200 · GeeksforGeeks','sheideates.webp'],['Myntra HackerRamp','Round 3 shortlist · WeForShe 2024','myntra.webp']].forEach(([t,s,f])=>$('#others').insertAdjacentHTML('beforeend','<article><div><b>'+t+'</b><small>'+s+'</small></div>'+(f?'<div class=proof><button data-doc="'+f+'">Certificate</button></div>':'')+'</article>'))
;['image(7).webp','azure.webp','bobble.webp'].forEach(f=>btn('#certs',documents[f][0],()=>cert(f)))
;[['Swimming','My little escape','I started swimming at three. Being in the water always takes me back to Brichgunj, Port Blair, like revisiting a little piece of my childhood.',0],
['Running','My version of therapy','I started running to clear my head when things got messy. Turns out, running away from your problems is occasionally productive.','running.webp'],
['Basketball','Once a captain','I captained my school basketball team in ninth grade. I still love the competition and the satisfaction of a perfect basket.',2],
['Singing, guitar & concerts','From my first chords to sing-alongs','I picked up the guitar at ten because I loved singing. These days I organise my own little concerts and guitar sing-alongs. My favourite moment is when everyone joins in and I can finally forget the backstage chaos.','45.webp'],
['Dosa','A Sunday tradition','Growing up, Sundays meant dosa with my family. Somewhere along the way, a weekly ritual turned into my forever comfort food. Some traditions are simply non-negotiable.',3],
['Beaches','An island girl at heart','Perhaps it’s the Port Blair connection, but the sound of waves, salty air and endless blue will always feel a little like home.','beach.webp'],
].forEach(([t,n,d,f])=>{
 const pic='<div class=photo style="background:'+(typeof f==='string'?'url('+f+') center 58%/cover':'url(hobbies.webp) '+f%2*100+'% '+Math.floor(f/2)*100+'%/200% 200%')+'"></div>'
 btn('#fun',pic.replace("style=", "data-bg=")+'<b>'+t+'</b>',()=>show(n,(f==='45.webp'?gallery(['45.webp','57.webp','06.webp'],{'45.webp':'A guitar afternoon under the bougainvillea','57.webp':'Getting ready for a sing-along','06.webp':'Guitar in the sunshine'}):pic)+'<p>'+d+'</p>'))
})
$('#paper button').onclick=()=>$('#paper').close()

const channels={
 mail:['Email','kindey2004@gmail.com'],linkedin:['LinkedIn','in/kindey10'],
 github:['GitHub','@kindey10'],leetcode:['LeetCode','kindey_10'],youtube:['YouTube','@kindey10']
}
for(const [key,[name,handle]] of Object.entries(channels)){
 const tile=document.querySelector('header .social a[aria-label="'+key+'"]').cloneNode(true)
 tile.removeAttribute('aria-label')
 tile.rel='noopener noreferrer'
 tile.innerHTML+='<span><strong>'+name+'</strong><small>'+handle+'</small></span><b aria-hidden="true">↗︎</b>'
 $('#connections').append(tile)
}
const hobbyImages=all('#fun [data-bg]')
function revealPhoto(el){el.style.cssText=el.dataset.bg;el.removeAttribute('data-bg')}
if('IntersectionObserver' in window){
 const preloadPhotos=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries)if(isIntersecting){
   revealPhoto(target)
   preloadPhotos.unobserve(target)
  }
 },{rootMargin:'450px 0px'})
 hobbyImages.forEach(el=>preloadPhotos.observe(el))
}else hobbyImages.forEach(revealPhoto)

const lane=document.createElement('div')
lane.id='lane'
lane.setAttribute('aria-hidden','true')
lane.innerHTML='<img src="car.webp" draggable="false" alt="">'
document.body.append(lane)
const desktop=matchMedia('(min-width:961px) and (pointer:fine) and (forced-colors:none)')
function follow(){
 document.documentElement.classList.toggle('raceScroll',desktop.matches)
 if(!desktop.matches)return
 const fraction=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)
 lane.firstChild.style.top=26+Math.max(0,Math.min(1,fraction))*(lane.clientHeight-52)+'px'
}
let grab=0
function seek(e){
 const f=(e.clientY-grab-26)/(lane.clientHeight-52)
 window.scrollTo({top:f*(document.documentElement.scrollHeight-innerHeight),behavior:'instant'})
}
lane.onpointerdown=e=>{
 if(e.button!==0)return
 grab=e.target===lane?0:e.clientY-parseFloat(lane.firstChild.style.top)
 lane.setPointerCapture(e.pointerId)
 seek(e)
}
lane.onpointermove=e=>{if(lane.hasPointerCapture(e.pointerId))seek(e)}
addEventListener('scroll',follow,{passive:true})
addEventListener('resize',follow)
desktop.addEventListener('change',follow)
new ResizeObserver(follow).observe(document.body)
follow()
