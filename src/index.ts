// Hover Button
function initHoverButton(selector: string) {
  $(selector).each(function () {
    const trigger = $(this);
    const icon = trigger.find('[data-hover-button="icon"]');
    const labelStart = trigger.find('[data-hover-button="label-start"]');
    const labelEnd = trigger.find('[data-hover-button="label-end"]');

    trigger.css('position', 'relative');

    const iconStartX = icon.position().left;
    const iconWidth = icon.outerWidth();
    const labelLeft = labelStart.position().left;
    const labelWidth = labelStart.outerWidth();
    const labelRightEdge = labelLeft + (labelWidth ?? 0);
    const iconRightEdge = iconStartX + (iconWidth ?? 0);
    const moveDistance = labelRightEdge - iconRightEdge;

    const maskSpan = $('<span></span>').css({
      display: 'inline-block',
      overflow: 'hidden',
      clipPath: 'inset(0 0% 0 0)',
    });
    labelStart.wrap(maskSpan);

    const labelEndLeft = labelEnd.position().left;
    const labelEndMoveDistance = iconStartX - labelEndLeft;

    const tl = gsap.timeline({ paused: true });

    tl.to(icon[0], { x: moveDistance, rotation: 360, duration: 0.7, ease: 'back.inOut(0.5)' }, 0);
    tl.to(labelStart.parent()[0], { clipPath: 'inset(0 0% 0 100%)', duration: 0.7, ease: 'back.inOut(0.5)' }, '<0.02');
    tl.to(labelEnd[0], { x: labelEndMoveDistance, duration: 0.7, ease: 'back.inOut(0.5)' }, 0);

    trigger.off('mouseenter mouseleave');
    trigger.on('mouseenter', () => tl.play());
    trigger.on('mouseleave', () => tl.reverse());

    trigger.data('hoverTimeline', tl);
  });
}

function cleanupHoverButton(selector: string) {
  $(selector).each(function () {
    const trigger = $(this);
    const tl = trigger.data('hoverTimeline');

    if (tl) tl.kill();

    const labelStart = trigger.find('[data-hover-button="label-start"]');
    if (labelStart.parent('span').length) labelStart.unwrap();

    trigger.find('[data-hover-button="icon"]').removeAttr('style');
    labelStart.removeAttr('style');
    trigger.find('[data-hover-button="label-end"]').removeAttr('style');

    trigger.off('mouseenter mouseleave');
    trigger.removeData('hoverTimeline');
  });
}

let resizeTimeout: ReturnType<typeof setTimeout> | undefined;
$(window).on('resize', function () {
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(function () {
    cleanupHoverButton('[data-hover-button="trigger"]');
    initHoverButton('[data-hover-button="trigger"]');
  }, 250);
});

$(document).ready(function () {
  initHoverButton('[data-hover-button="trigger"]');
});
