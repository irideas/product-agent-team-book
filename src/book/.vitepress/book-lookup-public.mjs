// Project-specific, limited public professional projection. No private
// authority IDs, fixed manuscript bytes or access decisions are stored here.
export const LOOKUP_SCOPE='CHAPTER_23_1_LAUNCH_DECISIONS'
export const SOURCE_FAMILY='github:aws-samples/sample-claude-code-agents-for-product-teams'
export const SOURCE_REVISION='55797ac5ec31797af12d50e199377c4d7e00d060'
export const CHAPTER='chapters/chapter-23.md', HEADING='23.1 什么证据足以作决定'
export const keyOf=(family,type,canonicalPath)=>[family,type,canonicalPath].join('|')
export const objects=Object.freeze([
  {type:'Outcome',canonicalPath:'phases/7-launch/outcomes/go-no-go-decision-package.md',name:'开放判断准备已充分',
    primaryRole:'Project Manager',stage:'Launch',activity:'coordinate-launch-review',practices:['P19']},
  {type:'Outcome',canonicalPath:'phases/7-launch/outcomes/go-no-go-decision.md',name:'是否开放的决定',
    primaryRole:'Product Owner',stage:'Launch',activity:'review-go-no-go',practices:['P19','P26','P29']}
].map(x=>Object.freeze({...x,family:SOURCE_FAMILY,key:keyOf(SOURCE_FAMILY,x.type,x.canonicalPath),practices:Object.freeze(x.practices)})))
export const lookupObjectKeys=Object.freeze(objects.map(x=>x.key))
export const roleLabel=Object.freeze({'Project Manager':'项目经理','Product Owner':'产品负责人'})
export const activityLabel=Object.freeze({'coordinate-launch-review':'协调开放评议并核准备情况','review-go-no-go':'评议是否开放'})
export function isStableObjectKey(key){
  if(typeof key!=='string'||!key.length||key.length>512||!key.isWellFormed()||key.trim()!==key||/[\u0000-\u001f\u007f]/u.test(key))return false
  const parts=key.split('|')
  if(parts.length!==3)return false
  const [family,type,canonicalPath]=parts
  if(!/^[A-Za-z][A-Za-z0-9_.-]*(?::[A-Za-z0-9_.-]+(?:\/[A-Za-z0-9_.-]+)*)?$/.test(family)
    ||family.split(/[:/]/u).some(x=>x==='.'||x==='..')||!/^[A-Za-z][A-Za-z0-9_-]*$/.test(type))return false
  return canonicalPath.split('/').every(x=>x&&x.trim()===x&&x!=='.'&&x!=='..'&&!/[\\:?#%]/u.test(x))
}
export function matchesPublicQuery(q,x){
    if(q.objectKey!==undefined&&q.objectKey!==x.key)return false
    if(q.kind==='object')return true
    if(q.kind==='term')return x.name===q.name
    if(q.kind==='practice')return x.practices.includes(q.practice)
    if(q.kind==='role-stage')return x.primaryRole===q.role&&x.stage===q.stage&&(q.activity===undefined||q.activity===x.activity)
    return false
}
export function publicVia(q){return q.kind==='practice'&&['P19','P26','P29'].includes(q.practice)?{kind:'practice',practice:q.practice,label:q.practice==='P19'?'P19 发布准备与受控开放':q.practice}:q.kind==='role-stage'&&Object.hasOwn(roleLabel,q.role)&&q.stage==='Launch'&&(!q.activity||Object.hasOwn(activityLabel,q.activity))?{kind:'role-stage',role:q.role,stage:q.stage,activity:q.activity??null,label:[roleLabel[q.role],'发布阶段',q.activity?activityLabel[q.activity]:null].filter(Boolean).join(' / ')}:null}
