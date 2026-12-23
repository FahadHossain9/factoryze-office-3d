import { rooms, closeups, overview } from './rooms.js'

const $ = selector => document.querySelector(selector)
const all = selector => [...document.querySelectorAll(selector)]
const paths = {
  cube:'M12 2 2 7v10l10 5 10-5V7L12 2ZM2 7l10 5 10-5M12 12v10',
  plan:'M3 3h18v18H3zM11 3v18M11 13h10M3 9h8',
  photo:'M3 4h18v16H3zM3 17l6-6 4 4 3-3 5 5M16 8h.1',
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  moon:'M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z',
  sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
  door:'M4 21h16M6 21V3h12v18M14 12h1',
  glass:'M3 4h18v16H3zM12 4v16M6 12l3-3m6 6 3-3',
  sofa:'M5 11V8q0-3 3-3h8q3 0 3 3v3M5 19v2m14-2v2M3 17v-5a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v5q0 2-2 2H5q-2 0-2-2Z',
  reset:'M4 4v6h6M4 10a8 8 0 1 1 1 7',
  layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
  plus:'M5 12h14M12 5v14',minus:'M5 12h14',expand:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
  close:'M5 5l14 14M19 5 5 19',prev:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7'
}
const icon = key => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[key]}"/></svg>`
function button(parent,html,action,label){
  const b=document.createElement('button')
  b.innerHTML=html
  if(label){ b.title=label; b.setAttribute('aria-label',label); b.className='square' }
  b.onclick=action
  $(parent).append(b)
  return b
}
function theme(dark){
  document.documentElement.classList.toggle('dark',dark)
  $('#theme').innerHTML=icon(dark?'sun':'moon')
  $('#theme').setAttribute('aria-label',dark?'Use light theme':'Use dark theme')
  try{localStorage.setItem('officeTheme',dark?'dark':'light')}catch{}
}
let dark=matchMedia('(prefers-color-scheme: dark)').matches
try{dark=(localStorage.getItem('officeTheme')??(dark?'dark':'light'))==='dark'}catch{}
theme(dark)
$('#theme').onclick=()=>theme(dark=!dark)

const drawer=$('#drawer'), box=$('#lightbox')
for(const dialog of [drawer,box]){
  const close=dialog.querySelector('.close')
  close.innerHTML=icon('close')
  close.onclick=()=>dialog.close()
  dialog.onclick=e=>{if(e.clientX<dialog.offsetLeft || e.clientY<dialog.offsetTop)dialog.close()}
}
let slides, index, prefix
function slide(step){
  index=(index+step+slides.length)%slides.length
  const {src,title}=slides[index]
  $('#lightbox img').src=src
  $('#lightbox img').alt=prefix+title
  $('#lightbox p').textContent=prefix+title+'  ·  '+(index+1)+' / '+slides.length
}
for(const [key,step] of [['prev',-1],['next',1]]){
  $('.'+key).innerHTML=icon(key)
  $('.'+key).onclick=()=>slide(step)
}
box.onkeydown=e=>{
  if(e.key==='ArrowLeft')slide(-1)
  if(e.key==='ArrowRight')slide(1)
}
let swipe
box.ontouchstart=e=>{swipe=e.touches[0].clientX}
box.ontouchend=e=>{
  const dx=e.changedTouches[0].clientX-swipe
  if(Math.abs(dx)>55)slide(dx<0?1:-1)
}
function cards(parent,images,room='',isRooms=false){
  $(parent).replaceChildren()
  images.forEach(({src,title},i)=>button(parent,
    `<img loading="lazy" src="${src}" alt=""><span>${title}${icon(isRooms?'next':'expand')}</span>`,()=>{
      if(isRooms)return selectRoom(rooms[i])
      slides=images;index=i;prefix=room?room+' · ':''
      slide(0);box.showModal()
    }))
}
let highlight=()=>{}
function selectRoom(room){
  $('#roomName').textContent=room.name
  $('#size').textContent=room.size
  cards('.inside .grid',room.images,room.name)
  $('ul').innerHTML=room.items.map(item=>'<li>'+item+'</li>').join('')
  room.tab.classList.add('active')
  highlight(room)
  drawer.showModal()
  drawer.scrollTop=0
}
drawer.onclose=()=>{
  rooms.forEach(r=>r.tab.classList.remove('active'))
  highlight(null)
}
const tabs=['3D Model','Rooms (4-wall views)','Furniture & Glass Close-Ups','Overview Renders']
const collections=[null,rooms.map(r=>({src:r.images[4].src,title:r.name})),closeups,overview]
function section(n){
  all('nav button').forEach((b,i)=>{
    b.classList.toggle('active',i===n)
    b.setAttribute('aria-pressed',i===n)
  })
  $('#gallery').hidden=!n
  $('#model').hidden=!!n
  if(n){
    $('#gallery h2').textContent=tabs[n]
    cards('#gallery .grid',collections[n],'',n===1)
  }
}
tabs.forEach((name,i)=>button('nav',icon(['cube','grid','sofa','photo'][i])+name,()=>section(i)))
section(0)

const layers=[
  ['Electrical','Electrical Points'],['Internet_AP','Internet & AP Lines'],
  ['Fans_Lights','Fans & Lights'],['Furniture','Furniture'],['Glass','Glass Partitions'],['Room_Labels','Room Labels']
]
$('#layers').innerHTML='<strong>'+icon('layers')+'Layers</strong>'+layers.map(([id,label])=>
  `<label><input type="checkbox" value="${id}" ${id==='Room_Labels'?'':'checked'}>${label}</label>`).join('')
$('#switcher').innerHTML='<strong>'+icon('plan')+'Rooms</strong>'
for(const r of rooms){
  const [x,y,X,Y]=r.rect
  const mini=`<svg aria-hidden="true" viewBox="-20 -20 635 450"><path d="M0 0H595V310H376L329 410H0ZM158 0V410M0 214H158M158 251H376M373 0V310M373 222H595" stroke="currentColor" stroke-width="25" fill="none" opacity=".55"/><rect x="${x}" y="${410-Y}" width="${X-x}" height="${Y-y}" fill="currentColor"/></svg>`
  r.tab=button('#switcher',mini+r.name,()=>selectRoom(r))
}
$('#legend').innerHTML='<strong>Legend</strong>'+['Switchboards','Sockets / DB','AP units & internet cables','Power/network trunk','AC prep'].map((name,i)=>
  `<span><i style="background:#${['f9cd19','ed4141','ea29c0','ff8c21','16cce3'][i]}"></i>${name}</span>`).join('')
$('#totals').innerHTML=['22 Chairs','10 Matching tables','9 Windows','3 Veranda glass doors','14 Light fixtures','6 Ceiling fans','3 Wi-Fi APs'].map(s=>'<div>'+s.replace(/^(\d+)/,'<b>$1</b>')+'</div>').join('')

const presets=['3D Isometric','Top-Down 2D Plan','Main Entrance View','Room 3 Glass','MikroTik & Lounge','Reset View']
let go=()=>{},zoom=()=>{}
presets.forEach((name,i)=>button('#views',icon(['cube','plan','door','glass','sofa','reset'][i])+name,()=>go(i===5?0:i)))
function activeView(n){
  all('#views button').forEach((b,i)=>{b.classList.toggle('active',i===n);b.setAttribute('aria-pressed',i===n)})
}
activeView(0)
button('#tools',icon('plus'),()=>zoom(.8),'Zoom in')
button('#tools',icon('minus'),()=>zoom(1.25),'Zoom out')
button('#tools',icon('expand'),()=>{
  const stage=$('#stage')
  stage.classList.toggle('expanded')
  document.body.classList.toggle('expanded',stage.classList.contains('expanded'))
},'Toggle full screen')
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!box.open&&!drawer.open&&$('#stage').classList.contains('expanded'))$('#tools button:last-child').click()
})
if(matchMedia('(pointer:coarse)').matches)$('#help').textContent='Drag to orbit · Two fingers to pan or pinch to zoom'

function fallback(){
  $('#loading').hidden=true
  $('#fallback').hidden=false
  $('#fallback span').textContent='3D unavailable. Explore the room views below or check WebGL and your connection.'
  $('#fallback button').onclick=()=>location.reload()
  $('#layers').hidden=true
  $('#markers').hidden=true
  $('#views').hidden=true
  if($('#stage').classList.contains('expanded'))$('#tools button:last-child').click()
}
start().catch(fallback)

async function start(){
  const [T,{GLTFLoader},{OrbitControls}]=await Promise.all([
    import('three'),import('three/addons/loaders/GLTFLoader.js'),import('three/addons/controls/OrbitControls.js')
  ])
  const canvas=document.createElement('canvas')
  const context=canvas.getContext('webgl2',{alpha:true,antialias:true})
  if(!context)return fallback()
  const renderer=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true})
  $('#scene').append(canvas)
  canvas.addEventListener('webglcontextlost',fallback)
  renderer.shadowMap.enabled=true
  renderer.shadowMap.type=T.PCFSoftShadowMap
  renderer.shadowMap.autoUpdate=false
  renderer.toneMapping=T.ACESFilmicToneMapping
  renderer.toneMappingExposure=1.12
  const scene=new T.Scene(), V=T.Vector3
  const camera=new T.PerspectiveCamera(36,1,.035,450)
  const controls=new OrbitControls(camera,canvas)
  controls.enableDamping=true
  controls.minDistance=.65
  controls.maxDistance=180
  controls.maxPolarAngle=Math.PI*.495
  const center=new V(7.55,1.1,-5.2)
  const sun=new T.DirectionalLight(0xfff6e8,2.25)
  sun.position.set(1,16,2)
  sun.target.position.copy(center)
  sun.castShadow=true
  sun.shadow.mapSize.setScalar(innerWidth<750?1024:2048)
  Object.assign(sun.shadow.camera,{left:-11,right:11,bottom:-11,top:11,near:.1,far:40})
  sun.shadow.normalBias=.018
  scene.add(new T.HemisphereLight(0xf5faff,0xe7dfd3,1.85),sun,sun.target)
  const ground=new T.Mesh(new T.PlaneGeometry(45,45),new T.ShadowMaterial({opacity:.15}))
  ground.rotation.x=-Math.PI/2
  ground.position.set(center.x,-.115,center.z)
  ground.receiveShadow=true
  scene.add(ground)

  const {scene:model}=await new GLTFLoader().loadAsync('./assets/factoryze_office.glb',e=>{
    if(e.total)$('progress').value=e.loaded/e.total
  })
  scene.add(model)
  model.traverse(o=>{
    if(o.isMesh){o.castShadow=!o.material.transparent;o.receiveShadow=true}
  })
  let dirty=true
  function sync(){
    for(const input of all('#layers input'))model.getObjectByName(input.value).visible=input.checked
    renderer.shadowMap.needsUpdate=true
    dirty=true
  }
  $('#layers').onchange=sync
  sync()
  const inch=.0254, zones=[]
  // Check smaller zones first where the hall overlaps the common washroom.
  for(const r of rooms){
    const [x,y,X,Y]=r.rect
    const plane=new T.Mesh(new T.PlaneGeometry((X-x)*inch,(Y-y)*inch),
      new T.MeshBasicMaterial({color:0x3679ff,transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide}))
    plane.rotation.x=-Math.PI/2
    plane.position.set((x+X)*inch/2,.018,-(y+Y)*inch/2)
    plane.userData.room=r
    zones.push(plane);scene.add(plane)
    r.anchor=plane.position.clone()
    r.anchor.y=1.7
    if(r.id==='room5')r.anchor.x=5.75
    r.marker=button('#markers',r.name,()=>selectRoom(r))
    r.marker.onpointerenter=()=>highlight(r)
    r.marker.onpointerleave=()=>{if(!drawer.open)highlight(null)}
  }
  highlight=room=>{
    for(const z of zones){
      const r=z.userData.room
      z.material.opacity=r===room ? .32 : 0
      r.marker.classList.toggle('active',r===room)
    }
    canvas.style.cursor=room?'pointer':'grab'
    dirty=true
  }
  const ray=new T.Raycaster()
  function pick(e){
    const rect=canvas.getBoundingClientRect()
    ray.setFromCamera({x:2*(e.clientX-rect.left)/rect.width-1,y:1-2*(e.clientY-rect.top)/rect.height},camera)
    const hits=ray.intersectObjects(zones,false)
    return (hits.find(h=>h.object.userData.room.id==='common_washroom')||hits[0])?.object.userData.room
  }
  let press
  canvas.addEventListener('pointerdown',e=>{press=e.isPrimary&&e.button===0?e:null})
  canvas.addEventListener('pointermove',e=>{
    if(press&&Math.hypot(e.clientX-press.clientX,e.clientY-press.clientY)>5)press=null
    if(!e.buttons&&e.pointerType==='mouse')highlight(pick(e))
  })
  canvas.addEventListener('pointerleave',()=>{if(!drawer.open)highlight(null)})
  canvas.addEventListener('pointercancel',()=>{press=null})
  canvas.addEventListener('pointerup',e=>{
    if(press&&press.pointerId===e.pointerId){
      const r=pick(e)
      if(r)selectRoom(r)
    }
    press=null
  })


  let transition, preset=0, width=0, height=0
  // Fit the projected building corners inside the space between the toolbars.
  function view(n){
    const top=n===1, fov=top?10:36
    const focus=[
      [center,new V(.48,1,.86),[7.75,1.65,5.45]],
      [center,new V(0,1,.0001),[7.75,1.65,5.45]],
      [new V(9,1.1,-2),new V(.52,.58,1),[1.55,1.15,1.05]],
      [new V(6.55,1.15,-3.28),new V(.75,.85,-1),[2.22,1.45,1.27]],
      [new V(6,1,-5.95),new V(-.35,1,.89),[1.76,1.25,1.27]]
    ][n]
    const [target,back,extent]=focus
    back.normalize()
    const right=new V().crossVectors(camera.up,back).normalize()
    const up=new V().crossVectors(back,right)
    const slope=Math.tan(fov*Math.PI/360)
    let distance=0
    for(const a of [-1,1])for(const b of [-1,1])for(const c of [-1,1]){
      const corner=new V(a*extent[0],b*extent[1],c*extent[2])
      distance=Math.max(distance,corner.dot(back)+Math.max(
        Math.abs(corner.dot(right))/(camera.aspect*(width<700?.93:.89)),
        Math.abs(corner.dot(up))/Math.max(.46,1-145/height)
      )/slope)
    }
    return {target,position:target.clone().addScaledVector(back,distance),fov}
  }
  function pose(pos,target,fov){
    camera.position.copy(pos)
    controls.target.copy(target)
    camera.fov=fov
    camera.updateProjectionMatrix()
    controls.update()
    dirty=true
  }
  function manual(){
    transition=null
    preset=-1
    activeView(-1)
  }
  controls.addEventListener('start',manual)
  controls.addEventListener('change',()=>{dirty=true})
  function animateTo(end){
    controls.enableDamping=false
    controls.update()
    controls.enableDamping=true
    transition={start:performance.now(),pos:camera.position.clone(),target:controls.target.clone(),fov:camera.fov,end}
  }
  go=n=>{activeView(n);preset=n;animateTo(view(n))}
  zoom=factor=>{
    manual()
    const target=controls.target.clone()
    animateTo({target,position:camera.position.clone().sub(target).multiplyScalar(factor).add(target),fov:camera.fov})
  }
  function resize(){
    width=$('#scene').clientWidth;height=$('#scene').clientHeight
    if(!width||!height)return
    renderer.setPixelRatio(Math.min(devicePixelRatio,width<750?1.6:2))
    renderer.setSize(width,height)
    camera.aspect=width/height
    camera.updateProjectionMatrix()
    transition=null
    if(preset>=0){
      const v=view(preset)
      pose(v.position,v.target,v.fov)
    }
    dirty=true
  }
  new ResizeObserver(resize).observe($('#scene'))
  resize()
  const point=new V()
  function labels(){
    const placed=[]
    for(const r of rooms){
      point.copy(r.anchor).project(camera)
      const x=(point.x+1)*width/2,y=(1-point.y)*height/2
      const marker=r.marker
      const name=width<720?r.name.split(' - ')[0].replace('Common Washroom','Washroom'):r.name
      if(marker.textContent!==name)marker.textContent=name
      const half=width<720?32:12+name.length*3.6
      marker.hidden=point.z>1||point.z< -1||x<half||x>width-half||y<90||y>height-38||
        placed.some(p=>Math.abs(y-p.y)<30&&Math.abs(x-p.x)<half+p.half)
      if(!marker.hidden){
        marker.style.left=x+'px';marker.style.top=y+'px'
        placed.push({x,y,half})
      }
    }
    $('#compass').style.transform='rotate('+(-controls.getAzimuthalAngle())+'rad)'
  }
  function frame(now){
    if(!width||!height||$('#model').hidden)return
    if(transition){
      const {start,pos,target,fov,end}=transition
      const t=matchMedia('(prefers-reduced-motion: reduce)').matches?1:Math.min(1,Math.max(0,(now-start)/620))
      const k=t*t*(3-2*t)
      // Keep the visible span smooth as the lens angle changes.
      const nextTarget=target.clone().lerp(end.target,k)
      const angle=fov+(end.fov-fov)*k
      const from=pos.clone().sub(target), to=end.position.clone().sub(end.target)
      const span=T.MathUtils.lerp(from.length()*Math.tan(fov*Math.PI/360),
        to.length()*Math.tan(end.fov*Math.PI/360),k)
      const direction=from.normalize().lerp(to.normalize(),k).normalize()
      pose(direction.multiplyScalar(span/Math.tan(angle*Math.PI/360)).add(nextTarget),nextTarget,angle)
      if(t===1)transition=null
    }else controls.update()
    if(dirty){
      camera.updateMatrixWorld()
      labels()
      renderer.render(scene,camera)
      dirty=false
    }
  }
  frame(performance.now())
  $('#loading').hidden=true
  renderer.setAnimationLoop(frame)
}

