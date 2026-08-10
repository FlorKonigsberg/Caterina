const header = document.querySelector('.nav');
const menu = document.querySelector('.menu');
menu.addEventListener('click', () => {
  const open = header.classList.toggle('open');
  menu.setAttribute('aria-expanded', open);
});
document.querySelectorAll('nav a').forEach(link => link.addEventListener('click', () => header.classList.remove('open')));

const filterButtons = document.querySelectorAll('.filters button');
const cards = document.querySelectorAll('.card');
filterButtons.forEach(button => button.addEventListener('click', () => {
  filterButtons.forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  const selected = button.dataset.filter;
  cards.forEach(card => card.classList.toggle('hidden', selected !== 'all' && !card.classList.contains(selected)));
}));

const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (!entry.isIntersecting) return;
  entry.target.animate(
    [{opacity: 0, transform: 'translateY(22px)'}, {opacity: 1, transform: 'translateY(0)'}],
    {duration: 650, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'both'}
  );
  observer.unobserve(entry.target);
}), {threshold: .12});
document.querySelectorAll('section, .card').forEach(element => observer.observe(element));

const staggerGroups = document.querySelectorAll('.process-grid, .deliverables-grid, .faq');
staggerGroups.forEach(group => {
  const items = group.matches('.faq') ? group.querySelectorAll('details') : group.children;
  const staggerObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const index = [...items].indexOf(entry.target);
    entry.target.animate(
      [{opacity: 0, transform: 'translateY(18px)'}, {opacity: 1, transform: 'translateY(0)'}],
      {duration: 550, delay: (index % 3) * 90, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'both'}
    );
    staggerObserver.unobserve(entry.target);
  }), {threshold: .2});
  [...items].forEach(item => staggerObserver.observe(item));
});

const videos = document.querySelectorAll('.card video');
videos.forEach(video => {
  video.setAttribute('title', 'Tocá para ampliar');
  video.addEventListener('dblclick', () => {
    if (video.requestFullscreen) video.requestFullscreen();
  });
  video.addEventListener('play', () => video.closest('.video-wrap').classList.add('playing'));
  video.addEventListener('pause', () => video.closest('.video-wrap').classList.remove('playing'));
});

document.querySelectorAll('.play-btn').forEach(button => button.addEventListener('click', () => {
  const wrap = button.closest('.video-wrap');
  const video = wrap.querySelector('video');
  const source = video.querySelector('source');
  if (source.dataset.src) {
    source.src = source.dataset.src;
    delete source.dataset.src;
    video.load();
  }
  video.play();
}));
