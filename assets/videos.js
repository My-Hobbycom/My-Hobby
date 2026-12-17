'use strict';
function courseVideoSection(course) {
  const item = courseVideos[course];
  const author = external.authors[course];
  return `<section id="video-lessons" class="section card video-section" aria-labelledby="video-heading">
    <div class="video-heading"><div><h2 id="video-heading">Video lessons</h2><p>Watch the lessons by ${esc(author)}.</p></div></div>
    <div class="video-grid">
      <article class="video-card">
        <div class="video-media">
          <video class="video-preview" muted loop playsinline preload="none" poster="${esc(item.poster)}" data-src="${esc(item.file)}" aria-hidden="true" tabindex="-1" disablepictureinpicture></video>
          <button type="button" class="video-open" data-open-course-video="${course}" aria-label="Play ${esc(item.title)} with sound"><span class="video-play-symbol" aria-hidden="true">▶</span><span class="video-open-label">Watch with sound</span></button>
          <span class="video-duration" aria-label="Duration ${esc(item.duration)}">${esc(item.duration)}</span>
        </div>
        <div class="video-card-body">
          <h3>${esc(item.title)}</h3>
          <div class="video-actions">
            <button type="button" class="video-watch" data-open-course-video="${course}">Watch lesson</button>
            <button type="button" class="secondary video-preview-toggle" data-toggle-preview aria-label="Play silent preview" aria-pressed="false">Play preview</button>
          </div>
        </div>
      </article>
      <article class="video-card youtube-card">
        <a class="youtube-media" href="${esc(safe(item.youtube))}" target="_blank" rel="noopener noreferrer" aria-label="Open additional ${course} video on YouTube (new tab)">
          <span class="youtube-play-symbol" aria-hidden="true"><svg viewBox="0 0 80 56" width="76" height="54" focusable="false"><rect width="80" height="56" rx="15" fill="#e52334"/><path d="M33 15L54 28 33 41Z" fill="white"/></svg></span>
          <strong>YouTube</strong>
          <span>Additional video lesson</span>
        </a>
        <div class="video-card-body">
          <h3>Watch and learn more</h3>
          <a class="button secondary youtube-link" href="${esc(safe(item.youtube))}" target="_blank" rel="noopener noreferrer">Open on YouTube ↗</a>
          <small>Opens in a new tab.</small>
        </div>
      </article>
    </div>
  </section>`;
}

let courseVideoObserver;
let observedPreviews = [];
let courseVideoDialog;
let activeLessonVideo;
let videoReturnFocus;
const reducedPreviewMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
function previewButtonState(video) {
  const button = video.closest('.video-card')?.querySelector('[data-toggle-preview]');
  if (!button) return;
  const playing = !video.paused;
  button.textContent = playing ? 'Pause preview' : 'Play preview';
  button.setAttribute('aria-label', playing ? 'Pause silent preview' : 'Play silent preview');
  button.setAttribute('aria-pressed', String(playing));
}
function ensurePreviewSource(video) {
  // Assign only when needed, not on every route or offscreen panel.
  if (!video.hasAttribute('src')) {
    video.src = video.dataset.src;
    video.muted = true;
  }
}
function playCoursePreview(video) {
  if (document.hidden || courseVideoDialog?.open || !video.isConnected) return;
  ensurePreviewSource(video);
  video.muted = true;
  video.play().catch(() => previewButtonState(video));
}
function stopCoursePreviews() {
  courseVideoObserver?.disconnect();
  for (const video of observedPreviews) {
    video.pause();
    video.dataset.inView = 'false';
    previewButtonState(video);
  }
  observedPreviews = [];
}
function refreshCourseVideos() {
  stopCoursePreviews();
  if (document.hidden || courseVideoDialog?.open) return;
  observedPreviews = [...document.querySelectorAll('main .video-preview')].filter(v => !v.closest('[hidden]'));
  if (!('IntersectionObserver' in window)) return; // the manual Play preview button still works
  courseVideoObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const video = entry.target;
      const inView = entry.isIntersecting && entry.intersectionRatio >= .35;
      video.dataset.inView = String(inView);
      const manual = video.dataset.previewMode;
      const auto = !reducedPreviewMotion.matches && !navigator.connection?.saveData;
      if (inView && (manual === 'play' || (manual !== 'pause' && auto))) playCoursePreview(video);
      else video.pause();
    }
  }, {threshold: [0, .35]});
  for (const video of observedPreviews) courseVideoObserver.observe(video);
}
function initCourseVideoDialog() {
  if (courseVideoDialog) return courseVideoDialog;
  const dialog = document.createElement('dialog');
  dialog.className = 'video-dialog';
  dialog.setAttribute('aria-labelledby', 'course-video-title');
  dialog.innerHTML = `<div class="video-dialog-head"><div><h2 id="course-video-title"></h2><p id="course-video-author"></p></div><button type="button" class="secondary video-dialog-close" data-close-course-video aria-label="Close video" autofocus>✕</button></div>
      <div class="video-dialog-screen"><video controls playsinline preload="metadata" aria-label="Video lesson"></video></div>
      <div class="video-dialog-foot"><p role="status" data-video-status></p><button type="button" class="secondary" data-video-fullscreen>Full screen ⛶</button></div>`;
  document.body.append(dialog);
  courseVideoDialog = dialog;
  activeLessonVideo = dialog.querySelector('video');
  const status = dialog.querySelector('[data-video-status]');
  activeLessonVideo.addEventListener('error', () => {if (dialog.open) status.textContent = 'The video could not load. Try again or open the file directly.';});
  dialog.addEventListener('click', e => {if (e.target === dialog) dialog.close();});
  dialog.addEventListener('close', () => {
    activeLessonVideo.pause();
    activeLessonVideo.removeAttribute('src');
    activeLessonVideo.load();
    const focus = videoReturnFocus;
    videoReturnFocus = null;
    if (focus?.isConnected && !focus.closest('[hidden]')) focus.focus({preventScroll:true});
    refreshCourseVideos();
  });
  return dialog;
}
function openCourseVideo(course, trigger) {
  const item = courseVideos[course];
  if (!item) return;
  if (!('HTMLDialogElement' in window)) {
    window.open(item.file, '_blank', 'noopener,noreferrer');
    return;
  }
  const dialog = initCourseVideoDialog();
  stopCoursePreviews();
  videoReturnFocus = trigger;
  dialog.querySelector('#course-video-title').textContent = item.title;
  dialog.querySelector('#course-video-author').textContent = external.authors[course];
  dialog.querySelector('[data-video-status]').textContent = '';
  activeLessonVideo.src = item.file;
  activeLessonVideo.poster = item.poster;
  activeLessonVideo.muted = false;
  activeLessonVideo.volume = 1;
  if (!dialog.open) dialog.showModal();
  activeLessonVideo.play().catch(() => {
    if (dialog.open) dialog.querySelector('[data-video-status]').textContent = 'Press Play to start the video.';
  });
}
function closeCourseVideo() {
  if (courseVideoDialog?.open) {
    activeLessonVideo.pause();
    courseVideoDialog.close();
  }
}
document.addEventListener('click', e => {
  const opener = e.target.closest('[data-open-course-video]');
  if (opener) {openCourseVideo(opener.dataset.openCourseVideo, opener);return;}
  const toggle = e.target.closest('[data-toggle-preview]');
  if (toggle) {
    const video = toggle.closest('.video-card').querySelector('video');
    if (video.paused) {
      video.dataset.previewMode = 'play';
      playCoursePreview(video);
    } else {
      video.dataset.previewMode = 'pause';
      video.pause();
    }
    previewButtonState(video);
    return;
  }
  if (e.target.closest('[data-close-course-video]')) {closeCourseVideo(); return;}
  if (e.target.closest('[data-video-fullscreen]')) {
    if (!activeLessonVideo) return;
    if (activeLessonVideo.requestFullscreen) {
      activeLessonVideo.requestFullscreen().catch(() => {
        if (activeLessonVideo.webkitEnterFullscreen) activeLessonVideo.webkitEnterFullscreen();
      });
    } else if (activeLessonVideo.webkitEnterFullscreen) activeLessonVideo.webkitEnterFullscreen();
    else courseVideoDialog.querySelector('[data-video-status]').textContent = 'Use the full-screen control in the player, if available.';
  }
});
for (const event of ['play', 'pause', 'ended']) {
  document.addEventListener(event, e => {if (e.target.matches?.('.video-preview')) previewButtonState(e.target);}, true);
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) activeLessonVideo?.pause();
  refreshCourseVideos();
});
reducedPreviewMotion.addEventListener?.('change', refreshCourseVideos);
