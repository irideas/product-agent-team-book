import { pathToFileURL } from 'node:url'
import { parseStrictJson, INPUT_LIMIT } from '../packages/product-development-spec-toolkit/index.mjs'
import { prepareCompletionReport, renderCompletionReport } from '../packages/product-development-spec-toolkit/completion-report-fact-check.mjs'

// Fixed project by-value diagnostic entry. No native read, sender, credential,
// file path, arbitrary query or evaluator is installed by the CLI.
const project='product-agent-team-book'
function receipt(result,rendered=null){
  const code=result.reason==='OK'?0:['FACT_CONFLICT','IDENTITY_MISMATCH'].includes(result.reason)?2:3
  return {schemaVersion:1,project,code,mechanical:code===0?'MATCHED_DECLARED_INPUTS':code===2?'DISCREPANCY':'UNCONFIRMED',
    businessPermission:false,sendAttempted:false,nativeMutationAvailable:false,result,...(rendered?{draft:rendered}:{})}
}
export async function runProjectCompletionReport(args,{stdin=process.stdin}={}){
  if(args.length===1&&args[0]==='--help')return {schemaVersion:1,project,code:0,mechanical:'HELP_ONLY',businessPermission:false,sendAttempted:false,nativeMutationAvailable:false,
    usage:'--stdin: one strict UTF-8 JSON completion-report input already obtained with actual independent authority/access. 0 declared match only; 2 discrepancy; 3 unconfirmed. Preview only, no actual sender.'}
  if(args.length!==1||args[0]!=='--stdin')return receipt({disposition:'BLOCK_COMPLETION',reason:'MALFORMED'})
  try{
    const chunks=[];let length=0
    for await(const chunk of stdin){const b=Buffer.isBuffer(chunk)?chunk:Buffer.from(chunk);length+=b.length;if(length>INPUT_LIMIT)throw Error('input limit');chunks.push(b)}
    const result=prepareCompletionReport(parseStrictJson(Buffer.concat(chunks),INPUT_LIMIT))
    return receipt(result,renderCompletionReport(result))
  }catch{return receipt({disposition:'BLOCK_COMPLETION',reason:'MALFORMED'})}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const out=await runProjectCompletionReport(process.argv.slice(2));process.stdout.write(JSON.stringify(out)+'\n');process.exitCode=out.code
}
