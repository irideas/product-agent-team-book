import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {createHash,randomUUID} from 'node:crypto'
import {spawnSync} from 'node:child_process'
import {createFormalReferenceHandoff} from '../packages/product-development-spec-toolkit/formal-reference-handoff.mjs'

const root=fileURLToPath(new URL('../',import.meta.url))
const profile='config/product-development-spec-toolkit/profile.json'
const entry='scripts/product-development-lint.mjs'
const paths=[profile,'config/product-development-spec-toolkit/rules/artifact-authority.json',entry,
  'scripts/authority-references.mjs','packages/product-development-spec-toolkit/index.mjs','packages/product-development-spec-toolkit/cli.mjs']
const sha=b=>createHash('sha256').update(b).digest('hex')
const fixed={projectKey:'product-agent-team-book',profileId:'book-authority-diagnostics',profileVersion:'1.0.0',
  ruleId:'authority-reference-consumer',ruleVersion:'1.0.0',domainId:'artifact-authority',
  scopeId:'declared-artifact-authority-relations',checker:{id:'authority-reference-v2',version:'2.0.0'}}
function snapshot(){
  const h=spawnSync('git',['rev-parse','HEAD'],{cwd:root,windowsHide:true,encoding:'utf8'})
  if(h.status!==0||h.error||!/^[a-f0-9]{40}$/.test(h.stdout.trim()))throw Error('engineering identity unavailable')
  const files=paths.map(relative=>{
    const full=path.join(root,relative),s=fs.lstatSync(full)
    if(!s.isFile()||s.isSymbolicLink())throw Error('fixed source unavailable')
    return {relative,sha256:sha(fs.readFileSync(full))}
  })
  return {head:h.stdout.trim(),files}
}
// This is a read-only composition API. The caller's *trusted* host must have
// independently confirmed this exact engineering/configuration identity and
// current adoption. A request cannot self-install a port, grant or profile.
export function createProjectLintPort(authorizedIdentity,{clock}){
  const fixedAuthorization=authorizedIdentity===undefined?null:structuredClone(authorizedIdentity)
  const match=s=> {
    if(!fixedAuthorization||fixedAuthorization.head!==s.head||!Array.isArray(fixedAuthorization.files)||
      JSON.stringify(fixedAuthorization.files)!==JSON.stringify(s.files)||
      typeof fixedAuthorization.adoptionEvidence!=='string'||!fixedAuthorization.adoptionEvidence)throw Error('fixed adopted identity unavailable')
  }
  const actual=snapshot();match(actual)
  const profileIdentity='profile:'+sha(Buffer.from(JSON.stringify(actual.files),'utf8'))
  const lintIdentity={...fixed,head:actual.head,profileIdentity}
  function runLint(binding,{trigger,stdinBytes}){
    if(!['before-formal-handoff','before-formal-authority-use'].includes(trigger)||binding.purpose!==trigger||!Buffer.isBuffer(stdinBytes))throw Error('invalid lint invocation')
    match(snapshot())
    const startedAt=clock.now()
    const env={...process.env,NODE_DISABLE_COMPILE_CACHE:'1'};delete env.NODE_COMPILE_CACHE
    const r=spawnSync(process.execPath,[entry,'--profile',profile,'--trigger',trigger,'--stdin'],{
      cwd:root,input:stdinBytes,windowsHide:true,env,maxBuffer:16*1024*1024})
    match(snapshot())
    return {binding,invocationId:randomUUID(),head:actual.head,profileIdentity,inputSha256:sha(stdinBytes),
      exit:[0,2,3].includes(r.status)?r.status:null,signal:r.signal??null,processError:r.error?'execution-unconfirmed':null,
      stdoutBase64:(r.stdout??Buffer.alloc(0)).toString('base64'),stderrBase64:(r.stderr??Buffer.alloc(0)).toString('base64'),
      startedAt,observedAt:clock.now()}
  }
  return {lintIdentity,runLint}
}
export function createProjectFormalReferenceHandoff({routes,resolveAccess,ports,ledger,clock,authorizedIdentity}){
  // No actual Pages/GitHub transport is installed. Only a separately trusted
  // host may supply the explicit narrow ports. No command-line business write.
  const lint=createProjectLintPort(authorizedIdentity,{clock})
  return createFormalReferenceHandoff({routes,resolveAccess,ports:{...ports,...lint},ledger,clock})
}
