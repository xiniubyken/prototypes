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
      if (/审批进度-(工程登录|工程批价|二次批价)$/.test(destination)) {
        const tr=control.closest('tr')
        context.no=params.get('no')||document.querySelector('.dh-tc,#pjNo,#summaryId')?.textContent.trim()
        if(tr){
          context.recordStatus=tr.cells[2]?.textContent.trim()
          context.recordId=tr.dataset.recordId||[tr.cells[1]?.textContent.trim(),tr.cells[4]?.textContent.trim(),tr.cells[0]?.textContent.trim()].join('-')
          if(tr.dataset.finished)context.finished=tr.dataset.finished
          if(tr.dataset.managerIds)context.final=tr.dataset.managerIds
        }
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

// 商用工程 · 业务经理。按审批记录保存账户 ID，工程单与批价单分别生效。
(function businessManagers(){
  const script=document.currentScript, replay=script.dataset.sceneFile && location.href.startsWith('about:srcdoc')
  const file=replay?script.dataset.sceneFile:decodeURIComponent(location.pathname.split('/').pop())
  const q=new URLSearchParams(replay?script.dataset.sceneSearch:location.search)
  const mobile=file.endsWith('_移动端.html'), page=file.replace(/^(管理端|用户端)-/,'').replace(/(_移动端)?\.html$/,'')
  const keys={
    代建项目单:'newP',新建工程项目单:'newP',批价单代客申请:'newQ',新建工程批价单:'newQ',新建二次批价:'newR',
    非跨区审批页:'editP',省外跨区审批页:'editP',批价单审批页:'editQ',工程审批_批价单:'editQ',二次批价审批页:'editR',
    工程项目单详情:'infoP',批价单详情:'infoQ','审批进度-工程登录':'viewP','批价单-审批进度-工程批价':'viewQ','批价单-审批进度-二次批价':'viewR'
  }
  let mode=keys[page.replace(/_查看版$/,'')]
  if(!mode)return
  if(/_查看版$/.test(page)||q.get('review')==='1')mode=mode.replace('edit','view')
  const kind=mode.slice(-1), project=kind==='P', second=kind==='R', edit=mode.startsWith('edit'), info=mode.startsWith('info'), view=mode.startsWith('view')
  const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s)), get=k=>q.get(k)||''
  const no=get('no')||get('project')||$('#headerProjNo,#objNo,.obj-name,.dh-tc,#pjNo,#summaryId')?.textContent.trim().split(/[（(\s]/)[0]||'sample', doc='commercial.manager.2.'+(project?'project.':'quote.')+no

  const read=k=>{try{return JSON.parse(localStorage.getItem("sy:review/commercial/2027-01:"+k))}catch{return null}}
  const write=(k,v)=>{try{localStorage.setItem("sy:review/commercial/2027-01:"+k,JSON.stringify(v))}catch{}}
  // 本地原型数据。授权、订单和整轮完结标识分别取值，禁止用某一节点通过推断完结。
  // 原型按工程单归属取注册目录，不读审批人所属组织。
  const company=get('projectCompany')||read(doc+'.projectCompany')||document.querySelector('meta[name=project-company]')?.content||'粤东'
  const directory={粤东:{101:'王皓（V10888）',102:'宋佳龙（V10626）',103:'陈晨（V10217）',104:'李欣（V10536）',105:'李明（V10990）',106:'周宁（V10991）',107:'林涛（V10992）',108:'张敏（V10993）',109:'黄颖（V10994）',110:'吴杰（V10995）',111:'刘芳（V10996）',112:'徐洋（V10997）',113:'赵琳（V11801）',114:'许晨（V11802）',115:'孙浩（V11803）',116:'丁宁（V11804）',117:'梁静（V11805）',118:'马超（V11806）'},粤西:{201:'李明（V20990）',202:'陈浩（V20100）'}}
  const people=Object.hasOwn(directory,company)?directory[company]:{}
  const registered=id=>Object.hasOwn(people,id)
  const accountNames=Object.assign({},...Object.values(directory))
  const display=ids=>ids.map(id=>(view||info?accountNames:people)[id]).filter(Boolean).join(' / ')
  const parse=s=>[...new Set(s.split(',').map(Number).filter(id=>(view||info?accountNames:people)[id]))]
  const sequence=()=>read(doc+'.history')||[]
  const explicit=get('recordId')||get('approvalId')
  const round=explicit||(edit?(read(doc+'.pending.'+kind)||kind+'-'+Date.now()):kind)
  const key=doc+'.'+kind+'.'+round
  if(edit&&!explicit)write(doc+'.pending.'+kind,round)
  const previous=()=>q.has('previous')?get('previous').split(',').map(v=>v.trim()).filter(Boolean).map(Number):read(doc+'.effective')?.ids||(company==='粤西'?[201]:[101,102])
  const cfg=()=>read('commercial.manager.config')||{}
  const dealer=()=>get('dealer')||$('#dealerDispName')?.textContent.trim()||$('#refDealerName')?.textContent.trim()||'默认商家'
  function options(line){
    if(!line)return []
    const set=cfg()[dealer()]?.[line]
    if(q.has('roster'))return parse(get('roster'))
    if(Array.isArray(set))return parse(set.join(','))
    if(company!=='粤东')return company==='粤西'?[201]:[]
    if(/冷链|地产/.test(line))return [103,104]
    if(/家装/.test(line))return [101,104]
    if(/工装/.test(line))return [102,103]
    return second?[101,103,104]:[101,102,103,104]
  }
  function hasOrder(){
    if(!second)return false
    const rows=q.has('buyQty')?get('buyQty').split(','):read(doc+'.orders')||[]
    return rows.some(row=>Number(row?.buyQty??row)>0)
  }
  let line='', merchant='', chosen=[], manual=false,locked=[],missing=false, error='', host, picker, started=false, last=''
  const make=(tag,cls,text)=>{const x=document.createElement(tag);x.className=cls;if(text)x.textContent=text;return x}
  function button(text,fn,cls='bm-action'){let b=make('button',cls,text);b.type='button';b.onclick=fn;return b}
  function refresh(){
    const old=previous()
    locked=hasOrder()?old.slice():[]
    if(hasOrder()){chosen=locked.slice();manual=false}
    else if(!manual)chosen=second?old.slice():options(line)
    missing=chosen.some(id=>!registered(id))
  }
  function validate(){
    refresh()
    if(!line)return '请先选择业务线。'
    if(hasOrder()&&(missing||!chosen.length))return '原业务经理账号缺失或不属于工程单所属销司，已锁定，无法通过审批。'
    if(chosen.length>10)return '业务经理最多选择10人。'
    if(missing||!chosen.length)return '请至少选择一个工程单所属销司的注册账号。'
    return ''
  }
  function openPicker(){
    refresh();render()
    if(hasOrder())return
    const dlg=make('dialog','bm-dialog'), draft=new Set(chosen.filter(registered)), openedLine=line
    picker=dlg
    const search=make('input','bm-search'), list=make('div','bm-list'), summary=make('p',''), tools=make('div','bm-picker-tools'), clear=button('清空已选',()=>{draft.clear();draw()}), msg=make('div','bm-warn'), actions=make('div','bm-actions')
    search.type='search';search.placeholder='搜索姓名或账号';search.setAttribute('aria-label','搜索注册账号')
    msg.role='alert'
    const selectAll=button('全选',()=>{},'bm-all');selectAll.style.marginLeft='auto';tools.append(summary,selectAll,clear);dlg.append(make('h3','','选择业务经理'),search,tools,list,msg,actions)
    function update(){summary.textContent='已选 '+draft.size+'/10 人';clear.disabled=!draft.size;selectAll.disabled=!list.querySelector('input:not(:checked)')}
    function draw(){
      list.replaceChildren();update()
      const term=search.value.trim().toUpperCase(),inside=options(line)
      const ids=term?Object.keys(people).map(Number).filter(id=>people[id].includes(term)):[...new Set([...inside,...draft])]
      msg.textContent=ids.length?'':term?'未找到账号':''
      selectAll.onclick=()=>{
        const add=ids.filter(id=>!draft.has(id))
        if(!add.length)return
        if(draft.size+add.length>10){msg.textContent='全选后共 '+(draft.size+add.length)+' 人，最多选择10人';return}
        const outside=add.filter(id=>!inside.includes(id))
        if(outside.length&&!window.confirm('以下 '+outside.length+' 人不属于当前业务线，确定加入吗？\n'+outside.map(id=>people[id]).join('\n')))return
        add.forEach(id=>draft.add(id));draw()
      }
      let lastGroup=''
      for(const id of ids.sort((a,b)=>Number(inside.includes(b))-Number(inside.includes(a)))){
        const group=inside.includes(id)?line+' · 业务线内':'业务线外'
        if(group!==lastGroup){list.append(make('div','bm-group',group));lastGroup=group}
        const label=make('label',''),check=make('input','')
        check.type='checkbox';check.value=id;check.checked=draft.has(id)
        label.append(check,make('span','',people[id]))

        check.onchange=()=>{
          if(check.checked&&draft.size>=10&&!draft.has(id)){msg.textContent='最多选择10人';check.checked=false;return}if(check.checked&&!options(line).includes(id)&&!window.confirm(people[id]+' 不属于当前业务线，确定选择该账号吗？')){check.checked=false;return}
          if(check.checked)draft.add(id);else draft.delete(id)
          msg.textContent='';update()
        }
        list.append(label)
      }
      update()
    }
    search.oninput=draw
    const ok=button('确定',()=>{
      if(hasOrder()||line!==openedLine){dlg.close();sync();return}
      if(!draft.size||draft.size>10||![...draft].every(registered)){msg.textContent=draft.size>10?'最多选择10人':'请至少选择一个注册账号';return}
      chosen=[...draft];manual=true;error='';refresh();dlg.close();render()
    },'bm-primary')
    actions.append(button('取消',()=>dlg.close()),ok)
    dlg.onclose=()=>{dlg.remove();picker=null}
    document.body.append(dlg);draw();dlg.showModal();search.focus()
  }
  function finalIds(){
    const current=read(key+'.final'), status=get('recordStatus')||get('status')
    if(info)return read(doc+'.effective')?.ids||parse(get('effective'))
    if(status&&!['通过','已通过','审批通过'].includes(status)||get('finished')==='0')return []
    if(explicit&&current?.passed&&current.finished)return current.ids
    return get('finished')==='1'&&['通过','已通过','审批通过'].includes(status)?parse(get('final')):[]
  }
  function render(){
    if(!host)return
    let ids=info||view?finalIds():!edit&&second?previous():chosen
    let hide=view&&!ids.length||!info&&!view&&!edit&&!line
    let tip=error, canEdit=edit&&!hasOrder()
    if(!tip&&!info&&!view&&!edit&&line&&!ids.length)tip='可提交申请，审批通过前须选定工程单所属销司的注册账号。'
    if(!tip&&edit&&ids.length>10)tip='业务经理最多选择10人。'
    if(!tip&&second&&!view&&missing)tip='原业务经理中有账号未注册或不属于工程单所属销司。'
    const sig=JSON.stringify([ids,hide,tip,canEdit,line,error,missing])
    if(last===sig)return
    last=sig;host.hidden=hide;host.replaceChildren()
    if(hide)return
    const label=make('span','bm-title','业务经理'), val=make('span','bm-value',(second&&missing&&!view?ids.map(id=>people[id]||'账号异常').join(' / '):display(ids))||(info?'—':!options(line).length?'未配置':missing?'待重选':'未配置'))
    if(edit&&ids.length&&!missing){
      val.replaceChildren()
      ids.forEach((id,n)=>{
        if(n)val.append(' / ')
        val.append(people[id])
        if(!options(line).includes(id))val.append(make('small','bm-out','业务线外'))
      })
    }
    if(edit)label.append(make('span','bm-warn',' *'))
    host.append(label,val)
    if(canEdit)host.append(button('修改',openPicker))
    else if(edit&&hasOrder())host.append(make('small','bm-locked','已购买，业务经理已锁定'))
    if(tip)host.append(make('div',error||missing||!options(line).length?'bm-tip bm-warn':'bm-tip',tip))
  }
  function findLabel(text){return all('.lab,.il,.form-label,.field-label,.k').find(e=>e.textContent.trim().replace(/[：*\s]/g,'')===text)}
  function locate(){
    if(info)return mobile?$('#basicKv,#basicInfo'):findLabel('业务线')?.closest('.ii')||$('.ii')
    if(view)return mobile?$('.summary,.meta,.objbar,.doc-status-bar')||$('.nav'):$('.form-page-header,.doc-status-bar')
    if(project){
      const pick=$('#approvalBizLineRow,.biz-type-selector,#v_biz')
      return pick?.closest('.row,.fi,.field-row,.approval-change-line')||pick?.parentElement||findLabel('业务线')?.parentElement
    }
    if(edit)return mobile?$('.objbar'):$('.form-page-header')
    if(second)return mobile?$('.project-meta,.project-zone'):$('.project-selected-card,.form-page-header')
    return mobile?$('.biz-row'):$('#quoteBizLineRow,.sales-type-selector')?.closest('#quoteBizLineRow')||$('.sales-type-selector')?.parentElement
  }
  function currentLine(){
    let val=project?$('.biz-type-option.active,#v_biz,#bm-line'):(edit||second?$('.biz-tag,#pjDispBiz,.project-meta .tag'):$('.sales-type-tag.active,.biz-row .biz-value'))
    let s=val?.tagName==='SELECT'?val.value:val?.textContent.trim()
    if(!s&&(edit||second))s=get('line')||'中央空调'
    return /请选择|^--/.test(s)?'':(s||'').replace(/^业务线：|业务线$/g,'')
  }
  function sync(){
    const anchor=locate()
    if(!anchor)return
    if(edit&&project&&!$('.biz-type-selector,#bm-line')){
      const el=$('#approvalBizLineValue')||anchor.querySelector('.val')
      if(el){
        const select=make('select','');select.id='bm-line';select.setAttribute('aria-label','业务线')
        for(const l of ['中央空调','冷链'])select.add(new Option(l,l))
        select.value=get('line')||el.textContent.trim()||'中央空调'
        el.replaceChildren(select)
      }
    }
    if(!host?.isConnected){
      host=make('div','bm-row'+(mobile?' bm-mobile':'')+(info?' bm-info':''));host.id='businessManager';host.tabIndex=-1;host.setAttribute('aria-live','polite')
      if(info&&mobile)anchor.append(host)
      else anchor.after(host)
      last=''
    }
    let next=currentLine()
    if(!started||next!==line||merchant!==dealer()){
      line=next;merchant=dealer();manual=false;missing=false;error='';chosen=[]
      const draft=read(key+'.draft')
      if(!started&&edit&&draft?.line===line&&draft.merchant===merchant){manual=true;chosen=draft.ids}
      started=true
      if(edit&&project){
        all('.approval-biz-region-item').forEach((el,n)=>el.hidden=line==='冷链'&&n>1)
        const row=all('.form-label,#basicWrap .lab').find(el=>el.textContent.trim()==='业务线')
        const value=row?.parentElement.querySelector('.field-readonly,.val')
        if(value&&value.textContent!==line)value.textContent=line||'—'
      }
    }
    if(info)renderHistory()
    if(view){
      const status=get('recordStatus')||get('status')
      const badge=$('#headerStatusBadge,#approvalPill,#ftState .pill,#docStatusTitle')
      const label=finalIds().length?'已通过 · 已完结':status
      if(badge&&label&&badge.textContent!==label){badge.textContent=label;if(finalIds().length)badge.style.color='#217650'}
    }
    if(picker?.open&&hasOrder())picker.close()
    refresh();render()
  }
  function renderHistory(){
    const list=mobile?$('#progressCards,#progressList,.al-card') : $('#aptb')
    if(!list)return
    const target=list.matches('.al-card')?list.parentElement:list, history=sequence()
    if(!history.length||target.querySelector('[data-bm-history]')?.dataset.bmHistory===history[0].round)return
    target.querySelectorAll('[data-bm-history]').forEach(n=>n.remove())
    for(const item of history.slice().reverse()){
      const type={P:'工程登录',Q:'工程批价',R:'二次批价'}[item.kind]
      const route=(file.startsWith('管理端')?'管理端':'用户端')+'-'+(project?'':'批价单-')+'审批进度-'+type
      const open=e=>{e.preventDefault();e.stopPropagation();window.CommercialNavigation.go(route,{no,recordId:item.round,recordStatus:'通过',finished:'1'})}
      const row=make(mobile?'div':'tr',mobile?'bm-history':'')
      row.dataset.bmHistory=item.round
      if(mobile)row.append(make('span','',type+' · 已通过'),make('small','',item.time),button('查看',open))
      else {
        for(const val of ['—',type,'通过',item.time,item.time])row.append(make('td','',val))
        const cell=make('td','');cell.append(button('查看',open));row.append(cell)
      }
      target.prepend(row)
    }
  }
  function guard(){
    if(!edit)return
    const name=mobile?(project?'submitOpinion':'submitReview'):'confirmApprove', original=window[name]
    if(typeof original!=='function'||original.managerGuard)return
    function checked(...args){
      if(mobile&&(project?typeof currentOpinionMode!=='undefined'&&currentOpinionMode!=='approve':typeof reviewMode!=='undefined'&&reviewMode!=='pass'))return original.apply(this,args)
      sync();error=validate()
      if(error){
        if(!mobile)window.closeApproveModal?.()
        else if(project)window.closeOpinion?.()
        else window.closeReview?.()
        render();host?.scrollIntoView({block:'center'});host?.focus({preventScroll:true});return
      }
      if(kind==='Q'&&(mobile?typeof priceType!=='undefined'&&(!priceType||!accountingUnit):typeof currentSalesType!=='undefined'&&(!currentSalesType||!$('#accountingUnit')?.value)))return original.apply(this,args)
      const result=original.apply(this,args)
      const data={line,merchant,ids:chosen.slice(),round,passed:true,finished:get('terminal')==='1'}
      write(doc+'.projectCompany',company)
      write(key+'.draft',data)
      if(data.finished&&!read(key+'.final')){
        write(key+'.final',data);write(doc+'.effective',data)
        write(doc+'.history',[{round,kind,time:new Date().toLocaleString('zh-CN',{hour12:false})},...sequence()])
        if(!explicit)write(doc+'.pending.'+kind,null)
      }
      return result
    }
    checked.managerGuard=true;window[name]=checked
  }
  function init(){
    if(edit&&project){
      const draft=read(key+'.draft')
      if(draft?.line&&draft.merchant===dealer()){
        const opt=all('.biz-type-option').find(e=>e.textContent.trim()===draft.line)
        if(opt)opt.click()
        else q.set('line',draft.line)
      }
    }
    const css=make('style','')
    css.textContent=`
      .approval-change-tag:after,.detail-change-new:after,.quote-change-new:after,.quote-biz-change:after,.progress-change-new:after,.accounting-revision{display:none!important;content:none!important}
      #businessManager[hidden]{display:none!important}
      #businessManager{box-sizing:border-box;display:flex;align-items:baseline;flex-wrap:wrap;gap:4px 14px;padding:12px 18px;background:#fff;color:#1f2937;font:14px/1.6 "Microsoft YaHei",sans-serif;grid-column:1/-1;flex-shrink:0;overflow-wrap:anywhere;min-width:0;white-space:normal;text-align:left}
      #businessManager:focus{outline:2px solid #de8845;outline-offset:-2px}
      #businessManager.bm-info{padding:4px 0;background:transparent}
      #businessManager.bm-mobile{font-size:14px;padding:11px 15px;gap:5px 10px}
      #businessManager.bm-mobile.bm-info{padding:8px 0}
      .form-card-body #businessManager,.section-bd #businessManager,.cb #businessManager{padding:9px 0 0;background:transparent}
      #businessManager .bm-title{color:#606b7c;font-weight:500;white-space:nowrap}
      #businessManager .bm-value{flex:0 1 auto;max-width:100%}
      #businessManager.bm-mobile .bm-value{flex:1;min-width:110px}
      #businessManager .bm-locked{color:#6b778c;font-size:12px}
      #businessManager .bm-tip{flex-basis:100%;color:#687588;font-size:12px}
      #businessManager .bm-warn,.bm-dialog .bm-warn{color:#b44916}
      #bm-line{color:#284b85;border:1px solid #bbcbe6;border-radius:5px;background:white;padding:5px 10px;font-size:14px}
      #businessManager .bm-action,.bm-dialog button{font:14px/1.6 "Microsoft YaHei",sans-serif;cursor:pointer;border:0;background:transparent;color:#315fba;padding:2px 6px}
      .bm-dialog{margin:auto;padding:21px 22px;border:none;border-radius:12px;box-sizing:border-box;width:min(416px,94vw);max-height:90vh;overflow:auto;color:#202b3e;background:white;box-shadow:0 12px 54px #13234530;font:14px/1.6 "Microsoft YaHei",sans-serif}
      .bm-history{display:flex;align-items:center;justify-content:space-between;background:white;padding:15px 10px;gap:6px;border-bottom:1px solid #ebedf0}
      .bm-history small{color:#687588}
      [data-bm-history] button{background:transparent;color:#345997;border:none;cursor:pointer;font-size:14px}
      .bm-dialog::backdrop{background:#111e365c}
      .bm-dialog h3{font-size:17px;margin:0 0 5px}
      .bm-dialog p{color:#647185;margin:5px 0 10px;font-size:13px}
      .bm-dialog label{display:flex;align-items:center;gap:9px;padding:12px 0;border-bottom:1px solid #eef1f6;cursor:pointer}
      .bm-dialog small{margin-left:auto;color:#74829b}
      .bm-dialog input{appearance:auto;width:16px;height:16px;accent-color:#325da7}
      .bm-dialog .bm-group{font-size:13px;color:#586e89;background:#f4f7fb;padding:5px 8px;border-radius:4px}#businessManager .bm-out{display:inline-block;font:12px/1.6 sans-serif;background:#fff4df;color:#935509;padding:0 5px;margin-left:4px;border-radius:4px;white-space:nowrap}
      .bm-dialog .bm-picker-tools{display:flex;align-items:center;justify-content:space-between;gap:8px;color:#61728a;font-size:13px}.bm-dialog .bm-picker-tools button{font-size:12px;color:#315fba;padding:2px 5px}.bm-dialog input.bm-search{box-sizing:border-box;width:100%;height:40px;border:1px solid #b8c9e1;border-radius:6px;padding:0 10px;font:inherit;margin:4px 0 8px}
      .bm-dialog .bm-list{max-height:38vh;overflow:auto}
      .bm-dialog .bm-actions{display:flex;gap:14px;justify-content:flex-end;margin-top:20px}
      .bm-dialog .bm-primary{background:#345997;color:white;border-radius:6px;padding:6px 21px}
      .bm-dialog button:disabled{opacity:.5;cursor:default}`
    document.head.append(css)
    let queued=false
    function schedule(){if(!queued){queued=true;requestAnimationFrame(()=>{queued=false;sync();guard()})}}
    new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['class','hidden']})
    for(const evt of ['change','focus','storage','pageshow','visibilitychange'])window.addEventListener(evt,schedule,true)
    sync();guard()
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init()
})();

