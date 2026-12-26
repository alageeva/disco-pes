const placements=[["chi", 116, 778, 112, 3, 200, 96, 11, 29, 16, 148, 162], ["borzoi", 6, 1129, 174, 1, 320, 41, 6, 16, 34, 280, 226], ["shepherd", 210, 1059, 222, 3, 288, 36, 7, 51, 28, 182, 237], ["boxer", 192, 1248, 206, 1, 320, 20, 6, 74, 32, 168, 254], ["mutt", -42, 1294, 252, 1, 336, 56, 9, 55, 40, 219, 263], ["basenji", 212, 1429, 182, 1, 272, 38, 6, 42, 42, 222, 186], ["spitz", -14, 1639, 149, 3, 240, 43, 7, 34, 10, 171, 178], ["dachshund", 12, 1629.1, 374.4, 3, 512, 24, 4, 48, 176, 416, 164], ["corgi", 207.55, 1877.85, 152.1, 3, 256, 94, 11, 0, 0, 256, 256], ["spaniel", -14, 1844, 245, 3, 400, 24, 6, 62, 50, 267, 290], ["yorkie", -7, 2048, 160, 3, 256, 51, 8, 32, 37, 172, 176], ["poodle", 70, 2010, 350, 4, 512, 49, 8, 48, 20, 415, 455]]
const labels=['Чихуахуа','Борзая','Овчарка','Боксёр','Дворняжка','Басенджи','Шпиц','Такса','Корги','Спаниель','Йорк','Пудель-диджей']
// December 20–31, independent of the drawing order.
const lineup=["mutt","dachshund","chi","boxer","spitz","borzoi","basenji","yorkie","spaniel","shepherd","corgi","poodle"]
const schedule=lineup.map(name=>placements.findIndex(row=>row[0]===name))
const dayFor=i=>20+schedule.indexOf(i)
const stillOffsets={"chi": [6.548, 5.923, 63.948], "borzoi": [1.949, 5.571, 105.966], "shepherd": [14.746, 2.418, 70.567], "boxer": [-2.131, 5.137, 76.129], "mutt": [5.936, 10.646, 76.712], "basenji": [4.194, -4.1, 88.862], "spitz": [-2.928, 22.736, 106.127], "dachshund": [0.427, 1.751, 98.093], "corgi": [5.775, 4.701, 89.196], "spaniel": [4.296, 2.275, 99.264], "yorkie": [16.434, 4.129, 83.721], "poodle": [0.654, 0.213, 101.166]}
function mountParty(){
 const stage=document.createElement('div')
 stage.id='guests'
 $('main').append(stage)
 const tree=new Image()
 tree.src='mobile/tree.webp?v=2'
 tree.alt=''
 tree.style.cssText='position:absolute;left:3.076923%;top:328.205128cqw;width:94.102564%;z-index:2'
 stage.append(tree)
 // Contact points on the 390px artboard, in the same stacking plane as each guest.
 const shadows={
  borzoi:[90,1228,149,25,-10,.36],
  shepherd:[311,1239,103,15,-1,.25],
  boxer:[287,1429,102,19,0,.24],
  mutt:[69,1514,80,16,0,.17],
  basenji:[319,1579,74,16,0,.24],
  spitz:[59,1748,109,23,1,.21],
  dachshund:[195,1852,260,17,0,.14],
  corgi:[284,2012,114,22,0,.23],
  spaniel:[100,2046,111,19,-3,.19],
  yorkie:[76,2176,105,19,0,.24]
 }
 function contact(parent,z,[x,y,w,h,angle,alpha]){
  const shade=document.createElement('span')
  shade.ariaHidden='true'
  shade.style.cssText='position:absolute;pointer-events:none;left:'+x/3.9+'%;top:'+y/3.9+'cqw;width:'+w/3.9+'%;height:'+h/3.9+'cqw;transform:translate(-50%,-50%) rotate('+angle+'deg);background:radial-gradient(ellipse,#481126 0%,#481126a6 38%,transparent 72%);opacity:'+alpha+';z-index:'+z
  parent.append(shade)
 }
 if(mobile.matches)contact(stage,3,[349,1259,63,10,0,.14])
 if(mobile.matches)for(const [name,,, ,z] of placements)if(shadows[name])contact(stage,z,shadows[name])
 const booth=document.createElement('span')
 booth.ariaHidden='true'
 booth.style.cssText='position:absolute;left:0;top:574.358974cqw;width:100%;height:28.205128cqw;pointer-events:none;z-index:3;filter:blur(1.15cqw)'
 booth.innerHTML='<svg viewBox="0 2240 390 110" width="100%"><path fill="#55152a" opacity=".19" d="M101 2288L170 2251 388 2285 319 2339Z"/></svg>'
 stage.append(booth)
 const guests=placements.map(([name,x,y,w,z,s,count,cols,l,t,a,h],i)=>{
  const el=document.createElement('button'),img=new Image()
  el.disabled=true
  el.ariaLabel=labels[i]+', '+(dayFor(i))+' декабря. Открыть открытку'
  el.style.cssText='position:absolute;left:'+((x+l*w/s)/3.9)+'%;top:'+((y+t*w/s)/3.9)+'cqw;width:'+(a*w/s/3.9)+'%;z-index:'+z
  el.style.aspectRatio=a+'/'+h
  const [left,top,width]=stillOffsets[name]
  img.src='poses/'+name+'.webp'
  img.alt=''
  img.style.cssText='position:absolute;left:'+left+'%;top:'+top+'%;width:'+width+'%;height:auto'
  el.append(img);stage.append(el)
  el.onclick=()=>{opened=dayFor(i)-20;openPostcard(dayFor(i))}
  return el
 })
 const swing=document.createElement('div')
 swing.className='pendulum'
 swing.innerHTML='<div class="chain"></div><img class="mirror" alt="" src="mobile/ball.webp">'
 stage.append(swing)
 if(mobile.matches)contact(swing,1,[171,246,39,9,-18,.32])
 swing.append(guests[0])
 guests[0].style.top=(778+16*112/200-625)/3.9+'cqw'
 swing.querySelector('.mirror').onclick=()=>guests[0].click()
 if(!mobile.matches)layoutDesktop(stage,tree,swing,guests,contact,booth)
 const params=new URLSearchParams(location.search)
 const all=params.get('preview')==='all',preview=params.has('preview')
 let panel,select
 if(preview&&!all){
  panel=document.createElement('aside');panel.id='testDays'
  select=document.createElement('select');select.ariaLabel='День для проверки'
  schedule.forEach((i,k)=>select.add(new Option((k+20)+' декабря · '+labels[i],k)))
  select.onchange=()=>show(+select.value,true)
  function step(label,delta){
   const b=document.createElement('button');b.textContent=label
   b.onclick=()=>show((current+delta+12)%12,true)
   return b
  }
  panel.append(step('‹',-1),select,step('›',1));document.body.append(panel)
 }
 let current=-2,frame=0,opened=-1
 const painters=new Map(), memory=new Set(),sign=$('.jump')
 const key=slot=>'disco-pes:2026:12:'+(slot+20)
 function complete(slot){
  if(memory.has(slot))return true
  try{return (preview?sessionStorage:localStorage).getItem((preview?'test-page:':'')+key(slot))==='1'}catch{return false}
 }
 // Keep each sprite's clock running, but only draw nearby guests.
 const ahead=new Set(), near=new Set(), running=new Set(), wanted=new Set(), loading=new Set()
 const sheets={
  corgi:[89,10,232,232],poodle:[49,7,368,404],dachshund:[25,5,416,164]
 }
 if('IntersectionObserver' in window){
  const preload=new IntersectionObserver(entries=>{
   for(const e of entries){
    const i=guests.indexOf(e.target)
    if(e.isIntersecting)ahead.add(i)
    else ahead.delete(i)
   }
   playback()
  },{rootMargin:Math.max(500,innerHeight)+'px 0px'})
  guests.forEach(el=>preload.observe(el))
  const observer=new IntersectionObserver(entries=>{
   for(const entry of entries){
    const i=guests.indexOf(entry.target)
    if(entry.isIntersecting)near.add(i)
    else near.delete(i)
   }
   playback()
  },{rootMargin:'24px 0px'})
  guests.forEach(el=>observer.observe(el))
 }else guests.forEach((_,i)=>near.add(i))
 function drawAll(now){
  frame=0
  if(document.hidden||dlg.open||!running.size)return
  for(const paint of running)paint(now)
  frame=requestAnimationFrame(drawAll)
 }
 function playback(){
  running.clear()
  if(!document.hidden&&!dlg.open){
   for(const i of wanted)if(near.has(i)&&!painters.has(i)&&!loading.has(i))dance(i)
   for(const i of wanted){
    if(loading.size>=2)break
    if(ahead.has(i)&&!painters.has(i)&&!loading.has(i))dance(i)
   }
   for(const [i,paint] of painters)if(near.has(i))running.add(paint)
  }
  if(!running.size){cancelAnimationFrame(frame);frame=0}
  else if(!frame)frame=requestAnimationFrame(drawAll)
 }
 function dance(i){
  loading.add(i)
  const el=guests[i],[name,,,,,,frames,columns,,,a,h]=placements[i]
  const [count,cols,sw,sh]=sheets[name]||[frames,columns,a,h]
  const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d'),sprite=new Image()
  if(name==='corgi')canvas.style.transform='scaleX(-1)'
  // The boxer's pose begins at (22,5) inside the first sprite cell.
  const boxer=name==='boxer'
  if(boxer){
   const [left,top]=stillOffsets[name]
   canvas.style.transform='translate('+(left-2200/a)+'%,'+(top-500/h)+'%)'
  }
  canvas.width=sw;canvas.height=sh
  canvas.style.height='100%'
  sprite.decoding='async'
  const fps=name==='dachshund'?19.2:24
  sprite.onload=async()=>{
   try{await sprite.decode()}catch{}
   loading.delete(i)
   if(!wanted.has(i)){playback();return}
   const start=boxer?performance.now():0
   let prev=-1
   const paint=now=>{
    const f=Math.floor(Math.max(0,now-start)*fps/1000)%count
    if(prev!==f){
     ctx.clearRect(0,0,sw,sh)
     ctx.drawImage(sprite,f%cols*sw,Math.floor(f/cols)*sh,sw,sh,0,0,sw,sh)
     prev=f
    }
   }
   paint(boxer?start:performance.now())
   el.append(canvas);el.firstChild.style.visibility='hidden'
   painters.set(i,paint);playback()
  }
  sprite.onerror=()=>{loading.delete(i);ahead.delete(i);if(!near.has(i))playback()}
  sprite.src=sheets[name]?'mobile/'+name+'-opt37.webp':'mobile/'+name+'-dance.webp?v='+(name==='borzoi'?30:name==='mutt'?28:26)
 }
 function show(slot,focus){
  current=slot
  const party=all||complete(slot),final=party&&slot===11
  sign.textContent=party?(final?'С Новым годом!':'Вечеринка набирает обороты!'):''
  if(!mobile.matches&&!party)sign.textContent='Найди того, кто сегодня танцует!'
  if(slot<0)sign.textContent='Старт 20 декабря!'
  sign.disabled=slot<0
  sign.ariaLabel=sign.textContent||'Найди того, кто сегодня танцует!'
  swing.classList.toggle('finale',final)
  swing.classList.toggle('moving',slot===2||party&&slot>=2)
  if(select)select.value=slot
  schedule.forEach((i,k)=>{
   const el=guests[i]
   el.disabled=k>slot
   if(k===slot||party&&k<slot){
    wanted.add(i)
   }else{
    el.querySelector('canvas')?.remove()
    el.firstChild.style.visibility=''
    wanted.delete(i);painters.delete(i)
   }
  })
  playback()
  if(postcards[20+slot])prepareFaces(20+slot)
  if(focus)requestAnimationFrame(()=>guests[schedule[slot]].scrollIntoView({block:'center',behavior:'instant'}))
 }
 function confetti(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
  const layer=document.createElement('div')
  layer.className='confetti';layer.ariaHidden='true';document.body.append(layer)
  for(let j=0;j<68;j++){
   const bit=document.createElement('i')
   bit.style.cssText='left:'+Math.random()*100+'%;background:'+['#ffdc68','#fff3dc','#ef5063','#80debd'][j%4]
   layer.append(bit)
   bit.animate([{transform:'translateY(-20px)'},{transform:'translate('+ (Math.random()*180-90)+'px,110vh) rotate(660deg)'}],{duration:1900+Math.random()*1400,delay:Math.random()*650,fill:'both'})
  }
  setTimeout(()=>layer.remove(),4100)
 }
 dlg.addEventListener('close',()=>{
  const day=opened;opened=-1
  if(!all&&day===current&&!complete(day)){
   memory.add(day)
   try{(preview?sessionStorage:localStorage).setItem((preview?'test:':'')+key(day),'1')}catch{}
   show(current,false)
   if(day===11)confetti()
  }
  playback()
 })
 function checkDate(){
  const d=new Date(),date=(d.getFullYear()*100+d.getMonth()+1)*100+d.getDate()
  const i=date<20261220?-1:Math.min(11,date-20261220)
  if(!all&&i!==current)show(i,false)
 }
 if(all)show(11,false)
 else if(preview)show(Math.max(0,Math.min(11,Number.parseInt(params.get('preview'))-20||0)),true)
 else{checkDate();setInterval(checkDate,15000)}
 document.addEventListener('visibilitychange',()=>{if(!preview)checkDate();playback()})
 window.addEventListener('pageshow',()=>{if(!preview)checkDate();playback()})
 if(!preview)window.addEventListener('storage',e=>{if(e.key===key(current))show(current,false)})
 return {playback,active:()=>current<0?sign:guests[schedule[all?0:current]]}
}

