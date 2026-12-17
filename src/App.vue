<script setup>
import { computed, nextTick, ref } from 'vue'
import { sample, fields, measure, total } from './volume.js'
import Scan from './Scan.vue'
import House from './House.vue'
const rows = ref(sample())
const parts = computed(() => rows.value.map(measure))
const volume = computed(() => rows.value.some(r=>r.source&&!r.checked) ? null : total(rows.value))
const fmt = new Intl.NumberFormat('en-US',{maximumFractionDigits:3})
const show = v => v == null ? '—' : v > 0 && v < 0.001 ? '<0.001' : fmt.format(v)
let seq = 2
const addButton = ref()
const restoring = ref(false)
async function add(draft={}){
  restoring.value=false
  rows.value.push({id:++seq,name:'Section '+seq,eave:'',peak:'',length:'',width:'',...draft})
  await nextTick()
  document.getElementById('eave'+seq).focus()
}
async function remove(i) {
  restoring.value=false
  rows.value.splice(i,1)
  await nextTick()
  addButton.value.focus()
}
const resetId=ref(0)
function reset() {
  resetId.value++
  rows.value = sample()
  seq = 2
  restoring.value = false
}
const work=[
 ['BEXT AI Operating System','bext-ai-operating-system','I built a searchable Second Brain for company records. The Outlook add-in shows draft replies alongside their sources so a person can check them before sending.'],
 ['Blue Goat Lead Workbench','bluegoat-lead-workbench','I linked WhatConverts, GoHighLevel and Jobber to trace calls through quotes and sales. For this pilot, I’d use the same approach to link inspection records to jobs.'],
 ['LIVITI Content Engine','liviti-content-engine','I connected research, editorial checks and WordPress publishing. An editor selects the final version before the workflow posts it.']
]
const skills=[
 ['ICM Architect','https://github.com/RinDig/icm-architect','Organize the sample worksheets, measurement rules and test cases so an agent gets the right context for each task.'],
 ['Garry Tan’s gstack','https://github.com/garrytan/gstack','Review changes and run browser checks against real failure cases, including repeated submissions.'],
 ['Second Brain · Obsidian Skills','https://github.com/obsidianmd/obsidian-skills','Keep approved field procedures and examples in linked notes. Pair them with the LLM Wiki pattern to trace each rule back to its source.'],
 ['Andrej Karpathy’s LLM Wiki','https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f','Use this design note to maintain an index of approved instructions. Keep original records separate from generated summaries.']
]
</script>

<template>
<header><nav class="wrap" aria-label="Main">
  <a href="#top" class="brand"><svg viewBox="0 0 40 40" width="35" height="35" aria-hidden="true"><path fill="#125a48" d="M1 16 20 2l19 14v22H26V21L20 16l-6 5v17H1Z"/><path fill="#bd5a24" d="M17 26h6v12h-6z"/></svg>Gabriel Aquino</a>
  <div class="links"><a href="#calculator">Calculator</a><a href="#pilot">Pilot plan</a><a href="#skills">Skills</a></div>
  <a class="outside" href="#work">My work</a>
</nav></header>
<main id="top">
  <section class="hero wrap">
    <div>
      <div class="eyebrow">Proposal for Nextgen Pest Solutions</div>
      <h1>Fumigation<br><em>measurements</em></h1>
      <p>Start with a LiDAR floor plan or enter dimensions by hand. Rotate the model, check the roof heights and see how each section contributes to the total.</p>
      <div class="actions"><a class="primary" href="#calculator">Try the calculator <span>↓</span></a><a class="textlink" href="#scan">Try a floor plan</a></div>
    </div>
    <House :rows="rows"/>
  </section>
  <section id="calculator" class="wrap calc">
    <div class="calc-top"><div><div class="eyebrow">Interactive example</div><h2>Section calculator</h2></div>
    <div class="total" aria-live="polite"><small>Total volume</small><strong>{{volume==null?'Incomplete':show(volume)}} <span v-if="volume!=null">ft³</span></strong></div></div>
    <p>Enter decimal feet for separate, non-overlapping sections. Edits stay in this tab until you reload.</p>
    <div id="scan"><Scan :key="resetId" @apply="add"/></div>
    <div class="columns" aria-hidden="true"><span>Section</span><span v-for="label in fields" :key="label">{{ label }} (ft)</span><span>Avg. height</span><span>Volume</span></div>
    <div v-for="(row,i) in rows" :key="row.id" class="row" role="group" :aria-label="row.name">
      <b>{{row.name}}<small v-if="row.source"> · {{row.source}}</small></b>
      <label v-for="(label,k) in fields" :key="k"><span>{{ label }} (ft)</span>
        <input type="text" inputmode="decimal" :id="k+row.id" :aria-label="row.name+' '+label+' in feet'" :aria-invalid="parts[i].errors.includes(k)" :aria-describedby="parts[i].errors.includes(k)?'error'+row.id:undefined" v-model.trim="row[k]" @input="restoring=false;row.checked=false"/>
      </label>
      <div class="number"><small>Avg. height</small>{{show(parts[i].height)}} ft</div>
      <div class="number subtotal"><small>Volume</small>{{show(parts[i].volume)}} ft³</div>
      <button class="remove" v-if="rows.length>1" :aria-label="'Remove '+row.name" title="Remove section" @click="remove(i)">×</button>
      <label class="verify" v-if="row.source"><input type="checkbox" v-model="row.checked" :disabled="!!parts[i].errors.length"/> I checked the exterior dimensions, roof heights and section boundaries. Include this section in the total.</label>
      <p class="error" v-if="parts[i].message" :id="'error'+row.id">{{parts[i].message}}</p>
    </div>
    <div class="controls"><button class="add" ref="addButton" @click="add()">＋ Add section</button>
      <button v-if="!restoring" @click="restoring=true">Reset example</button>
      <div v-else class="confirm">Replace edits? <button @click="reset">Reset</button><button @click="restoring=false">Cancel</button></div>
    </div>
    <details><summary>How the volume is calculated</summary>
      <p>For a rectangular footprint under a simple gable, average height = (eave + peak) ÷ 2. Multiply that height by length and width. Sum the unrounded volumes, then display up to three decimal places.</p>
      <p>The sample house measures 40 × 30 × 13 = 15,600 ft³. The garage adds 20 × 20 × 10 = 4,000 ft³. Irregular shapes and overlaps need separate review. This demo illustrates geometry only.</p>
    </details>
  </section>
  <section class="band" id="pilot"><div class="wrap split"><div><div class="eyebrow">Pilot plan</div><h2>From the field to the office</h2><p>Start with one inspector and one reviewer. Compare the app with completed worksheets for time to sign-off, corrections and unexplained differences.</p><p>This Vue demo uses local plan files. Native LiDAR capture, image analysis, offline sync and FieldRoutes access are proposed pilot features.</p></div>
    <div class="steps">
      <article><h3>01 &nbsp; Establish the footprint</h3><p>My starting point is <a href="https://github.com/vincentlauriat/3DScanner">Vincent Lauriat’s 3DScanner</a>, an MIT-licensed project that uses Apple RoomPlan. For native capture, pilot it on a LiDAR-equipped iPhone Pro running iOS 18 or later. Test the scanner on site before relying on its output.</p>
      <p>Get permission to scan. Check the plan’s date, units and scale against a known exterior distance. Mark additions, shared walls and separate roof sections. A current scaled floor plan helps, but inspectors can also sketch and measure by hand.</p></article>
      <article><h3>02 &nbsp; Review the 3D model</h3><p>The demo reads rectangular floor outlines and suggests length and width. It places sections side by side for review. A room may cover only part of a roof section. Inspectors must reconcile the exterior footprint, measure the eave and peak from the same baseline and flag complex roofs. A future mobile app would save drafts offline.</p></article>
      <article><h3>03 &nbsp; Verify the total</h3><p>An authenticated API would check dimensions, repeat the calculation and store revisions in PostgreSQL. A unique submission ID would make retries safe. The inspector would confirm the section boundaries before signing.</p></article>
      <article><h3>04 &nbsp; Connect to FieldRoutes</h3><p>Nextgen’s <a href="https://nextgenpestsolutions.fieldportals.com/">customer portal</a> links to FieldRoutes. I’d confirm the job identifier and API permissions with the team, start with a read-only lookup and test attaching approved reports. Without write access, the office could attach a PDF manually.</p></article>
      <article><h3>05 &nbsp; Pilot computer vision</h3><p>I’d use computer vision to trace roof edges on scaled aerial imagery, flag uncertain boundaries and compare the outlines with property records and <a href="https://docs.spaitial.ai/create/capture-app">SpAItial Echo-3 Mesh</a> scans against measured dimensions. Show each estimate’s source and let inspectors correct it. Leave hidden peaks blank. Measure error and time saved before expanding.</p>
      <p><a href="https://spaitial.ai/proxima-1">Proxima-1</a> could turn a consented room scan into an interactive training scene. I’d keep reconstructed details out of signed measurements and agree on capture consent and deletion rules before any upload.</p></article>
    </div>
  </div></section>
  <section id="skills" class="wrap split"><div><div class="eyebrow">Engineering practice</div><h2>Skills & tools</h2>
    <p>I use Antigravity, Claude Code and Codex for implementation and review, with <a href="https://github.com/multica-ai/multica">Multica</a> and <a href="https://github.com/NousResearch/hermes-agent">Hermes</a> for agent workflows. I check the calculations independently and test the handoff on a phone.</p>
    <p>These open-source tools and design notes are references for the proposed workflow.</p></div>
    <div class="steps"><article v-for="[title,url,desc] in skills" :key="url"><h3><a :href="url">{{title}} ↗</a></h3><p>{{desc}}</p></article></div>
  </section>
  <section id="work" class="wrap split work"><div><div class="eyebrow">Selected work</div><h2>Systems I built</h2><p>Three projects that shaped how I’d connect field measurements, office review and job records at Nextgen.</p></div>
    <div class="steps"><article v-for="[title,slug,desc] in work" :id="slug" :key="slug"><h3>{{title}}</h3><p>{{desc}}</p></article></div>
  </section>
</main>
<footer><div class="wrap"><span>Gabriel Alvin Aquino · Independent proposal</span><a href="https://github.com/Corllenium/nextgen-field-proposal">View source ↗</a></div></footer>
</template>
