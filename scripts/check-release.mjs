import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { readFileSync, readdirSync, lstatSync } from 'node:fs'

const approved = [
  ".gitattributes",
  ".github/workflows/build.yml",
  ".github/workflows/pages.yml",
  ".gitignore",
  "README.md",
  "docs/.vitepress/config.mjs",
  "docs/.vitepress/theme/book.css",
  "docs/.vitepress/theme/index.js",
  "docs/index.md",
  "docs/public/NOTICE.txt",
  "docs/public/folio.svg",
  "docs/public/mark.svg",
  "docs/public/talk-main.pdf",
  "docs/public/talk-room.pdf",
  "docs/read/autonomy.md",
  "docs/read/delegate.md",
  "docs/read/evidence.md",
  "docs/read/handover.md",
  "docs/read/information.md",
  "docs/read/mandate.md",
  "docs/read/methods.md",
  "docs/read/models.md",
  "docs/read/phases.md",
  "docs/read/privacy.md",
  "docs/read/product.md",
  "docs/read/release.md",
  "docs/read/roles.md",
  "docs/read/system.md",
  "docs/read/team.md",
  "docs/read/try.md",
  "docs/read/value.md",
  "docs/read/web.md",
  "docs/reference/build.md",
  "docs/reference/define.md",
  "docs/reference/design.md",
  "docs/reference/discover.md",
  "docs/reference/guide.md",
  "docs/reference/iterate.md",
  "docs/reference/launch.md",
  "docs/reference/operate.md",
  "docs/reference/owners.md",
  "docs/reference/plan.md",
  "docs/reference/practices.md",
  "docs/reference/sources.md",
  "docs/reference/terms.md",
  "docs/reference/verify.md",
  "docs/talk/guide.md",
  "docs/talk/main.md",
  "docs/talk/room.md",
  "docs/talks.md",
  "package-lock.json",
  "package.json",
  "scripts/check-release.mjs",
  "scripts/pages.py",
  "scripts/talks.mjs",
  "tests/local-preview.mjs",
  "tests/preview.mjs"
]
const source = execFileSync('git', ['ls-files','-z'], {encoding:'utf8'}).split('\0').filter(Boolean)
assert.deepEqual(source.sort(), approved)
const dir='docs/.vitepress/dist/'
const sum=bytes=>createHash('sha256').update(bytes).digest('hex')
function list(root){
  return readdirSync(root,{recursive:true}).map(s=>s.replaceAll('\\','/')).filter(path=>{
    const info=lstatSync(root+path)
    assert(!info.isSymbolicLink() && !/(^|\/)\./.test(path),path)
    return info.isFile()
  }).sort()
}
const files = list(dir)
assert.deepEqual(list('.github/workflows/'), ['build.yml','pages.yml'])
for (const name of ['build','pages']) {
  const workflow=readFileSync('.github/workflows/'+name+'.yml','utf8')
  assert(workflow.includes("if: github.ref == 'refs/heads/main' && github.sha == inputs.reviewed_sha"))
  assert(workflow.includes("  workflow_dispatch:") && !/^\s*(?:push|pull_request|workflow_run|schedule):/m.test(workflow))
  const pinned=workflow.match(/uses: actions\/[\w-]+@[0-9a-f]{40}/g)||[]
  assert.equal(pinned.length,name==='build'?3:1)
  assert.equal(pinned.length,workflow.match(/uses: /g).length)
  if (name==='build') {
    assert(!/pages: write|id-token: write|pages.py deploy|deploy-pages/.test(workflow))
    assert(workflow.includes('scripts/pages.py check') && workflow.includes('name: github-pages'))
  } else {
    assert(!/npm run build|upload-artifact|upload-pages-artifact/.test(workflow))
    for(const field of ['build_run','artifact_id','artifact_sha256','manifest_sha256'])assert(workflow.includes('inputs.'+field))
    assert(workflow.includes('scripts/pages.py deploy'))
  }
}
const notice=readFileSync(dir+'NOTICE.txt','utf8')
const lock=JSON.parse(readFileSync('package-lock.json','utf8'))
for(const pkg of ['@vue/reactivity','@vue/runtime-core','@vue/runtime-dom','@vue/shared','@vueuse/core','@vueuse/integrations','@vueuse/shared','focus-trap','mark.js','minisearch','tabbable','vitepress','vue','@docsearch/css']){
  assert(notice.includes(pkg+' '+lock.packages['node_modules/'+pkg].version),pkg)
}
const assets = list('docs/public/')
assert.deepEqual(assets,['NOTICE.txt','folio.svg','mark.svg','talk-main.pdf','talk-room.pdf'])
const routes=approved.filter(k=>k.endsWith('.md')&&k.startsWith('docs/')).map(k=>k.slice(5,-3)+'.html')
const fixed=[...routes,...assets,'hashmap.json','vp-icons.css','404.html']
for(const key of fixed)assert(files.includes(key),key)
for(const key of assets)assert(readFileSync(dir+key).equals(readFileSync('docs/public/'+key)))
for(const path of files){
  assert(fixed.includes(path)||/^assets\/(chunks\/)?[\w.@-]+\.(js|css)$/.test(path),path)
  const bytes=readFileSync(dir+path)
  if(!/\.(pdf|woff2)$/.test(path))assert(!/file:\/\/\/|\b[A-Z]:\\Users\\|BEGIN (?:RSA |EC )?PRIVATE KEY|git[h]ub_pat_\w+|ghp_\w{20,}/i.test(bytes.toString()),path)
  console.log(sum(bytes)+'  '+path)
}
for (const id of ['main','room']){
  const md=readFileSync('docs/talk/'+id+'.md','utf8').replace(/\r/g,'')
  const raw=readFileSync(dir+'talk-'+id+'.pdf').toString('latin1')
  assert(raw.includes(Buffer.from(sum(md).slice(0,12),'utf16le').swap16().toString('latin1')),id+' PDF source mismatch')
  assert.equal((raw.match(/\/Type \/Page\b/g)||[]).length,md.match(/^## /gm).length)
}
