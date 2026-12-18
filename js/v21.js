/* v21 全站公用脚本：根域跳 www / 幻灯 / 图片放大 / 入场 */
(function () {
  var h = location.hostname;
  if (h === 'cdswgg.cn') {
    location.replace('https://www.cdswgg.cn' + location.pathname + location.search + location.hash);
    return;
  }

  // 英雄区幻灯（多图自动轮播，每屏文案不同）
  document.querySelectorAll('.hero-r .slides, .phero .main').forEach(function (box) {
    var slides = box.querySelectorAll('.slide');
    if (slides.length < 2) return;
    var dots = (box.parentElement || document).querySelectorAll('.hero-dots i');
    var i = 0, timer;
    function go(n) {
      slides[i].classList.remove('on');
      if (dots[i]) dots[i].classList.remove('on');
      i = (n + slides.length) % slides.length;
      slides[i].classList.add('on');
      if (dots[i]) dots[i].classList.add('on');
    }
    function play() { timer = setInterval(function () { go(i + 1); }, 5200); }
    dots.forEach(function (d) {
      d.addEventListener('click', function () {
        clearInterval(timer);
        go(parseInt(d.getAttribute('data-i'), 10));
        play();
      });
    });
    box.addEventListener('mouseenter', function () { clearInterval(timer); });
    box.addEventListener('mouseleave', play);
    play();
  });

  // 图片放大
  var lb = document.getElementById('lb');
  if (lb) {
    var big = lb.querySelector('img');
    document.querySelectorAll('.band figure, .gal4 figure').forEach(function (f) {
      f.style.cursor = 'zoom-in';
      f.addEventListener('click', function () {
        var img = f.querySelector('img');
        if (!img) return;
        big.src = img.src;
        lb.classList.add('on');
      });
    });
    lb.addEventListener('click', function () { lb.classList.remove('on'); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') lb.classList.remove('on'); });
  }

  // 滚动入场
  var rv = document.querySelectorAll('.rv');
  if (rv.length && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    rv.forEach(function (el) { io.observe(el); });
  } else {
    rv.forEach(function (el) { el.classList.add('in'); });
  }
})();
