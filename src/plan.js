import { measure } from './volume.js'

export function readRooms(data) {
  const rooms = Array.isArray(data?.stories)
    ? data.stories.flatMap(story => story?.rooms || [])
    : [data]
  if (!rooms.length || rooms.length > 200 || !rooms.every(r => Array.isArray(r?.floorPolygon)))
    throw Error('Choose a 3DScanner plan JSON containing 1 to 200 rooms.')
  return rooms
}

export function footprint(room) {
  const bad = () => { throw Error('This outline needs manual review. Use four exterior corners for a rectangular section.') }
  const points = [...room.floorPolygon]
  if (points.length < 4 || points.length > 5 || points.some(p => !Number.isFinite(p?.x) || !Number.isFinite(p?.y))) bad()
  if (points.length === 5 && points[0].x===points[4].x && points[0].y===points[4].y) points.pop()
  if (points.length !== 4) bad()
  const edges = points.map(({x,y},i) => [points[(i+1)%4].x-x, points[(i+1)%4].y-y])
  const lengths = edges.map(v => Math.hypot(...v))
  if (lengths.some(n=>n < .01 || n > 3048)) bad()
  let turn
  edges.forEach(([x,y],i) => {
    const j=(i+1)%4, [a,b]=edges[j]
    const direction=Math.sign(x*b-y*a)
    if (i===0) turn=direction
    if (!turn || direction!==turn || Math.abs(x*a+y*b)>0.02*lengths[i]*lengths[j]) bad()
    if (Math.abs(lengths[i]-lengths[(i+2)%4]) > .02*lengths[i]) bad()
  })
  const [length,width]=[0,1].map(i => +((lengths[i]+lengths[i+2])/2/.3048).toFixed(3)).sort((a,b)=>b-a)
  return {length,width}
}

export function layout(rows) {
  let offset=0
  return rows.filter(row=>!measure(row).errors.length).map(row=>{
    const block={id:row.id,name:row.name,x:offset,width:+row.width,length:+row.length,eave:+row.eave,peak:+row.peak}
    offset+=block.width
    return block
  })
}

export function project([x,y,z],yaw,tilt){
  const u=x*Math.cos(yaw)+y*Math.sin(yaw)
  const depth=y*Math.cos(yaw)-x*Math.sin(yaw)
  return [u,tilt===Math.PI/2 ? -depth : -depth*Math.sin(tilt)-z*Math.cos(tilt)]
}
