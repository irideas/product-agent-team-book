import { INPUT_LIMIT, ToolkitError, executeProfile, loadProfile, readInputEnvelope,
  readInputPair, selectedRules, unknownReceipt } from './index.mjs'

function argsOf(args) {
  const values = Object.create(null)
  for (let i = 0; i < args.length; i++) {
    const a = args[i]
    if (!['--profile', '--trigger', '--expected', '--actual', '--stdin'].includes(a) || Object.hasOwn(values, a))
      throw new ToolkitError('invalid-or-duplicate-cli-option', 'arguments')
    if (a === '--stdin') values[a] = true
    else {
      const x = args[++i]
      if (typeof x !== 'string' || !x || x.startsWith('--')) throw new ToolkitError('missing-cli-option-value', 'arguments')
      values[a] = x
    }
  }
  if (!values['--profile'] || !values['--trigger']) throw new ToolkitError('profile-and-trigger-required', 'arguments')
  if ((values['--stdin'] && (values['--expected'] || values['--actual'])) ||
      Boolean(values['--expected']) !== Boolean(values['--actual'])) throw new ToolkitError('two-independent-inputs-or-stdin-required', 'arguments')
  return values
}

async function stdinBytes(stream) {
  const chunks = []
  let length = 0
  for await (const chunk of stream) {
    const bytes = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)
    length += bytes.length
    if (length > INPUT_LIMIT) throw new ToolkitError('json-input-too-large', 'input')
    chunks.push(bytes)
  }
  return Buffer.concat(chunks, length)
}

// The product's trusted composition supplies registry and local roots; no
// command argument can register an executable checker or arbitrary root.
// Explicit supplied evidence is read only after a relevant configured check.
export async function runLintCli(args, { profileRoot, inputRoot, registry, stdin = process.stdin, help = null }) {
  try {
    if (args.length === 1 && args[0] === '--help') return {
      schemaVersion: 1, code: 0, mechanical: 'help-only', businessPermission: false,
      professionalSemantics: 'not-evaluated', coverage: 'declared-independent-inputs-only', checks: [],
      usage: {
        syntax: '--profile <declared profile.json> --trigger <registered trigger> (--expected <absolute authorized file> --actual <absolute authorized file> | --stdin)',
        stdin: 'Supply one strict JSON envelope with independently obtained expected and actual values.',
        outcomes: '0 matched or declared not-applicable; 2 known discrepancy; 3 unconfirmed. No outcome grants authorization.',
        project: help
      }
    }
    const a = argsOf(args)
    const profile = loadProfile({ profilePath: a['--profile'], profileRoot, registry })
    const trigger = a['--trigger']
    if (!selectedRules(profile, trigger).length) return executeProfile(profile, trigger)
    let pair
    if (a['--stdin']) pair = readInputEnvelope(await stdinBytes(stdin))
    else if (a['--expected'] && a['--actual']) pair = readInputPair({
      expectedPath: a['--expected'], actualPath: a['--actual'], inputRoot
    })
    else throw new ToolkitError('two-independent-inputs-or-stdin-required', 'arguments')
    return executeProfile(profile, trigger, pair)
  } catch (e) { return unknownReceipt(e) }
}
