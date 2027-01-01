import assert from 'node:assert/strict'
import { test } from 'node:test'
import { spawnSync } from 'node:child_process'
import path from 'node:path'
const root=path.resolve(import.meta.dirname,'..'),cli='scripts/product-development-completion-report.mjs'
const env={...process.env,NODE_DISABLE_COMPILE_CACHE:'1'};delete env.NODE_COMPILE_CACHE
function run(args,input){const r=spawnSync(process.execPath,[cli,...args],{cwd:root,input,encoding:'utf8',env,windowsHide:true,maxBuffer:1024*1024});assert.ok(!r.error&&!r.signal);assert.equal(r.stderr,'');return {code:r.status,data:JSON.parse(r.stdout)}}
const t={repoId:'fixture-repo',workId:'fixture-work',number:91}
const input={schemaVersion:1,
 claim:{claimId:'fixture-cli',scope:'WORK_STATE',kind:'OBSERVED_STATE',target:t,facts:{issueState:'OPEN'}},
 expected:{claimId:'fixture-cli',scope:'WORK_STATE',target:{repoId:'fixture-repo',workId:'fixture-work',number:91},source:{sourceRef:'independent-approved-scope',sourceVersion:'v1'},facts:{issueState:'OPEN'}},
 observation:{claimId:'fixture-cli',scope:'WORK_STATE',target:{repoId:'fixture-repo',workId:'fixture-work',number:91},queryRef:'independent-read',observerRef:'qualified-independent',readStartedAt:'2027-01-01T08:00:00Z',readCompletedAt:'2027-01-01T08:01:00.1234567Z',facts:{issueState:'OPEN'},coverage:[{channel:'ISSUE',subjectId:'fixture-work',queryRef:'native-direct-read',pageReads:[],observedIds:['fixture-work']}]}}
test('real by-value project CLI, no native read or sender, declared-scope preview only',()=>{
 const help=run(['--help']);assert.equal(help.code,0);assert.equal(help.data.mechanical,'HELP_ONLY');assert.equal(help.data.sendAttempted,false)
 const valid=run(['--stdin'],JSON.stringify(input));assert.equal(valid.code,0);assert.equal(valid.data.result.disposition,'SEND_OBSERVED_FACT');assert.equal(valid.data.sendAttempted,false);assert.equal(valid.data.businessPermission,false);assert.equal(valid.data.nativeMutationAvailable,false);assert.equal(valid.data.draft.readCompletedAt,'2027-01-01T08:01:00.1234567Z');assert.match(valid.data.draft.message,/工作 #91/)
 const mismatch=structuredClone(input);mismatch.observation.facts.issueState='CLOSED';const wrong=run(['--stdin'],JSON.stringify(mismatch));assert.equal(wrong.code,2);assert.equal(wrong.data.result.reason,'FACT_CONFLICT');assert(!Object.hasOwn(wrong.data,'draft'));assert.equal(wrong.data.sendAttempted,false)
 const unknown=structuredClone(input);unknown.observation.coverage=[];const missing=run(['--stdin'],JSON.stringify(unknown));assert.equal(missing.code,3);assert.equal(missing.data.result.reason,'INCOMPLETE_COVERAGE');assert(!Object.hasOwn(missing.data,'draft'))
 for(const bad of [run(['--send'],JSON.stringify(input)),run(['--stdin'],'{"schemaVersion":1,"schemaVersion":1}'),run(['--stdin'],Buffer.from([0xff,0xfe]))]){
   assert.equal(bad.code,3);assert.equal(bad.data.sendAttempted,false);assert(!Object.hasOwn(bad.data,'draft'))
 }
})
