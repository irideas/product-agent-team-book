import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { createHash } from 'node:crypto'
import { test } from 'node:test'
import { createMarkdownRenderer, resolvePages } from 'vitepress'
import { inspectRun, makeRunDirectory, writeRunFile } from '../scripts/run-boundary.mjs'
import { createBookSourceSelector, requireBookSourceSelection, checkBookReference } from '../src/book/.vitepress/book-source-selection.mjs'
import defaultBookConfig, { configureBook } from '../src/book/.vitepress/config.mts'

const sha=b=>createHash('sha256').update(b).digest('hex')
const ctx=JSON.parse(process.env.BOOK_SOURCE_TEST_CONTEXT ?? 'null')
assert.ok(ctx, 'Not run: explicit authorized current A synthetic fixture context required')
const run=inspectRun(ctx)
assert.equal(run.outcome,'observed')
const sourceRoot=path.join(run.run,'source-projection')
const request={bookId:'fixture-book',bookVersion:'fixture-v2',purpose:'prepare-accepted-book-source'}
const sources=[
  {id:'home',path:'index.md',kind:'home',text:'# Synthetic front\n\n[Read](/chapters/chapter-01)\n'},
  {id:'reading',path:'chapters/chapter-01.md',kind:'reading',text:'# Synthetic chapter\n\n[Lookup](/lookup/index)\n\n![Figure](/mark.svg)\n\n~~~js\nconst text = "{{literal}} <example>";\n~~~\n'},
  {id:'lookup',path:'lookup/index.md',kind:'lookup',text:'# Synthetic lookup\n\n[Return](/chapters/chapter-01.md)\n'},
  {id:'changelog',path:'changelog.md',kind:'changelog',text:'# Synthetic changes\n'},
  {id:'mark',path:'public/mark.svg',kind:'public-asset',text:'<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"><rect width="32" height="32" fill="blue"/></svg>\n'}
]
const actionBinding={actor:ctx.responsible,workId:ctx.workId,runId:ctx.runId,purpose:request.purpose}
const basis={bookId:request.bookId,bookVersion:request.bookVersion,scope:'whole-book',
  validFrom:new Date(Date.now()-60000).toISOString(),validUntil:new Date(Date.now()+3600000).toISOString()}
function authorities(){
  const wanted=sources.map(({id,path,kind})=>({id,path,kind}))
  const accepted=sources.map(({id,path,kind,text})=>({id,path,kind,sourceVersion:'fixture-source-v2',
    bytes:Buffer.byteLength(text),sha256:sha(Buffer.from(text)),acceptanceRef:'accepted-'+id}))
  return {
    expected:{...basis,sourceRef:'independent-required-inventory',sourceVersion:'fixture-exp-v2',
      decisionRef:'inventory-fixed',state:'COMPLETE_REQUIRED_SET',items:wanted},
    accepted:{...basis,sourceRef:'independent-editor-review',sourceVersion:'fixture-acc-v2',
      decisionRef:'actual-accepted',state:'ACCEPTED_COMPLETE',items:accepted},
    access:{...basis,...actionBinding,sourceRef:'independent-actual-source-access',sourceVersion:'fixture-read-v2',
      decisionRef:'actual-read-authority',state:'AUTHORIZED_EXACT_SOURCE_READ',
      items:accepted.map(({id,path,kind,sourceVersion,sha256})=>({id,path,kind,sourceVersion,sha256,permissionRef:'read-'+id}))},
    publication:{...basis,...actionBinding,sourceRef:'independent-disclosure-review',sourceVersion:'fixture-pub-v2',
      decisionRef:'public-source-use',state:'AUTHORIZED_PUBLIC_SOURCE_USE',
      items:accepted.map(({id,path,kind,sourceVersion,sha256})=>({id,path,kind,sourceVersion,sha256,permissionRef:'public-'+id}))}
  }
}
const selector=resolveAuthority=>createBookSourceSelector({runContext:ctx,resolveAuthority})
const configEnv={command:'build',mode:'production',isSsrBuild:false,isPreview:false}
const sidebar=[{text:'Reading',items:[{text:'One',link:'/chapters/chapter-01'}]}]
const lookup={text:'Lookup',link:'/lookup/'}
let ready, cfg, plan
test('no real authority host or default source activation, irrespective of available partial manuscripts',async()=>{
  assert.throws(()=>defaultBookConfig(), /No accepted new book source/)
  // Not a formal manifest: an independent complete required set and acceptance
  // are unavailable; no current chapter bytes or snapshot are a lasting gate.
  let calls=0
  const current=await selector(()=>{calls++;return null})(request)
  assert.equal(calls,1);assert.deepEqual(current,{status:'UNKNOWN',reason:'authority-unavailable',authorizationVerifiedByTool:false})
  await assert.rejects(configureBook(configEnv,sidebar,lookup,{status:'READY'}),/verified source selection required/)
  assert.equal(fs.existsSync(sourceRoot),false)
})
test('wrong version, scope, partial, missing public use, duplicated or mismatched authority stops before projection',async()=>{
  const cases=[
    v=>{v.accepted.bookVersion='fixture-v1'},
    v=>{v.accepted.scope='one-section'},
    v=>{v.accepted.state='ACCEPTED_PARTIAL'},
    v=>{v.publication=null},
    v=>{v.access=null},
    v=>{v.access.actor='unrelated-member'},
    v=>{v.access.runId='different-run'},
    v=>{v.access.purpose='other-purpose'},
    v=>{v.access.items[1].permissionRef=v.publication.items[1].permissionRef},
    v=>{v.access.items.pop()},
    v=>{v.access.items[1].sha256='a'.repeat(64)},
    v=>{v.publication.actor='unrelated-member'},
    v=>{v.publication.items.pop()},
    v=>{v.expected.items.push({...v.expected.items[0]})},
    v=>{v.accepted.items[0].sha256='f'.repeat(64)},
    v=>{v.publication.validUntil='2020-01-01T00:00:00.000Z'},
    v=>{v.publication.decisionRef=v.accepted.decisionRef},
    v=>{v.expected.items[0].path='../index.md'}
  ]
  for(const mutate of cases){let calls=0;const result=await selector(()=>{calls++;const v=authorities();mutate(v);return v})(request)
    assert.notEqual(result.status,'READY');assert.equal(calls,1);assert.notEqual(result.reason,'authorized-projection-not-materialized')}
  assert.equal(fs.existsSync(sourceRoot),false)
})
test('complete synthetic authority without actual projection remains UNKNOWN',async()=>{
  const result=await selector(authorities)(request)
  assert.equal(result.status,'UNKNOWN');assert.equal(result.reason,'authorized-projection-not-materialized')
})
function createFixture(){
  makeRunDirectory(ctx,sourceRoot)
  for(const name of ['chapters','lookup','public'])makeRunDirectory(ctx,path.join(sourceRoot,name))
  for(const item of sources){
    const r=writeRunFile(ctx,path.join(sourceRoot,...item.path.split('/')),Buffer.from(item.text))
    assert.equal(r.sha256,sha(Buffer.from(item.text)))
  }
}
test('real lawful run contains exact synthetic complete projection and produces only a branded source selection',async()=>{
  createFixture()
  ready=await selector(authorities)(request)
  assert.equal(ready.status,'READY',ready.reason)
  assert.equal(ready.authorizationVerifiedByTool,false)
  // Real configureBook consumes the branded result and its revalidated full scope.
  cfg=await configureBook(configEnv,sidebar,lookup,ready)
  plan={pages:['index.md','chapters/chapter-01.md','lookup/index.md','changelog.md'],
    assets:['public/mark.svg']}
  assert.equal(cfg.srcDir,sourceRoot);assert.equal(cfg.vite.publicDir,path.join(sourceRoot,'public'))
  assert.equal(cfg.outDir,path.join(run.run,'build-output'));assert.deepEqual(cfg.additionalConfig,{})
  assert.equal(cfg.markdown.include,false);assert.equal(cfg.markdown.snippet,false)
  assert.equal(cfg.markdown.html,false);assert.equal(cfg.markdown.attrs,false)
  assert(!cfg.srcExclude.includes('chapters/chapter-01.md'))
  assert.equal(cfg.vite.plugins[0].name,'selected-book-pages')
  await assert.rejects(configureBook(configEnv,[{text:'Reading',link:'xchapters/chapter-01'}],lookup,ready),/Invalid selected book navigation route/)
})
test('physical identity rejects missing, zero, wrongly typed or invalid root, ancestor, file and opened-handle fields',async()=>{
  // When this case is selected alone, create only its own authorized synthetic
  // fixture. In the complete suite the preceding test already created it.
  if(!fs.existsSync(sourceRoot))createFixture()
  const valid=await selector(authorities)(request)
  assert.equal(valid.status,'READY',valid.reason)
  const parent=path.join(sourceRoot,'chapters'),leaf=path.join(parent,'chapter-01.md')
  const originalLstat=fs.lstatSync,originalFstat=fs.fstatSync
  const before=[sourceRoot,parent,leaf].map(p=>{const s=originalLstat(p,{bigint:true});return [s.dev,s.ino,s.nlink,s.size,s.mtimeNs,s.ctimeNs]})
  const originalFile=originalLstat(leaf,{bigint:true})
  const cases=[
    {method:'lstat',path:sourceRoot,fields:{dev:undefined,ino:undefined}},
    {method:'lstat',path:sourceRoot,fields:{dev:0n}},
    {method:'lstat',path:sourceRoot,fields:{ino:1}},
    {method:'lstat',path:parent,fields:{nlink:undefined}},
    {method:'lstat',path:leaf,fields:{size:'1'}},
    {method:'lstat',path:leaf,fields:{mtimeNs:undefined}},
    {method:'fstat',fields:{ino:undefined}},
    {method:'fstat',fields:{ctimeNs:0n}}
  ]
  const effects=[]
  for(const item of cases){
    let injected=0
    try{
      fs.lstatSync=function(p,options){const actual=originalLstat.call(this,p,options);if(item.method==='lstat'&&p===item.path&&options?.bigint===true){injected++;Object.assign(actual,item.fields)}return actual}
      fs.fstatSync=function(fd,options){const actual=originalFstat.call(this,fd,options);if(item.method==='fstat'&&options?.bigint===true&&actual.dev===originalFile.dev&&actual.ino===originalFile.ino){injected++;Object.assign(actual,item.fields)}return actual}
      const result=await selector(authorities)(request)
      assert.ok(injected>0,'the actual independent filesystem observation must be affected')
      assert.equal(result.status,'UNKNOWN');assert.equal(result.reason,'projection-physical-identity-unresolved')
      effects.push({method:item.method,fields:Object.keys(item.fields),injected,status:result.status})
    }finally{fs.lstatSync=originalLstat;fs.fstatSync=originalFstat}
  }
  assert.deepEqual([sourceRoot,parent,leaf].map(p=>{const s=originalLstat(p,{bigint:true});return [s.dev,s.ino,s.nlink,s.size,s.mtimeNs,s.ctimeNs]}),before)
  console.log(JSON.stringify({physicalIdentityFaultObservations:effects,diskIdentityUnchanged:true,normalPositive:valid.status}))
})
test('independent actual projection filesystem ingress is zero without exact actor-bound read authority',async()=>{
  assert.ok(ready)
  const originals={lstatSync:fs.lstatSync,readdirSync:fs.readdirSync,openSync:fs.openSync}
  const calls={lstatSync:0,readdirSync:0,openSync:0}
  for(const name of Object.keys(originals))fs[name]=function(first,...args){
    if(typeof first==='string'&&(first===sourceRoot||first.startsWith(sourceRoot+path.sep)))calls[name]++
    return originals[name].call(this,first,...args)
  }
  try{
    for(const mutate of [v=>{v.access=null},v=>{v.access.actor='other-actor'},v=>{v.access.items[1].permissionRef=v.publication.items[1].permissionRef}]){
      const result=await selector(()=>{const v=authorities();mutate(v);return v})(request)
      assert.notEqual(result.status,'READY')
    }
    assert.deepEqual(calls,{lstatSync:0,readdirSync:0,openSync:0})
  }finally{for(const name of Object.keys(originals))fs[name]=originals[name]}
})
test('real native locked VitePress discovery and real markdown parser, no build or server',async()=>{
  assert.ok(cfg)
  const site={srcDir:cfg.srcDir,userConfig:{srcExclude:cfg.srcExclude},logger:console}
  await resolvePages(site,true)
  assert.deepEqual(site.pages,[...plan.pages].sort());assert.equal(site.dynamicRoutes.length,0)
  const md=await createMarkdownRenderer(cfg.srcDir,{...cfg.markdown,highlight:()=>''},'/',console,cfg.vite.publicDir)
  const env={relativePath:'chapters/chapter-01.md',path:path.join(cfg.srcDir,'chapters','chapter-01.md')}
  const html=await md.renderAsync(sources[1].text,env)
  assert.match(html,/Synthetic chapter/);assert.match(html,/figure-open/)
  await assert.rejects(async()=>await md.renderAsync('[wrong](/chapters/draft)',{...env}),/unselected-book-page/)
  await assert.rejects(async()=>await md.renderAsync('![wrong](/private.png)',{...env}),/unselected-book-image/)
  const good=['#anchor','../lookup/index.md','/chapters/chapter-01.html','https://example.com/public']
  for(const href of good)assert.doesNotThrow(()=>checkBookReference(plan,'chapters/chapter-01.md',href))
  for(const href of ['../../private.md','/draft.md','/%2e%2e/private.md','javascript:alert(1)','//example.com/private'])
    assert.throws(()=>checkBookReference(plan,'chapters/chapter-01.md',href))
  assert.throws(()=>checkBookReference(plan,'chapters/chapter-01.md','https://example.com/private.png',true),/remote-image/)
})
test('same current projection with genuine independent source permission drift or scope mismatch fails',async()=>{
  let calls=0
  const result=await selector(()=>{const v=authorities();if(++calls>1)v.publication.decisionRef='superseded';return v})(request)
  assert.equal(calls,2);assert.equal(result.status,'UNKNOWN');assert.equal(result.reason,'source-authority-drift')
  const wrong=authorities();wrong.accepted.items[1].sha256='e'.repeat(64);wrong.access.items[1].sha256='e'.repeat(64);wrong.publication.items[1].sha256='e'.repeat(64)
  const notSame=await selector(()=>wrong)(request);assert.equal(notSame.status,'REJECTED')
  assert.match(notSame.reason,/digest/)
})
test('actual native discovery does not consume newly present nonselected Markdown or a public extra, prior handle revalidation stops',async()=>{
  assert.ok(cfg&&ready)
  // Deliberate harmless test-owned bad neighbours, created only inside A.
  writeRunFile(ctx,path.join(sourceRoot,'chapters','draft.md'),Buffer.from('# Unselected synthetic draft\n'))
  writeRunFile(ctx,path.join(sourceRoot,'public','unselected.svg'),Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"/>'))
  writeRunFile(ctx,path.join(sourceRoot,'chapters','[id].md'),Buffer.from('# Unselected dynamic synthetic draft\n'))
  writeRunFile(ctx,path.join(sourceRoot,'chapters','[id].paths.mjs'),Buffer.from('throw Error("UNSELECTED_DYNAMIC_LOADER_MUST_NOT_RUN")\n'))
  const site={srcDir:cfg.srcDir,userConfig:{srcExclude:cfg.srcExclude},logger:console}
  await resolvePages(site,true)
  assert.deepEqual(site.pages,[...plan.pages].sort());assert.equal(site.dynamicRoutes.length,0)
  const result=await selector(authorities)(request)
  assert.equal(result.status,'REJECTED');assert.equal(result.reason,'projection-inventory-not-exact')
  await assert.rejects(requireBookSourceSelection(ready),/no-longer-current/)
  // Recursive publicDir copying would not itself filter this file. The actual
  // closed-projection gate refuses its presence before the new config is used.
  await assert.rejects(cfg.vite.plugins[0].buildStart(),/no-longer-current/)
})
