/* Replaces the Webflow runtime + the original page's inline animations */
(function () {
  // Mobile menu
  var btn = document.querySelector('.w-nav-button');
  var menu = document.querySelector('.w-nav-menu');
  if (btn && menu) {
    btn.addEventListener('click', function () {
      menu.classList.toggle('is-open');
      btn.classList.toggle('w--open');
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { menu.classList.remove('is-open'); btn.classList.remove('w--open'); });
    });
  }

  // FAQ accordion
  document.querySelectorAll('.accordion1_component').forEach(function (item) {
    var top = item.querySelector('.accordion1_top');
    var bottom = item.querySelector('.accordion1_bottom');
    var iconOn = item.querySelector('.accordion1_icon_active');
    var iconOff = item.querySelector('.accordion1_icon');
    var open = false;
    top.addEventListener('click', function () {
      open = !open;
      bottom.style.height = open ? bottom.scrollHeight + 'px' : '0px';
      if (iconOn) { iconOn.style.opacity = open ? 1 : 0; iconOn.style.transform = open ? 'rotate(0deg)' : 'rotate(-180deg)'; }
      if (iconOff) { iconOff.style.opacity = open ? 0 : 1; iconOff.style.transform = open ? 'rotate(180deg)' : 'rotate(0deg)'; }
    });
  });

  // Forms: show the success message instead of submitting
  document.querySelectorAll('.w-form form').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var wrap = f.parentElement;
      f.style.display = 'none';
      var done = wrap.querySelector('.w-form-done');
      if (done) done.style.display = 'block';
    });
  });

  // Original GSAP animations
  if (window.gsap) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.from('.vcont', { scrollTrigger: '#v-trigger', scale: 0, duration: 1, ease: 'bounce.out', stagger: 0.1 });
    gsap.from('.chain', { scrollTrigger: '#chainstart', scaleX: .8, duration: .8, ease: 'power3.out', opacity: 0, transformOrigin: 'left top', stagger: 0.3 });
    gsap.from('.chaintext', { opacity: 0, stagger: 0.3, delay: .7, duration: 1 });
    gsap.from('.voval', { scrollTrigger: '#v-trigger', width: 30, delay: .1, duration: 1, stagger: 0.1 });
    gsap.from('.vhead', { scrollTrigger: '#v-trigger', opacity: 0, delay: .8, duration: 1, stagger: 0.1 });
  }

  // Before/after counters
  var section = document.querySelector('.startani');
  if (section && window.PureCounter) {
    new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        obs.disconnect();
        [['.node', 97], ['.redis', 37], ['.yourimage', 999]].forEach(function (c) {
          new PureCounter({ selector: c[0], start: c[1], end: 0, duration: 2, delay: 20, once: true, repeat: false, decimals: 0, legacy: true });
        });
      });
    }, { threshold: 0.5 }).observe(section);
  }
})();
