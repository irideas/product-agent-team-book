import { test } from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync, spawn } from 'node:child_process'
import { createHash, hash } from 'node:crypto'
import { once } from 'node:events'

const release = '4aa21aa4f42780fff1c5b1c9256879fa6d32e909'
const original = '5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19'
const git = (...args) => execFileSync('git', args)

test('1.0 的原始提交与独立分发均保持固定', () => {
  assert.equal(git('rev-parse', 'refs/tags/v1.0').toString().trim(), '9a906329bcff3e38af0add663cf2d12bde9ec168')
  assert.equal(git('rev-parse', 'refs/remotes/origin/distribution/1.0').toString().trim(), release)
  assert.equal(git('rev-parse', 'refs/tags/v1.0^{}').toString().trim(), original)
  const list = git('show', release + ':SHA256SUMS')
  assert.equal(hash('sha256', list), '33290c82017a9dfdaf212415985b54a2ab1afc8d3504f350a096496803f7aa2f')
  const files = list.toString().trimEnd().split('\n').map(line => line.slice(66))
  assert.equal(files.length, 574)
  assert.equal(new Set(files).size, files.length)
  assert.ok(files.includes('index.html'))
})

test('直接校验固定站点包，不展开或重新构建历史内容', async () => {
  const proc = spawn('git', ['cat-file', 'blob', release + ':site.zip'], {
    stdio: ['ignore', 'pipe', 'inherit']
  })
  const done = once(proc, 'close')
  const sha = createHash('sha256')
  for await (const data of proc.stdout) sha.update(data)
  assert.equal((await done)[0], 0)
  assert.equal(sha.digest('hex'), '117838716a856f4d948b2fd0eba0c043e7a3be7262ea1bb1f5b388d8f0d11982')
})
