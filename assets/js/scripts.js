document.documentElement.classList.add('js-enabled');

var siteAnnouncement = document.querySelector('.site-announcement');

if (siteAnnouncement) {
  function updateAnnouncementHeight() {
    document.documentElement.style.setProperty('--announcement-h', siteAnnouncement.getBoundingClientRect().height + 'px');
  }

  updateAnnouncementHeight();
  if ('ResizeObserver' in window) {
    new ResizeObserver(updateAnnouncementHeight).observe(siteAnnouncement);
  } else {
    window.addEventListener('resize', updateAnnouncementHeight);
  }
}

var body = document.querySelector('body');
var menuTrigger = document.querySelector('#toggle-main-menu-mobile');
var menuContainer = document.querySelector('#main-menu-mobile');

if (menuTrigger && menuContainer) {
  menuTrigger.onclick = function() {
    menuContainer.classList.toggle('open');
    menuTrigger.classList.toggle('is-active');
    body.classList.toggle('lock-scroll');
  };
}

var techHero = document.querySelector('.tech-hero');
var motionAllowed = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var finePointer = window.matchMedia('(pointer: fine)').matches;

var bwHeroVideo = document.querySelector('.bw-hero-phone__video');

if (bwHeroVideo && !motionAllowed) {
  bwHeroVideo.autoplay = false;
  bwHeroVideo.pause();
}

var afHeroVideo = document.querySelector('.af-phone-stage__video');

if (afHeroVideo && !motionAllowed) {
  afHeroVideo.autoplay = false;
  afHeroVideo.pause();
}

if (techHero && motionAllowed && finePointer) {
  techHero.addEventListener('pointermove', function(event) {
    var bounds = techHero.getBoundingClientRect();
    var pointerX = ((event.clientX - bounds.left) / bounds.width) * 100;
    var pointerY = ((event.clientY - bounds.top) / bounds.height) * 100;

    techHero.style.setProperty('--pointer-x', pointerX + '%');
    techHero.style.setProperty('--pointer-y', pointerY + '%');
  });
}

var revealItems = document.querySelectorAll('.js-reveal');

if ('IntersectionObserver' in window && motionAllowed) {
  var revealObserver = new IntersectionObserver(function(entries, observer) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  revealItems.forEach(function(item) {
    revealObserver.observe(item);
  });
} else {
  revealItems.forEach(function(item) {
    item.classList.add('is-visible');
  });
}

var appShots = document.querySelectorAll('.app-shots');

appShots.forEach(function(root) {
  var viewport = root.querySelector('.app-shots__viewport');
  var track = root.querySelector('.app-shots__track');
  var originals = root.querySelectorAll('.app-shots__slide');
  var slides;
  var dots = root.querySelectorAll('.app-shots__dot');
  var prevButton = root.querySelector('[data-shots-prev]');
  var nextButton = root.querySelector('[data-shots-next]');
  var autoTimer = null;
  var settleTimer = null;
  var lastMeasured = 1; // Physical position, including the boundary copies.
  var pending = null;

  if (!viewport || !track || !prevButton || !nextButton || originals.length < 2) {
    return;
  }

  var firstCopy = originals[0].cloneNode(true);
  var lastCopy = originals[originals.length - 1].cloneNode(true);
  firstCopy.setAttribute('aria-hidden', 'true');
  lastCopy.setAttribute('aria-hidden', 'true');
  track.insertBefore(lastCopy, originals[0]);
  track.insertBefore(firstCopy, originals[originals.length - 1].nextSibling);
  slides = track.querySelectorAll('.app-shots__slide');

  function positionOf(index) {
    var slide = slides[index];
    return slide.offsetLeft + slide.offsetWidth / 2 - viewport.offsetWidth / 2;
  }

  function logicalIndex(index) {
    return (index - 1 + originals.length) % originals.length;
  }

  function jumpTo(index) {
    viewport.scrollTo({ left: positionOf(index), behavior: 'instant' });
    lastMeasured = index;
  }

  function stopAuto() {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
  }

  function goTo(index) {
    // If another request arrives while crossing an edge, continue from the
    // equivalent original slide before moving on to the next destination.
    if (index < 0) {
      jumpTo(originals.length);
      index = originals.length - 1;
    } else if (index >= slides.length) {
      jumpTo(1);
      index = 2;
    }
    pending = index;
    viewport.scrollTo({
      left: positionOf(index),
      behavior: motionAllowed ? 'smooth' : 'instant'
    });
    update();
  }

  // Buttons and autoplay must chain from where the carousel is heading.
  // Deriving the index from mid-flight geometry instead resolves early in
  // a transition to the slide the animation is already moving to, which
  // makes the click a visible no-op.
  function activeIndex() {
    return pending !== null ? pending : lastMeasured;
  }

  // Scales/dims/tilts slides by distance from the viewport center:
  // distance 0 is the centered slide (scale 1.5), 1 is a full side slide
  // (scale 1, tilted 35deg).
  function update() {
    var rect = viewport.getBoundingClientRect();
    var center = rect.left + viewport.offsetWidth / 2;
    var spacing = slides[0].offsetWidth || 1;
    var index = 0;
    var nearest = Infinity;

    slides.forEach(function(slide, i) {
      var slideRect = slide.getBoundingClientRect();
      var slideCenter = slideRect.left + slideRect.width / 2;
      var offset = Math.abs(slideCenter - center);
      var distance = Math.min(offset / spacing, 1);
      var direction = slideCenter < center ? -1 : 1;

      slide.style.setProperty('--shot-distance', distance.toFixed(3));
      slide.style.setProperty('--shot-tilt', (direction * distance * 35).toFixed(1) + 'deg');
      slide.style.zIndex = String(Math.round(100 - distance * 100));

      if (offset < nearest) {
        nearest = offset;
        index = i;
      }
    });

    lastMeasured = index;

    var shown = logicalIndex(activeIndex());

    dots.forEach(function(dot, i) {
      dot.classList.toggle('is-active', i === shown);
    });
  }

  function settle() {
    pending = null;
    update();
    if (lastMeasured === 0) {
      jumpTo(originals.length);
    } else if (lastMeasured === slides.length - 1) {
      jumpTo(1);
    }
    update();
  }

  viewport.addEventListener('scroll', function() {
    update();

    if (settleTimer) {
      clearTimeout(settleTimer);
    }

    settleTimer = setTimeout(settle, 120);
  }, { passive: true });
  viewport.addEventListener('pointerdown', stopAuto);
  viewport.addEventListener('keydown', stopAuto);

  prevButton.addEventListener('click', function() {
    stopAuto();
    goTo(activeIndex() - 1);
  });

  nextButton.addEventListener('click', function() {
    stopAuto();
    goTo(activeIndex() + 1);
  });

  dots.forEach(function(dot, i) {
    dot.addEventListener('click', function() {
      stopAuto();
      var target = i + 1;
      var current = activeIndex();
      if (i === 0 && current === originals.length) {
        target = slides.length - 1;
      } else if (i === originals.length - 1 && current === 1) {
        target = 0;
      }
      goTo(target);
    });
  });

  jumpTo(1);
  update();

  // Fixed 6s autoplay, stop entirely on first user interaction
  if (motionAllowed && slides.length > 1) {
    autoTimer = setInterval(function() {
      goTo(activeIndex() + 1);
    }, 6000);
  }
});

// Homepage: Switch fixed header contrast when floating over dark bands (Hero / Notes)
var siteHeader = document.querySelector('.header');
var homeDarkBands = document.querySelectorAll('.page-apps-home .home-hero, .page-apps-home .home-notes');

if (siteHeader && homeDarkBands.length > 0) {
  var headerContrastRaf = false;

  function updateHeaderContrast() {
    headerContrastRaf = false;
    var probeY = Math.min(48, Math.max(24, siteHeader.getBoundingClientRect().height * 0.5));
    var overDark = false;

    for (var i = 0; i < homeDarkBands.length; i++) {
      var rect = homeDarkBands[i].getBoundingClientRect();
      if (rect.top <= probeY && rect.bottom > probeY) {
        overDark = true;
        break;
      }
    }

    siteHeader.classList.toggle('is-over-dark', overDark);
  }

  function scheduleHeaderContrast() {
    if (!headerContrastRaf) {
      headerContrastRaf = true;
      window.requestAnimationFrame(updateHeaderContrast);
    }
  }

  window.addEventListener('scroll', scheduleHeaderContrast, { passive: true });
  window.addEventListener('resize', scheduleHeaderContrast, { passive: true });
  updateHeaderContrast();
}

// Homepage: One-shot subtle entrance for notes and closing copy
var homeQuietItems = document.querySelectorAll('.page-apps-home .home-note, .page-apps-home .home-manifesto, .page-apps-home .home-closing__inner');

if (homeQuietItems.length > 0) {
  if ('IntersectionObserver' in window && motionAllowed) {
    var homeQuietObserver = new IntersectionObserver(function(entries, observer) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-inview');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -32px 0px'
    });

    homeQuietItems.forEach(function(item) {
      homeQuietObserver.observe(item);
    });
  } else {
    homeQuietItems.forEach(function(item) {
      item.classList.add('is-inview');
    });
  }
}

// Homepage Section 01: Sticky parallax works traversal (desktop + motionAllowed)
var worksStage = document.querySelector('[data-works-stage]');

if (worksStage && motionAllowed) {
  var worksMedia = Array.prototype.slice.call(worksStage.querySelectorAll('[data-works-media]'));
  var worksCopies = Array.prototype.slice.call(worksStage.querySelectorAll('[data-works-copy]'));
  var worksSteps = Array.prototype.slice.call(worksStage.querySelectorAll('[data-works-step]'));
  var desktopQuery = window.matchMedia('(min-width: 1024px)');
  var count = worksCopies.length;
  var activeStep = 0;
  var rafPending = false;
  var listening = false;

  function applyStepState(index, localProgress) {
    activeStep = index;

    worksMedia.forEach(function(item, i) {
      item.classList.toggle('is-active', i === index);
      item.classList.toggle('is-past', i < index);
      if (i === index) {
        var shift = (0.5 - localProgress) * 24;
        item.style.setProperty('--media-shift', shift.toFixed(1) + 'px');
      } else {
        item.style.removeProperty('--media-shift');
      }
    });

    worksCopies.forEach(function(item, i) {
      item.classList.toggle('is-active', i === index);
    });

    worksSteps.forEach(function(step, i) {
      step.classList.toggle('is-active', i === index);
      step.classList.toggle('is-done', i < index);
      step.setAttribute('aria-selected', i === index ? 'true' : 'false');
      if (i === index) {
        var barProgress = Math.max(0.08, Math.min(1, localProgress));
        step.style.setProperty('--step-progress', barProgress.toFixed(3));
      } else {
        step.style.removeProperty('--step-progress');
      }
    });
  }

  function measureWorksScroll() {
    rafPending = false;
    if (!worksStage.classList.contains('is-enhanced') || count < 1) {
      return;
    }

    var rect = worksStage.getBoundingClientRect();
    var headerOffset = 82;
    var scrollable = Math.max(1, rect.height - (window.innerHeight - headerOffset));
    var scrolled = Math.max(0, Math.min(scrollable, headerOffset - rect.top));
    var globalProgress = scrolled / scrollable;
    var scaled = globalProgress * count;
    var index = Math.min(count - 1, Math.floor(scaled));
    var localProgress = index === count - 1
      ? Math.min(1, scaled - index)
      : Math.max(0, Math.min(1, scaled - index));

    applyStepState(index, localProgress);
  }

  function scheduleMeasure() {
    if (!rafPending) {
      rafPending = true;
      window.requestAnimationFrame(measureWorksScroll);
    }
  }

  function scrollToStep(index) {
    if (!worksStage.classList.contains('is-enhanced') || count < 1) {
      return;
    }

    var rect = worksStage.getBoundingClientRect();
    var stageTop = rect.top + window.scrollY;
    var headerOffset = 82;
    var scrollable = Math.max(1, rect.height - (window.innerHeight - headerOffset));
    var targetProgress = (index + 0.18) / count;
    var targetY = stageTop - headerOffset + scrollable * targetProgress;

    window.scrollTo({
      top: targetY,
      behavior: 'smooth'
    });
  }

  function bindScroll() {
    if (!listening) {
      window.addEventListener('scroll', scheduleMeasure, { passive: true });
      window.addEventListener('resize', scheduleMeasure, { passive: true });
      listening = true;
    }
  }

  function unbindScroll() {
    if (listening) {
      window.removeEventListener('scroll', scheduleMeasure);
      window.removeEventListener('resize', scheduleMeasure);
      listening = false;
    }
  }

  function syncDesktopMode() {
    if (desktopQuery.matches && count > 1) {
      worksStage.classList.add('is-enhanced');
      measureWorksScroll();
    } else {
      worksStage.classList.remove('is-enhanced');
      unbindScroll();
    }
  }

  if ('IntersectionObserver' in window) {
    var stageObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting && worksStage.classList.contains('is-enhanced')) {
          bindScroll();
          scheduleMeasure();
        } else {
          unbindScroll();
        }
      });
    }, { threshold: 0 });
    stageObserver.observe(worksStage);
  } else {
    bindScroll();
  }

  worksSteps.forEach(function(step, i) {
    step.addEventListener('click', function() {
      scrollToStep(i);
    });
  });

  worksCopies.forEach(function(copy, i) {
    copy.addEventListener('focusin', function() {
      if (worksStage.classList.contains('is-enhanced') && i !== activeStep) {
        scrollToStep(i);
      }
    });
  });

  if (desktopQuery.addEventListener) {
    desktopQuery.addEventListener('change', syncDesktopMode);
  }
  syncDesktopMode();
}

// Saylence page: Sticky center phone screen switcher (desktop vertical / mobile horizontal)
var bwFeatures = document.querySelector('[data-bw-features]');

if (bwFeatures) {
  var bwScreens = Array.prototype.slice.call(bwFeatures.querySelectorAll('[data-bw-screen]'));
  var bwItems = Array.prototype.slice.call(bwFeatures.querySelectorAll('[data-bw-item]'));
  var bwItemsContainer = bwFeatures.querySelector('.bw-features__items');
  var bwDesktopQuery = window.matchMedia('(min-width: 992px)');
  var bwObserver = null;

  function setBwActive(targetIdx) {
    var clamped = Math.max(0, Math.min(bwScreens.length - 1, targetIdx));
    bwScreens.forEach(function(screen, i) {
      screen.classList.toggle('is-active', i === clamped);
    });
    bwItems.forEach(function(item) {
      var idx = parseInt(item.getAttribute('data-bw-item'), 10) || 0;
      item.classList.toggle('is-active', idx === clamped);
    });
  }

  function setupBwObserver() {
    if (bwObserver) {
      bwObserver.disconnect();
      bwObserver = null;
    }
    if (!('IntersectionObserver' in window) || bwScreens.length < 2 || bwItems.length === 0) {
      return;
    }

    var isDesktop = bwDesktopQuery.matches;
    bwObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          var idx = parseInt(entry.target.getAttribute('data-bw-item'), 10) || 0;
          setBwActive(idx);
        }
      });
    }, isDesktop ? {
      rootMargin: '-38% 0px -38% 0px',
      threshold: 0.1
    } : {
      root: bwItemsContainer,
      threshold: 0.6
    });

    bwItems.forEach(function(item) {
      bwObserver.observe(item);
    });
  }

  bwItems.forEach(function(item) {
    item.addEventListener('click', function() {
      var idx = parseInt(item.getAttribute('data-bw-item'), 10) || 0;
      setBwActive(idx);
      if (!bwDesktopQuery.matches && item.scrollIntoView) {
        item.scrollIntoView({
          behavior: motionAllowed ? 'smooth' : 'instant',
          inline: 'center',
          block: 'nearest'
        });
      }
    });
  });

  if (bwDesktopQuery.addEventListener) {
    bwDesktopQuery.addEventListener('change', setupBwObserver);
  }
  setupBwObserver();
}

// Accounted For page: Scroll-driven horizontal parallax gallery, philosophy reveal, and Flow switcher
var afGallery = document.querySelector('[data-af-gallery]');

if (afGallery && motionAllowed) {
  var afViewport = afGallery.querySelector('[data-af-viewport]');
  var afTrack = afGallery.querySelector('[data-af-track]');
  var afCards = Array.prototype.slice.call(afGallery.querySelectorAll('[data-af-card]'));
  var afCurrent = afGallery.querySelector('[data-af-current]');
  var afDesktopQuery = window.matchMedia('(min-width: 1024px)');
  var afMaxX = 0;
  var afRafPending = false;
  var afListening = false;

  function measureAfGeometry() {
    if (!afViewport || !afTrack) {
      return;
    }
    if (afDesktopQuery.matches) {
      afGallery.classList.add('is-enhanced');
      afMaxX = Math.max(0, afTrack.scrollWidth - afViewport.clientWidth);
      afGallery.style.setProperty('--af-scroll-dist', Math.round(afMaxX) + 'px');
      updateAfParallax();
    } else {
      afGallery.classList.remove('is-enhanced');
      afGallery.style.removeProperty('--af-scroll-dist');
      afTrack.style.removeProperty('--af-track-x');
      afCards.forEach(function(card) {
        card.style.removeProperty('--af-img-shift');
      });
      unbindAfScroll();
    }
  }

  function updateAfParallax() {
    afRafPending = false;
    if (!afGallery.classList.contains('is-enhanced') || !afTrack || afMaxX <= 0) {
      return;
    }

    var rect = afGallery.getBoundingClientRect();
    var headerOffset = 82;
    var scrollable = Math.max(1, rect.height - (window.innerHeight - headerOffset));
    var scrolled = Math.max(0, Math.min(scrollable, headerOffset - rect.top));
    var progress = scrolled / scrollable;

    afTrack.style.setProperty('--af-track-x', (-progress * afMaxX).toFixed(1) + 'px');

    var viewportCenter = window.innerWidth / 2;
    afCards.forEach(function(card) {
      var cardRect = card.getBoundingClientRect();
      var cardCenter = cardRect.left + cardRect.width / 2;
      var offsetRatio = Math.max(-1, Math.min(1, (cardCenter - viewportCenter) / (window.innerWidth * 0.65)));
      card.style.setProperty('--af-img-shift', (offsetRatio * -16).toFixed(1) + 'px');
    });

    if (afCurrent && afCards.length > 0) {
      var activeIdx = Math.min(afCards.length, Math.floor(progress * afCards.length) + 1);
      afCurrent.textContent = activeIdx < 10 ? '0' + activeIdx : String(activeIdx);
    }
  }

  function scheduleAfParallax() {
    if (!afRafPending) {
      afRafPending = true;
      window.requestAnimationFrame(updateAfParallax);
    }
  }

  function bindAfScroll() {
    if (!afListening) {
      window.addEventListener('scroll', scheduleAfParallax, { passive: true });
      afListening = true;
    }
  }

  function unbindAfScroll() {
    if (afListening) {
      window.removeEventListener('scroll', scheduleAfParallax);
      afListening = false;
    }
  }

  if ('IntersectionObserver' in window) {
    var afGalleryObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting && afGallery.classList.contains('is-enhanced')) {
          bindAfScroll();
          scheduleAfParallax();
        } else {
          unbindAfScroll();
        }
      });
    }, { threshold: 0 });
    afGalleryObserver.observe(afGallery);
  } else {
    bindAfScroll();
  }

  window.addEventListener('resize', measureAfGeometry, { passive: true });
  if (afDesktopQuery.addEventListener) {
    afDesktopQuery.addEventListener('change', measureAfGeometry);
  }
  measureAfGeometry();
}

var afThemeToggle = document.querySelector('[data-af-theme-toggle]');

if (afThemeToggle) {
  var afThemeGallery = afThemeToggle.closest('[data-af-gallery]');
  var afThemeImages = afThemeGallery ? afThemeGallery.querySelectorAll('[data-af-shot-light]') : [];
  var afThemeMode = 'light';

  afThemeToggle.addEventListener('click', function() {
    afThemeMode = afThemeMode === 'light' ? 'dark' : 'light';
    afThemeImages.forEach(function(img) {
      var nextSrc = img.getAttribute('data-af-shot-' + afThemeMode);
      if (nextSrc) {
        img.setAttribute('src', nextSrc);
      }
    });
    afThemeToggle.setAttribute('aria-pressed', afThemeMode === 'dark' ? 'true' : 'false');
  });
}

var afFlow = document.querySelector('[data-af-flow]');

if (afFlow) {
  var afSteps = Array.prototype.slice.call(afFlow.querySelectorAll('[data-af-step]'));
  var afPanels = Array.prototype.slice.call(afFlow.querySelectorAll('[data-af-panel]'));

  function setAfFlowStep(idx) {
    afSteps.forEach(function(step, i) {
      var active = i === idx;
      step.classList.toggle('is-active', active);
      step.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    afPanels.forEach(function(panel, i) {
      panel.classList.toggle('is-active', i === idx);
    });
  }

  afSteps.forEach(function(step, i) {
    step.addEventListener('click', function() {
      setAfFlowStep(i);
    });
  });
}

var afRevealItems = Array.prototype.slice.call(document.querySelectorAll('[data-af-reveal]'));
var afPhilosophy = document.querySelector('.af-philosophy');

if (afRevealItems.length > 0) {
  if (motionAllowed) {
    var afRevealRaf = false;
    var afRevealListening = false;

    function updateAfReveal() {
      afRevealRaf = false;
      var vh = window.innerHeight || 1;
      var startY = vh * 0.86;
      var endY = vh * 0.42;

      afRevealItems.forEach(function(el) {
        var rect = el.getBoundingClientRect();
        var centerY = rect.top + rect.height * 0.5;
        var t = (startY - centerY) / Math.max(1, startY - endY);
        var clamped = Math.max(0, Math.min(1, t));
        var opacity = 0.34 + clamped * 0.62;
        el.style.setProperty('--af-lit', opacity.toFixed(3));
      });
    }

    function scheduleAfReveal() {
      if (!afRevealRaf) {
        afRevealRaf = true;
        window.requestAnimationFrame(updateAfReveal);
      }
    }

    function bindAfReveal() {
      if (!afRevealListening) {
        window.addEventListener('scroll', scheduleAfReveal, { passive: true });
        window.addEventListener('resize', scheduleAfReveal, { passive: true });
        afRevealListening = true;
      }
    }

    function unbindAfReveal() {
      if (afRevealListening) {
        window.removeEventListener('scroll', scheduleAfReveal);
        window.removeEventListener('resize', scheduleAfReveal);
        afRevealListening = false;
      }
    }

    if ('IntersectionObserver' in window && afPhilosophy) {
      var afRevealObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
          if (entry.isIntersecting) {
            bindAfReveal();
            scheduleAfReveal();
          } else {
            unbindAfReveal();
          }
        });
      }, { threshold: 0 });
      afRevealObserver.observe(afPhilosophy);
    } else {
      bindAfReveal();
    }

    updateAfReveal();
  } else {
    afRevealItems.forEach(function(el) {
      el.style.setProperty('--af-lit', '0.96');
    });
  }
}

// AI Heading Brief page: Inline brief card toggles, copy action, and sticky TOC sync
var hbReader = document.querySelector('[data-hb-reader]');

if (hbReader) {
  var hbTriggers = Array.prototype.slice.call(hbReader.querySelectorAll('[data-hb-trigger]'));
  var hbClosers = Array.prototype.slice.call(hbReader.querySelectorAll('[data-hb-close]'));
  var hbCopyBtns = Array.prototype.slice.call(hbReader.querySelectorAll('[data-hb-copy]'));
  var hbTocLinks = Array.prototype.slice.call(hbReader.querySelectorAll('[data-hb-toc]'));
  var hbSections = Array.prototype.slice.call(hbReader.querySelectorAll('[data-hb-section]'));

  function setHbCardOpen(key, open) {
    var card = hbReader.querySelector('[data-hb-card="' + key + '"]');
    var trigger = hbReader.querySelector('[data-hb-trigger="' + key + '"]');
    if (!card || !trigger) {
      return;
    }
    card.hidden = !open;
    card.classList.toggle('is-open', open);
    trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  hbTriggers.forEach(function(btn) {
    btn.addEventListener('click', function() {
      var key = btn.getAttribute('data-hb-trigger');
      var expanded = btn.getAttribute('aria-expanded') === 'true';
      setHbCardOpen(key, !expanded);
    });
  });

  hbClosers.forEach(function(btn) {
    btn.addEventListener('click', function() {
      var key = btn.getAttribute('data-hb-close');
      setHbCardOpen(key, false);
    });
  });

  hbCopyBtns.forEach(function(btn) {
    btn.addEventListener('click', function() {
      var card = btn.closest('.hb-brief-card');
      var textEl = card ? card.querySelector('[data-hb-brief-text]') : null;
      if (!textEl || !navigator.clipboard) {
        return;
      }
      var original = btn.textContent;
      var copied = btn.getAttribute('data-copied-label') || 'Copied';
      navigator.clipboard.writeText(textEl.textContent.trim()).then(function() {
        btn.textContent = copied;
        setTimeout(function() {
          btn.textContent = original;
        }, 1600);
      });
    });
  });

  if ('IntersectionObserver' in window && hbSections.length > 0 && hbTocLinks.length > 0) {
    var hbTocObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          var key = entry.target.getAttribute('data-hb-section');
          hbTocLinks.forEach(function(link) {
            link.classList.toggle('is-active', link.getAttribute('data-hb-toc') === key);
          });
        }
      });
    }, {
      rootMargin: '-25% 0px -60% 0px',
      threshold: 0
    });

    hbSections.forEach(function(sec) {
      hbTocObserver.observe(sec);
    });
  }
}
