/* 첫번째치과의원 — 메인 */
(function () {
  // 예약·지도·상담 링크는 여기 한 곳에서 바꿉니다. 비어 있으면 버튼은 그대로 두고 이동하지 않습니다.
  var LINKS = {
    naver: '',     // 네이버 예약 주소
    kakao: '',     // 카카오톡 채널 주소
    navermap: '',  // 네이버 지도 주소
    kakaomap: ''   // 카카오맵 주소
  };
  document.querySelectorAll('[data-link]').forEach(function (a) {
    var url = LINKS[a.getAttribute('data-link')];
    if (url) { a.href = url; a.target = '_blank'; a.rel = 'noopener'; }
    else a.addEventListener('click', function (e) { e.preventDefault(); });
  });
})();

/* 스크롤 반응 */
(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.classList.add('js');

  // 1) 화면에 들어올 때 올라오며 나타남. 목록은 한 줄씩 차례로.
  document.querySelectorAll('[data-rv-list]').forEach(function (list) {
    Array.prototype.forEach.call(list.children, function (el, i) {
      el.setAttribute('data-rv', '');
      el.style.setProperty('--d', (i * 0.08) + 's');
    });
  });
  // 진료 페이지와 시설 안내도 구역마다 같은 방식으로 나타남
  document.querySelectorAll('.page .facts, .page .sec, .page .say__line, .page .say__text, .space__std').forEach(function (el) {
    el.setAttribute('data-rv', '');
  });
  var items = document.querySelectorAll('[data-rv]');
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  }
  if (reduce) return;

  var top = document.querySelector('.top');
  var hero = document.querySelector('.hero');
  var heroBg = document.querySelector('.hero__bg');
  var lines = document.querySelectorAll('.pin__line span');
  var pin = document.querySelector('.pin');
  var pinItems = pin ? pin.querySelectorAll('.pin__list li') : [];
  var pinTicks = pin ? pin.querySelectorAll('.pin__ticks i') : [];
  var pinImgs = pin ? pin.querySelectorAll('.pin__photo img') : [];
  var wide = window.matchMedia('(min-width: 1181px) and (min-height: 620px)');

  function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function setPinMode() { root.classList.toggle('js-pin', wide.matches); }
  setPinMode();
  if (wide.addEventListener) wide.addEventListener('change', function () { setPinMode(); update(); });

  function setStep(n) {
    if (pin.getAttribute('data-step') === String(n)) return;
    pin.setAttribute('data-step', n);
    pinItems.forEach(function (li, i) { li.classList.toggle('is-on', i === n); });
    pinTicks.forEach(function (t, i) { t.classList.toggle('is-on', i <= n); });
    pinImgs.forEach(function (im, i) { im.classList.toggle('is-on', i === n); });
  }

  function update() {
    var y = window.pageYOffset, vh = window.innerHeight;
    // 2) 상단 메뉴 그림자
    if (top) top.classList.toggle('is-stuck', y > 8);
    // 3) 첫 화면 사진이 천천히 따라 내려옴
    if (hero && heroBg && y < hero.offsetHeight + 200) heroBg.style.setProperty('--y', (y * 0.2).toFixed(1) + 'px');
    // 4) 원장 소개의 한 문장이 스크롤에 맞춰 한 줄씩 채워짐
    if (pin && lines.length) {
      var r = pin.getBoundingClientRect();
      var p = clamp((vh * 0.88 - r.top) / (vh * 0.6));
      lines.forEach(function (ln, i) { ln.style.setProperty('--p', clamp(p * lines.length - i).toFixed(3)); });
    }
    // 5) 원장 소개가 화면에 고정된 채 세 가지가 차례로 넘어감
    if (pin && root.classList.contains('js-pin')) {
      var pr = pin.getBoundingClientRect();
      var stageH = pin.querySelector('.pin__stage').offsetHeight;
      var total = pin.offsetHeight - stageH;
      var prog = clamp((-pr.top + (parseInt(getComputedStyle(root).getPropertyValue('--top')) || 86)) / total);
      setStep(Math.min(pinItems.length - 1, Math.floor(prog * pinItems.length)));
    }
  }

  var ticking = false;
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(function () { ticking = false; update(); }); }
  }, { passive: true });
  window.addEventListener('resize', update);
  update();
})();

/* 헤더: 로고는 메인 맨 위로, 진료 안내는 눌러서도 열림 */
(function(){
  var home=document.querySelector('.top__logo[data-home]');
  if(home) home.addEventListener('click',function(e){
    e.preventDefault();
    window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
  });
  var drop=document.querySelector('.top__drop'); if(!drop) return;
  var btn=drop.querySelector('.top__more');
  function set(open){drop.classList.toggle('is-open',open);btn.setAttribute('aria-expanded',open?'true':'false');}
  btn.addEventListener('click',function(e){e.stopPropagation();set(!drop.classList.contains('is-open'));});
  document.addEventListener('click',function(e){if(!drop.contains(e.target)) set(false);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape') set(false);});
  drop.querySelector('.top__menu').addEventListener('click',function(e){
    if(e.target.closest&&e.target.closest('a')){set(false);drop.classList.add('is-shut');}
  });
  drop.addEventListener('mouseleave',function(){drop.classList.remove('is-shut');});
})();

/* 모바일 전체 메뉴 */
(function(){
  var btn=document.querySelector('.top__burger'), nav=document.getElementById('mnav'); if(!btn||!nav) return;
  var root=document.documentElement, label=btn.querySelector('span'), L0=label.textContent, L1=btn.getAttribute('data-close')||'닫기';
  var behind=document.querySelectorAll('main, .foot, .quick');
  function set(open){
    var was=root.classList.contains('is-menu');
    root.classList.toggle('is-menu',open);
    btn.setAttribute('aria-expanded',open?'true':'false');
    label.textContent=open?L1:L0;
    // 메뉴가 열려 있는 동안 뒤쪽 본문은 키보드로 들어가지 않게
    for(var i=0;i<behind.length;i++){ if(open) behind[i].setAttribute('inert',''); else behind[i].removeAttribute('inert'); }
    if(was&&!open&&document.activeElement&&nav.contains(document.activeElement)) btn.focus();
  }
  btn.addEventListener('click',function(){set(!root.classList.contains('is-menu'));});
  // 메뉴 안의 링크든 하단 고정 버튼이든, 링크를 누르면 메뉴를 닫음
  document.addEventListener('click',function(e){
    if(root.classList.contains('is-menu')&&e.target.closest&&e.target.closest('a')) set(false);
  });
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&root.classList.contains('is-menu')){set(false);btn.focus();}});
  var wide=window.matchMedia('(min-width:1001px)');
  if(wide.addEventListener) wide.addEventListener('change',function(e){if(e.matches) set(false);});
})();

/* 주소에 질문 id가 붙어 오면 그 질문을 펼쳐서 보여줌 */
(function(){
  function open(){
    var id=decodeURIComponent(location.hash.slice(1)); if(!id) return;
    var el=document.getElementById(id);
    if(el&&el.tagName==='DETAILS'){el.open=true;el.scrollIntoView();}
  }
  window.addEventListener('hashchange',open); open();
})();

/* 진료 페이지 탭: 지금 보고 있는 항목이 화면 안에 오게 옆으로 옮김 */
(function(){
  var box=document.querySelector('.tabs__in'), cur=box&&box.querySelector('.is-here'); if(!cur) return;
  function go(){ box.scrollLeft=Math.max(0, cur.offsetLeft-(box.clientWidth-cur.offsetWidth)/2); }
  go(); window.addEventListener('load',go);
})();

/* 모바일 진료 페이지: 핵심 정보 세 가지를 사진보다 먼저 보여줌 */
(function(){
  var fig=document.querySelector('.lead .lead__photo'), facts=document.querySelector('.doc .facts'); if(!fig||!facts) return;
  var home=fig.parentNode, mq=window.matchMedia('(max-width:760px)');
  function place(){ if(mq.matches) facts.parentNode.insertBefore(fig,facts.nextSibling); else home.appendChild(fig); }
  if(mq.addEventListener) mq.addEventListener('change',place);
  place();
})();

/* 언어 메뉴: 바깥을 누르거나 Esc 를 누르면 닫힘 */
(function(){
  var d=document.querySelector('details.lang'); if(!d) return;
  document.addEventListener('click',function(e){if(d.open&&!d.contains(e.target)) d.open=false;});
  document.addEventListener('keydown',function(e){if(e.key==='Escape') d.open=false;});
})();
