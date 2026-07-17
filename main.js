/* مركز الأثير الطبي — Demo by ARO Solutions
   No trackers, no storage. Three jobs:
   1. Sticky header condenses on scroll
   2. Scroll-reveal via IntersectionObserver
   3. Live Amman clock — proves "مفتوح الآن" instead of just claiming it
*/
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. sticky header ---------- */
  var hdr = document.getElementById('hdr');
  if (hdr) {
    var ticking = false;
    var setHdr = function () {
      hdr.classList.toggle('hdr--on', window.scrollY > 24);
      ticking = false;
    };
    window.addEventListener('scroll', function () {
      if (!ticking) { window.requestAnimationFrame(setHdr); ticking = true; }
    }, { passive: true });
    setHdr();
  }

  /* ---------- 2. scroll reveal ---------- */
  var items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || reduced) {
    Array.prototype.forEach.call(items, function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });

    Array.prototype.forEach.call(items, function (el, i) {
      // stagger siblings within a group, capped so nothing lags behind the fold
      el.style.transitionDelay = (Math.min(i % 4, 3) * 90) + 'ms';
      io.observe(el);
    });
  }

  /* ---------- 3. live Amman clock ---------- */
  var clock = document.getElementById('clock');
  if (clock) {
    var fmt;
    try {
      fmt = new Intl.DateTimeFormat('ar-JO-u-nu-arab', {
        timeZone: 'Asia/Amman',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      });
    } catch (err) {
      fmt = null;
    }

    var tick = function () {
      var now = new Date();
      if (fmt) {
        clock.textContent = fmt.format(now);
      } else {
        var h = String(now.getHours()).padStart(2, '0');
        var m = String(now.getMinutes()).padStart(2, '0');
        clock.textContent = h + ':' + m;
      }
      // machine-readable HH:MM in Amman time for the <time> element
      try {
        var iso = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Amman', hour: '2-digit', minute: '2-digit', hour12: false
        }).format(now);
        clock.setAttribute('datetime', iso);
      } catch (e2) { /* attribute stays empty — text is still correct */ }
    };

    tick();
    setInterval(tick, 30000);
  }
})();
