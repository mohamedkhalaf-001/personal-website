/* Small enhancements only. The page is fully readable with this file blocked. */
(function () {
  'use strict';

  var root = document.documentElement;
  var toggle = document.getElementById('themeToggle');
  var systemLight = window.matchMedia('(prefers-color-scheme: light)');
  var meta = document.querySelector('meta[name="theme-color"]');

  function paint(theme, remember) {
    root.setAttribute('data-theme', theme);
    if (meta) meta.setAttribute('content', theme === 'light' ? '#F6F8FB' : '#090D16');
    if (toggle) {
      var next = theme === 'light' ? 'dark' : 'light';
      toggle.setAttribute('aria-label', 'Switch to ' + next + ' theme');
      toggle.setAttribute('title', 'Switch to ' + next + ' theme');
    }
    if (remember) {
      try { localStorage.setItem('theme', theme); } catch (e) {}
    }
  }

  /* the head script already chose a theme; this only syncs the button and the browser chrome */
  paint(root.getAttribute('data-theme') === 'light' ? 'light' : 'dark', false);

  if (toggle) {
    toggle.addEventListener('click', function () {
      paint(root.getAttribute('data-theme') === 'light' ? 'dark' : 'light', true);
    });
  }

  /* follow the system setting only while he has not picked one himself */
  function onSystemChange(e) {
    var saved = null;
    try { saved = localStorage.getItem('theme'); } catch (err) {}
    if (!saved) paint(e.matches ? 'light' : 'dark', false);
  }
  if (systemLight.addEventListener) systemLight.addEventListener('change', onSystemChange);
  else if (systemLight.addListener) systemLight.addListener(onSystemChange);

  /* --- pointer tilt, CSS 3D only ---
     Only a real mouse tilts it: touch and trackpad scrolling leave the card still. */
  var card = document.getElementById('agentCard');
  var stage = card && card.parentElement;
  var still = window.matchMedia('(prefers-reduced-motion: reduce)');
  var wide = window.matchMedia('(min-width: 901px)');

  function tiltOn(e) {
    return card && stage && e.pointerType === 'mouse' && wide.matches && !still.matches;
  }

  function move(e) {
    var r = stage.getBoundingClientRect();
    var px = (e.clientX - r.left) / r.width - 0.5;
    var py = (e.clientY - r.top) / r.height - 0.5;
    var ry = Math.max(-9, Math.min(9, px * 16));
    var rx = Math.max(-7, Math.min(7, -py * 13));
    card.style.setProperty('--ry', ry.toFixed(2) + 'deg');
    card.style.setProperty('--rx', rx.toFixed(2) + 'deg');
  }

  function reset() {
    if (!card) return;
    card.style.setProperty('--ry', '0deg');
    card.style.setProperty('--rx', '0deg');
  }

  if (stage) {
    stage.addEventListener('pointermove', function (e) {
      if (tiltOn(e)) move(e);
    }, { passive: true });
    stage.addEventListener('pointerleave', reset);
  }
  if (wide.addEventListener) wide.addEventListener('change', reset);

  /* --- click-to-load video, so nothing from YouTube loads up front --- */
  var btn = document.querySelector('[data-video]');
  if (btn) {
    btn.addEventListener('click', function () {
      var id = btn.getAttribute('data-video');
      var frame = document.createElement('iframe');
      frame.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0';
      frame.title = 'Stop Losing Leads: I Built an AI Agent That Drafts the Reply';
      frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share';
      frame.allowFullscreen = true;
      btn.innerHTML = '';
      btn.appendChild(frame);
      btn.style.cursor = 'default';
    });
  }

  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();
})();
