(() => {
  const script = document.currentScript;
  const project = new URL('../', script.src);
  const replay = !!script.dataset.sceneFile && parent !== window && location.href.startsWith('about:srcdoc');
  const params = new URLSearchParams(replay ? script.dataset.sceneSearch : location.search);
  const name = replay ? script.dataset.sceneFile : decodeURIComponent(location.pathname.split('/').pop());
  const mobile = name.endsWith('_移动端.html') && params.get('channel') !== 'pc';
  const page = name.replace(/(?:_移动端)?\.html$/, '');
  if (mobile && params.has('systemEmbed')) document.querySelector('.statusbar')?.remove();
  const linkedPages = new Set([
  "用户端-首页.html",
  "用户端-审批进度-工程作废.html",
  "用户端-审批进度-工程登录.html",
  "移动端/用户端-审批进度-工程登录_移动端.html",
  "用户端-审批进度-批价单作废.html",
  "用户端-审批进度-提货延期.html",
  "用户端-审批进度-登录延期.html",
  "用户端-审批进度-解除地址限制.html",
  "用户端-工程项目单列表.html",
  "用户端-工程项目单详情.html",
  "用户端-商品详情-工程.html",
  "用户端-商品详情-工程批价单.html",
  "用户端-提货商品详情.html",
  "移动端/用户端-提货商品详情_移动端.html",
  "用户端-批价单-去提货.html",
  "用户端-批价单-审批进度-二次批价.html",
  "用户端-批价单-审批进度-工程批价.html",
  "用户端-批价单列表.html",
  "用户端-批价单提货延期申请.html",
  "用户端-批价单详情.html",
  "用户端-新建二次批价.html",
  "用户端-新建工程批价单.html",
  "用户端-新建工程项目单.html",
  "用户端-新建登录延期.html",
  "用户端-新建解除地址限制.html",
  "移动端/用户端-工程项目单列表_移动端.html",
  "移动端/用户端-工程项目单详情_移动端.html",
  "移动端/用户端-批价单-去提货_移动端.html",
  "移动端/用户端-批价单-审批进度-二次批价_移动端.html",
  "移动端/用户端-批价单-审批进度-工程批价_移动端.html",
  "移动端/用户端-批价单列表_移动端.html",
  "移动端/用户端-批价单提货延期申请_移动端.html",
  "移动端/用户端-批价单详情_移动端.html",
  "移动端/用户端-新建二次批价_移动端.html",
  "移动端/用户端-新建工程批价单_移动端.html",
  "移动端/用户端-新建工程项目单_移动端.html",
  "移动端/用户端-新建登录延期_移动端.html",
  "移动端/用户端-新建解除地址限制_移动端.html",
  "移动端/用户端-首页_移动端.html",
  "移动端/管理端-二次批价审批页_查看版_移动端.html",
  "移动端/管理端-二次批价审批页_移动端.html",
  "移动端/管理端-代建项目单_移动端.html",
  "移动端/管理端-作废审批页_移动端.html",
  "移动端/管理端-工程审批_批价单_移动端.html",
  "移动端/管理端-工程审批_移动端.html",
  "移动端/管理端-工程项目列表_移动端.html",
  "移动端/管理端-工程项目单详情_移动端.html",
  "移动端/管理端-批价单-审批进度-二次批价_移动端.html",
  "移动端/管理端-批价单-审批进度-工程批价_移动端.html",
  "移动端/管理端-批价单代客申请_移动端.html",
  "移动端/管理端-批价单作废审批页_移动端.html",
  "移动端/管理端-批价单列表_移动端.html",
  "移动端/管理端-批价单审批页_查看版_移动端.html",
  "移动端/管理端-批价单申请作废_移动端.html",
  "移动端/管理端-批价单详情_移动端.html",
  "移动端/管理端-提货延期审批页_移动端.html",
  "移动端/管理端-新建二次批价_移动端.html",
  "移动端/管理端-申请作废_移动端.html",
  "移动端/管理端-登录延期审批页_移动端.html",
  "移动端/管理端-省内跨区审批页_查看版_移动端.html",
  "移动端/管理端-省内跨区审批页_移动端.html",
  "移动端/管理端-省外跨区审批页_查看版_移动端.html",
  "移动端/管理端-省外跨区审批页_移动端.html",
  "移动端/管理端-解除地址限制审批页_移动端.html",
  "移动端/管理端-非跨区审批页_查看版_移动端.html",
  "移动端/管理端-非跨区审批页_移动端.html",
  "管理端-二次批价审批页.html",
  "管理端-二次批价审批页_查看版.html",
  "管理端-代建项目单.html",
  "管理端-作废审批页.html",
  "管理端-作废审批页_查看版.html",
  "管理端-关联项目单.html",
  "管理端-审批进度-工程作废.html",
  "管理端-审批进度-工程登录.html",
  "移动端/管理端-审批进度-工程登录_移动端.html",
  "管理端-审批进度-批价单作废.html",
  "管理端-审批进度-提货延期.html",
  "管理端-审批进度-登录延期.html",
  "管理端-审批进度-解除地址限制.html",
  "管理端-工程参数配置.html",
  "管理端-工程审批.html",
  "管理端-工程项目列表.html",
  "管理端-工程项目单详情.html",
  "管理端-批价单-审批进度-二次批价.html",
  "管理端-批价单-审批进度-工程批价.html",
  "管理端-批价单代客申请.html",
  "管理端-批价单作废审批页.html",
  "管理端-批价单作废审批页_查看版.html",
  "管理端-批价单列表.html",
  "管理端-批价单审批页.html",
  "管理端-批价单审批页_查看版.html",
  "管理端-批价单申请作废.html",
  "管理端-批价单详情.html",
  "管理端-提货延期审批页.html",
  "管理端-提货延期审批页_查看版.html",
  "管理端-新建二次批价.html",
  "管理端-申请作废.html",
  "管理端-登录延期审批页.html",
  "管理端-登录延期审批页_查看版.html",
  "管理端-省内跨区审批页.html",
  "管理端-省内跨区审批页_查看版.html",
  "管理端-省外跨区审批页.html",
  "管理端-省外跨区审批页_查看版.html",
  "管理端-解除地址限制审批页.html",
  "管理端-解除地址限制审批页_查看版.html",
  "管理端-返利通用配置.html",
  "管理端-非跨区审批页.html",
  "管理端-非跨区审批页_查看版.html"
]);
  const standalonePages = new Set([
  "20_用户端/PC/用户端-首页.html",
  "10_管理端/PC/管理端-二次批价审批页.html",
  "10_管理端/PC/管理端-二次批价审批页_查看版.html",
  "10_管理端/PC/管理端-代建项目单.html",
  "10_管理端/PC/管理端-作废审批页.html",
  "10_管理端/PC/管理端-作废审批页_查看版.html",
  "10_管理端/PC/管理端-关联项目单.html",
  "10_管理端/PC/管理端-审批进度-工程作废.html",
  "10_管理端/PC/管理端-审批进度-工程登录.html",
  "10_管理端/移动端/管理端-审批进度-工程登录_移动端.html",
  "10_管理端/PC/管理端-审批进度-批价单作废.html",
  "10_管理端/PC/管理端-审批进度-提货延期.html",
  "10_管理端/PC/管理端-审批进度-登录延期.html",
  "10_管理端/PC/管理端-审批进度-解除地址限制.html",
  "10_管理端/PC/管理端-工程参数配置.html",
  "10_管理端/PC/管理端-工程审批.html",
  "10_管理端/PC/管理端-工程项目列表.html",
  "10_管理端/PC/管理端-工程项目单详情.html",
  "10_管理端/PC/管理端-批价单-审批进度-二次批价.html",
  "10_管理端/PC/管理端-批价单-审批进度-工程批价.html",
  "10_管理端/PC/管理端-批价单代客申请.html",
  "10_管理端/PC/管理端-批价单作废审批页.html",
  "10_管理端/PC/管理端-批价单作废审批页_查看版.html",
  "10_管理端/PC/管理端-批价单列表.html",
  "10_管理端/PC/管理端-批价单审批页.html",
  "10_管理端/PC/管理端-批价单审批页_查看版.html",
  "10_管理端/PC/管理端-批价单申请作废.html",
  "10_管理端/PC/管理端-批价单详情.html",
  "10_管理端/PC/管理端-提货延期审批页.html",
  "10_管理端/PC/管理端-提货延期审批页_查看版.html",
  "10_管理端/PC/管理端-新建二次批价.html",
  "10_管理端/PC/管理端-申请作废.html",
  "10_管理端/PC/管理端-登录延期审批页.html",
  "10_管理端/PC/管理端-登录延期审批页_查看版.html",
  "10_管理端/PC/管理端-省内跨区审批页.html",
  "10_管理端/PC/管理端-省内跨区审批页_查看版.html",
  "10_管理端/PC/管理端-省外跨区审批页.html",
  "10_管理端/PC/管理端-省外跨区审批页_查看版.html",
  "10_管理端/PC/管理端-解除地址限制审批页.html",
  "10_管理端/PC/管理端-解除地址限制审批页_查看版.html",
  "10_管理端/PC/管理端-返利通用配置.html",
  "10_管理端/PC/管理端-非跨区审批页.html",
  "10_管理端/PC/管理端-非跨区审批页_查看版.html",
  "10_管理端/移动端/管理端-二次批价审批页_查看版_移动端.html",
  "10_管理端/移动端/管理端-二次批价审批页_移动端.html",
  "10_管理端/移动端/管理端-代建项目单_移动端.html",
  "10_管理端/移动端/管理端-作废审批页_移动端.html",
  "10_管理端/移动端/管理端-工程审批_批价单_移动端.html",
  "10_管理端/移动端/管理端-工程审批_移动端.html",
  "10_管理端/移动端/管理端-工程项目列表_移动端.html",
  "10_管理端/移动端/管理端-工程项目单详情_移动端.html",
  "10_管理端/移动端/管理端-批价单-审批进度-二次批价_移动端.html",
  "10_管理端/移动端/管理端-批价单-审批进度-工程批价_移动端.html",
  "10_管理端/移动端/管理端-批价单代客申请_移动端.html",
  "10_管理端/移动端/管理端-批价单作废审批页_移动端.html",
  "10_管理端/移动端/管理端-批价单列表_移动端.html",
  "10_管理端/移动端/管理端-批价单审批页_查看版_移动端.html",
  "10_管理端/移动端/管理端-批价单申请作废_移动端.html",
  "10_管理端/移动端/管理端-批价单详情_移动端.html",
  "10_管理端/移动端/管理端-提货延期审批页_移动端.html",
  "10_管理端/移动端/管理端-新建二次批价_移动端.html",
  "10_管理端/移动端/管理端-申请作废_移动端.html",
  "10_管理端/移动端/管理端-登录延期审批页_移动端.html",
  "10_管理端/移动端/管理端-省内跨区审批页_查看版_移动端.html",
  "10_管理端/移动端/管理端-省内跨区审批页_移动端.html",
  "10_管理端/移动端/管理端-省外跨区审批页_查看版_移动端.html",
  "10_管理端/移动端/管理端-省外跨区审批页_移动端.html",
  "10_管理端/移动端/管理端-解除地址限制审批页_移动端.html",
  "10_管理端/移动端/管理端-非跨区审批页_查看版_移动端.html",
  "10_管理端/移动端/管理端-非跨区审批页_移动端.html",
  "20_用户端/PC/用户端-审批进度-工程作废.html",
  "20_用户端/PC/用户端-审批进度-工程登录.html",
  "20_用户端/移动端/用户端-审批进度-工程登录_移动端.html",
  "20_用户端/PC/用户端-审批进度-批价单作废.html",
  "20_用户端/PC/用户端-审批进度-提货延期.html",
  "20_用户端/PC/用户端-审批进度-登录延期.html",
  "20_用户端/PC/用户端-审批进度-解除地址限制.html",
  "20_用户端/PC/用户端-工程项目单列表.html",
  "20_用户端/PC/用户端-工程项目单详情.html",
  "20_用户端/PC/用户端-商品详情-工程.html",
  "20_用户端/PC/用户端-商品详情-工程批价单.html",
  "20_用户端/PC/用户端-提货商品详情.html",
  "20_用户端/移动端/用户端-提货商品详情_移动端.html",
  "20_用户端/PC/用户端-批价单-去提货.html",
  "20_用户端/PC/用户端-批价单-审批进度-二次批价.html",
  "20_用户端/PC/用户端-批价单-审批进度-工程批价.html",
  "20_用户端/PC/用户端-批价单列表.html",
  "20_用户端/PC/用户端-批价单提货延期申请.html",
  "20_用户端/PC/用户端-批价单详情.html",
  "20_用户端/PC/用户端-新建二次批价.html",
  "20_用户端/PC/用户端-新建工程批价单.html",
  "20_用户端/PC/用户端-新建工程项目单.html",
  "20_用户端/PC/用户端-新建登录延期.html",
  "20_用户端/PC/用户端-新建解除地址限制.html",
  "20_用户端/移动端/用户端-工程项目单列表_移动端.html",
  "20_用户端/移动端/用户端-工程项目单详情_移动端.html",
  "20_用户端/移动端/用户端-批价单-去提货_移动端.html",
  "20_用户端/移动端/用户端-批价单-审批进度-二次批价_移动端.html",
  "20_用户端/移动端/用户端-批价单-审批进度-工程批价_移动端.html",
  "20_用户端/移动端/用户端-批价单列表_移动端.html",
  "20_用户端/移动端/用户端-批价单提货延期申请_移动端.html",
  "20_用户端/移动端/用户端-批价单详情_移动端.html",
  "20_用户端/移动端/用户端-新建二次批价_移动端.html",
  "20_用户端/移动端/用户端-新建工程批价单_移动端.html",
  "20_用户端/移动端/用户端-新建工程项目单_移动端.html",
  "20_用户端/移动端/用户端-新建登录延期_移动端.html",
  "20_用户端/移动端/用户端-新建解除地址限制_移动端.html",
  "20_用户端/移动端/用户端-首页_移动端.html"
]);
  const history = new Map();

  function find(route) {
    if (!route?.startsWith('page:')) return null;
    const [file, query = ''] = route.slice(5).split('?');
    if (!linkedPages.has(file)) return null;
    const name = file.split('/').pop().replace(/(?:_移动端)?\.html$/, '');
    return { file, query, name };
  }

  function routeOf(file, context) {
    if (!linkedPages.has(file)) return '';
    const query = new URLSearchParams(context);
    return 'page:' + file + (query.size ? '?' + query : '');
  }

  function parentRoute(event, frame, current) {
    if (event.source !== frame?.contentWindow || event.data?.type !== 'commercial-page') return '';
    if (event.data.back === true) return history.get(current) || '';
    const { route } = event.data;
    if (typeof route !== 'string' || !find(route) || route === current) return '';
    history.set(route, current);
    return route;
  }

  function standalonePath(file) {
    const name = file.split('/').pop();
    const role = name.startsWith('用户端-') ? '20_用户端' : '10_管理端';
    const local = role + '/' + (file.startsWith('移动端/') ? file : 'PC/' + file);
    return standalonePages.has(local) ? local : '';
  }

  const secondPriceKey = 'commercial-demo-second-price';
  function secondPriceRecords(number) {
    try {
      const records = JSON.parse(localStorage.getItem("sy:review/commercial/2027-01:"+secondPriceKey) || '[]');
      return Array.isArray(records) ? records.filter(record => record?.number === number && Number.isFinite(record.time)) : [];
    } catch { return []; }
  }

  function recordSecondPrice(number) {
    try {
      const records = JSON.parse(localStorage.getItem("sy:review/commercial/2027-01:"+secondPriceKey) || '[]');
      if (!Array.isArray(records) || !number) return false;
      records.push({number, time:Date.now()});
      localStorage.setItem("sy:review/commercial/2027-01:"+secondPriceKey, JSON.stringify(records));
      return true;
    } catch { return false; }
  }

  function secondPriceProgress() {
    const number = params.get('no') || document.getElementById('pjNo')?.textContent.trim();
    return secondPriceRecords(number).map(record => {
      const date = new Date(record.time).toLocaleString('zh-CN',{hour12:false});
      return {type:'二次批价', status:'审批中', created:date, updated:date, ops:['查看']};
    });
  }

  window.CommercialNavigation = {
    find,
    standalonePath,
    go: open,
    recordSecondPrice,
    secondPriceProgress,
    parentRoute,
    previous: route => history.get(route),
    section(route) {
      const target = find(route)?.name || '';
      if (/审批页/.test(target)) return 'AX-024';
      if (/批价单|二次批价|提货延期/.test(target)) return 'AX-015';
      return 'AX-007';
    },
  };

  function fileOf(target) {
    if (!target) return '';
    const file = (mobile ? '移动端/' : '') + target + (mobile ? '_移动端' : '') + '.html';
    return linkedPages.has(file) ? file : '';
  }

  function open(target, context = {}, returning = false) {
    const file = fileOf(target);
    if (!file) return false;
    const route = routeOf(file, context);
    if (replay) { parent.postMessage({type:'iteration-route',file,context},'*');return true; }
    if (parent !== window && (params.has('embed') || params.has('systemEmbed'))) {
      parent.postMessage({ type: 'commercial-page', route }, '*');
    } else {
      const url = new URL(encodeURI(standalonePath(file) || '00_入口/系统页面/' + file), project);
      url.search = new URLSearchParams(returning ? context : { ...context, from: page });
      if (returning) location.replace(url.href);
      else location.href = url.href;
    }
    return true;
  }

  const listBack = {
    '管理端-工程项目单详情': '管理端-工程项目列表',
    '管理端-批价单详情': '管理端-批价单列表',
    '管理端-申请作废': '管理端-工程项目列表',
    '管理端-批价单申请作废': '管理端-批价单列表',
    '管理端-代建项目单': '管理端-工程项目列表',
    '管理端-批价单代客申请': '管理端-批价单列表',
    '管理端-新建二次批价': '管理端-批价单详情',
    '用户端-工程项目单列表': '用户端-首页',
    '用户端-批价单列表': '用户端-首页',
    '用户端-工程项目单详情': '用户端-工程项目单列表',
    '用户端-批价单详情': '用户端-批价单列表',
    '用户端-新建工程项目单': '用户端-工程项目单列表',
    '用户端-新建工程批价单': '用户端-批价单列表',
    '用户端-新建二次批价': '用户端-批价单详情',
    '用户端-提货商品详情': '用户端-批价单-去提货',
    '用户端-批价单-去提货': '用户端-批价单详情',
    '用户端-批价单提货延期申请': '用户端-批价单详情',
    '用户端-新建登录延期': '用户端-工程项目单详情',
    '用户端-新建解除地址限制': '用户端-工程项目单详情',
  };

  function fallbackPage() {
    if (listBack[page]) return listBack[page];
    if (page.startsWith('管理端-') && /审批页|工程审批_批价单/.test(page)) return '管理端-工程审批';
    if (!page.includes('审批进度')) return '';
    const pricing = /批价|提货/.test(page);
    const role = page.split('-')[0];
    return role + (pricing ? '-批价单详情' : '-工程项目单详情');
  }

  function back(fallback) {
    if (replay) {parent.postMessage({type:'iteration-back'},'*');return true}
    if (parent !== window && (params.has('embed') || params.has('systemEmbed'))) {
      if (!params.has('fromPage')) return fallback ? open(fallback) : false;
      parent.postMessage({ type: 'commercial-page', back: true }, '*');
      return true;
    }
    const from = params.get('from');
    if (mobile && page.endsWith('审批进度-工程登录')) {
      const context={tab:'progress'};
      if(params.get('fromState'))context.status=params.get('fromState');
      if(params.get('project'))context.no=params.get('project');
      if(open(fileOf(from)?from:fallback,context,true))return true;
    }
    if (open(fileOf(from) ? from : fallback, {}, true)) return true;
    const fragment = (page.startsWith('用户端-') ? '#user/' : '#') + (mobile ? 'app' : 'pc');
    location.replace(new URL('00_入口/index.html' + fragment, project));
    return true;
  }

  const projectProgress = {
    '登录审批': '工程登录',
    '工程登录': '工程登录',
    '登录延期': '登录延期',
    '解除地址限制': '解除地址限制',
    '作废审批': '工程作废',
    '工程作废': '工程作废',
  };
  const pricingProgress = {
    '工程批价': '批价单-审批进度-工程批价',
    '二次批价': '批价单-审批进度-二次批价',
    '提货延期': '审批进度-提货延期',
    '作废': '审批进度-批价单作废',
    '作废审批': '审批进度-批价单作废',
    '批价单作废': '审批进度-批价单作废',
  };
  const mobileApprovalReview = new Set(['登录延期审批页', '解除地址限制审批页', '作废审批页', '提货延期审批页', '批价单作废审批页']);
  const approvalNames = {
    local: '非跨区审批页', inProvince: '省内跨区审批页', outProvince: '省外跨区审批页',
    extend: '登录延期审批页', loginExt: '登录延期审批页', addrRelief: '解除地址限制审批页', addrLimit: '解除地址限制审批页',
    pLocal: '批价单审批页', rePrice: '二次批价审批页', deliveryExt: '提货延期审批页',
  };

  function progress(control, role, pricing) {
    const type = control.closest('tr')?.cells[1]?.textContent.trim();
    if (!type) return '';
    const suffix = pricing ? pricingProgress[type] : projectProgress[type] && '审批进度-' + projectProgress[type];
    return suffix && role + '-' + suffix;
  }

  function approval(control, review) {
    const sub = typeof currentSecondary === 'string' ? currentSecondary : typeof curS === 'string' ? curS : '';
    const type = typeof currentPrimary === 'string' ? currentPrimary : typeof curP === 'string' ? curP : '';
    const action = ['voidApply', 'void'].includes(sub) ? (type === 'price' ? '批价单作废审批页' : '作废审批页') : approvalNames[sub];
    if (!action) return '';
    const base = '管理端-' + action;
    if (!review) return fileOf(base) ? base : sub === 'pLocal' ? '管理端-工程审批_批价单' : '';
    if (fileOf(base + '_查看版')) return base + '_查看版';
    if (mobile && mobileApprovalReview.has(action) && fileOf(base)) return base;
    const voidProgress = type === 'price' ? '审批进度-批价单作废' : '审批进度-工程作废';
    const readOnly = { pLocal: '批价单审批页_查看版', rePrice: '批价单-审批进度-二次批价', voidApply: voidProgress, void: voidProgress }[sub];
    return readOnly && '管理端-' + readOnly;
  }

  const rules = {
    '管理端-工程项目列表': [
      ['.op-view, .li[onclick*="openDetail"]', '管理端-工程项目单详情'],
      ['.op-void, .act.void', '管理端-申请作废'],
      ['button', '管理端-代建项目单', '代客申请'],
    ],
    '管理端-工程项目单详情': [
      ['[onclick*="showVoid"], [onclick*="doAction"]', '管理端-申请作废', '作废'],
      ['#aptb .link-btn', control => progress(control, '管理端', false), '查看'],
      ['.pj-hd-link, .pj-arrow, .pj-id[onclick]', '管理端-批价单详情'],
    ],
    '管理端-批价单列表': [
      ['.op-view, .li[onclick*="openCard"]', '管理端-批价单详情'],
      ['.op-void, .act-void', '管理端-批价单申请作废'],
      ['button', '管理端-批价单代客申请', '代客申请'],
    ],
    '管理端-批价单详情': [
      ['button', '管理端-新建二次批价', '再次申请批价'],
      ['button', '管理端-批价单申请作废', '作废'],
      ['#aptb .link-btn', control => progress(control, '管理端', true), '查看'],
    ],
    '管理端-工程审批': [
      ['.op-approve-link, .act-aprv', control => approval(control, false)],
      ['.op-view, .act-view, .li[onclick^="goApproval("]', control => approval(control, true)],
      ['.op-process', control => approval(control, true)],
    ],
    '用户端-工程项目单列表': [
      ['.d2-btn-link, [onclick*="openDetail"]', '用户端-工程项目单详情', '查看详情'],
      ['.li[onclick*="openDetail"]', '用户端-工程项目单详情'],
      ['button', '用户端-新建工程项目单', ['新建工程单', '新建工程项目', '新建工程项目单', '重新提交', '复制新建']],
      ['.d2-btn-link', '用户端-新建工程项目单', ['重新提交', '复制新建']],
      ['button, a', '用户端-新建登录延期', ['登录延期', '登录延期申请']],
      ['button, a', '用户端-新建解除地址限制', '解除地址限制'],
      ['button, a', '用户端-新建工程批价单', ['发起批价', '申请批价', '申请批价单']],
    ],
    '用户端-工程项目单详情': [
      ['button', '用户端-新建工程批价单', ['发起批价', '申请批价', '申请批价单']],
      ['button, .ap-link', '用户端-新建工程项目单', ['重新提交', '复制新建']],
      ['button', '用户端-新建登录延期', ['登录延期', '登录延期申请']],
      ['button', '用户端-新建解除地址限制', '解除地址限制'],
      ['#aptb .link-btn', control => progress(control, '用户端', false), '查看'],
      ['.pj-hd-link, .pj-arrow, .pj-id[onclick]', '用户端-批价单详情'],
      ['[onclick*="doCopyNew"]', '用户端-新建工程项目单', ['复制新建', '复制新建项目单']],
    ],
    '用户端-批价单列表': [
      ['.d2-btn-link, .act.vd', '用户端-批价单详情', ['查看', '查看详情']],
      ['.li[onclick*="批价单详情"]', '用户端-批价单详情'],
      ['button, a', '用户端-新建工程批价单', ['新建批价单', '重新提交', '复制新建']],
      ['button, a', '用户端-批价单-去提货', '去提货'],
      ['button, a', '用户端-新建二次批价', '再次申请批价'],
      ['button, a', '用户端-批价单提货延期申请', ['提货延期', '提货延期申请']],
    ],
    '用户端-批价单详情': [
      ['button', '用户端-新建工程批价单', ['重新提交', '复制新建']],
      ['button', '用户端-批价单-去提货', '去提货'],
      ['button', '用户端-新建二次批价', '再次申请批价'],
      ['button', '用户端-批价单提货延期申请', '提货延期'],
      ['#aptb .link-btn', control => progress(control, '用户端', true), '查看'],
      ['[onclick="doCopyNew()"]', '用户端-新建工程批价单'],
    ],
    '用户端-新建解除地址限制': [
      ['.footer-link, #footTip .link', () => mobile ? '用户端-新建解除地址限制' : '用户端-审批进度-解除地址限制', '点击查看'],
    ],
    '用户端-首页': [
      ['.quick-item, .bottom .bi', '用户端-工程项目单列表', ['全部项目单', '项目']],
      ['.quick-item', '用户端-批价单列表', '全部批价单'],
      ['#panel-pj .act-view', '用户端-工程项目单详情'],
      ['#panel-price .act-view', '用户端-批价单详情'],
      ['.quick-item, button, a', '用户端-批价单-去提货', '批价单提货'],
      ['.quick-item, button, a, [onclick]', '用户端-新建工程项目单', ['新建项目单', '新建工程项目单']],
      ['.quick-item, button, a, [onclick]', '用户端-新建工程批价单', '新建批价单'],
      ['#panel-pj .act', '用户端-新建工程项目单', ['重新提交', '复制新建']],
      ['#panel-price .act', '用户端-新建工程批价单', ['重新提交', '复制新建']],
      ['#panel-price .act', '用户端-批价单-去提货', '去提货'],
    ],
  };

  function orderContext(control) {
    const row = control.closest('tr, .li, .d2-card');
    const pricing = /^(管理端|用户端)-批价单/.test(page);
    const value = row?.querySelector(pricing ? '[data-col="priceId"], .no, .order-no' : '[data-col="projectNo"], .no, .order-no')?.textContent.trim();
    const keys = pricing ? ['批价单号'] : ['项目单号', '工程单号'];
    const mobileValue = Array.from(row?.querySelectorAll('.kv') || []).find(line => keys.includes(line.querySelector('.k')?.textContent.trim().replace(/[：:]$/, '')))?.querySelector('.v')?.textContent.trim();
    const no = value || mobileValue || (!row && params.get('no')) || (!row && document.querySelector('.dh-tc, #pjNo, #summaryId')?.textContent.trim());
    const projectName = row?.querySelector('[data-col="projectName"], .li-name, .project-name')?.textContent.trim();
    const dealer = row?.querySelector('[data-col="dealer"], [data-col="dealerName"]')?.textContent.trim()
      || Array.from(row?.querySelectorAll('.kv') || []).find(line => line.querySelector('.k')?.textContent.trim().replace(/[：:]$/, '') === '经销商名称')?.querySelector('.v')?.textContent.trim();
    return no ? { no, ...(projectName ? { name: projectName } : {}), ...(dealer ? { dealer } : {}) } : {};
  }

  function applyContext() {
    if (mobile && params.get('review') === '1' && mobileApprovalReview.has(page.replace('管理端-', ''))) {
      const status = params.get('status');
      const mapped = {审批中:'in',通过:'pass',已通过:'pass',已驳回:'reject'}[status];
      if (mapped && typeof window.setState === 'function') window.setState(mapped, true);
      const badge = document.querySelector('#objPill, .obj .pill, .obj-row .pill, .bill-head .pill, .pill.sp');
      if (badge && status) badge.textContent = status;
      const no = params.get('no');
      const number = document.querySelector('#objNo, .obj-no, .bill-no');
      if (number && no) number.textContent = no;
      const footer = document.querySelector('#foot, #footBar');
      if (footer) footer.style.display = 'none';
      for (const field of document.querySelectorAll('input[type="date"], button[onclick^="pickQuick"], button[onclick^="pickCustom"]')) field.disabled = true;
      const stateSwitch = document.getElementById('stSel');
      if (stateSwitch) stateSwitch.disabled = true;
    }
    if (params.get('flow') === '1' && typeof window.openApprovalFlowModal === 'function') window.openApprovalFlowModal();
    const scene = params.get('scene');
    if (scene === 'resubmit' && page === '用户端-新建解除地址限制' && !mobile)window.switchScene?.(scene);
    if (scene === 'resubmit' && page === '用户端-新建解除地址限制' && typeof window.scene === 'function') window.scene(scene);
    if (scene === 'resubmit' && page === '用户端-审批进度-解除地址限制') {
      const card = document.getElementById('docStatusCard');
      card?.click();
      card?.click();
    }
    if (['reject', 'copy'].includes(scene) && ['用户端-新建工程项目单', '用户端-新建工程批价单'].includes(page)) {
      if (mobile) {
        const setScene = page.endsWith('批价单') ? window.setScene : window.scene;
        if (typeof setScene === 'function') setScene(scene);
      } else {
        const code = scene === 'reject' && page.endsWith('批价单') ? 'resubmit' : scene;
        document.querySelector(`.scene-btn[onclick*="'${code}'"]`)?.click();
      }
    }
    if(page==='用户端-首页'&&mobile&&window.DATA){
      const search=document.querySelector('.hero-row .search')
      if(search){
        search.removeAttribute('onclick')
        search.tabIndex=0
        search.setAttribute('role','button')
        search.setAttribute('aria-label','搜索工程单据')
        const box=document.createElement('dialog')
        box.style.cssText='box-sizing:border-box;width:min(100%,430px);height:100%;max-height:100%;max-width:100%;border:0;padding:18px;background:#f6f8fb;color:#182638'
        box.innerHTML='<form style="display:flex;gap:10px;align-items:center"><button type="button">返回</button><input type="search" aria-label="搜索单据" placeholder="项目名称、单号" style="min-width:0;flex:1;padding:10px;border:1px solid #ccd7e5;border-radius:8px"><button>搜索</button></form><div aria-live="polite"></div>'
        document.body.append(box)
        const input=box.querySelector('input'),list=box.lastElementChild
        function results(){
          list.replaceChildren()
          const term=input.value.trim().toLowerCase()
          for(const [key,records] of Object.entries(window.DATA)){
            for(const record of records){
              if(![record.no,record.name,record.dealer,record.user].some(v=>v&&v.toLowerCase().includes(term)))continue
              const item=document.createElement('button')
              item.style.cssText='display:block;width:100%;padding:15px;margin-top:10px;text-align:left;background:#fff;border:0;border-radius:9px;line-height:1.8;color:inherit;white-space:pre-line'
              item.textContent=record.name+'\n'+record.no+'\n'+record.sub+' · '+record.st
              item.onclick=()=>{
                if(key==='pj'||key==='price')return open(key==='pj'?'用户端-工程项目单详情':'用户端-批价单详情',{no:record.no,name:record.name,status:record.st})
                box.close()
                window.curSt[key]='全部'
                window.render(key)
                window.switchSeg(key)
                document.querySelectorAll('#panel-'+key+' .li')[records.indexOf(record)]?.scrollIntoView({block:'center'})
              }
              list.append(item)
            }
          }
          if(!list.childElementCount)list.textContent='暂无匹配单据'
        }
        box.querySelector('form').onsubmit=e=>{e.preventDefault();results()}
        box.querySelector('button').onclick=()=>box.close()
        search.onclick=()=>{results();box.showModal();input.focus()}
        search.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();search.click()}}
      }
    }
    if(scene==='copy'&&params.get('no')&&/^用户端-新建工程(项目|批价)单$/.test(page)){
      const source=params.get('no').replace(/-PJ\d+$/i,'')
      if(/^[一-龥A-Za-z0-9_-]+$/.test(source)&&typeof window.COPY_SRC_NO==='string')window.COPY_SRC_NO=source
      const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT)
      while(walker.nextNode()){
        const node=walker.currentNode
        if(!node.parentElement.closest('script,style')&&/GC2026041500123|(?:粤东)?GCDT202112010001/.test(node.data))
          node.data=node.data.replace(/GC2026041500123|(?:粤东)?GCDT202112010001/g,()=>source)
      }
    }

    if (page.endsWith('项目单详情') || page.endsWith('批价单详情')) {
      const number = params.get('no');
      if(number&&mobile&&page.endsWith('项目单详情')&&typeof window.TITLE==='string')window.TITLE=number;
      if(number&&mobile&&page.endsWith('批价单详情')&&window.HDR)window.HDR.pjNo=number;
      const title = document.querySelector('.dh-tc, #pjNo, #summaryId, #headerProjNo, #projNo, #orderNoText') || document.querySelector('.summary-title');
      if (number && title) title.textContent = number;
      const name = params.get('name');
      if(mobile&&page.endsWith('批价单详情')){
        if(window.HDR&&name)window.HDR.pjName=name
        const status=params.get('status')
        const key=status==='审批中'?'审批中-价格审批':status
        if(key&&typeof window.setState==='function'&&(Object.hasOwn(window.C||{},key)||[...document.querySelectorAll('#stateSelect option')].some(o=>o.value===key)))window.setState(key)
      }
      const projectName = document.querySelector('.dh-tn, #summaryDesc, #pjName, .sum-name#projectName');

      const status = params.get('status');
      if (mobile && page.includes('工程项目单') && status && typeof window.setState === 'function') {
        const scene = status === '审批中' ? '审批中/工程登录' : status;
        const choice = [...document.querySelectorAll('select option')].find(option => option.value === scene);
        if (choice) window.setState(scene);
      }
      if (!mobile && status && typeof window.mc === 'function') {
        const choice = [...document.querySelectorAll('#ms option')].find(option => option.value === status);
        if (choice) window.mc(status);
      }
      if(number&&title&&title.isConnected)title.textContent=number;
      if(name&&projectName&&projectName.isConnected)projectName.textContent=projectName.matches('.dh-tn')?'（'+name+'）':name;
    }
    if (!['管理端-申请作废', '管理端-批价单申请作废'].includes(page)) return;
    const no = params.get('no');
    if (!no) return;
    const name = params.get('name');
    const label = no + (name ? '（' + name + '）' : '');
    const heading = document.querySelector('.form-page-title');
    if (heading) heading.textContent = '申请作废 ' + label;
    const detail = document.querySelector('[data-order-context]');
    if (detail) detail.textContent = no;
    const dealer = params.get('dealer');
    const dealerName = document.querySelector('.obj-name');
    if (dealer && dealerName) dealerName.textContent = dealer;
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', applyContext);
  else applyContext();

  function clickedContext(el,target) {
    const extra={},row=el.closest('tr,.li,.d2-card,.qp-card,.pj-hd,.pj-card,.card')
    const id=(el.getAttribute('onclick')||'').match(/[\w\u4e00-\u9fa5-]*GCDT[\w-]+/)?.[0]
    if(id)extra.no=id
    if (target.endsWith('批价单详情')&&el.closest('.pj-hd')) {
      const no=el.closest('.pj-hd').querySelector('.pj-id,.pj-hd-id,.pj-no')?.textContent.trim()||el.closest('.pj-hd').innerText.match(/[\w\u4e00-\u9fa5-]*GCDT[\w-]+/)?.[0]
      if(no)extra.no=no
    }
    if(!extra.no&&row) {
      const no=row.querySelector('.no,.order-no,[data-col="priceId"],[data-col="projectNo"]')?.textContent.trim()||row.innerText.match(/[\w\u4e00-\u9fa5-]*GCDT[\w-]+/)?.[0]
      if(no)extra.no=no
    }
    return extra
  }
  function special(el,e){
    if(!el)return false
    const text=el.textContent.trim(),act=el.getAttribute('onclick')||''
    const handled=()=>{e.preventDefault();e.stopImmediatePropagation();return true}
    const go=(to,args={})=>open(to,args)&&handled()
    if(page.endsWith('审批进度-工程登录')&&el.matches('.qv-link')){
      const cells=el.closest('tr')?.cells
      if(cells?.length>=12){
        const no=cells[1].textContent.trim(),dealer=cells[2].textContent.trim(),name=cells[3].textContent.trim(),status=cells[11].textContent.trim()
        if(act.includes('打开工程单详情'))return go(page.split('-')[0]+'-工程项目单详情',{no,dealer,name,status})
        const box=document.getElementById('lodModal')
        if(act.includes('查看关联项目单')&&box&&window.showLoginOrderDetail){
          const original=box.cloneNode(true)
          const number=box.querySelector('.lod-info-val')
          if(number)number.textContent=text
          const row=box.querySelector('#lodTp1 tbody tr')
          if(row&&row.cells.length>=6){
            ;['—',no,dealer,status,cells[10].textContent,'—'].forEach((v,i)=>row.cells[i].textContent=v)
            row.parentElement.replaceChildren(row)
          }
          box.querySelector('.lod-edit-link')?.remove()
          box.querySelector('#lodTp2 tbody')?.replaceChildren()
          box.style.zIndex='100000'
          const restore=new MutationObserver(()=>{
            if(box.style.display!=='none')return
            restore.disconnect()
            box.replaceWith(original)
          })
          restore.observe(box,{attributes:true,attributeFilter:['style']})
          window.showLoginOrderDetail()
          return handled()
        }
      }
    }
    if(page.startsWith('管理端-')&&mobile&&el.matches('.qp-card')){
      const line=k=>[...el.querySelectorAll('.login-line')].find(a=>a.textContent.startsWith(k+'：'))?.textContent.split('：').slice(1).join('：').trim()
      const no=line('项目单号')
      if(no)return go('管理端-工程项目单详情',{no,name:el.querySelector('.login-card-name')?.innerText||'',dealer:line('经销商名称')||'',status:el.querySelector('.pill')?.innerText||''})
    }
    if(page==='管理端-省外跨区审批页_查看版'&&mobile&&text==='审批流程'&&act.includes('打开审批流程')){
      window.closeActionMenu?.()
      const box=document.getElementById('zoomBox')
      if(box&&!box.querySelector('svg'))box.innerHTML="<svg role=\"img\" aria-label=\"省外跨区登录审批流程\" width=\"720\" height=\"400\" viewBox=\"0 0 720 400\">\n        <defs><pattern id=\"grid\" width=\"20\" height=\"20\" patternUnits=\"userSpaceOnUse\"><path d=\"M 20 0 L 0 0 0 20\" fill=\"none\" stroke=\"#f0f0f0\" stroke-width=\".5\"/></pattern></defs>\n        <rect width=\"100%\" height=\"100%\" fill=\"#fff\"/>\n        <rect width=\"100%\" height=\"100%\" fill=\"url(#grid)\"/>\n        <defs>\n          <marker id=\"arrowGray\" markerWidth=\"8\" markerHeight=\"6\" refX=\"7\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L8,3 L0,6 Z\" fill=\"#999\"/></marker>\n          <marker id=\"arrowGreen\" markerWidth=\"8\" markerHeight=\"6\" refX=\"7\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L8,3 L0,6 Z\" fill=\"#4CAF50\"/></marker>\n          <marker id=\"arrowBlue\" markerWidth=\"8\" markerHeight=\"6\" refX=\"7\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L8,3 L0,6 Z\" fill=\"#3370ff\"/></marker>\n        </defs>\n        <path d=\"M90 130 L130 130\" stroke=\"#999\" stroke-width=\"1.5\" fill=\"none\" marker-end=\"url(#arrowGray)\"/>\n        <path d=\"M170 110 L170 60 L280 60 L280 80\" stroke=\"#4CAF50\" stroke-width=\"2\" fill=\"none\" marker-end=\"url(#arrowGreen)\"/>\n        <text x=\"200\" y=\"52\" font-size=\"11\" fill=\"#4CAF50\" font-weight=\"600\">省内跨区</text>\n        <path d=\"M340 100 L380 100\" stroke=\"#999\" stroke-width=\"1.5\" fill=\"none\" marker-end=\"url(#arrowGray)\"/>\n        <path d=\"M420 100 L480 100\" stroke=\"#999\" stroke-width=\"1.5\" fill=\"none\" marker-end=\"url(#arrowGray)\"/>\n        <path d=\"M540 100 L595 100\" stroke=\"#999\" stroke-width=\"1.5\" fill=\"none\" marker-end=\"url(#arrowGray)\"/>\n        <path d=\"M190 130 L240 130\" stroke=\"#999\" stroke-width=\"1.5\" fill=\"none\" marker-end=\"url(#arrowGray)\"/><text x=\"195\" y=\"148\" font-size=\"11\" fill=\"#666\">省外跨区</text>\n        <path d=\"M300 130 L350 130\" stroke=\"#999\" stroke-width=\"1.5\" fill=\"none\" marker-end=\"url(#arrowGray)\"/>\n        <path d=\"M390 130 L450 130\" stroke=\"#999\" stroke-width=\"1.5\" fill=\"none\" marker-end=\"url(#arrowGray)\"/>\n        <path d=\"M510 130 L565 130\" stroke=\"#999\" stroke-width=\"1.5\" fill=\"none\" marker-end=\"url(#arrowGray)\"/>\n        <path d=\"M150 150 L150 270 L280 270 L280 290\" stroke=\"#999\" stroke-width=\"1.5\" fill=\"none\" marker-end=\"url(#arrowGray)\"/><text x=\"158\" y=\"260\" font-size=\"11\" fill=\"#666\">省外跨区</text>\n        <path d=\"M340 310 L390 310\" stroke=\"#999\" stroke-width=\"1.5\" fill=\"none\" marker-end=\"url(#arrowGray)\"/>\n        <path d=\"M430 310 L490 310\" stroke=\"#999\" stroke-width=\"1.5\" fill=\"none\" marker-end=\"url(#arrowGray)\"/>\n        <path d=\"M550 310 L595 310\" stroke=\"#999\" stroke-width=\"1.5\" fill=\"none\" marker-end=\"url(#arrowGray)\"/>\n        <path d=\"M400 78 L400 45 L50 45 L50 120 L55 125\" stroke=\"#ccc\" stroke-width=\"1\" fill=\"none\" stroke-dasharray=\"4 3\" marker-end=\"url(#arrowGray)\"/>\n        <path d=\"M370 148 L370 180 L30 180 L30 135 L53 132\" stroke=\"#ccc\" stroke-width=\"1\" fill=\"none\" stroke-dasharray=\"4 3\" marker-end=\"url(#arrowGray)\"/>\n        <path d=\"M410 330 L410 365 L15 365 L15 138 L53 133\" stroke=\"#ccc\" stroke-width=\"1\" fill=\"none\" stroke-dasharray=\"4 3\" marker-end=\"url(#arrowGray)\"/>\n        <circle cx=\"70\" cy=\"130\" r=\"16\" fill=\"none\" stroke=\"#4CAF50\" stroke-width=\"2\"/>\n        <path d=\"M62 130 L68 136 L78 124\" stroke=\"#4CAF50\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <rect x=\"92\" y=\"112\" width=\"56\" height=\"36\" rx=\"4\" fill=\"#E8F5E9\" stroke=\"#4CAF50\" stroke-width=\"1.8\"/>\n        <circle cx=\"104\" cy=\"122\" r=\"7\" fill=\"#FFE0B2\"/><text x=\"101\" y=\"126\" font-size=\"9\" fill=\"#E65100\">👤</text>\n        <text x=\"102\" y=\"142\" font-size=\"10\" fill=\"#333\" text-anchor=\"middle\">经销商提交</text>\n        <polygon points=\"170,108 192,130 170,152 148,130\" fill=\"#fff\" stroke=\"#D32F2F\" stroke-width=\"1.8\"/>\n        <text x=\"170\" y=\"134\" font-size=\"14\" fill=\"#D32F2F\" text-anchor=\"middle\">×</text>\n        <rect x=\"276\" y=\"82\" width=\"64\" height=\"38\" rx=\"4\" fill=\"#FFF3E0\" stroke=\"#E65100\" stroke-width=\"2\"/>\n        <circle cx=\"290\" cy=\"94\" r=\"7\" fill=\"#FFE0B2\"/><text x=\"287\" y=\"98\" font-size=\"9\" fill=\"#E65100\">👤</text>\n        <text x=\"308\" y=\"106\" font-size=\"10\" fill=\"#333\" text-anchor=\"middle\">办事处内勤</text>\n        <polygon points=\"400,78 420,100 400,122 380,100\" fill=\"#fff\" stroke=\"#333\" stroke-width=\"1.5\"/>\n        <text x=\"400\" y=\"105\" font-size=\"14\" fill=\"#333\" text-anchor=\"middle\">×</text>\n        <rect x=\"482\" y=\"81\" width=\"58\" height=\"38\" rx=\"4\" fill=\"#fff\" stroke=\"#999\" stroke-width=\"1.3\"/>\n        <circle cx=\"496\" cy=\"93\" r=\"7\" fill=\"#E3F2FD\"/><text x=\"493\" y=\"97\" font-size=\"9\" fill=\"#1976D2\">👤</text>\n        <text x=\"511\" y=\"106\" font-size=\"10\" fill=\"#666\" text-anchor=\"middle\">工程科内勤</text>\n        <circle cx=\"612\" cy=\"100\" r=\"14\" fill=\"none\" stroke=\"#bbb\" stroke-width=\"1.5\"/>\n        <rect x=\"246\" y=\"111\" width=\"54\" height=\"36\" rx=\"4\" fill=\"#fff\" stroke=\"#999\" stroke-width=\"1.3\"/>\n        <circle cx=\"258\" cy=\"121\" r=\"7\" fill=\"#FFE0B2\"/><text x=\"255\" y=\"125\" font-size=\"9\" fill=\"#E65100\">👤</text>\n        <text x=\"273\" y=\"134\" font-size=\"10\" fill=\"#666\" text-anchor=\"middle\">办事处内勤</text>\n        <polygon points=\"370,110 390,130 370,150 350,130\" fill=\"#fff\" stroke=\"#333\" stroke-width=\"1.5\"/>\n        <text x=\"370\" y=\"134\" font-size=\"13\" fill=\"#333\" text-anchor=\"middle\">×</text>\n        <rect x=\"454\" y=\"111\" width=\"56\" height=\"36\" rx=\"4\" fill=\"#fff\" stroke=\"#999\" stroke-width=\"1.3\"/>\n        <circle cx=\"466\" cy=\"121\" r=\"7\" fill=\"#E3F2FD\"/><text x=\"463\" y=\"125\" font-size=\"9\" fill=\"#1976D2\">👤</text>\n        <text x=\"482\" y=\"134\" font-size=\"10\" fill=\"#666\" text-anchor=\"middle\">工程科内勤</text>\n        <circle cx=\"582\" cy=\"130\" r=\"14\" fill=\"none\" stroke=\"#bbb\" stroke-width=\"1.5\"/>\n        <rect x=\"282\" y=\"292\" width=\"54\" height=\"36\" rx=\"4\" fill=\"#fff\" stroke=\"#999\" stroke-width=\"1.3\"/>\n        <circle cx=\"294\" cy=\"302\" r=\"7\" fill=\"#FFE0B2\"/><text x=\"291\" y=\"306\" font-size=\"9\" fill=\"#E65100\">👤</text>\n        <text x=\"309\" y=\"315\" font-size=\"10\" fill=\"#666\" text-anchor=\"middle\">办事处内勤</text>\n        <polygon points=\"410,292 430,310 410,328 390,310\" fill=\"#fff\" stroke=\"#333\" stroke-width=\"1.5\"/>\n        <text x=\"410\" y=\"315\" font-size=\"13\" fill=\"#333\" text-anchor=\"middle\">×</text>\n        <rect x=\"494\" y=\"292\" width=\"56\" height=\"36\" rx=\"4\" fill=\"#fff\" stroke=\"#999\" stroke-width=\"1.3\"/>\n        <circle cx=\"506\" cy=\"302\" r=\"7\" fill=\"#E3F2FD\"/><text x=\"503\" y=\"306\" font-size=\"9\" fill=\"#1976D2\">👤</text>\n        <text x=\"522\" y=\"315\" font-size=\"10\" fill=\"#666\" text-anchor=\"middle\">工程科内勤</text>\n        <circle cx=\"612\" cy=\"310\" r=\"14\" fill=\"none\" stroke=\"#bbb\" stroke-width=\"1.5\"/>\n      </svg>"
      document.getElementById('zoomMask')?.classList.add('show')
      return handled()
    }
    if(page.startsWith('用户端-')&&el.matches('#btnResubmit')&&text.includes('重新提交')){
      const dest=page.endsWith('工程登录')?'用户端-新建工程项目单':page.endsWith('工程批价')?'用户端-新建工程批价单':''
      if(dest)return go(dest,{...orderContext(el),scene:'reject'})
    }
    if(page==='用户端-工程项目单详情'&&el.matches('#aptb .link-btn')&&text==='重新提交'){
      const type=el.closest('tr')?.cells[1]?.textContent.trim()
      const dest={'登录审批':'新建工程项目单','工程登录':'新建工程项目单','解除地址限制':'新建解除地址限制'}[type]
      if(dest)return go('用户端-'+dest,{...orderContext(document.body),scene:dest==='新建工程项目单'?'reject':'resubmit'})
    }
    if(/^用户端-(工程项目单|批价单)详情$/.test(page)&&el.matches('.more-item')&&text.includes('复制新建')){
      return go(page.includes('批价')?'用户端-新建工程批价单':'用户端-新建工程项目单',{...orderContext(document.body),scene:'copy'})
    }
    if(replay&&(/^\s*(?:window\.)?history\.(back\(|go\(-1)/.test(act)||el.matches('.back[aria-label="返回"]'))){
      back();return handled()
    }
    return false
  }
  // 管理端工程详情只提供进度查看，驳回重提由申请人发起。
  if(page==='管理端-工程项目单详情'){
    const style=document.createElement('style')
    style.textContent='#aptb .link-btn[onclick*="跳转驳回重提"],.ap-link.rj[onclick*="跳转驳回重提"]{display:none!important}'
    document.head.append(style)
  }
  const activeRules = rules[page] || [];

  document.addEventListener('click', event => {
    if (!(event.target instanceof Element)) return;
    const clicked = event.target.closest('button, a, [onclick]');
    if (clicked?.matches(':disabled,[aria-disabled="true"],.op-disabled')) return;
    if (special(clicked,event)) return;
    const quickView = clicked?.getAttribute('onclick')?.match(/^qrViewDetail\('([^']+)'\)$/);
    const routes = quickView && page.startsWith('管理端-') ? [['[onclick^="qrViewDetail("]', '管理端-工程项目单详情']] : activeRules;
    for (const [selector, target, labels] of routes) {
      const control = event.target.closest(selector);
      if (!control || clicked && control !== clicked && control.contains(clicked)) continue;
      const label = control.textContent.trim().replace(/^\+\s*|\s*[›→]$/g, '');
      if (labels && !(Array.isArray(labels) ? labels : [labels]).includes(label)) continue;
      const destination = typeof target === 'function' ? target(control) : target;
      if (!destination) continue;
      const details = destination.endsWith('项目单详情') || destination.endsWith('批价单详情');
      const context = details || /申请作废$|新建二次批价$|去提货$/.test(destination) || page === '管理端-工程审批' ? orderContext(control) : {};
      if (details || /新建|申请|去提货/.test(destination)) Object.assign(context, clickedContext(control,destination));
      if (details) {
        const status = control.closest('tr, .li')?.querySelector('[data-col="projStatus"], .pill')?.textContent.trim();
        if (status) context.status = status;
      }
      if (destination.endsWith('审批进度-工程登录') && !mobile) {
        const project = params.get('no') || document.querySelector('.dh-tc, #pjNo')?.textContent.trim();
        const status = document.getElementById('ms')?.value;
        if(project)context.project=project;
        if(status==='已签单')context.projectStatus=status;
        const record=control.closest('tr')?.cells[2]?.textContent.trim();
        if(record)context.recordStatus=record;
      }
      if(page==='管理端-工程审批'&&!mobile){
        const no=control.getAttribute('onclick')?.match(/(?:gotoApprovePage\('|审批流程 )([^']+)/)?.[1]
        if(no)context.no=no
      }
      if (control.matches('.op-process')) context.flow = '1';
      if (mobile && page === '管理端-工程审批' && control.matches('.li, .act-view')) {
        const status = control.closest('.li')?.querySelector('.pill')?.textContent.trim();
        if (status) context.status = status;
        context.review = '1';
      }
      if (quickView) context.no = quickView[1];
      if (label === '重新提交') context.scene = 'reject';
      if (page === '用户端-新建解除地址限制' && label === '点击查看') context.scene = 'resubmit';
      if (label.includes('复制新建') || control.matches('[onclick="doCopyNew()"]')) context.scene = 'copy';
      if (!open(destination, context)) continue;
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }
    const action = clicked?.getAttribute('onclick') || '';
    const backButton = clicked && (clicked.matches('.dh-back, .btn-back, .back-btn, .form-back, .nav .back[aria-label="返回"]')
      || /^history\.back\(\)|^goBack\(\)|^cancelApply\(\)|^(?:toast|showToast|alert|da)\([^)]*(?:返回|取消并返回)/.test(action));
    if (!backButton) return;
    if (back(fallbackPage())) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }, true);
})();

// 普通业务页隐藏旧版标记，版本入口单独控制当前改动的高亮。
(function hideIterationBadges(){
  const css=document.createElement('style');
  css.textContent='.change-0107{display:none!important}';
  document.head.append(css);
})();
