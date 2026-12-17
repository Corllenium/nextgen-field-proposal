<script setup>
import { computed, ref } from 'vue'
import { project, layout } from './plan.js'
const props=defineProps({rows:Array})
const mode=ref('3D model'), yaw=ref(34), tilt=ref(29)
const plan=computed(()=>mode.value==='Floor plan')
const orbit=computed(()=>mode.value==='3D model')
const blocks=computed(()=>layout(props.rows))
let drag
function start(e){
  if(!orbit.value || !e.isPrimary) return
  e.currentTarget.setPointerCapture(e.pointerId)
  drag=[e.clientX,e.clientY,yaw.value,tilt.value]
}
function move(e){
  if(!drag || !e.currentTarget.hasPointerCapture(e.pointerId))return
  yaw.value=drag[2]+(e.clientX-drag[0])*.5
  tilt.value=Math.max(4,Math.min(80,drag[3]+(e.clientY-drag[1])*.4))
}
function home(){yaw.value=34;tilt.value=29;mode.value='3D model'}
const scene=computed(()=>{
  const a=orbit.value?yaw.value*Math.PI/180:0
  const t=plan.value?Math.PI/2:orbit.value?tilt.value*Math.PI/180:0
  const cos=Math.cos(a),sin=Math.sin(a)
  const polygons=[], texts=[]
  const ordered=sin<0?[...blocks.value].reverse():blocks.value
  const shape=(pts,fill,line='#164b42',weight=1.5)=>polygons.push({pts,fill,line,weight})
  const caption=(pt,value,dy=0)=>texts.push({pt,value,dy})
  for(const b of ordered){
    const {x,width:w,length:l,peak:h,eave:e}=b
    const right=x+w,mid=x+w/2
    const warm=b.id%2===0
    const roof=warm?['#b35b32','#eea264']:['#195948','#63a692']
    const footprint=[[x,0,0],[right,0,0],[right,l,0],[x,l,0]]
    if(plan.value){
      shape(footprint,warm?'#ffead6':'#cce8de','#194a41',4)
      caption([mid,l/2,0],b.name,-6)
      caption([mid,l/2,0],l+' × '+w+' ft',16)
      continue
    }
    const y=cos>=0?0:l
    const side=sin>=0?right:x
    const corner=(u,v)=>[x+u*w,y,v*e]
    const rect=(u,v,du,dv,fill,fn=corner)=>shape([fn(u,v),fn(u+du,v),fn(u+du,v+dv),fn(u,v+dv)],fill,'#275948',1.1)
    if(Math.abs(sin)>.001){
      const wall=(u,v)=>[side,u*l,v*e]
      rect(0,0,1,1,warm?'#dcc3a5':'#a8cabb',wall)
      for(const k of [.17,.61]){
        rect(k,.32,.22,.40,'#fdfcf2',wall)
        rect(k+.014,.35,.192,.34,'#55867c',wall)
        rect(k+.104,.35,.01,.34,'#edf8ed',wall)
      }
    }
    if(Math.abs(cos)>.001){
      shape([corner(0,0),corner(1,0),corner(1,1),[mid,y,h],corner(0,1)],warm?'#ffedd8':'#f9fcf4')
      for(let j=1;j<10;j++)shape([corner(0,j/10),corner(1,j/10)],'none',warm?'#d5bb99':'#b2d2c2',.65)
      if(b.id===2){
        rect(.09,0,.82,.84,'#fffbef')
        for(let j=0;j<4;j++)rect(.12+j*.195,.65,.17,.12,'#55867c')
        for(let j=1;j<4;j++)shape([corner(.09,j*.16),corner(.91,j*.16)],'none','#93775f',.85)
      }else{
        rect(.425,0,.15,.75,'#205d51')
        rect(.45,.36,.10,.31,'#b4ddd6')
        for(const k of [.1,.70]){
          rect(k,.28,.20,.45,'#fafcf5')
          for(const s of [0,.085])for(const v of [0,.19])rect(k+.018+s,.32+v,.076,.17,'#79afa5')
        }
      }
      if(h>e)shape([corner(0,1),corner(1,1)],'none','#769f93',1)
    }
    for(const sign of [-1,1]){
      if(Math.sin(t)+sign*sin*Math.cos(t)*2*(h-e)/w<=0)continue
      const edge=mid+sign*w/2
      const at=(u,d)=>[mid+(edge-mid)*u,d,h+(e-h)*u]
      shape([at(0,0),at(1,0),at(1,l),at(0,l)],roof[sign===1?0:1])
      for(let j=1;j<14;j++)shape([at(0,j*l/14),at(1,j*l/14)],'none','#ffffff55',.85)
    }
    if(!orbit.value){
      caption([mid,0,h],h+' ft peak',-14)
      caption([mid,0,0],e+' ft eave',24)
    }
  }
  const raw=pt=>project(pt,a,t)
  const points=polygons.flatMap(s=>s.pts.map(raw))
  if(!points.length)return {polygons:[],texts:[]}
  const xs=points.map(p=>p[0]),ys=points.map(p=>p[1])
  const x0=Math.min(...xs),y0=Math.min(...ys),dx=Math.max(...xs)-x0,dy=Math.max(...ys)-y0
  const scale=Math.min(540/dx,304/dy)
  function screen(pt){const [x,y]=raw(pt);return [300+(x-x0-dx/2)*scale,190+(y-y0-dy/2)*scale]}
  const labels=texts.map(s=>({pos:screen(s.pt),value:s.value,dy:s.dy}))
  const crowded=labels.some((s,i)=>labels.slice(0,i).some(q=>Math.abs(q.pos[0]-s.pos[0])<119 && Math.abs(q.pos[1]+q.dy-s.pos[1]-s.dy)<20))
  return {polygons:polygons.map(s=>({...s,points:s.pts.map(screen).join(' ')})),texts:crowded?[]:labels,crowded}
})
</script>
<template>
<figure class="viewer">
  <div class="views" aria-label="Model view">
    <button v-for="m in ['3D model','Floor plan','Elevation']" :key="m" :aria-pressed="mode===m" @click="mode=m">{{m}}</button>
  </div>
  <svg class="house" :class="{orbit}" viewBox="0 0 600 380" role="img" :aria-label="mode+' of complete sections in calculator order'" @pointerdown="start" @pointermove="move" @lostpointercapture="drag=null">
    <defs><pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M0 24V0H24" fill="none" stroke="#b1ccbf" stroke-width=".65"/></pattern></defs>
    <rect width="600" height="380" fill="url(#grid)"/>
    <polygon v-for="(p,i) in scene.polygons" :key="i" :points="p.points" :fill="p.fill" :stroke="p.line" :stroke-width="p.weight" stroke-linejoin="round"/>
    <g text-anchor="middle" font-size="18" font-weight="600" fill="#173c36" stroke="#f4f9f3" stroke-width="4" paint-order="stroke">
      <text v-for="(s,i) in scene.texts" :key="i" :x="s.pos[0]" :y="s.pos[1]+s.dy">{{s.value}}</text>
      <text v-if="!blocks.length" x="300" y="191">Complete a section to preview it.</text>
    </g>
  </svg>
  <div class="spin" v-if="orbit">
    <button aria-label="Rotate left" @click="yaw-=20">↶</button>
    <button @click="home">Reset view</button>
    <button aria-label="Rotate right" @click="yaw+=20">↷</button>
  </div>
  <figcaption>{{orbit?'Drag to rotate · ':''}}{{blocks.length}} of {{rows.length}} sections shown<br>{{scene.crowded?'Dimensions in calculator below':plan?'Length × width · schematic layout':'Illustrative layout · front edges aligned'}}</figcaption>
</figure>
</template>
