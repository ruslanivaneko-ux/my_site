// Замените на свой адрес
const EMAIL = 'info@example.com';
const burger = document.querySelector('.burger'), nav = document.querySelector('.nav');
const toggle = open => { nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
burger.addEventListener('click', () => toggle(!nav.classList.contains('open')));
nav.addEventListener('click', () => toggle(false));
document.getElementById('form').addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(e.target);
  location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Сообщение от ' + d.get('name'))}&body=${encodeURIComponent(d.get('text'))}`;
});
