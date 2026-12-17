<script setup>
import { ref } from 'vue'
import { readRooms, footprint } from './plan.js'
import example from './sample-plan.json'
const emit=defineEmits(['apply'])
const rooms=ref([]), selected=ref(0), error=ref(''), preview=ref(null), source=ref('')
const confirmed=ref(false)
function choose(){
  confirmed.value=false
  preview.value=null
  error.value=''
  try{preview.value=footprint(rooms.value[selected.value])}
  catch(e){error.value=e.message}
}
function clear(){
  rooms.value=[]
  preview.value=null
  selected.value=0
  confirmed.value=false
  error.value=''
}
function open(data,title){
  clear()
  try{
    rooms.value=readRooms(data)
    source.value=title
    choose()
  }catch(e){error.value=e.message}
}
async function fileChange(event){
  const file=event.target.files[0]
  if(!file)return
  event.target.value=''
  clear()
  if(file.size>2e6){error.value='Choose a plan JSON smaller than 2 MB.';return}
  try{open(JSON.parse(await file.text()),'Imported room')}
  catch{error.value='Could not read the file. Choose a 3DScanner JSON export.'}
}
function apply(){
  if(!confirmed.value || !preview.value)return
  emit('apply',{...preview.value,source:source.value})
  clear()
}
</script>
<template>
<div class="scan">
  <h3>Start with a floor plan</h3>
  <p>Optional. Try the sample or open a <a href="https://github.com/vincentlauriat/3DScanner">3DScanner</a> JSON export. The browser reads the file locally. Select one rectangular room at a time.</p>
  <div class="scanButtons"><button class="add" @click="open(example,'Sample room')">Try sample plan</button>
  <button class="add" @click="$refs.file.click()">Open plan JSON</button>
  <input ref="file" hidden type="file" accept=".json,application/json" @change="fileChange"/>
  <button v-if="rooms.length||error" @click="clear">Clear plan</button></div>
  <label v-if="rooms.length>1">Room <select v-model="selected" @change="choose"><option v-for="(room,i) in rooms" :key="i" :value="i">{{i+1}} · {{String(room.name || 'Room').slice(0,50)}}</option></select></label>
  <p v-if="error" role="alert" class="error">{{error}}</p>
  <div v-if="preview" class="preview">
    <b>{{source}} · {{preview.length}} × {{preview.width}} ft</b>
    <p>Estimated interior dimensions converted from meters. Confirm the exterior footprint, including wall thickness, and check for overlap. An indoor ceiling cannot establish the roof height.</p>
    <label><input type="checkbox" v-model="confirmed"/> I’ll check these dimensions against the exterior.</label>
    <button class="primary" :disabled="!confirmed" @click="apply">Add as draft section</button>
  </div>
</div>
</template>
