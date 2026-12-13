// Shared by Animation and PhoneShots: any [data-anim] block with a [data-anim-video] and a [data-anim-toggle].
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll<HTMLElement>('[data-anim]').forEach((el) => {
    if (el.dataset.animReady) return;
    el.dataset.animReady = '1';
    const video = el.querySelector<HTMLVideoElement>('[data-anim-video]');
    const toggle = el.querySelector<HTMLButtonElement>('[data-anim-toggle]');
    if (!video || !toggle) return;
    let userPaused = reduce;
    const sync = () => {
      const paused = video.paused;
      toggle.toggleAttribute('data-paused', paused);
      toggle.setAttribute('aria-label', paused ? 'Play animation' : 'Pause animation');
    };
    video.addEventListener('play', sync);
    video.addEventListener('pause', sync);
    toggle.addEventListener('click', () => {
      if (video.paused) { userPaused = false; video.play().catch(() => {}); } else { userPaused = true; video.pause(); }
    });
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !userPaused) video.play().catch(() => {});
      else if (!e.isIntersecting) video.pause();
    }, { threshold: 0.35 }).observe(video);
    sync();
  });
