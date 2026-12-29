(function () {
  var guide = document.querySelector('[data-af-guide]');

  if (!guide) {
    return;
  }

  var STORAGE_KEY = 'accounted-for-guide-mode';
  var MODES = ['classic', 'coach'];
  var motionAllowed = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var modeButtons = Array.prototype.slice.call(guide.querySelectorAll('[data-af-guide-mode-btn]'));
  var videos = Array.prototype.slice.call(guide.querySelectorAll('video'));

  function pauseVideos() {
    videos.forEach(function (video) {
      video.pause();
    });
  }

  // ---------------------------------------------------------------------------
  // Mobile mode switch (desktop shows both panels)
  // ---------------------------------------------------------------------------
  function applyMode(mode, persist) {
    if (MODES.indexOf(mode) === -1) {
      return;
    }

    guide.setAttribute('data-guide-mode', mode);

    modeButtons.forEach(function (btn) {
      var active = btn.getAttribute('data-af-guide-mode-btn') === mode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    if (mode === 'classic') {
      pauseVideos();
    }

    if (persist) {
      try {
        window.localStorage.setItem(STORAGE_KEY, mode);
      } catch (error) {
        // Storage can be unavailable in private browsing; mode still applies.
      }

      if (window.history && window.history.replaceState) {
        var url = new URL(window.location.href);
        url.searchParams.set('mode', mode);
        window.history.replaceState(null, '', url.pathname + url.search + url.hash);
      }
    }
  }

  function initialMode() {
    var param = null;
    try {
      param = new URLSearchParams(window.location.search).get('mode');
    } catch (error) {
      param = null;
    }
    if (MODES.indexOf(param) !== -1) {
      return param;
    }

    var stored = null;
    try {
      stored = window.localStorage.getItem(STORAGE_KEY);
    } catch (error) {
      stored = null;
    }
    if (MODES.indexOf(stored) !== -1) {
      return stored;
    }

    return 'coach';
  }

  applyMode(initialMode(), false);

  modeButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyMode(btn.getAttribute('data-af-guide-mode-btn'), true);
    });
  });

  // ---------------------------------------------------------------------------
  // Pause videos when they scroll out of view
  // ---------------------------------------------------------------------------
  if ('IntersectionObserver' in window && videos.length > 0) {
    var videoObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) {
          entry.target.pause();
        }
      });
    }, { threshold: 0.1 });

    videos.forEach(function (video) {
      videoObserver.observe(video);
    });
  }

  // ---------------------------------------------------------------------------
  // Classic UI stepper — one step at a time, advanced manually
  // ---------------------------------------------------------------------------
  var steppers = Array.prototype.slice.call(guide.querySelectorAll('[data-af-stepper]'));

  steppers.forEach(function (stepper) {
    var steps = Array.prototype.slice.call(stepper.querySelectorAll('[data-af-step]'));
    var dots = Array.prototype.slice.call(stepper.querySelectorAll('[data-af-step-dot]'));
    var ellipsisStart = stepper.querySelector('[data-af-step-ellipsis="start"]');
    var ellipsisEnd = stepper.querySelector('[data-af-step-ellipsis="end"]');
    var prevBtn = stepper.querySelector('[data-af-step-prev]');
    var nextBtn = stepper.querySelector('[data-af-step-next]');
    var current = 0;

    if (steps.length === 0) {
      return;
    }

    function showStep(index) {
      current = Math.max(0, Math.min(steps.length - 1, index));

      steps.forEach(function (step, i) {
        var active = i === current;
        step.classList.toggle('is-active', active);
        step.setAttribute('aria-hidden', active ? 'false' : 'true');
      });

      var total = dots.length;
      var winStart = 0;
      var winEnd = total - 1;

      if (total > 4) {
        winStart = Math.max(0, Math.min(total - 3, current - 1));
        winEnd = winStart + 2;
      }

      dots.forEach(function (dot, i) {
        var active = i === current;
        var visible = i >= winStart && i <= winEnd;
        dot.hidden = !visible;
        dot.classList.toggle('is-active', active);
        if (active) {
          dot.setAttribute('aria-current', 'step');
        } else {
          dot.removeAttribute('aria-current');
        }
      });

      if (ellipsisStart) {
        ellipsisStart.hidden = winStart === 0;
      }
      if (ellipsisEnd) {
        ellipsisEnd.hidden = winEnd === total - 1;
      }

      if (prevBtn) {
        prevBtn.disabled = current === 0;
      }
      if (nextBtn) {
        nextBtn.disabled = current === steps.length - 1;
      }
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        showStep(current - 1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        showStep(current + 1);
      });
    }
    dots.forEach(function (dot, i) {
      dot.addEventListener('click', function () {
        showStep(i);
      });
    });

    showStep(0);
  });

  // ---------------------------------------------------------------------------
  // Coach notes — zero-height-shift toggle between prompt and highlights
  // ---------------------------------------------------------------------------
  var coachNotes = Array.prototype.slice.call(guide.querySelectorAll('[data-af-coach-notes]'));

  coachNotes.forEach(function (box) {
    var toggle = box.querySelector('[data-af-coach-toggle]');
    var textEl = box.querySelector('.af-guide-coach__switch-text');
    var promptPane = box.querySelector('[data-af-coach-pane="prompt"]');
    var highlightsPane = box.querySelector('[data-af-coach-pane="highlights"]');

    if (!toggle || !promptPane || !highlightsPane) {
      return;
    }

    toggle.addEventListener('click', function () {
      var showingHighlights = box.getAttribute('data-coach-view') === 'highlights';
      var nextView = showingHighlights ? 'prompt' : 'highlights';

      box.setAttribute('data-coach-view', nextView);
      promptPane.classList.toggle('is-active', nextView === 'prompt');
      highlightsPane.classList.toggle('is-active', nextView === 'highlights');
      promptPane.setAttribute('aria-hidden', nextView === 'prompt' ? 'false' : 'true');
      highlightsPane.setAttribute('aria-hidden', nextView === 'highlights' ? 'false' : 'true');
      toggle.setAttribute('aria-expanded', nextView === 'highlights' ? 'true' : 'false');

      if (textEl) {
        textEl.textContent = nextView === 'highlights'
          ? toggle.getAttribute('data-label-back')
          : toggle.getAttribute('data-label-more');
      }
    });
  });

  // ---------------------------------------------------------------------------
  // Smooth scenario jump + active TOC state
  // ---------------------------------------------------------------------------
  var jumpLinks = Array.prototype.slice.call(guide.querySelectorAll('[data-af-guide-jump]'));

  jumpLinks.forEach(function (link) {
    link.addEventListener('click', function (event) {
      var hash = link.getAttribute('href');
      if (!hash || hash.charAt(0) !== '#') {
        return;
      }

      var target = document.getElementById(hash.slice(1));
      if (!target) {
        return;
      }

      event.preventDefault();
      target.scrollIntoView({
        behavior: motionAllowed ? 'smooth' : 'auto',
        block: 'start'
      });

      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, '', hash);
      }
    });
  });

  if ('IntersectionObserver' in window && jumpLinks.length > 0) {
    var scenarios = Array.prototype.slice.call(guide.querySelectorAll('.af-guide-scenario'));

    var tocObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) {
          return;
        }
        var id = entry.target.id;
        jumpLinks.forEach(function (link) {
          var active = link.getAttribute('href') === '#' + id;
          link.classList.toggle('is-active', active);
          if (active) {
            link.setAttribute('aria-current', 'location');
          } else {
            link.removeAttribute('aria-current');
          }
        });
      });
    }, {
      rootMargin: '-18% 0px -70% 0px',
      threshold: 0
    });

    scenarios.forEach(function (scenario) {
      tocObserver.observe(scenario);
    });
  }
})();
