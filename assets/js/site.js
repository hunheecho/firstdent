/* 첫번째치과 JavaScript */
(function(){
  "use strict";

  // Prevent flash on load
  (function(){var s=document.createElement('style');s.textContent='header nav{transition:none!important}';document.head.appendChild(s);setTimeout(function(){document.head.removeChild(s)},200)})();

  const header=document.querySelector('header');
  const menuBut=document.getElementById('menu_but');
  const nav=document.querySelector('header nav');
  const navDim=document.querySelector('.nav-dim');
  const lnbItems=document.querySelectorAll('header nav .lnb > li');
  let isNavOpen=false;

  function openNav(){if(isNavOpen)return;isNavOpen=true;header.classList.add('open');navDim.classList.add('show');document.body.classList.add('nav-open')}
  function closeNav(){if(!isNavOpen)return;isNavOpen=false;header.classList.remove('open');navDim.classList.remove('show');lnbItems.forEach(i=>i.classList.remove('active'));document.body.classList.remove('nav-open')}
  function toggleNav(){isNavOpen?closeNav():openNav()}

  if(menuBut){
    let lastTouch=0;
    menuBut.addEventListener('touchend',function(e){e.preventDefault();e.stopPropagation();lastTouch=Date.now();toggleNav()},{passive:false});
    menuBut.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();if(Date.now()-lastTouch<300)return;toggleNav()});
  }
  if(navDim) navDim.addEventListener('click',closeNav);
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&isNavOpen)closeNav()});

  function isMobile(){return window.innerWidth<=980}

  lnbItems.forEach(function(item){
    const link=item.querySelector(':scope > a');
    const sub=item.querySelector(':scope > ul');
    if(link&&sub){
      link.addEventListener('click',function(e){
        if(isMobile()){
          e.preventDefault();
          lnbItems.forEach(function(o){if(o!==item)o.classList.remove('active')});
          item.classList.toggle('active');
        }
      });
    }
  });

  const subLinks=document.querySelectorAll('header nav .lnb > li > ul > li > a');
  subLinks.forEach(function(l){l.addEventListener('click',function(){if(isMobile())setTimeout(closeNav,100)})});
  window.addEventListener('resize',function(){if(!isMobile()&&isNavOpen)closeNav()});

  // Scroll effect
  function handleScroll(){
    if(isNavOpen)return;
    if(window.innerWidth<=980){header.classList.add('scrolled')}
    else{header.classList.toggle('scrolled',window.scrollY>50)}
  }
  window.addEventListener('scroll',handleScroll,{passive:true});
  handleScroll();

  // AOS (simple)
  function initAOS(){
    const els=document.querySelectorAll('[data-aos]');
    if(!els.length)return;
    const obs=new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          const delay=entry.target.getAttribute('data-aos-delay')||0;
          setTimeout(function(){entry.target.classList.add('aos-animate')},parseInt(delay));
        }
      });
    },{threshold:.1,rootMargin:'0px 0px -50px 0px'});
    els.forEach(function(el){obs.observe(el)});
  }

  if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',initAOS)}
  else{initAOS()}
})();
