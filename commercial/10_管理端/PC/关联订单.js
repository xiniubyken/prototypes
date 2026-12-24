(function(){
'use strict';
const q=new URLSearchParams(location.search), el=id=>document.getElementById(id);
const project='粤东GCDT202606250001', first=project+'-PJ01', second=project+'-PJ02';
const quotesByProject={
 [project]:[first,second],
 GC202606250005:['GC202606250005-PJ01','GC202606250005-PJ02'],
 GC202606250008:['GC202606250008-PJ01','GC202606250008-PJ02']
};
const projectNames={
 [project]:'某商业综合体空调项目',GC202606250005:'顺德区商业综合体空调项目',GC202606250008:'蓬江区医院中央空调维保项目',
 '粤东GCDT202506080004':'东莞松山湖科技园区多联机工程','粤东GCDT202605280005':'佛山南海医院净化空调工程'
};
quotesByProject['安徽-GCDT2026-06220005']=['安徽-GCDT2026-06220005-PJ01','安徽-GCDT2026-06220005-PJ02'];
for(const id of ['粤东GCDT202506080004','粤东GCDT202605280005'])quotesByProject[id]=[id+'-PJ001'];
const quoteState=no=>no==='粤东GCDT202506080004-PJ001'?'部分提货':'已完结';
const projectOf=no=>no.replace(/-PJ\d+$/,'');
const panel=el('roPanel'),user=panel.dataset.side==='user',mobile=panel.dataset.mobile==='1'||q.get('mobile')==='1',role=user?'用户端':'管理端';
const base=document.currentScript.src||new URL('../../10_管理端/PC/关联订单.js',document.baseURI).href;
const main=new URL('../../'+(user?'20_用户端':'10_管理端')+'/'+(mobile?'移动端':'PC')+'/'+role+'-批价单详情'+(mobile?'_移动端':'')+'.html',base).href;
const detail=new URL('../../00_入口/'+(user?'用户端-订单详情':'管理端-商用网批订单详情')+'.html',base).href;
if(mobile)document.documentElement.classList.add('ro-phone');
const view=q.get('orderAccess')!=='none', money=q.get('orderAccess')!=='masked';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const fmt=n=>!money||n==null?'—':'¥'+n.toLocaleString('zh-CN',{minimumFractionDigits:2,maximumFractionDigits:2});
const cols=['序号','商品名称','品类','SKU编码','商品ID','发货仓','供货方','货权来源','仓库代码','发货数量','销司履约','总部履约','要求交货日期','收货地址','地址类型','商品金额','运费','定金金额','尾款金额'];
const widths=[58,200,110,165,120,150,100,100,110,96,132,132,140,320,110,136,110,126,136];
const items=[
 ['多联机室内机','AC-IN-01','10001',2,4000,40,1200,2840],
 ['多联机室外机','AC-OUT-02','10002',1,6000,60,1800,4260]
];
const more=['嵌入式室内机','风管式室内机','壁挂式室内机','多联机室外机','新风处理机','全热交换器','四面出风机','座吊式室内机','低静压风管机','高静压风管机','多联机模块机'].map((name,i)=>[name,'GMV-'+(100+i),String(20001+i),1,2000,20,600,1420]);
const sample=(id,quote,type,state,rows,total,pay)=>({id:'3962026122100'+id,quote,type,state,rows,total,pay:pay?'ZF20261221'+id:null,warehouse:'珠海配送仓',code:'ZH001',owner:'总部',supplier:'格力',date:'2026-12-20',address:'广东省珠海市香洲区示例路 8 号',addressType:'工程地址'});
// 金额、校验结果均为来源订单的模拟存值，展示时不汇总反推。
function readOrders(){
 const orders=[sample('0067',first,'分批提货','已完成',items,10100,true),
 sample('0068',first,'定金单','已取消',[['多联机室内机','AC-IN-01','10001',1,2000,20,600,1420]],2020,false),
 sample('0069',second,'提货单','已完成',more,22220,true)];
 orders.push(sample('0070','粤东GCDT202506080004-PJ001','分批提货','已完成',items,10100,true),
 sample('0071','粤东GCDT202605280005-PJ001','提货单','已完成',items,10100,true));
 for(const [code,base] of [['GC202606250005',72],['GC202606250008',75],...(user?[['安徽-GCDT2026-06220005',84]]:[])]){
   const [one,two]=quotesByProject[code];
   orders.slice(0,3).forEach((src,i)=>orders.push(sample(String(base+i).padStart(4,'0'),i===2?two:one,src.type,src.state,src.rows,src.total,!!src.pay)));
 }
 if(user){for(const [i,quote] of ['安徽-GCDT2026-06220004','安徽-GCDT2026-06220002','粤东GCDT202606180004-PJ01','粤东GCDT202606100005-PJ01'].entries())orders.push(sample('008'+i,quote,'提货单','已完成',items,10100,true));}
 const scene=q.get('orderCase');
 if(scene==='empty')return [];
 if(scene==='mismatch')Object.assign(orders[0],{total:10120,mismatch:true});
 if(scene==='ten')Object.assign(orders[2],{rows:more.slice(0,10),total:20200});
 const count={three:3,four:4,ten:10,eleven:11}[scene];
 if(mobile&&count)Object.assign(orders[0],{rows:items.concat(more.slice(1,count-1)),total:10100+2020*(count-2)});
 for(const order of orders){
 order.rows=order.rows.map(([name,sku,id,qty,amount,fee,deposit,balance],i)=>{
 const row={name,sku,id,qty,amount,fee,deposit,balance,category:'商用空调',warehouse:order.warehouse,code:order.code,supplier:order.supplier,owner:order.owner,date:order.date,address:order.address,addressType:order.addressType,sales:0,hq:order.state==='已取消'?qty:qty+' 台 · 已发货'};
 if(scene==='mixed'&&i===1)Object.assign(row,{warehouse:'广州配送仓',code:'GZ002',supplier:'广州销售公司',owner:'销司',sales:'1 台 · 已发货',hq:0});
 return row;
 });
 }
 return orders;
}
function url(file,args){
 const p=new URLSearchParams(args);if(mobile)p.set("mobile","1");if(!p.has('name')&&q.get('name'))p.set('name',q.get('name'));
 for(const k of ['orderAccess','orderCase','channel'])if(q.has(k))p.set(k,q.get(k));
 return file+'?'+p.toString();
}
function link(file,args,label,cls=''){
 return '<a class="ro-link '+cls+'" href="'+esc(url(file,args))+'">'+esc(label)+'</a>';
}
function orderLink(o,label,cls){return link(detail,{order:o.id},label,cls)}
function lineValues(r,i){return [i+1,r.name,r.category,r.sku,r.id,r.warehouse,r.supplier,r.owner,r.code,r.qty,r.sales,r.hq,r.date,r.address,r.addressType,...[r.amount,r.fee,r.deposit,r.balance].map(fmt)];}
const display=v=>esc(v==null||v===""?"—":v);
function card(o,page=1,full=false,expanded=false){
 const compact=mobile&&!full, folded=compact&&!expanded&&o.rows.length>3;
 const start=(page-1)*10, pages=Math.ceil(o.rows.length/10), cancelled=o.state==='已取消';
 const rows=o.rows.slice(start,start+(folded?3:10)).map((r,i)=>{
 const cells=lineValues(r,start+i);
 if(compact)return '<button type="button" class="ro-item" data-line="'+(start+i)+'"><strong>'+display(cells[1])+'</strong><span class="ro-qty">× '+display(cells[9])+(r.qty==null||r.qty===''?'':' 台')+'</span><span class="ro-sku">SKU编码　'+display(cells[3])+'</span><span>商品金额　'+display(cells[15])+'</span><span class="ro-arrow" aria-hidden="true">›</span></button>';
 return '<tr>'+cells.map((v,i)=>'<td data-label="'+cols[i]+'">'+esc(v==null||v===''?'—':v)+'</td>').join('')+'</tr>';
 }).join('');
 const warning=o.mismatch&&money?'<span class="ro-warn">明细与合计不一致，已按订单金额展示</span>':'';
 return `<article class="ro-card" data-order="${o.id}" data-page="${page}">
 <header><strong>订单号　${full?o.id:orderLink(o,o.id)}</strong><span class="ro-kind">${o.type}</span>
 <div class="ro-right">${warning}<span class="ro-state ${cancelled?'ro-off':''}">${o.state}</span>${full?'':orderLink(o,'查看详情 ›','ro-open')}</div></header>
 <div class="ro-meta"><span>批价单号　${link(main,{no:o.quote,status:quoteState(o.quote),name:q.get('name')||projectNames[projectOf(o.quote)]||'',tab:'orders'},o.quote)}</span><span>关联支付单号　${o.pay?link(detail,{order:o.id,payment:o.pay},o.pay):'—'}</span>${compact?"":`<div class="ro-jump" aria-label="定位表格列"><button data-colpos="0">商品</button><button data-colpos="5">履约</button><button data-colpos="12">收货</button><button data-colpos="15">金额</button></div>`}</div>
 ${compact?`<div class="ro-list">${rows}</div>${o.rows.length>3?`<button type="button" class="ro-fold" aria-expanded="${expanded}">${expanded?"收起":o.rows.length>10?"展开全部商品（共 "+o.rows.length+" 条）":"展开剩余 "+(o.rows.length-3)+" 条"}</button>`:""}`:`<div class="ro-grid" tabindex="0" aria-label="订单商品明细"><table style="width:${widths.reduce((a,b)=>a+b)}px"><colgroup>${widths.map(w=>'<col style="width:'+w+'px">').join('')}</colgroup>
 <thead><tr>${cols.map(c=>'<th>'+c+'</th>').join('')}</tr></thead><tbody>${rows}</tbody></table></div>`}
 <footer>共 ${o.rows.length} 条${pages>1&&!folded?`<button data-step="-1" aria-label="上一页" ${page===1?'disabled':''}>‹</button>${page} / ${pages}<button data-step="1" aria-label="下一页" ${page===pages?'disabled':''}>›</button>`:''}
 <div class="ro-total">订单金额　<b>${fmt(o.total)}</b></div></footer></article>`;
}
const css=document.createElement('style');
css.textContent=`
.app-layout:has(#roPanel.on){min-width:0;max-width:100%;flex:1 1 0}
.main-content:has(#roPanel.on) .ft-center{display:none}
#roPanel{min-width:0;max-width:100%}
.ro-grid *{box-sizing:border-box}
.ro-grid::-webkit-scrollbar{height:10px}
.ro-grid::-webkit-scrollbar-thumb{background:#b6c2d2;border-radius:8px}
.ro-grid::-webkit-scrollbar-track{background:#f5f7fa}
#roTab[hidden]{display:none}
.ro-root{font:13px/1.55 "Microsoft YaHei",sans-serif;color:#1f2329;font-variant-numeric:tabular-nums}
.ro-card,.ro-empty{border:1px solid #dfe4ed;border-radius:6px;background:#fff;margin-bottom:16px;overflow:hidden}
.ro-card header,.ro-card footer,.ro-meta,.ro-right{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.ro-card header{padding:13px 18px;border-bottom:1px solid #edf0f5;font-size:14px}
.ro-card header strong{border-left:3px solid #3b5998;padding-left:10px;line-height:18px}
.ro-link{color:#315da9;text-decoration:none;cursor:pointer}
.ro-link:hover{text-decoration:underline}
.ro-kind{color:#48618a;background:#eff4fc;border-radius:3px;padding:2px 7px;font-size:12px}
.ro-right,.ro-total{margin-left:auto}
.ro-state{color:#187551;font-weight:600;font-size:13px}
.ro-state:before{content:'';display:inline-block;width:6px;height:6px;border-radius:50%;background:currentColor;vertical-align:2px;margin-right:6px}
.ro-off{color:#757d8b}
.ro-open{border-left:1px solid #dce1e9;padding-left:14px;font-size:13px}
.ro-meta{padding:10px 18px;gap:8px 36px;color:#646a73}
.ro-jump{display:flex;margin-left:auto;gap:3px}
.ro-card .ro-jump button{font:inherit;background:#f2f5fb;border:0;border-radius:3px;padding:0 10px;height:25px}
.ro-card .ro-jump button:hover,.ro-card .ro-jump button:focus-visible{background:#e3ebfb;color:#214888}
.ro-grid{overflow:auto;border-block:1px solid #e8eaed}
.ro-grid table{border-collapse:separate;border-spacing:0;table-layout:fixed;margin:0;font-size:13px}
.ro-grid :is(th,td){text-align:left;padding:10px 12px;background:white;border:0;border-right:1px solid #eef0f3;line-height:21px;white-space:normal;overflow-wrap:anywhere;color:#262e3c}
.ro-grid th{background:#f4f6fa;font-weight:500;color:#505967}
.ro-grid tr+tr td{border-top:1px solid #eef0f3}
.ro-grid tr:hover td{background:#f6f9ff}
.ro-grid :is(td,th):first-child{position:sticky;left:0;text-align:center;z-index:1}
.ro-grid :is(td,th):nth-child(2){position:sticky;left:58px;box-shadow:3px 0 5px -4px #77859c;z-index:1}
.ro-grid :is(td,th):nth-child(n+16){text-align:right}
.ro-card footer{padding:12px 18px;color:#646a73}
.ro-total b{font-size:17px;color:#263955}
.ro-card button,.ro-back{background:white;border:1px solid #d5dce7;color:#36558d;cursor:pointer;border-radius:4px;min-width:28px;height:28px}
.ro-card button:disabled{opacity:.4;cursor:default}
.ro-warn{color:#a05500;font-size:12px}
.ro-empty{text-align:center;padding:76px 12px;color:#747e8d}
.ro-detail{background:#f5f7fa;padding:20px;margin:0}
.ro-detail h1{font-size:19px;margin:18px 0}
.ro-detail nav{color:#596779}
.ro-back{margin-right:15px;padding:0 12px}
.ro-pay{padding:22px;line-height:2.6}
`;
css.textContent+=`
body:has(#roPanel.on) .ft-center,.ro-phone body:has(#roPanel:is(.active,.on)) #footer{display:none!important}
.ro-phone .tabs:has(#roTab){display:flex;overflow:auto;scrollbar-width:none;justify-content:space-around}
.ro-phone .tabs:has(#roTab) .tab{flex:1 0 auto!important;font-size:clamp(12px,3.45vw,15px);padding:0 4px;white-space:nowrap;width:auto}
.ro-phone #roPanel{padding:10px 0 28px;box-sizing:border-box;width:100%;font-size:13px}
.ro-phone .ro-card{border-radius:10px;margin:0 0 12px;overflow:visible;box-shadow:0 2px 6px #24395f06}
.ro-phone .ro-card header,.ro-phone .ro-meta,.ro-phone .ro-card footer{padding:11px 12px;gap:7px;font-size:13px}
.ro-phone .ro-card header strong{padding-left:6px;font-size:13px}
.ro-phone .ro-right{flex:1 0 100%;justify-content:space-between}
.ro-phone .ro-meta{flex-direction:column;align-items:stretch;overflow-wrap:anywhere}
.ro-phone .ro-jump{display:flex;gap:5px;margin:4px 0 0}
.ro-phone .ro-jump button{flex:1;color:#1768c8;background:#eff6ff;border:0;border-radius:6px;height:32px}
.ro-phone .ro-grid,.ro-phone .ro-grid table,.ro-phone .ro-grid tbody{display:block;width:100%!important;overflow:visible}
.ro-phone .ro-grid colgroup,.ro-phone .ro-grid thead{display:none}
.ro-phone .ro-grid tr{display:block;border-top:6px solid #f5f7fa;padding:6px 12px}
.ro-phone .ro-grid tbody tr td{display:flex;justify-content:space-between;text-align:right;gap:12px;padding:4px 0;position:static;box-shadow:none;border:0;background:white;line-height:20px;scroll-margin-top:135px;white-space:normal;overflow-wrap:anywhere}
.ro-phone .ro-grid td:before{content:attr(data-label);color:#767e8b;flex:none;font-weight:400}
.ro-phone .ro-grid tr td:nth-child(2){font-size:15px;font-weight:600}
.ro-phone .ro-grid tr td:is(:nth-child(6),:nth-child(13),:nth-child(16)){margin-top:5px;border-top:1px solid #edf0f5;padding-top:10px}
.ro-phone .ro-total b{font-size:16px;color:#1664c0}
.ro-phone .ro-detail{padding:10px;font-family:sans-serif}
.ro-phone .ro-detail nav{font-size:12px;line-height:32px}
.ro-phone .ro-warn{flex-basis:100%}
`;css.textContent+=`.ro-phone .ro-list{display:grid;gap:9px;padding:0 12px 10px}
.ro-phone .ro-card button.ro-item{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:6px 9px;width:100%;height:auto;padding:12px 14px;background:#f2f4f7;border:0;border-radius:11px;text-align:left;color:#202b3f;font:14px/1.45 "Microsoft YaHei",sans-serif;white-space:normal;overflow-wrap:anywhere}
.ro-item strong{font-size:16px}.ro-qty,.ro-sku,.ro-arrow{color:#63738b}.ro-sku{grid-column:1/-1;font-size:13px}.ro-arrow{text-align:right;font-size:19px;line-height:18px}
.ro-phone .ro-card button.ro-item:active{background:#e6edf7}
.ro-phone .ro-card button.ro-fold{width:100%;height:39px;color:#1267cb;background:white;border:0;font-weight:600;font-size:14px}
.ro-fold:after{content:"";display:inline-block;width:7px;height:7px;border:solid currentColor;border-width:0 1.5px 1.5px 0;transform:translateY(-3px) rotate(45deg);margin-left:10px}
.ro-fold[aria-expanded=true]:after{transform:translateY(1px) rotate(225deg)}
.ro-phone .ro-card footer{border-top:1px solid #edf0f5}
.ro-phone .ro-card .ro-meta>span{display:flex;justify-content:space-between;gap:4px;color:#68758a}
.ro-phone .ro-card .ro-meta a{overflow-wrap:anywhere;text-align:right}
html:has(.ro-sheet[open]),body:has(.ro-sheet[open]){overflow:hidden!important}
dialog.ro-sheet{box-sizing:border-box;position:fixed;inset:auto 0 0;margin:0 auto;width:min(100%,560px);max-width:100%;max-height:88dvh;padding:0 0 env(safe-area-inset-bottom);background:white;color:#172844;border:0;border-radius:18px 18px 0 0;overflow:auto;overscroll-behavior:contain;font:14px/1.5 "Microsoft YaHei",sans-serif}
.ro-sheet::backdrop{background:rgba(13,28,52,.46)}
.ro-sheet .ro-caption{position:sticky;top:0;background:white;text-align:center;padding:17px 0 13px;font-size:17px;font-weight:600}
.ro-sheet .ro-caption:before{content:"";display:block;margin:-10px auto 9px;width:40px;height:4px;background:#dce1e8;border-radius:4px}
.ro-sheet .ro-close{position:absolute;right:6px;top:7px;width:44px;height:44px;font-size:24px;color:#62708a;border:none;background:none;cursor:pointer}
.ro-sheet .ro-group{margin:0 14px 10px}
.ro-group h3{margin:0 0 5px;padding:6px 10px;background:#f1f6fe;color:#1166c5;font-size:14px;border-radius:6px}
.ro-group .ro-field{display:flex;justify-content:space-between;gap:12px;padding:5px 10px}
.ro-field span:first-child{flex:none;color:#68768a}
.ro-field span:last-child{text-align:right;overflow-wrap:anywhere}
.ro-phone #roPanel:not(.ro-detail main){padding-inline:10px}
.ro-phone .ro-card[data-order]{scroll-margin-top:115px}
.ro-phone .ro-list{gap:8px;padding-bottom:5px}
.ro-phone .ro-card button.ro-item{padding:9px 13px;gap:4px 8px}
.ro-phone .ro-card .ro-meta{padding-block:9px}
.ro-phone .ro-card .ro-meta a{min-width:0}
`;document.head.append(css);
function init(){
 const root=el('roPanel'), full=!!el('roDetail'), tab=el('roTab');
 let current=[];
 function draw(){
 if(!view){root.innerHTML=full?'<div class="ro-empty">无单据查看权限</div>':'';return}
 const orders=readOrders();
 if(full){
 const o=orders.find(x=>x.id===(q.get('order')??'39620261221000067')), payment=q.get('payment');
 if(!o||(payment&&payment!==o.pay)){root.innerHTML='<div class="ro-empty">未找到对应单据</div>';return}
 current=[o];
 const title=payment?'支付单详情':user?'订单详情':'商用网批订单详情';
 document.title=title+' · '+(payment||o.id);
 root.innerHTML='<nav><button class="ro-back">‹ 返回</button>'+(user?'我的订单':'供应链管理　/　商用网批订单')+'　/　'+(payment?'支付单详情':'订单详情')+'</nav><h1>'+title+'</h1>'+
 (payment?'<article class="ro-card ro-pay">支付单号　'+o.pay+'<br>关联订单号　'+orderLink(o,o.id)+'<br>订单金额　'+fmt(o.total)+'</article>':
 '<section class="ro-card"><header><strong>订单信息</strong></header><div class="ro-meta">项目名称　'+esc(q.get('name')||projectNames[projectOf(o.quote)]||'—')+'</div><div class="ro-meta">收货地址　'+o.address+'　（'+o.addressType+'）</div><div class="ro-meta">要求交货日期　'+o.date+'</div></section><h1>商品信息</h1>'+card(o,1,true));
 return;
 }
 const isProject=root.dataset.project==='1';
 const shown=(isProject?(el('summaryId')||document.querySelector('.dh-tc,.summary-title')):el('pjNo'))?.textContent.trim().replace(/^工程项目/,'').split(/[ （(]/)[0];
 const no=q.get('no')||(q.get('tab')==='orders'&&!isProject?first:shown)||(isProject?project:'');
 const quotes=isProject?(quotesByProject[no]||[]):[no];
 current=orders.filter(o=>quotes.includes(o.quote));
 root.innerHTML=current.length?current.map(o=>card(o)).join(''):'<div class="ro-empty">暂无关联订单</div>';
 }
 const sheet=document.createElement('dialog');
 function showLine(o,index){
  const values=lineValues(o.rows[index],index);
  sheet.className='ro-sheet';sheet.setAttribute('aria-label','商品详情');
  sheet.innerHTML='<div class="ro-caption">商品详情<button type="button" class="ro-close" aria-label="关闭">×</button></div>'+
   ['商品信息','履约信息','收货信息','金额信息'].map((title,i)=>{
    const start=[0,5,12,15,19];
    return '<div class="ro-group"><h3>'+title+'</h3>'+values.slice(start[i],start[i+1]).map((v,k)=>{
     const n=start[i]+k;
     return '<div class="ro-field" data-index="'+(n+1)+'"><span>'+cols[n]+'</span><span>'+display(v)+(n===9&&v!=null&&v!==''?' 台':'')+'</span></div>'
    }).join('')+'</div>'
   }).join('');
  root.append(sheet);sheet.showModal();sheet.scrollTop=0;
 }
 sheet.onclick=e=>{if(e.target.closest('.ro-close')||e.target===sheet&&e.clientY<sheet.getBoundingClientRect().top)sheet.close()};
 function mobileAction(e){
  const btn=e.target.closest('.ro-item,.ro-fold,[data-step]');if(!btn)return false;
  const box=btn.closest('[data-order]'),order=current.find(o=>o.id===box.dataset.order);
  if(!order)return true;
  if(btn.hasAttribute('data-line')){showLine(order,Number(btn.dataset.line));return true}
  const expand=btn.getAttribute('aria-expanded')!=='true',page=btn.hasAttribute('data-step')?Number(box.dataset.page||1)+Number(btn.dataset.step):1;
  const tmp=document.createElement('div');tmp.innerHTML=card(order,page,false,expand);
  const next=tmp.firstElementChild;box.replaceWith(next);
  if(!expand||btn.hasAttribute('data-step'))next.scrollIntoView({block:'start'});
  return true;
 }
 if(mobile&&!full)root.addEventListener('order-locate',e=>{
  const box=root.querySelector('[data-order]');if(!box)return;
  if(sheet.open)sheet.close();
  const n=Number(e.detail);
  if(n>0){
   showLine(current.find(o=>o.id===box.dataset.order),Number(box.querySelector('.ro-item').dataset.line));
  }
 });

 root.addEventListener('click',e=>{
 if(mobile&&!full&&mobileAction(e))return;
 if(e.target.closest('.ro-back')){if(history.length>1)history.back();else location.href=url(main,{no:current[0].quote,tab:'orders',status:'已完结'});return}
 const jump=e.target.closest('[data-colpos]');
 if(jump){
  const grid=jump.closest('article').querySelector('.ro-grid');
  const pos=Number(jump.dataset.colpos);
  if(mobile){const row=[...grid.querySelectorAll('tbody tr')].find(r=>r.getBoundingClientRect().bottom>145);row?.children[pos].scrollIntoView({block:'start',behavior:'smooth'});return}
  grid.scrollLeft=pos===15?grid.scrollWidth:Math.max(0,widths.slice(2,pos).reduce((a,b)=>a+b,0));
  grid.focus({preventScroll:true});return;
 }
 const b=e.target.closest('[data-step]');if(!b)return;
 const box=b.closest('article'), o=current.find(x=>x.id===box.dataset.order);
 const page=Number(box.dataset.page||1)+Number(b.dataset.step),x=box.querySelector('.ro-grid').scrollLeft;
 const tmp=document.createElement('div');tmp.innerHTML=card(o,page,full);
 const next=tmp.firstElementChild;next.dataset.page=page;box.replaceWith(next);next.querySelector('.ro-grid').scrollLeft=x;
 next.scrollIntoView({block:'nearest'});
 });
 if(full){draw();return}
 tab.hidden=!view;
 function applyNumber(){
 const no=q.get('no')||(q.get('tab')==='orders'&&root.dataset.project==='0'?first:'');
 if(!no)return;
 const hdr=root.dataset.project==='1'?(el('summaryId')||document.querySelector('.dh-tc,.summary-title')):el('pjNo');
 if(hdr&&hdr.textContent!==no)hdr.textContent=no;
 if(mobile&&el('projectSub')?.textContent==='展示完整超出回行')el('projectSub').hidden=true;
 if(mobile&&el('projectName')&&q.get('tab')==='orders')el('projectName').textContent=q.get('name')||projectNames[projectOf(no)]||el('projectName').textContent;
 if(root.dataset.project==='0'){if(typeof D_BASIC!=='undefined'&&D_BASIC[0]?.[0]==='批价单号')D_BASIC[0][1]=no;for(const cell of document.querySelectorAll('#detailPanel span,#detailPanel div,#t1 div'))if(!cell.children.length&&cell.textContent.trim()==='粤东GCDT202606250001-PJ001')cell.textContent=no;}
 if(root.dataset.project==='0')for(const cell of document.querySelectorAll('#t1 .il,#detailPanel .row-label,#detailPanel .label')){
 if(cell.textContent.trim()==='批价单号'&&cell.nextElementSibling)cell.nextElementSibling.textContent=no;
 }
 }
 tab.onclick=()=>{if(!view)return;
 if(mobile){
 document.querySelectorAll('.tabs .tab,.panel').forEach(x=>x.classList.remove('active','on'));
 tab.classList.add(root.dataset.project==='1'||user?'active':'on');
 root.classList.add(root.dataset.project==='1'?'active':'on');
 window.scrollTo(0,0);
 }else st(tab,'roPanel');
 applyNumber();draw()
 };
 tab.onkeydown=e=>{if(!mobile&&(e.key==='Enter'||e.key===' ')){e.preventDefault();tab.click()}};
 function sync(){applyNumber();if(root.matches('.on,.active'))draw()}
 document.addEventListener('change',e=>{if(['ms','ss','stateSelect'].includes(e.target.id))sync()});
 window.addEventListener('pageshow',sync);
 applyNumber();
 if(q.get('tab')==='orders'||location.hash==='#orders'){
 const status=q.get('status')||(root.dataset.project==='1'?'已签单':quoteState(q.get('no')));
 const sel=el(mobile?'stateSelect':'ms');
 if(sel&&[...sel.options].some(x=>x.value===status)){sel.value=status;if(mobile)window.setState?.(status);else mc(status)}
 tab.click();
 }
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();