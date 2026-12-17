import test from 'node:test'
import assert from 'node:assert/strict'
import { readRooms, footprint, layout, project } from '../src/plan.js'
import { sample } from '../src/volume.js'
const room={floorPolygon:[{x:0,y:0},{x:6.096,y:0},{x:6.096,y:3.048},{x:0,y:3.048}],ceilingHeight:[2,3]}
test('single room and house exports convert meters without using ceiling as roof',()=>{
  assert.deepEqual(footprint(readRooms(room)[0]),{length:20,width:10})
  assert.equal(readRooms({stories:[{rooms:[room]},{rooms:[room]}]}).length,2)
  const rotated=room.floorPolygon.map(({x,y})=>({x:x*.6+y*.8,y:y*.6-x*.8}))
  assert.deepEqual(footprint({floorPolygon:[...rotated,rotated[0]]}),{length:20,width:10})
})
test('reject missing, malformed, skewed and irregular outlines',()=>{
  for (const data of [null,{}, {stories:[]}])assert.throws(()=>readRooms(data))
  for (const points of [[],[null],room.floorPolygon.slice(1),[...room.floorPolygon,{x:1,y:1}],room.floorPolygon.map((p,i)=>i? p:{x:2,y:1})])assert.throws(()=>footprint({floorPolygon:points}))
})
test('sections have independent footprints and respect all dimensions',()=>{
  const rows=sample(), blocks=layout(rows)
  assert.equal(blocks[1].x,30)
  assert.equal(blocks[0].length,40)
  assert.equal(blocks[0].peak,16)
  rows[0].width='42'
  assert.equal(layout(rows)[1].x,42)
  rows[1].peak=''
  assert.equal(layout(rows).length,1)
})
test('3D rotation changes projection while overhead plan ignores height',()=>{
  assert.notDeepEqual(project([1,2,3],0,0.6),project([1,2,3],1,0.6))
  assert.deepEqual(project([1,2,3],0,Math.PI/2),[1,-2])
})
