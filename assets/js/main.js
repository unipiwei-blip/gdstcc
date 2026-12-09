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
})();
