export const rooms = [
  ['room1','Room 1',[0,199,155,410],'155″ × 211″ including washroom',[
    '5 workstation tables with frosted-glass screens and work chairs',
    '142″ north window wall and second window facing west',
    '1 ceiling fan, ceiling point and tube light','AP 1 and AC prep',
    'Door 1 on east wall','Room 1 Washroom · 71″ × 148″, the largest washroom']],
  ['room2','Room 2',[0,0,155,193],'155″ × 133″ plus 54″ deep south strip',[
    '4 workstation tables, executive L-desk and executive chair',
    'West window near balcony corner','Door 2 and veranda glass door',
    'Full-width south strip with Room 2 Veranda and Room 2 Washroom',
    '1 ceiling fan, tube light and ceiling point','AP 2']],
  ['room3','Room 3 - Meeting',[161,0,329,156],'162″ × 156″',[
    'Meeting table and 8 meeting chairs','Lockable 3-door document cabinet',
    'North glass partition with glass door, fixed east glass and shoe rack outside',
    'South window','1 ceiling fan, tube light and ceiling point','AC prep']],
  ['room4','Room 4 - Studio',[376,190,595,410],'149″ × 220″ shooting studio',[
    'Backdrop, 2 softboxes and camera on tripod','55″ × 24″ gear cabinet',
    'North window and veranda glass door','Room 4 Washroom and Veranda on east side',
    '1 ceiling fan, tube light and ceiling point','AC prep']],
  ['room5','Room 5 - Open Hall',[161,162,370,364],'209″ × 202″ main zone · larger than the meeting room',[
    'West lounge with 3-seater, 2-seater, coffee table and rug','1 workstation table',
    'MikroTik router and internet table opposite lounge on 75″ east wall (x ≈ 298″)',
    'Switches, lower sockets and DB breaker box','137″ north glass wall with sliding door to Room 5 Veranda',
    'Airflow shaft window in north alcove (x 161–298″, y 370–410″)',
    '2 ceiling fans, 2 ceiling points and tube light','AP 3']],
  ['common_washroom','Common Washroom',[304,256,370,410],'66″ × 154″ plan zone',[
    'WC and basin','North window and mirror light','West wall shared with 75″ MikroTik wall']],
  ['kitchen','Kitchen',[376,100,595,184],'219″ × 84″ plan zone',[
    'Counter, sink and fridge','East grilled utility window','Ceiling point','Main entrance on southeast diagonal wall']]
].map(([id,name,rect,size,items])=>({id,name,rect,size,items,
  images:['North','South','East','West','Top-Down'].map(side=>({
    title:side==='Top-Down'?'Top-Down plan':side+' wall',
    src:'./assets/rooms/'+id+'/'+side.toLowerCase().replace('-','')+'.jpg'
  }))
}))

export const closeups = [
  ['room3_dual_glass','Meeting room · North and east glass'],
  ['workstation_tables','Workstations · Frosted-glass screens'],
  ['executive_ldesk','Room 2 · Executive L-desk'],
  ['sofa_lounge_mikrotik','Open hall · Lounge and MikroTik wall'],
  ['meeting_table_cabinet','Meeting table and document cabinet'],
  ['room5_137_glass_veranda','Open hall · 137″ glass wall and veranda']
].map(([file,title])=>({title,src:'./assets/closeups/'+file+'.jpg'}))

export const overview = [
  ['01_topdown_floorplan','Top-down floor plan'],
  ['02_isometric_cutaway','Isometric cutaway'],
  ['03_room3_meeting_glass','Room 3 · Meeting room glass'],
  ['04_main_hall_overview','Main hall overview']
].map(([file,title])=>({title,src:'./assets/overview/'+file+'.jpg'}))
