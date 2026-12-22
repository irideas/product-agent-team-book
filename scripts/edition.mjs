import {readFileSync} from 'node:fs'

const repo = 'https://github.com/irideas/product-agent-team-book'
const marker = '<!-- book:changes -->'
const builtAt = new Date().toISOString()

export function publication(env, instant = builtAt) {
  const local = {
    panel: '<aside class="build-record">本地预览 · 正式发布时显示构建记录</aside>',
    footer: '<footer class="edition-build">本地预览</footer>'
  }
  if (env.GITHUB_ACTIONS !== 'true' || env.GITHUB_EVENT_NAME !== 'workflow_dispatch' ||
      env.GITHUB_REF !== 'refs/heads/main' || env.GITHUB_REPOSITORY !== 'irideas/product-agent-team-book' ||
      !env.GITHUB_WORKFLOW_REF?.endsWith('/.github/workflows/build.yml@refs/heads/main')) return local
  const { GITHUB_RUN_ID: run, GITHUB_RUN_ATTEMPT: attempt, GITHUB_SHA: sha } = env
  if (!/^[1-9]\d*$/.test(run) || !/^[1-9]\d*$/.test(attempt) || !/^[a-f0-9]{40}$/.test(sha)) throw Error('Invalid publication metadata')
  const label = new Date(Date.parse(instant) + 8 * 3600000).toISOString().slice(0,16).replaceAll('-', '.').replace('T',' ')
  const link = 'https://github.com/' + env.GITHUB_REPOSITORY + '/actions/runs/' + run + '/attempts/' + attempt
  if(new Date(instant).toISOString()!==instant) throw Error('Missing build timestamp')
  const time = '<time datetime="'+instant+'">'+label+'</time>'
  return {
    instant, run, attempt, sha, label,
    panel: '<aside class="build-record"><strong>Build '+time+'</strong>（北京时间）<br>源提交 <a href="'+repo+'/commit/'+sha+'"><code>'+sha+'</code></a><br><a href="'+link+'">构建 '+run+' · 第 '+attempt+' 次执行</a>　<a href="'+repo+'/actions/workflows/pages.yml">部署工作流</a></aside>',
    footer: '<footer class="edition-build" data-commit="' + sha + '"><a href="/lookup/changes.html" title="北京时间 · 查看变更记录">Build ' + time + '</a></footer>'
  }
}

export function withChanges(text, edition = publication(process.env)) {
  if(!text.includes(marker)) return text
  const log = readFileSync('CHANGELOG.md','utf8').replaceAll('\r','')
  if (!log.startsWith('# 变更记录\n')) throw Error('Missing CHANGELOG title')
  return text.replace(marker, edition.panel+'\n\n'+log.slice(log.indexOf('\n')).trim())
}
