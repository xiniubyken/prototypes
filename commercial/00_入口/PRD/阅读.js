const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s)),frame=$('iframe'),end=$('#end'),statusEl=$('#status'),choices=$('#choices')
for(let p of all('article p')){let m=p.textContent.match(/^• ([^：]{1,18})：/);if(m&&!['原图','数据来源'].includes(m[1])){p.dataset.field=m[1];p.dataset.section=document.title;p.dataset.prose='1'}}
const rows=all('tr[data-field],p[data-prose]'),norm=s=>s.replace(/[\s*：:]/g,'').replace(/NEW$|[↑↓↕]$/,'').toLowerCase(),params=new URLSearchParams(location.search)
let token,results=[],index=0,paired=false
function focusRow(el){
  $('.chosen')?.classList.remove('chosen')
  el.classList.add('chosen')
  el.scrollIntoView({block:'center',inline:'nearest'})
  history.replaceState(null,'','#'+el.id)
}
function search(n){
  let term=norm($('#find').value)
  results=term?all('article tr, article p, article h1,article h2,article h3,article h4,article figcaption').filter(el=>norm(el.textContent).includes(term)):[]
  results.sort((a,b)=>Number(norm(b.dataset.field||'')===term)-Number(norm(a.dataset.field||'')===term))
  choices.replaceChildren()
  index=results.length?(n+results.length)%results.length:0
  statusEl.textContent=results.length?(index+1)+' / '+results.length:term?'无匹配内容':''
  if(results.length)focusRow(results[index].closest('[id]'))
  else $('.chosen')?.classList.remove('chosen')
}
$('#find').oninput=()=>search(0)
$('#find').onkeydown=e=>{if(e.key==='Enter')search(index+1)}
$('#next').onclick=()=>search(index+1)
$('#prev').onclick=()=>search(index-1)
$('#print').onclick=()=>window.print()
// 对照页保留最初的原型，关联业务页依次返回。
const trail=[frame],returnButton=document.createElement('button')
returnButton.textContent='← 返回上一步'
returnButton.hidden=true
frame.before(returnButton)
function popPage(){
  if(trail.length===1){mode(false);return}
  trail.pop().remove()
  trail.at(-1).style.display=''
  returnButton.hidden=trail.length===1
}
returnButton.onclick=popPage
addEventListener('message',e=>{
  if(!paired||e.source!==trail.at(-1).contentWindow||e.origin!==(location.protocol==='file:'?'null':location.origin)||e.data?.type!=='commercial-page')return
  if(e.data.back){popPage();return}
  const m=/^page:(移动端\/)?((管理端|用户端)-[^/\\?#%]+\.html)(?:\?(.*))?$/.exec(e.data.route||'')
  if(!m||!!m[1]!==end.value.includes('移动端/'))return
  const url=new URL('../../'+(m[3]==='用户端'?'20_用户端':'10_管理端')+'/'+(m[1]?'移动端':'PC')+'/'+m[2],location.href)
  url.search=m[4]||''
  url.searchParams.set('embed','1')
  url.searchParams.set('fromPage','1')
  const next=document.createElement('iframe')
  next.title=m[2].slice(0,-5)
  next.className=frame.className
  next.style.height='calc(100% - 42px)'
  next.src=url.href
  trail.at(-1).style.display='none'
  trail.push(next)
  returnButton.hidden=false
  frame.parentNode.append(next)
})

let pendingOrderRow
function orderSection(){return /^#SY0(12|20|44|50)-order-/.test(location.hash)}
function mode(pair){
  pendingOrderRow=null
  while(trail.length>1)popPage()
  paired=!!(pair&&end.value)
  $('#layout').classList.toggle('paired',paired)
  $('#read').classList.toggle('active',!paired)
  $('#pair').classList.toggle('active',paired)
  $('aside').hidden=!paired
  choices.replaceChildren();statusEl.textContent=''
  $('#open').href=end.value
  if(!paired){frame.removeAttribute('src');return}
  let url=new URL(end.value,location.href)
  if(orderSection()){
    url.searchParams.set('tab','orders');url.searchParams.set('no','粤东GCDT202606250001')
    if(/^#SY0(12|44)-/.test(location.hash))url.searchParams.set('status','已签单')
    else {url.searchParams.set('no','粤东GCDT202606250001-PJ01');url.searchParams.set('status','已完结')}
    $('#open').href=url.href
  }
  token=crypto.randomUUID()
  url.searchParams.set('embed','1');url.searchParams.set('prdReview',token);url.searchParams.set('fromPage','1')
  frame.src=url.href
  frame.classList.toggle('phone',end.value.includes('移动端/'))
  statusEl.textContent='正在打开原型…'
}
$('#pair').onclick=()=>mode(true);$('#read').onclick=()=>mode(false)
end.onchange=()=>mode(paired)
function locate(row){
  focusRow(row);choices.replaceChildren()
  if(!paired)return
  while(trail.length>1)popPage()
  if(orderSection()&&new URL(frame.src).searchParams.get('tab')!=='orders'){mode(true);pendingOrderRow=row;return}
  statusEl.textContent='未连接时请重新打开原型对照'
  frame.contentWindow.postMessage({channel:'sy-review',review:token,kind:'locate',key:row.id,value:row.dataset.field},location.protocol==='file:'?'*':location.origin)
}
for(let row of rows){
  let th=row.querySelector('th')||row
  th.tabIndex=0;th.title='对照时定位原型字段'
  th.onclick=()=>locate(row)
  th.onkeydown=e=>{if(e.key==='Enter')locate(row)}
}
addEventListener('message',e=>{
  let m=e.data
  if(!paired||e.source!==frame.contentWindow||e.origin!==(location.protocol==='file:'?'null':location.origin)||m?.channel!=='sy-review'||m.review!==token)return
  if(m.kind==='ready')statusEl.textContent=rows.length?'点击原型标签或规则表首列定位':'本页为查看版，字段规则请看正文中的审批 PRD'
  if(m.kind==='ready'&&pendingOrderRow){let row=pendingOrderRow;pendingOrderRow=null;locate(row)}
  if(m.kind==='located')statusEl.textContent=m.value===1?'已定位原型字段':m.value?'同名位置有多处，请按卡片核对':'未找到可见同名字段，请先展开对应区域或弹层'
  if(m.kind!=='pick'||typeof m.value!=='string')return
  let found=rows.filter(r=>norm(r.dataset.field)===norm(m.value))
  choices.replaceChildren()
  if(found.length===1){focusRow(found[0]);statusEl.textContent='已定位 '+found[0].dataset.field}
  else if(found.length){
    statusEl.textContent='同名字段，请选择对应章节'
    for(let r of found){let b=document.createElement('button');b.textContent=r.dataset.section+' · '+r.dataset.line;b.onclick=()=>{focusRow(r);choices.replaceChildren();statusEl.textContent=r.dataset.section};choices.append(b)}
  }else statusEl.textContent=rows.length?'无同名字段，可搜索正文':'本页引用上级规则，请打开正文中的审批 PRD'
})
if(params.has('end')){let o=[...end.options].find(o=>o.textContent.includes(params.get('end')));if(o)o.selected=true}
mode(params.has('compare'))
if(params.get('q')){$('#find').value=params.get('q');search(0)}
if(location.hash&&!params.get('q')){let el=document.getElementById(location.hash.slice(1));if(el)focusRow(el)}
