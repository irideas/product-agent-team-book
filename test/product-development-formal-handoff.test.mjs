import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {createHash} from 'node:crypto'
import {spawnSync} from 'node:child_process'
import {createProjectFormalReferenceHandoff,createProjectLintPort} from '../scripts/product-development-formal-handoff.mjs'
import {fixture} from '../packages/product-development-spec-toolkit/test/formal-reference-handoff.test.mjs'

const root=fileURLToPath(new URL('../',import.meta.url))
const sha=b=>createHash('sha256').update(b).digest('hex')
const independentlyFixedFiles=['config/product-development-spec-toolkit/profile.json','config/product-development-spec-toolkit/rules/artifact-authority.json',
  'scripts/product-development-lint.mjs','scripts/authority-references.mjs','packages/product-development-spec-toolkit/index.mjs','packages/product-development-spec-toolkit/cli.mjs']
function syntheticIdentity(){
  const r=spawnSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8',windowsHide:true})
  assert.equal(r.status,0)
  return {head:r.stdout.trim(),files:independentlyFixedFiles.map(relative=>({relative,sha256:sha(fs.readFileSync(path.join(root,relative)))})),adoptionEvidence:'synthetic-test-engineering-binding-only'}
}
function real(f){
  return createProjectFormalReferenceHandoff({routes:f.routes,resolveAccess:f.resolveAccess,ports:f.ports,ledger:f.ledger,clock:f.clock,authorizedIdentity:syntheticIdentity()})
}
test('actual fixed af228 CLI current input and real fake Pages effect through project composition',async()=>{
  const f=fixture(),c=real(f),r=await c.handoff(f.request)
  assert.equal(r.status,'OBSERVED',JSON.stringify(r));assert.equal(r.attempted,true)
  assert.equal(f.spies.native.length,1);assert.equal(f.state.markdown,f.newMarkdown)
  assert.equal(f.spies.saves.length,1);assert.equal(f.spies.reads.length,1);assert.equal(f.spies.releases.length,1)
})
test('actual current CLI relation difference and incomplete controls do not dispatch',async()=>{
  const a=fixture({actualDifference:true}),b=fixture({expectedIncomplete:true})
  const r=await real(a).handoff(a.request),s=await real(b).handoff(b.request)
  assert.equal(r.status,'DENIED',JSON.stringify(r));assert.equal(r.reason,'relation-difference')
  assert.equal(s.status,'UNKNOWN',JSON.stringify(s));assert.equal(a.spies.native.length+b.spies.native.length,0)
})
test('fixed project authority-use trigger and no real Page transport default',async()=>{
  const f=fixture({purpose:'before-formal-authority-use'}),r=await real(f).handoff(f.request)
  assert.equal(r.status,'OBSERVED',JSON.stringify(r));assert.equal(f.spies.native.length,1)
  const id=syntheticIdentity();id.files[0].sha256='0'.repeat(64)
  assert.throws(()=>createProjectLintPort(id,{clock:f.clock}),/fixed adopted identity unavailable/)
})

test('actual fixed CLI through shared gate: wrong proposed native operation is zero transport; final real sequence is used',async()=>{
  const wrong=fixture({wrongGateOperation:'hash'}),ok=fixture({seqTransition:'appear'})
  const a=await real(wrong).handoff(wrong.request)
  assert.equal(a.status,'UNKNOWN',JSON.stringify(a));assert.equal(a.attempted,false);assert.equal(wrong.spies.native.length,0)
  const b=await real(ok).handoff(ok.request)
  assert.equal(b.status,'OBSERVED',JSON.stringify(b));assert.equal(ok.spies.native.length,1)
  assert.equal(ok.request.target.throughSequence,null);assert.equal(ok.spies.native[0].base_sequence,8)
})

test('actual project CLI matched cannot turn identical target text into NO_CHANGE after actual display drift',async()=>{
  const bad=fixture({noChange:true,displayDriftAfterLastTarget:true}),ok=fixture({noChange:true})
  const a=await real(bad).handoff(bad.request)
  assert.equal(a.status,'UNKNOWN',JSON.stringify(a));assert.equal(a.attempted,false)
  assert.equal(bad.spies.native.length,0);assert.equal(bad.spies.releases.length,0);assert.equal(bad.spies.saves[0].state,'HOLD')
  const b=await real(ok).handoff(ok.request)
  assert.equal(b.status,'NO_CHANGE',JSON.stringify(b));assert.equal(b.attempted,false);assert.equal(ok.spies.native.length,0);assert.equal(ok.spies.releases.length,1)
})
