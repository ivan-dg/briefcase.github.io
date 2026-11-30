import { homePath, type Locale } from '../i18n/config';
import { canonicalLegacySlug } from '../utils/legacy';

type Cleanup = () => void;

let controller: AbortController | undefined;
let observer: IntersectionObserver | undefined;
let cleanups: Cleanup[] = [];

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function initReveals(signal: AbortSignal): void {
  document.documentElement.classList.add('motion-ready');
  const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));

  if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
    elements.forEach((element) => element.classList.add('is-visible'));
    return;
  }

  observer?.disconnect();
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer?.unobserve(entry.target);
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -6% 0px' },
  );

  elements.forEach((element) => observer?.observe(element));
  signal.addEventListener('abort', () => observer?.disconnect(), { once: true });
}

function initHeader(signal: AbortSignal): void {
  const header = document.querySelector<HTMLElement>('[data-header]');
  if (!header) return;

  const update = () => header.classList.toggle('is-scrolled', window.scrollY > 20);
  update();
  window.addEventListener('scroll', update, { passive: true, signal });
}

function initHeroPointer(signal: AbortSignal): void {
  if (prefersReducedMotion() || !window.matchMedia('(pointer: fine)').matches) return;

  const stage = document.querySelector<HTMLElement>('[data-hero-stage]');
  if (!stage) return;

  let frame = 0;
  let x = 0;
  let y = 0;

  const apply = () => {
    frame = 0;
    stage.style.setProperty('--mx', x.toFixed(3));
    stage.style.setProperty('--my', y.toFixed(3));
  };

  stage.addEventListener(
    'pointermove',
    (event) => {
      const rect = stage.getBoundingClientRect();
      x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      y = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      if (!frame) frame = requestAnimationFrame(apply);
    },
    { signal, passive: true },
  );

  stage.addEventListener(
    'pointerleave',
    () => {
      x = 0;
      y = 0;
      if (!frame) frame = requestAnimationFrame(apply);
    },
    { signal },
  );

  cleanups.push(() => {
    if (frame) cancelAnimationFrame(frame);
  });
}

function initCoverParallax(signal: AbortSignal): void {
  if (prefersReducedMotion()) return;

  const cover = document.querySelector<HTMLElement>('[data-cover-parallax]');
  if (!cover) return;

  let frame = 0;

  const update = () => {
    frame = 0;
    const rect = cover.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > window.innerHeight) return;
    const progress = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight;
    cover.style.setProperty('--cover-y', `${Math.max(-18, Math.min(18, progress * 26))}px`);
  };

  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };

  window.addEventListener('scroll', schedule, { passive: true, signal });
  window.addEventListener('resize', schedule, { signal });
  cleanups.push(() => {
    if (frame) cancelAnimationFrame(frame);
  });
  schedule();
}

function initGallery(root: HTMLElement, signal: AbortSignal): void {
  const scroller = root.querySelector<HTMLElement>('[data-gallery-scroller]');
  if (!scroller) return;

  const slides = Array.from(scroller.querySelectorAll<HTMLElement>('[data-gallery-slide]'));
  if (!slides.length) return;

  const current = root.querySelector<HTMLElement>('[data-gallery-current]');
  const previous = root.querySelector<HTMLButtonElement>('[data-gallery-prev]');
  const next = root.querySelector<HTMLButtonElement>('[data-gallery-next]');
  const dialog = root.querySelector<HTMLDialogElement>('[data-lightbox]');
  const dialogImage = root.querySelector<HTMLImageElement>('[data-lightbox-image]');
  const dialogCaption = root.querySelector<HTMLElement>('[data-lightbox-caption]');
  const close = root.querySelector<HTMLButtonElement>('[data-lightbox-close]');
  let activeIndex = 0;
  let frame = 0;

  const startEdge = () => parseFloat(getComputedStyle(scroller).paddingLeft) || 0;

  const scrollToSlide = (index: number) => {
    const wrapped = (index + slides.length) % slides.length;
    const target = slides[wrapped];
    scroller.scrollTo({
      left: target.offsetLeft - startEdge(),
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  };

  const updateCurrent = () => {
    frame = 0;
    const center = scroller.scrollLeft + startEdge() + scroller.clientWidth / 2;
    let closest = 0;
    let distance = Number.POSITIVE_INFINITY;

    slides.forEach((slide, index) => {
      const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
      const candidate = Math.abs(slideCenter - center);
      if (candidate < distance) {
        distance = candidate;
        closest = index;
      }
    });

    activeIndex = closest;
    if (current) current.textContent = String(closest + 1).padStart(2, '0');
  };

  const scheduleUpdate = () => {
    if (!frame) frame = requestAnimationFrame(updateCurrent);
  };

  previous?.addEventListener('click', () => scrollToSlide(activeIndex - 1), { signal });
  next?.addEventListener('click', () => scrollToSlide(activeIndex + 1), { signal });
  scroller.addEventListener('scroll', scheduleUpdate, { passive: true, signal });
  window.addEventListener('resize', scheduleUpdate, { signal });

  slides.forEach((slide, index) => {
    slide.addEventListener(
      'click',
      () => {
        if (!dialog || !dialogImage) return;
        const image = slide.querySelector('img');
        if (!image) return;
        dialogImage.src = image.currentSrc || image.src;
        dialogImage.alt = image.alt;
        if (dialogCaption) dialogCaption.textContent = `${String(index + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
        dialog.showModal();
      },
      { signal },
    );
  });

  close?.addEventListener('click', () => dialog?.close(), { signal });
  dialog?.addEventListener(
    'click',
    (event) => {
      if (event.target === dialog) dialog.close();
    },
    { signal },
  );

  cleanups.push(() => {
    if (frame) cancelAnimationFrame(frame);
  });
  scheduleUpdate();
}

function redirectLegacyHash(): void {
  const hash = window.location.hash;
  if (!hash.startsWith('#/project/')) return;

  const rawSlug = hash.slice('#/project/'.length).split('?')[0];
  const slug = canonicalLegacySlug(rawSlug);
  if (!slug) return;

  const locale = (document.documentElement.lang === 'en' ? 'en' : 'es') as Locale;
  window.location.replace(`${homePath(locale)}project/${slug}/`);
}

function init(): void {
  controller?.abort();
  cleanups.forEach((cleanup) => cleanup());
  cleanups = [];
  controller = new AbortController();
  const { signal } = controller;

  redirectLegacyHash();
  initReveals(signal);
  initHeader(signal);
  initHeroPointer(signal);
  initCoverParallax(signal);
  document.querySelectorAll<HTMLElement>('[data-gallery]').forEach((gallery) => initGallery(gallery, signal));
}

document.addEventListener('astro:before-swap', () => {
  controller?.abort();
  cleanups.forEach((cleanup) => cleanup());
  cleanups = [];
  document.documentElement.classList.remove('motion-ready');
});

document.addEventListener('astro:page-load', init);
