// --- Functions ---

function initCursorClaim() {
  const cursorDot = document.querySelector('.cursor-dot');
  const hoverTarget = document.querySelector('.hp-points_bottom .hp-claim_text');
  const container = document.querySelector('.hp-claim_wrapper');

  if (!cursorDot || !hoverTarget || !container) return;

  const colorZones = ['#e1c1ff', '#eeff2e', '#91f672', '#91ceff'];
  const hoverOffset = parseFloat(getComputedStyle(document.documentElement).fontSize) * 2;

  let isHovering = false;
  let dotX = 0;
  let dotY = 0;

  container.style.position = 'relative';

  function isDesktop() {
    return window.innerWidth > 991;
  }

  function isInExtendedHoverZone(e) {
    const rect = hoverTarget.getBoundingClientRect();
    return e.clientX >= rect.left - hoverOffset && e.clientX <= rect.right + hoverOffset && e.clientY >= rect.top - hoverOffset && e.clientY <= rect.bottom + hoverOffset;
  }

  function getColorForPosition(x, containerWidth) {
    const percentage = (x / containerWidth) * 100;
    if (percentage < 25) return colorZones[0];
    if (percentage < 50) return colorZones[1];
    if (percentage < 75) return colorZones[2];
    return colorZones[3];
  }

  function initializeCursor() {
    const containerRect = container.getBoundingClientRect();
    dotX = containerRect.width / 2;
    dotY = containerRect.height / 2;

    gsap.set(cursorDot, { x: dotX, y: dotY, xPercent: -50, yPercent: -50, position: 'absolute', top: 0, left: 0 });

    if (isDesktop()) {
      gsap.set(cursorDot, { backgroundColor: getColorForPosition(dotX, containerRect.width) });
    }
  }

  function handleMouseMove(e) {
    const inZone = isInExtendedHoverZone(e);

    if (inZone && !isHovering) {
      isHovering = true;
    } else if (!inZone && isHovering) {
      isHovering = false;
      return;
    }

    if (!isHovering) return;

    const containerRect = container.getBoundingClientRect();
    dotX = e.clientX - containerRect.left;
    dotY = e.clientY - containerRect.top;

    gsap.to(cursorDot, { x: dotX, y: dotY, duration: 0.6, ease: 'power2.out' });

    if (isDesktop()) {
      gsap.to(cursorDot, { backgroundColor: getColorForPosition(dotX, containerRect.width), duration: 0.4, ease: 'power2.out' });
    }
  }

  container.addEventListener('mousemove', handleMouseMove);
  container.addEventListener('mouseleave', () => { isHovering = false; });

  setTimeout(initializeCursor, 100);
  window.addEventListener('resize', initializeCursor);
}

function initNavLogoHover() {
  const navSymbol = document.querySelector('.nav-symbol');

  if (!navSymbol) return;

  const colors = ['#eeff2e', '#91f672', '#91ceff', '#e1c1ff'];
  let colorIndex = 0;
  let colorInterval = null;

  function changeColor() {
    colorIndex = (colorIndex + 1) % colors.length;
    navSymbol.style.backgroundColor = colors[colorIndex];
  }

  navSymbol.addEventListener('mouseenter', function () {
    changeColor();
    colorInterval = setInterval(changeColor, 200);
  });

  navSymbol.addEventListener('mouseleave', function () {
    if (colorInterval) {
      clearInterval(colorInterval);
      colorInterval = null;
    }
    navSymbol.style.backgroundColor = '';
    colorIndex = 0;
  });
}

function initTypingLabels() {
  gsap.registerPlugin(SplitText);

  const words = ['Career', 'Encouragement', 'Advice', 'Goals', 'Business', 'Motherhood', 'Finances', 'Support'];
  const tags = $('[data-tag-label]');
  let wordIndex = 0;

  function animateSingleTag(tagElement, word) {
    const tl = gsap.timeline();

    tl.call(() => {
      const split = new SplitText(tagElement, { type: 'chars', charsClass: 'char-inline' });
      gsap.set(split.chars, { display: 'inline-block' });
      gsap.to(split.chars.reverse(), { opacity: 0, duration: 0.05, stagger: 0.3 / split.chars.length, ease: 'power2.in' });
    });

    tl.to({}, { duration: 0.3 });

    tl.call(() => {
      tagElement.text(word);
      const split = new SplitText(tagElement, { type: 'chars', charsClass: 'char-inline' });
      gsap.set(split.chars, { display: 'inline-block', opacity: 0 });
      gsap.to(split.chars, { opacity: 1, duration: 0.05, stagger: 0.5 / split.chars.length, ease: 'power2.out' });
    });

    tl.to({}, { duration: 0.5 });
    tl.to({}, { duration: 1.5 });

    return tl;
  }

  function animateAllTags() {
    const masterTimeline = gsap.timeline({ repeat: -1, delay: 1.5 });

    tags.each(function () {
      const tagElement = $(this);

      masterTimeline.call(() => {
        const currentWord = words[wordIndex];
        wordIndex = (wordIndex + 1) % words.length;
        animateSingleTag(tagElement, currentWord).play();
      });

      masterTimeline.to({}, { duration: 2.3 });
    });
  }

  animateAllTags();
}

function initElementReveals() {
  gsap.registerPlugin(ScrollTrigger);

  function tlTemplate(trigger, start = 'top center') {
    return gsap.timeline({ scrollTrigger: { trigger, start, once: true } });
  }

  function typeText(element, duration = 0.65, delay = 0) {
    const split = new SplitText(element, { type: 'words', linesClass: 'split-line' });

    if (split.words.length) {
      gsap.set(split.words, { opacity: 0 });

      return gsap.to(split.words, {
        opacity: 1,
        duration,
        delay,
        stagger: { amount: duration, ease: 'power2.Inout' },
        ease: 'power2.out',
        onStart: () => { gsap.set(element, { autoAlpha: 1 }); },
      });
    }
  }

  function revealChatBoxAnim(el) {
    const tl = gsap.timeline();

    el.each(function () {
      const $this = $(this);
      const avatar = $this.find('[data-anim="avatar"]');
      const label = $this.find('[data-anim="label"]');
      const text = $this.find('[data-anim="text"]');

      tl.fromTo($this, { scale: 0 }, { scale: 1, autoAlpha: 1, duration: 0.4 }, '>');
      if (avatar.length) tl.to(avatar, { scale: 1, autoAlpha: 1, duration: 0.3 }, '<');
      if (label.length) tl.fromTo(label, { y: '1em' }, { y: 0, autoAlpha: 1, stagger: 0.08, duration: 0.3 }, '<0.1');
      if (text.length) tl.add(typeText(text), '<0.1');
    });

    return tl;
  }

  function animateContent(content) {
    const trigger = $(content);
    const tl = tlTemplate(trigger);
    const stagger = trigger.data('stagger');
    const elements = trigger
      .find('[data-anim]')
      .toArray()
      .sort((a, b) => {
        const order = { card: 1, base: 2 };
        const priorityA = order[$(a).data('anim')] || 999;
        const priorityB = order[$(b).data('anim')] || 999;
        if (priorityA !== priorityB) return priorityA - priorityB;
        return a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
      });

    const chatCards = [];

    elements.forEach((el) => {
      const $el = $(el);
      const animType = $el.data('anim');
      gsap.set($el, { autoAlpha: 0 });
      if (animType === 'slack' || animType === 'dot') {
        tl.fromTo($el, { scale: 0 }, { scale: 1, autoAlpha: 1, duration: 0.4 });
      } else if (animType === 'chat-card') {
        chatCards.push($el);
      }
    });

    chatCards.forEach(($el, index) => {
      const position = stagger && index > 0 ? `<${stagger}` : '>=';
      tl.add(revealChatBoxAnim($el), position);
    });

    return tl;
  }

  $('[data-anim="card"]').each(function () {
    animateContent($(this));
  });
}

function initCountUp() {
  const baseDuration = 600;
  const incrementDuration = 400;

  function formatNumber(number, decimals = 0) {
    const parts = Math.abs(number).toFixed(decimals).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return decimals === 0 ? parts[0] : parts.join('.');
  }

  function animateNumbers(element, targetNumber, duration, leadingChars, trailingChars, decimals, step = 1) {
    let counterValue = 0;
    const startTime = performance.now();
    const steps = Math.ceil(Math.abs(targetNumber) / step);
    const timePerStep = duration / steps;

    const updateCounter = (currentTime) => {
      const elapsedTime = currentTime - startTime;
      const currentStep = Math.min(Math.floor(elapsedTime / timePerStep), steps);
      counterValue = Math.min(currentStep * step, Math.abs(targetNumber));
      element.textContent = leadingChars + formatNumber(counterValue, decimals) + trailingChars;
      if (currentStep < steps) requestAnimationFrame(updateCounter);
    };

    requestAnimationFrame(updateCounter);
  }

  function onEntry(entries, observer) {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        const element = entry.target;
        const duration = baseDuration + incrementDuration * index;
        animateNumbers(element, parseFloat(element.dataset.targetNumber), duration, element.dataset.leadingChars, element.dataset.trailingChars, parseInt(element.dataset.decimals, 10) || 0, parseFloat(element.dataset.step) || 1);
        observer.unobserve(element);
      }
    });
  }

  function processNumbers() {
    document.querySelectorAll('[data-count-up]').forEach((number) => {
      const originalContent = number.textContent;
      const leadingChars = originalContent.match(/^\D*/)[0];
      const trailingChars = originalContent.match(/\D*$/)[0];
      number.dataset.originalContent = originalContent;
      number.dataset.leadingChars = leadingChars;
      number.dataset.trailingChars = trailingChars;
      number.dataset.targetNumber = originalContent.replace(/[^\d.-]/g, '');
      number.dataset.decimals = 0;
      number.textContent = leadingChars + '0' + trailingChars;
    });
  }

  const observer = new IntersectionObserver(onEntry, { threshold: 0.5 });
  processNumbers();
  document.querySelectorAll('[data-count-up]').forEach((number) => observer.observe(number));
}

// --- Init ---

$(document).ready(function () {
  initCursorClaim();
  initNavLogoHover();
  initTypingLabels();
  initElementReveals();
  initCountUp();
});
