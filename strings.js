;(()=>{
 const small=matchMedia('(max-width:767px)').matches
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 if(reduce.matches&&small)return
 const main=document.querySelector('main')
 const width=small?390:1440
 const layers=small?[[0,260,0],[1,260,38],[2,260,62],[3,430,50],[4,460,64],[5,555,128]]:
 [[0,0,0],[1,0,42],[2,195,70],['stars',490,70],[3,320,98],['beads',515,98],[5,425,132]]
 const group=document.createElement('div')
 group.setAttribute('aria-hidden','true')
 group.style.cssText='inset:0;pointer-events:none;overflow:hidden'+(small?';bottom:auto;height:300cqw':'')
 const items=layers.map(([id,y,depth])=>{
  const img=new Image()
  img.alt=''
  img.style.cssText='position:absolute;left:0;top:'+100*y/width+'cqw;width:100%;height:auto'
  if(typeof id==='string'){
   img.style.left=100*520/width+'%'
   img.style.width=100*400/width+'%'
   img.src='strings/'+id+'.png'
  }else if(!small&&id===0)img.src='strings/wall.png'
  else img.src='strings/'+(small?'m':'d')+id+'.webp'
  group.append(img)
  return [img,depth]
 })
 const lights=document.querySelector('.lights')
 lights.style.overflow="visible"
 const movingBulbs=small?document.createElementNS('http://www.w3.org/2000/svg','g'):lights
 if(small){
  movingBulbs.append(...Array.from(lights.querySelectorAll('.spark')).slice(5))
  lights.append(movingBulbs)
 }
 let frame=0,last=-1
 function draw(){
  frame=0
  const w=sceneMetrics.width
  const progress=reduce.matches?0:Math.min(1,Math.max(0,(window.scrollY-sceneMetrics.top)/(w*(small?1.58:.41))))
  const shift=progress*w/width
  if(last===progress*w)return
  last=progress*w
  for(const [img,depth] of items)if(depth)img.style.transform='translate3d(0,'+Math.min(depth*shift,(small?76:88)*w/width)+'px,0)'
  if(small)movingBulbs.style.transform='translate3d(0,'+76*progress+'px,0)'
  else lights.style.transform='translateY('+42*shift+'px)'
 }
 function update(){
  if(frame)return
  const w=sceneMetrics.width
  const y=window.scrollY-sceneMetrics.top
  if(last===w&&y>=w*(small?1.58:.41)&&!reduce.matches)return
  frame=requestAnimationFrame(draw)
 }
 Promise.all(items.map(([img])=>img.decode())).then(()=>{
  main.querySelector('picture').after(group)
  main.classList.add('layered')
  draw()
  addEventListener('scroll',update,{passive:true})
  addEventListener('resize',update)
  addEventListener('pageshow',update)
  reduce.addEventListener('change',update)
 }).catch(()=>group.remove())
})()

