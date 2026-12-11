'use strict';

document.addEventListener('click', (event) => {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
      event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = event.target.closest('a[data-video-src]');
  if (!link) return;

  event.preventDefault();
  const player = document.createElement('video');
  player.className = 'video-player';
  player.controls = true;
  player.playsInline = true;
  player.preload = 'none';
  player.tabIndex = 0;
  player.style.aspectRatio = link.style.aspectRatio;
  player.poster = link.dataset.poster;
  player.setAttribute('aria-label', link.dataset.videoTitle);
  player.addEventListener('error', () => {
    link.removeAttribute('data-video-src');
    link.querySelector('.video-label').textContent = 'Open video file';
    link.setAttribute('aria-label', 'Open video file: ' + link.dataset.videoTitle);
    player.replaceWith(link);
    link.focus({ preventScroll: true });
  }, { once: true });

  link.replaceWith(player);
  player.src = link.dataset.videoSrc;
  player.focus({ preventScroll: true });
  const playback = player.play();
  if (playback) playback.catch(() => {});
});
