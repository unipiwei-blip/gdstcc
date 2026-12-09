/* GDSTCC 门户交互脚本 */
(function () {
  // 移动端导航
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () { nav.classList.toggle('open'); });
  }

  // 返回顶部
  var toTop = document.querySelector('.to-top');
  if (toTop) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 400) toTop.classList.add('show');
      else toTop.classList.remove('show');
    });
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 当前导航高亮
  var path = window.location.pathname;
  document.querySelectorAll('.nav > li > a').forEach(function (a) {
    var href = a.getAttribute('href');
    if (href && path.indexOf(href.replace('index.html', '')) > -1 && href !== 'index.html') {
      a.parentElement.classList.add('active');
    }
  });

  // 网址导航 tab 切换（科创生态资源页）
  var tabs = document.querySelectorAll('.nav-tab');
  if (tabs.length) {
    tabs.forEach(function (btn) {
      btn.addEventListener('click', function () {
        tabs.forEach(function (t) { t.classList.remove('on'); });
        document.querySelectorAll('.nav-panel').forEach(function (p) { p.classList.remove('on'); });
        btn.classList.add('on');
        var panel = document.getElementById('panel-' + btn.getAttribute('data-tab'));
        if (panel) panel.classList.add('on');
      });
    });
  }

  // 阅读量：基础值 ≥1200（按内容 key 稳定生成），每次页面加载 +5~12，存于本地浏览器
  var counters = document.querySelectorAll('.read-count');
  if (counters.length) {
    // 简单稳定哈希 → 1200~4999 的起始基数
    function baseOf(key) {
      var h = 0;
      for (var i = 0; i < key.length; i++) { h = (h * 31 + key.charCodeAt(i)) >>> 0; }
      return 1200 + (h % 3800);
    }
    counters.forEach(function (el) {
      var key = el.getAttribute('data-key') || location.pathname;
      var k = 'gdstcc_read_' + key;
      var base = baseOf(key);
      var cur = 0;
      try { cur = parseInt(localStorage.getItem(k), 10) || 0; } catch (e) { cur = 0; }
      if (cur < base) cur = base;                 // 至少 1200
      cur += 5 + Math.floor(Math.random() * 8);   // 每次刷新 +5~12
      try { localStorage.setItem(k, String(cur)); } catch (e) {}
      el.textContent = cur.toLocaleString('zh-CN') + ' 阅读';
    });
  }
})();
