export function getWrappedScrollLeft(scrollLeft, cycleWidth) {
  if (cycleWidth <= 0) return scrollLeft;
  if (scrollLeft >= cycleWidth * 2) return scrollLeft - cycleWidth;
  if (scrollLeft <= 0) return scrollLeft + cycleWidth;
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

  if (!list || !previousButton || !nextButton) return;

  const originals = [...list.querySelectorAll(".featured-item")];
  if (originals.length < 2) return;

  const mobileViewport = window.matchMedia("(max-width: 768px)");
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

  const clearClones = () => {
    clones.forEach((clone) => clone.remove());
    clones = [];
    cycleWidth = 0;
    cancelAnimationFrame(animationFrame);
    isAnimating = false;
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
    list.scrollLeft = cycleWidth;
  };

  const wrapScroll = () => {
    if (!mobileViewport.matches || isAnimating || cycleWidth <= 0) return;
    const wrapped = getWrappedScrollLeft(list.scrollLeft, cycleWidth);
    if (wrapped !== list.scrollLeft) list.scrollLeft = wrapped;
  };

  const animateBy = (direction) => {
    if (!mobileViewport.matches || isAnimating) return;

    const distance = getStride() * direction;
    if (distance <= 0) return;

    const start = list.scrollLeft;
    const target = start + distance;
    const duration = window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches
      ? 0
      : 500;

    if (duration === 0) {
      list.scrollLeft = getWrappedScrollLeft(target, cycleWidth);
      return;
    }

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
      isAnimating = false;
    };

    animationFrame = requestAnimationFrame(animate);
  };

  previousButton.addEventListener("click", () => animateBy(-1));
  nextButton.addEventListener("click", () => animateBy(1));
  list.addEventListener("scroll", wrapScroll, { passive: true });
  mobileViewport.addEventListener("change", enableCarousel);
  window.addEventListener("resize", () => {
    if (mobileViewport.matches) {
      cycleWidth = getCycleWidth();
      list.scrollLeft = cycleWidth;
    }
  });

  enableCarousel();
}
