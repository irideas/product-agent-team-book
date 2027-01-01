import {defineComponent,h,ref} from 'vue'
import {objects,roleLabel,activityLabel,publicVia} from '../book-lookup-public.mjs'

const stateText={
  IDLE:'选择一种查阅方式。',
  PENDING:'正在查阅已限定的知识范围……',
  FOUND:'找到知识对象。',
  AMBIGUOUS:'找到多个候选，请选择具体知识对象。',
  NO_MATCH_IN_SCOPE:'本次已验证的两个知识对象中没有匹配项；不是全书无结果。',
  UNKNOWN:'当前依据、版本或查阅范围未确认，暂无法提供结果。'
}
const roleQuery=o=>({kind:'role-stage',role:o.primaryRole,stage:o.stage,activity:o.activity})
export default defineComponent({
  name:'BookLookupReader',
  props:{model:{type:Object,required:true}},
  setup(props){
    const practice=ref('P19')
    const submit=e=>{e.preventDefault();void props.model.search({kind:'practice',practice:practice.value.trim()})}
    const direct=name=>void props.model.search({kind:'term',name})
    function cards(s){
      if(!s.items.length)return null
      return h('ul',{class:'book-lookup-results'},s.items.map(x=>h('li',{key:x.objectKey,class:'book-lookup-result'},[
        h('h3',x.name),
        h('p',[h('span',{class:'book-lookup-type'},'成果（Outcome）'), ' · '+(roleLabel[x.primaryRole]??x.primaryRole)+' / 发布阶段 / '+(activityLabel[x.activity]??x.activity)]),
        h('p','关联实践：'+x.practices.join('、')),
        s.status==='AMBIGUOUS'?h('button',{type:'button',class:'book-lookup-choose','aria-label':'选择：'+x.name,onClick:()=>void props.model.choose(x.objectKey)},'选择此知识对象'):
          h('a',{class:'book-lookup-target',href:x.target.href},'阅读 '+x.target.title)
      ])))
    }
    return ()=>{
      const s=props.model.state.value
      // The existing citation-history adapter excludes .vp-raw. These are
      // ordinary native anchors, not a fabricated professional return route.
      return h('section',{class:'book-lookup-reader vp-raw','aria-label':'局部知识查阅','aria-busy':String(s.status==='PENDING')},[
        h('header',[h('h2','知识查阅'),h('p','局部范围：第23章第1节，发布准备与开放决定。')]),
        h('form',{class:'book-lookup-form',onSubmit:submit},[
          h('label',[h('span','按实践查阅'),h('input',{type:'text',name:'practice',value:practice.value,required:true,maxlength:64,onInput:e=>practice.value=e.target.value})]),
          h('button',{type:'submit'},'查阅实践')
        ]),
        h('fieldset',{class:'book-lookup-controls'},[
          h('legend','按职业和阶段查阅'),
          ...objects.map(o=>h('button',{type:'button',key:o.key,onClick:()=>void props.model.search(roleQuery(o))},publicVia(roleQuery(o)).label))
        ]),
        h('fieldset',{class:'book-lookup-controls'},[
          h('legend','直接查阅'),
          ...objects.map(o=>h('button',{type:'button',key:o.key,onClick:()=>direct(o.name)},o.name))
        ]),
        h('p',{class:'book-lookup-status',role:'status','aria-live':'polite','aria-atomic':'true'},stateText[s.status]??stateText.UNKNOWN),
        s.via?h('p',{class:'book-lookup-via'},'查阅路径：'+s.via.label):null,
        s.status==='FOUND'&&!s.via?h('p',{class:'book-lookup-via'},'直接查阅，没有本次关联来路。'):null,
        cards(s)
      ])
    }
  }
})
