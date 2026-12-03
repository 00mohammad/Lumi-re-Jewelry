export function getWrappedScrollLeft(scrollLeft, cycleWidth) {
  if (cycleWidth <= 0) return scrollLeft;
  if (scrollLeft >= cycleWidth * 2) return scrollLeft - cycleWidth;
  if (scrollLeft < cycleWidth) return scrollLeft + cycleWidth;
  return scrollLeft;
}

export function initFeaturedCarousel(root = document) {
  const list = root.querySelector(".featured-list");
  const previousButton = root.querySelector(
    '.featured-navigation button[aria-label="Previous product"]',
  );
  const nextButton = root.querySelector(
    '.featured-navigation button[aria-label="Next product"]',
  );

  if (!list || !previousButton || !nextButton) return () => {};

  const originals = [...list.querySelectorAll(".featured-item")];
  if (originals.length < 2) return () => {};

  const mobileViewport = window.matchMedia("(max-width: 768px)");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  let clones = [];
  let cycleWidth = 0;
  let isAnimating = false;
  let animationFrame = 0;

  const getStride = () => {
    const item = list.querySelector(".featured-item");
    const gap = Number.parseFloat(getComputedStyle(list).columnGap) || 0;
    return item ? item.getBoundingClientRect().width + gap : 0;
  };

  const getCycleWidth = () => getStride() * originals.length;

  // Set scrollLeft without scroll-snap fighting the jump.
  const jumpTo = (value) => {
    const previousSnap = list.style.scrollSnapType;
    list.style.scrollSnapType = "none";
    list.scrollLeft = value;
    // Restore snapping on the next frame.
    requestAnimationFrame(() => {
      list.style.scrollSnapType = previousSnap;
    });
  };

  const stopAnimation = () => {
    cancelAnimationFrame(animationFrame);
    isAnimating = false;
  };

  const clearClones = () => {
    stopAnimation();
    clones.forEach((clone) => clone.remove());
    clones = [];
    cycleWidth = 0;
  };

  const addClone = (item) => {
    const clone = item.cloneNode(true);
    clone.classList.add("featured-clone");
    clone.setAttribute("aria-hidden", "true");
    clone.inert = true;
    return clone;
  };

  const enableCarousel = () => {
    clearClones();

    if (!mobileViewport.matches) {
      list.scrollLeft = 0;
      return;
    }

    const trailingClones = originals.map(addClone);
    const leadingClones = originals.map(addClone);
    trailingClones.forEach((clone) => list.append(clone));
    leadingClones.reverse().forEach((clone) => list.prepend(clone));
    clones = [...leadingClones, ...trailingClones];

    cycleWidth = getCycleWidth();
    jumpTo(cycleWidth);
  };

  const wrapScroll = () => {
    if (!mobileViewport.matches || isAnimating || cycleWidth <= 0) return;
    const wrapped = getWrappedScrollLeft(list.scrollLeft, cycleWidth);
    if (wrapped !== list.scrollLeft) jumpTo(wrapped);
  };

  const animateBy = (direction) => {
    if (!mobileViewport.matches || isAnimating || cycleWidth <= 0) return;

    const stride = getStride();
    if (stride <= 0) return;

    // Normalize position first so the animation never runs past the clones.
    const normalized = getWrappedScrollLeft(list.scrollLeft, cycleWidth);
    if (normalized !== list.scrollLeft) jumpTo(normalized);

    const start = normalized;
    const distance = stride * direction;
    const target = start + distance;

    if (reducedMotion.matches) {
      jumpTo(getWrappedScrollLeft(target, cycleWidth));
      return;
    }

    const duration = 500;
    const snapBefore = list.style.scrollSnapType;
    list.style.scrollSnapType = "none";
    isAnimating = true;
    const startTime = performance.now();

    const animate = (currentTime) => {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      list.scrollLeft = start + distance * eased;

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
        return;
      }

      list.scrollLeft = getWrappedScrollLeft(list.scrollLeft, cycleWidth);
      list.style.scrollSnapType = snapBefore;
      isAnimating = false;
    };

    animationFrame = requestAnimationFrame(animate);
  };

  const handlePrevious = () => animateBy(-1);
  const handleNext = () => animateBy(1);

  const handleResize = () => {
    if (!mobileViewport.matches || cycleWidth <= 0) return;

    // Keep the current position relative to the cycle instead of resetting.
    const oldCycleWidth = cycleWidth;
    const relative = (list.scrollLeft - oldCycleWidth) / oldCycleWidth;
    cycleWidth = getCycleWidth();
    if (cycleWidth <= 0) return;
    jumpTo(cycleWidth + relative * cycleWidth);
  };

  previousButton.addEventListener("click", handlePrevious);
  nextButton.addEventListener("click", handleNext);
  list.addEventListener("scroll", wrapScroll, { passive: true });
  mobileViewport.addEventListener("change", enableCarousel);
  window.addEventListener("resize", handleResize);

  enableCarousel();

  return function destroy() {
    stopAnimation();
    previousButton.removeEventListener("click", handlePrevious);
    nextButton.removeEventListener("click", handleNext);
    list.removeEventListener("scroll", wrapScroll);
    mobileViewport.removeEventListener("change", enableCarousel);
    window.removeEventListener("resize", handleResize);
    clones.forEach((clone) => clone.remove());
    clones = [];
  };
}
