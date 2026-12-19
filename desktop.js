// Coordinates in the 1440 × 2169 desktop frame. Anchor each animation to its still pose.
function layoutDesktop(stage,tree,swing,guests,contact,booth){
 const boxes=[[646,712,63],[181,1022,330],[1090,948,163],[919,1126,130],
 [312,1255,181],[1066,1294,212],[629,1675,188],[372,1827,407],
 [146,1819,211],[90,1484,297],[781,1866,131],[949,1510,476]]
 const shadows=[[674,810,68],[341,1175,260,-7],[1158,1202,160,-1],[983,1372,132],
 [389,1500,130],[1168,1495,198],[723,1811,182],[574,1962,337],
 [251,2017,185],[237,1791,177],[845,2015,131],[1180,1968,468,10]]
 const unit=v=>v/14.4+'cqw'
 const place=(el,x,y,w)=>Object.assign(el.style,{left:unit(x),top:unit(y),width:unit(w)})
 place(tree,405,985,631)
 booth.remove()
 guests.forEach((el,i)=>{
  const [name,,,,z,,,,,,a,h]=placements[i]
  const [left,top,width]=stillOffsets[name]
  const [x,y,w]=boxes[i], size=w*100/width
  place(el,x-left*size/100,y-top*size*h/a/100-(i?0:567.36),size)
  if(i===1){el.style.transform='rotate(2deg)';el.style.transformOrigin='center'}
  if(name==='shepherd'){
   contact(stage,z,[1220/1440*390,1233/1440*390,94/1440*390,4,0,.14])
   el.before(stage.lastElementChild)
  }
  const [cx,cy,sw,r=0]=shadows[i]
  contact(i?stage:swing,z,[cx/1440*390,(cy-(i?0:567.36))/1440*390,sw/1440*390,i===11?14:5,r,.22])
  el.before(el.parentNode.lastElementChild)
 })
 const lights=document.querySelector('.lights')
 lights.setAttribute('viewBox','0 0 1440 510')
 const bulbs=[[18,112],[60,157],[109,211],[155,253],[293,367],[345,400],[410,441],[475,462],[536,481],[900,471],[959,447],[1018,420],[1085,387],[1140,349],[1282,227],[1334,187],[1378,137],[1405,104]]
 lights.querySelectorAll('.spark').forEach((lamp,i)=>{
  if(!bulbs[i])return lamp.remove()
  const [x,y]=bulbs[i]
  for(const [key,val] of Object.entries({cx:x,cy:y,rx:16,ry:20}))lamp.setAttribute(key,val)
 })
}
