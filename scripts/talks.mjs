// Run npm run talks -- <path to NotoSansSC-Regular.otf>. No browser or web service is required.
import fs from 'node:fs'
import {createHash} from 'node:crypto'
import PDFDocument from 'pdfkit'

const font=fs.readFileSync(process.argv[2])
if(createHash('sha256').update(font).digest('hex')!=='faa6c9df652116dde789d351359f3d7e5d2285a2b2a1f04a2d7244df706d5ea9') throw Error('Use the pinned Noto Sans SC font')
const hash=s=>createHash('sha256').update(s).digest('hex')
const book='个人 AI 助手与智能体团队：把想法做成产品'
for (const [id,caption,color,pale,wash] of [['main','主讲','#2353AD','#E9F0FF','#F5F8FF'],['room','预约假设例','#006D66','#DDF5F0','#F3FAF8']]){
 const md=fs.readFileSync('docs/talk/'+id+'.md','utf8').replace(/\r/g,'')
 const [intro,...panels]=md.split(/^## /m)
 const title=intro.split('\n')[0].slice(2)
 const stamp=new Date('2026-12-21T00:00:00Z')
 const pdf=new PDFDocument({autoFirstPage:false,margin:0,size:[960,540],info:{Title:title,Author:book,Subject:caption+' · '+hash(md).slice(0,12),Creator:'Book Editorial Team',Producer:'PDFKit',CreationDate:stamp,ModDate:stamp}})
 pdf.registerFont('noto',font)
 pdf.pipe(fs.createWriteStream('docs/public/talk-'+id+'.pdf'))
 const ink='#112339',muted='#41566B',accent='#E58138'
 function label(str,x,y,w,h,sz,fg=ink,align='left'){
  let n=sz
  pdf.font('noto')
  const props={width:w,lineGap:2,align}
  while(pdf.fontSize(n).heightOfString(str,props)>h && n>13)n-=0.5
  if(pdf.heightOfString(str,props)>h)throw Error('text overflow '+str)
  pdf.fillColor(fg).text(str,x,y,props)
 }
 function box(x,y,w,h,c,r=12){pdf.roundedRect(x,y,w,h,r).fill(c)}
 for(const [i,block] of panels.entries()){
  let [head,lead,rows,note,back,diagram]=block.trim().split(/\n\n/)
  const [,num,name]=head.match(/^(\d+)　(.+) \{#p\d+\}$/)
  if(Number(num)!==i+1)throw Error(head)
  const items=rows.split('\n').map(s=>s.match(/^- \*\*(.+?)\*\*　(.+)$/).slice(1))
  const chapter=back.match(/read\/([\w-]+).md#(.*)\)/)
  const source=fs.readFileSync('docs/read/'+chapter[1]+'.md','utf8').split('\n').find(l=>l.endsWith('{#'+chapter[2]+'}'))
  if(!source||items.length!==3)throw Error(back)
  pdf.addPage()
  pdf.rect(0,0,960,540).fill(wash)
  pdf.rect(0,0,960,6).fill(color)
  box(40,26,11,17,color,3)
  label(book,61,22,460,32,14,color)
  label(caption+'     /     '+num+'   —   '+panels.length,600,21,316,32,15,color,'right')
  label(name,40,58,880,62,35)
  label(lead.slice(2),42,119,878,64,20,muted)
  const links=Array.from((diagram||'').matchAll(/<span>(.*?)<\/span>/g),m=>m[1])
  const branches=id==='room'&&num==='08'
  const timeline=(id==='main'&&[14,22,23].includes(i+1))||(id==='room'&&[16,18].includes(i+1))
  if(diagram&&links.length!==3)throw Error(head)
  if(branches){
    for(let j=0;j<2;j++){
      const [tag,s]=items[j],y=184+69*j
      const fg=j?'#80530D':color
      box(40,y,880,62,'#FFFFFF')
      box(40,y,111,62,fg)
      label(tag,44,y+13,103,42,20,'#FFFFFF','center')
      label(links[j],163,y+10,247,45,16,fg,'center')
      pdf.rect(415,y+9,2,44).fill(fg)
      label(s,430,y+3,477,57,16)
    }
    box(40,322,880,58,pale)
    label(items[2][0],56,334,80,38,17,color)
    label(links[2],141,334,230,39,16,color)
    label(items[2][1],372,324,532,55,16)
  }else if(timeline){
    pdf.moveTo(142,209).lineTo(811,209).lineWidth(2).stroke(color)
    for(let j=0;j<3;j++){
      let x=40+j*298
      let [tag,s]=items[j]
      label(links[j],x,173,282,33,16,color,'center')
      pdf.circle(x+141,209,6).fill(j===1?accent:color)
      box(x,227,282,154,'#FFFFFF')
      label(tag,x+16,234,250,35,18,color)
      label(s,x+16,272,250,104,17)
    }
  }else if(diagram){
    for(let j=0;j<3;j++){
      const [tag,s]=items[j],y=181+j*69
      const alt=color
      box(40,y,880,64,'#FFFFFF',9)
      box(40,y,158,64,alt,9)
      label(tag,45,y+10,148,47,16,'#FFFFFF','center')
      label(s,213,y+4,469,57,16)
      pdf.rect(699,y+13,2,38).fill(j===2?accent:alt)
      label(links[j],714,y+9,196,50,15,alt)
    }
  }else{
    for(let j=0;j<3;j++){
      const [tag,s]=items[j],x=40+298*j
      box(x,185,283,196,'#FFFFFF')
      pdf.rect(x+17,205,33,4).fill(j===2?accent:color)
      label(tag,x+17,219,250,40,19,color)
      label(s,x+17,258,250,116,18)
    }
  }
  box(40,398,880,84,pale)
  label(i+1===panels.length?'再想一步':'讲解要点',57,423,94,38,17,color)
  label(note,163,406,737,72,16)
  label('延伸阅读   /   '+source.replace(/^#+ /,'').replace(/ \{#.+/,'') ,41,497,720,32,13,muted)
  label(hash(md).slice(0,12),749,497,170,30,13,muted,'right')
 }
 if(pdf._pageBufferStart+pdf._pageBuffer.length!==panels.length)throw Error('Unexpected pages')
 pdf.end()
 console.log(id,panels.length,hash(md))
}
