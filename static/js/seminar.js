// 성경강연회: 목록의 날을 누르면 유튜브로 가지 않고 화면 위 영상이 그 날로 바뀐다.
document.addEventListener('click', function (e) {
  var link = e.target.closest('a[data-video]');
  var player = document.getElementById('seminar-player');
  if (!link || !player) return;
  e.preventDefault();

  player.src = 'https://www.youtube-nocookie.com/embed/' + link.dataset.video + '?rel=0&autoplay=1';
  player.title = link.dataset.title + ' 영상';
  document.getElementById('player-title').textContent = link.dataset.title;
  document.getElementById('player-meta').textContent = link.dataset.meta;

  document.querySelectorAll('ol a[data-video]').forEach(function (row) {
    var on = row.dataset.video === link.dataset.video && row.dataset.title === link.dataset.title;
    if (on) row.setAttribute('aria-current', 'true'); else row.removeAttribute('aria-current');
    var end = row.querySelector('.row-end');
    if (end) end.textContent = on ? '재생 중' : '영상 보기';
  });

  var box = player.getBoundingClientRect();
  if (box.top < 0 || box.bottom > window.innerHeight) {
    player.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
});
