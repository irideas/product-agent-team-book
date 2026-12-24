import { defineConfig } from 'vitepress'
import { execFileSync } from 'node:child_process'
import { resolve } from 'node:path'

// VitePress renders every chapter once. Web and offline navigation share the
// resulting DOM, so a citation or illustration has the same target in all three.
export default defineConfig({
  title:'探索 Personal Agent 组织 Agent Team 开展自主产品开发',
  lang:'zh-CN',
  base:'/2.0/',
  buildEnd(site) {
    execFileSync(process.execPath, [resolve(site.root, '.vitepress/theme/site.mjs')], {
      cwd:site.root, stdio:'inherit'
    })
  }
})
