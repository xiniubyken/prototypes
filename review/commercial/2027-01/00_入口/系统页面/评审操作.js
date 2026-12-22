(() => {
    if (!new URLSearchParams(location.search).has('previewShell') || parent === window) return;
    document.documentElement.classList.add('commercial-embedded');
    const mobile = document.title.includes('移动工作台');
    const root = document.getElementById('root');
    let current = '';
    function report(force = false) {
      const frame = root.querySelector(mobile ? 'iframe[data-active="true"]' : 'iframe.page-frame');
      let standalone = '';
      let wps = '';
      if (frame?.hasAttribute('src')) {
        const url = new URL(frame.src);
        const file = decodeURIComponent(url.pathname.split('/').pop());
        const relative = (mobile ? '移动端/' : '') + file;
        const official = CommercialNavigation.standalonePath(relative);
        const target = official ? new URL('../../' + official, location.href) : new URL(url);
        url.searchParams.delete('embed');
        url.searchParams.delete('systemEmbed');
        url.searchParams.delete('fromPage');
        target.search = url.search;
        standalone = target.href;
        wps = CommercialWps.link(relative);
      } else if (mobile) {
        wps = CommercialWps.mode(new URLSearchParams(location.search).get('channel') === 'h5' ? 'h5' : 'app');
      }
      const canGoBack = !mobile && !!root.querySelector('.toolbar-left button');
      const next = JSON.stringify([wps, standalone, canGoBack]);
      if (!force && next === current) return;
      current = next;
      parent.postMessage({type:'commercial-review', wps, standalone, canGoBack}, '*');
    }
    new MutationObserver(() => report()).observe(root, {subtree:true, childList:true, attributes:true, attributeFilter:['src','data-active']});
    addEventListener('message', event => {
      if (event.source !== parent) return;
      if (event.data?.type === 'commercial-review-request') report(true);
      if (event.data?.type === 'commercial-review-back' && !mobile) root.querySelector('.toolbar-left button')?.click();
    });
    if (root.firstElementChild) report();
  })();
