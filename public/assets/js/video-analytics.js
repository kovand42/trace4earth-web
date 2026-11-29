// Simple Analytics Video Tracking Integration
(function () {
  // Utility: safe emit
  function emit(eventName, meta) {
    if (!window.sa_event) return;
    // Keep event names simple (letters, numbers, underscores). SA enforces this.  [oai_citation:0‡docs.json](file-service://file-TpFsk9sBa9EdvFUGd9zYW7)
    sa_event(eventName, meta || {});
  }

  // Attach tracking to all <video> elements on the page
  function trackAllVideos() {
    var videos = document.querySelectorAll('video');
    for (var i = 0; i < videos.length; i++) attachVideoTracking(videos[i]);
  }

  function attachVideoTracking(video) {
    if (video.__saTracked) return; // avoid double binding
    video.__saTracked = true;

    var fired = { start: false, q25: false, q50: false, q75: false, complete: false };

    function meta() {
      // Simple Analytics metadata supports flat key/values: text/number/boolean/date.  [oai_citation:1‡docs.json](file-service://file-TpFsk9sBa9EdvFUGd9zYW7)
      return {
        video_title: video.getAttribute('title') || video.getAttribute('aria-label') || document.title,
        video_src: video.currentSrc || video.src || '',
        duration_s: isFinite(video.duration) ? Math.round(video.duration) : null,
        current_time_s: isFinite(video.currentTime) ? Math.round(video.currentTime) : null,
        muted: !!video.muted,
        autoplay: !!video.autoplay,
        inline: !!video.playsInline,
        player: 'html5'
      };
    }

    video.addEventListener('play', function () {
      if (!fired.start) {
        fired.start = true;
        emit('video_start', meta());
      }
    });

    video.addEventListener('timeupdate', function () {
      if (!isFinite(video.duration) || video.duration === 0) return;
      var pct = (video.currentTime / video.duration) * 100;

      if (!fired.q25 && pct >= 25) { fired.q25 = true; emit('video_progress_25', meta()); }
      if (!fired.q50 && pct >= 50) { fired.q50 = true; emit('video_progress_50', meta()); }
      if (!fired.q75 && pct >= 75) { fired.q75 = true; emit('video_progress_75', meta()); }
    });

    // Fire 100% on ended; also guard for near-end if the browser doesn’t emit 'ended'
    function maybeComplete() {
      if (fired.complete) return;
      var nearEnd = isFinite(video.duration) && (video.duration - video.currentTime) <= 1.0;
      if (video.ended || nearEnd) {
        fired.complete = true;
        emit('video_complete', meta());
      }
    }

    video.addEventListener('ended', maybeComplete);
    video.addEventListener('pause', maybeComplete);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', trackAllVideos);
  } else {
    trackAllVideos();
  }

  // If videos are injected later (SPAs), observe the DOM and attach automatically
  var obs = new MutationObserver(function (muts) {
    for (var i = 0; i < muts.length; i++) {
      var nodes = muts[i].addedNodes || [];
      for (var j = 0; j < nodes.length; j++) {
        var n = nodes[j];
        if (n.nodeType === 1) {
          if (n.tagName === 'VIDEO') attachVideoTracking(n);
          var nested = n.querySelectorAll && n.querySelectorAll('video');
          if (nested && nested.length) {
            for (var k = 0; k < nested.length; k++) attachVideoTracking(nested[k]);
          }
        }
      }
    }
  });
  obs.observe(document.documentElement, { childList: true, subtree: true });
})();
