(function () {
  const goatCounterSiteCode = 'jhphysics';

  function startAnalytics() {
    if (!/^[a-z0-9-]+$/.test(goatCounterSiteCode)) return;
    if (!/^https?:$/.test(window.location.protocol)) return;
    if (/^(localhost|127\.0\.0\.1)$/.test(window.location.hostname)) return;

    const endpoint = 'https://' + goatCounterSiteCode + '.goatcounter.com';
    const script = document.createElement('script');
    script.src = 'https://gc.zgo.at/count.js';
    script.async = true;
    script.dataset.goatcounter = endpoint + '/count';
    script.onload = function () {
      const total = document.getElementById('site-total-counter');
      if (!total) return;
      fetch(endpoint + '/counter/TOTAL.json')
        .then(function (response) {
          if (!response.ok) throw new Error('Counter unavailable');
          return response.json();
        })
        .then(function (data) {
          if (!data.count) return;
          total.textContent = '網站累計造訪：' + data.count;
          total.hidden = false;
        })
        .catch(function () {});
    };
    document.head.appendChild(script);
  }

  function addFeedbackLink() {
    if (document.getElementById('site-feedback-link')) return;

    const link = document.createElement('a');
    link.id = 'site-feedback-link';
    link.textContent = '問題回報';
    link.setAttribute('aria-label', '以電子郵件回報此頁問題');
    link.href = 'mailto:chaherlin@gmail.com?subject=' +
      encodeURIComponent('[物理網站] 問題回報') + '&body=' +
      encodeURIComponent('頁面：' + window.location.href + '\n\n問題描述：\n');
    Object.assign(link.style, {
      position: 'fixed',
      right: 'max(12px, env(safe-area-inset-right))',
      bottom: 'max(12px, env(safe-area-inset-bottom))',
      zIndex: '2147483647',
      padding: '8px 12px',
      borderRadius: '999px',
      background: '#17324d',
      color: '#fff',
      font: '600 14px/1.4 system-ui, sans-serif',
      textDecoration: 'none',
      boxShadow: '0 2px 8px rgba(0, 0, 0, .25)'
    });
    document.body.appendChild(link);
    startAnalytics();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', addFeedbackLink, { once: true });
  } else {
    addFeedbackLink();
  }
})();
