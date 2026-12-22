(() => {
  const docMap={"@app":"SY071","@h5":"SY072","管理端-非跨区审批页_移动端.html":"SY001","管理端-非跨区审批页.html":"SY001","管理端-省内跨区审批页_移动端.html":"SY002","管理端-省内跨区审批页.html":"SY002","管理端-省外跨区审批页_移动端.html":"SY003","管理端-省外跨区审批页.html":"SY003","管理端-工程项目列表.html":"SY004","管理端-工程项目列表_移动端.html":"SY004","管理端-二次批价审批页_移动端.html":"SY005","管理端-二次批价审批页.html":"SY005","管理端-工程审批_批价单_移动端.html":"SY006","管理端-批价单审批页.html":"SY006","管理端-代建项目单_移动端.html":"SY007","管理端-代建项目单.html":"SY007","管理端-登录延期审批页_移动端.html":"SY008","管理端-登录延期审批页.html":"SY008","管理端-二次批价审批页_查看版_移动端.html":"SY009","管理端-二次批价审批页_查看版.html":"SY009","管理端-非跨区审批页_查看版_移动端.html":"SY010","管理端-非跨区审批页_查看版.html":"SY010","管理端-工程审批_移动端.html":"SY011","管理端-工程审批.html":"SY011","管理端-工程项目单详情_移动端.html":"SY012","管理端-工程项目单详情.html":"SY012","管理端-解除地址限制审批页_移动端.html":"SY013","管理端-解除地址限制审批页.html":"SY013","管理端-批价单-审批进度-二次批价_移动端.html":"SY014","管理端-批价单-审批进度-二次批价.html":"SY014","管理端-批价单-审批进度-工程批价_移动端.html":"SY015","管理端-批价单-审批进度-工程批价.html":"SY015","管理端-批价单代客申请_移动端.html":"SY016","管理端-批价单代客申请.html":"SY016","管理端-批价单列表_移动端.html":"SY017","管理端-批价单列表.html":"SY017","管理端-批价单申请作废_移动端.html":"SY018","管理端-批价单申请作废.html":"SY018","管理端-批价单审批页_查看版_移动端.html":"SY019","管理端-批价单审批页_查看版.html":"SY019","管理端-批价单详情_移动端.html":"SY020","管理端-批价单详情.html":"SY020","管理端-批价单作废审批页_移动端.html":"SY021","管理端-批价单作废审批页.html":"SY021","管理端-申请作废_移动端.html":"SY022","管理端-申请作废.html":"SY022","管理端-审批进度-工程登录_移动端.html":"SY023","管理端-审批进度-工程登录.html":"SY023","管理端-省内跨区审批页_查看版_移动端.html":"SY024","管理端-省内跨区审批页_查看版.html":"SY024","管理端-省外跨区审批页_查看版_移动端.html":"SY025","管理端-省外跨区审批页_查看版.html":"SY025","管理端-提货延期审批页_移动端.html":"SY026","管理端-提货延期审批页.html":"SY026","管理端-新建二次批价_移动端.html":"SY027","管理端-新建二次批价.html":"SY027","管理端-作废审批页_移动端.html":"SY028","管理端-作废审批页.html":"SY028","管理端-登录延期审批页_查看版.html":"SY029","管理端-返利通用配置.html":"SY030","管理端-工程参数配置.html":"SY031","管理端-关联项目单.html":"SY032","管理端-解除地址限制审批页_查看版.html":"SY033","管理端-批价单作废审批页_查看版.html":"SY034","管理端-审批进度-登录延期.html":"SY035","管理端-审批进度-工程作废.html":"SY036","管理端-审批进度-解除地址限制.html":"SY037","管理端-审批进度-批价单作废.html":"SY038","管理端-审批进度-提货延期.html":"SY039","管理端-提货延期审批页_查看版.html":"SY040","管理端-销司客户字典.html":"SY041","管理端-作废审批页_查看版.html":"SY042","用户端-工程项目单列表_移动端.html":"SY043","用户端-工程项目单列表.html":"SY043","用户端-工程项目单详情_移动端.html":"SY044","用户端-工程项目单详情.html":"SY044","用户端-批价单-去提货_移动端.html":"SY045","用户端-批价单-去提货.html":"SY045","用户端-批价单-审批进度-二次批价_移动端.html":"SY046","用户端-批价单-审批进度-二次批价.html":"SY046","用户端-批价单-审批进度-工程批价_移动端.html":"SY047","用户端-批价单-审批进度-工程批价.html":"SY047","用户端-批价单列表_移动端.html":"SY048","用户端-批价单列表.html":"SY048","用户端-批价单提货延期申请_移动端.html":"SY049","用户端-批价单提货延期申请.html":"SY049","用户端-批价单详情_移动端.html":"SY050","用户端-批价单详情.html":"SY050","用户端-审批进度-工程登录_移动端.html":"SY051","用户端-审批进度-工程登录.html":"SY051","用户端-首页_移动端.html":"SY052","用户端-首页.html":"SY052","用户端-提货商品详情_移动端.html":"SY053","用户端-提货商品详情.html":"SY053","用户端-新建登录延期_移动端.html":"SY054","用户端-新建登录延期.html":"SY054","用户端-新建二次批价_移动端.html":"SY055","用户端-新建二次批价.html":"SY055","用户端-新建工程批价单_移动端.html":"SY056","用户端-新建工程批价单.html":"SY056","用户端-新建工程项目单_移动端.html":"SY057","用户端-新建工程项目单.html":"SY057","用户端-新建解除地址限制_移动端.html":"SY058","用户端-新建解除地址限制.html":"SY058","用户端-商品详情-工程.html":"SY059","用户端-商品详情-工程批价单.html":"SY060","用户端-审批进度-登录延期.html":"SY061","用户端-审批进度-工程作废.html":"SY062","用户端-审批进度-解除地址限制.html":"SY063","用户端-审批进度-批价单作废.html":"SY064","用户端-审批进度-提货延期.html":"SY065"},prdRoot=new URL('PRD/',document.currentScript.src)
  function htmlDoc(file){
    const id=docMap[file?.split('/').pop()]
    return id?new URL(id+'.html',prdRoot).href:''
  }
  const anchors={"管理端-非跨区审批页_移动端.html":{"SY001-manager":"#businessManager .bm-title"},"管理端-非跨区审批页.html":{"SY001-manager":"#businessManager .bm-title"},"管理端-省外跨区审批页_移动端.html":{"SY003-manager":"#businessManager .bm-title"},"管理端-省外跨区审批页.html":{"SY003-manager":"#businessManager .bm-title"},"管理端-工程项目列表.html":{"SY004-34":"label[for=\"listDate\"]","SY004-77":"#bidHeading"},"管理端-二次批价审批页_移动端.html":{"SY005-manager":"#businessManager .bm-title"},"管理端-二次批价审批页.html":{"SY005-manager":"#businessManager .bm-title"},"管理端-工程审批_批价单_移动端.html":{"SY006-manager":"#businessManager .bm-title"},"管理端-批价单审批页.html":{"SY006-manager":"#businessManager .bm-title","SY006-37":"th[data-col=\"salesTag\"]"},"管理端-代建项目单_移动端.html":{"SY007-manager":"#businessManager .bm-title"},"管理端-代建项目单.html":{"SY007-manager":"#businessManager .bm-title"},"管理端-二次批价审批页_查看版_移动端.html":{"SY009-manager":"#businessManager .bm-title"},"管理端-二次批价审批页_查看版.html":{"SY009-manager":"#businessManager .bm-title"},"管理端-非跨区审批页_查看版_移动端.html":{"SY010-manager":"#businessManager .bm-title"},"管理端-非跨区审批页_查看版.html":{"SY010-manager":"#businessManager .bm-title"},"管理端-工程项目单详情_移动端.html":{"SY012-manager":"#businessManager .bm-title"},"管理端-工程项目单详情.html":{"SY012-manager":"#businessManager .bm-title"},"管理端-批价单-审批进度-二次批价_移动端.html":{"SY014-manager":"#businessManager .bm-title"},"管理端-批价单-审批进度-二次批价.html":{"SY014-manager":"#businessManager .bm-title"},"管理端-批价单-审批进度-工程批价_移动端.html":{"SY015-manager":"#businessManager .bm-title"},"管理端-批价单-审批进度-工程批价.html":{"SY015-manager":"#businessManager .bm-title"},"管理端-批价单代客申请_移动端.html":{"SY016-manager":"#businessManager .bm-title"},"管理端-批价单代客申请.html":{"SY016-manager":"#businessManager .bm-title"},"管理端-批价单审批页_查看版_移动端.html":{"SY019-manager":"#businessManager .bm-title"},"管理端-批价单审批页_查看版.html":{"SY019-manager":"#businessManager .bm-title"},"管理端-批价单详情_移动端.html":{"SY020-manager":"#businessManager .bm-title"},"管理端-批价单详情.html":{"SY020-manager":"#businessManager .bm-title"},"管理端-审批进度-工程登录_移动端.html":{"SY023-manager":"#businessManager .bm-title"},"管理端-审批进度-工程登录.html":{"SY023-manager":"#businessManager .bm-title"},"管理端-省外跨区审批页_查看版_移动端.html":{"SY025-manager":"#businessManager .bm-title"},"管理端-省外跨区审批页_查看版.html":{"SY025-manager":"#businessManager .bm-title"},"管理端-新建二次批价_移动端.html":{"SY027-manager":"#businessManager .bm-title"},"管理端-新建二次批价.html":{"SY027-manager":"#businessManager .bm-title"},"用户端-工程项目单详情_移动端.html":{"SY044-manager":"#businessManager .bm-title"},"用户端-工程项目单详情.html":{"SY044-manager":"#businessManager .bm-title"},"用户端-批价单-审批进度-二次批价_移动端.html":{"SY046-manager":"#businessManager .bm-title"},"用户端-批价单-审批进度-二次批价.html":{"SY046-manager":"#businessManager .bm-title"},"用户端-批价单-审批进度-工程批价_移动端.html":{"SY047-manager":"#businessManager .bm-title"},"用户端-批价单-审批进度-工程批价.html":{"SY047-manager":"#businessManager .bm-title"},"用户端-批价单详情_移动端.html":{"SY050-manager":"#businessManager .bm-title"},"用户端-批价单详情.html":{"SY050-manager":"#businessManager .bm-title"},"用户端-审批进度-工程登录_移动端.html":{"SY051-manager":"#businessManager .bm-title"},"用户端-审批进度-工程登录.html":{"SY051-manager":"#businessManager .bm-title"},"用户端-新建二次批价_移动端.html":{"SY055-manager":"#businessManager .bm-title"},"用户端-新建二次批价.html":{"SY055-manager":"#businessManager .bm-title"},"用户端-新建工程批价单_移动端.html":{"SY056-manager":"#businessManager .bm-title"},"用户端-新建工程批价单.html":{"SY056-manager":"#businessManager .bm-title"},"用户端-新建工程项目单_移动端.html":{"SY057-manager":"#businessManager .bm-title"},"用户端-新建工程项目单.html":{"SY057-manager":"#businessManager .bm-title"}}
  const review=new URLSearchParams(location.search).get('prdReview')
  if(review&&parent!==window){
    const target=location.protocol==='file:'?'*':location.origin
    const send=(kind,value)=>parent.postMessage({channel:'sy-review',review,kind,value},target)
    const clean=s=>s.replace(/[\s*：:]/g,'').replace(/NEW$|[↑↓↕]$/,'')
    const label=e=>clean((e.innerText||e.textContent||'').trim())
    const visible=e=>e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden'
    let selected,old
    function mark(e){
      if(selected)selected.style.outline=old
      selected=e;old=e.style.outline;e.style.outline='3px solid #ef8a23'
    }
    document.addEventListener('click',e=>{
      for(let el=e.target;el&&el!==document.body;el=el.parentElement){
        if(el.matches('input,select,textarea,option'))continue
        let t=label(el)
        if(t&&t.length<=40){send('pick',t);break}
      }
    },true)
    addEventListener('message',e=>{
      const m=e.data
      if(e.source!==parent||e.origin!==(location.protocol==='file:'?'null':location.origin)||m?.channel!=='sy-review'||m.review!==review||m.kind!=='locate'||typeof m.value!=='string')return
      let key=clean(m.value)
      const file=decodeURIComponent(location.pathname.split('/').pop())
      const selector=anchors[file]?.[m.key]
      let found=selector?Array.from(document.querySelectorAll(selector)).filter(visible):Array.from(document.body.querySelectorAll('label,th,td,span,div,p,b,strong,button,a,dt,h1,h2,h3,h4,em,li')).filter(x=>visible(x)&&label(x)===key)
      found=found.filter(x=>!found.some(y=>x!==y&&x.contains(y)))
      if(found.length===1){mark(found[0]);found[0].scrollIntoView({block:'center',inline:'center',behavior:'smooth'})}
      send('located',found.length)
    })
    send('ready',true)
  }
  window.CommercialWps = {
    link:htmlDoc,
    mode(name){return name==='app'?htmlDoc('@app'):name==='h5'?htmlDoc('@h5'):''},
    menu(id){return id==='AX-046'?htmlDoc('管理端-销司客户字典.html'):''},


  };

  if (new URLSearchParams(location.search).has('embed') || new URLSearchParams(location.search).has('systemEmbed')) return;
  const url = CommercialWps.link(decodeURIComponent(location.pathname.split('/').pop()));
  if (!url) return;

  const existing = [...document.querySelectorAll('a[href]')].find(link => link.href === url && /PRD/i.test(link.textContent));
  if (existing) return;
  const button = document.createElement('a');
  button.href = url;
  button.target = '_blank';
  button.rel = 'noopener noreferrer';
  button.className = 'commercial-wps-link';
  button.textContent = '查看 HTML PRD';
  const style = document.createElement('style');
  style.textContent = `
    .commercial-wps-tools{display:flex;align-items:center;justify-content:flex-end;flex:0 0 auto;grid-column:1/-1;padding:4px 12px;background:#f5f7fa;border-bottom:1px solid #e5eaf1}
    .commercial-wps-link{display:inline-flex;align-items:center;min-height:28px;padding:4px 9px;border:1px solid #d6e3f7;border-radius:5px;background:#fff;color:#175cd3!important;text-decoration:none;font:12px/1.25 "Microsoft YaHei",sans-serif;white-space:nowrap}
    .commercial-wps-link:hover,.commercial-wps-link:focus-visible{background:#edf5ff}
  `;
  document.head.appendChild(style);
  const tools = document.createElement('aside');
  tools.className = 'commercial-wps-tools';
  tools.setAttribute('aria-label', '原型操作');
  tools.appendChild(button);
  document.body.prepend(tools);
})();
