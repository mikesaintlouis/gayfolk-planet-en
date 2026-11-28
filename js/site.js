// Click-to-load embeds: nothing from YouTube or Spotify loads until the visitor asks for it.
document.querySelectorAll('[data-yt]').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var id = btn.getAttribute('data-yt');
    var title = btn.getAttribute('data-title') || 'Video';
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0';
    f.title = title;
    f.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture';
    f.allowFullscreen = true;
    btn.parentNode.replaceChild(f, btn);
    f.focus();
  });
});
document.querySelectorAll('[data-spotify]').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var f = document.createElement('iframe');
    f.src = 'https://open.spotify.com/embed/artist/' + btn.getAttribute('data-spotify') + '?utm_source=generator&theme=0';
    f.title = btn.getAttribute('data-title') || 'Spotify';
    f.allow = 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';
    f.loading = 'lazy';
    btn.parentNode.replaceChild(f, btn);
  });
});
