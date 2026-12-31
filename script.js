const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});
document.querySelectorAll('.nav-links a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();
function showDemoMessage(form, message) {
  form.querySelector('.form-message').textContent = message;
  form.reset();
}
document.getElementById('promo-form').addEventListener('submit', event => {
  event.preventDefault();
  showDemoMessage(event.currentTarget, 'Thank you! Your promotional registration has been recorded for this demo.');
});
document.getElementById('feedback-form').addEventListener('submit', event => {
  event.preventDefault();
  showDemoMessage(event.currentTarget, 'Thank you for your feedback! This demo does not send data to a server.');
});
document.getElementById('newsletter-form').addEventListener('submit', event => {
  event.preventDefault();
  document.querySelector('.newsletter-message').textContent = 'Thank you for subscribing! (Demo only — no email is stored.)';
  event.currentTarget.reset();
});
