const langToggle = document.getElementById('langToggle');
const textElements = document.querySelectorAll('[data-en][data-hi]');
const tagButtons = document.querySelectorAll('.tag-button');
const themeCards = document.querySelectorAll('.theme-card');
let currentLang = 'en';

function switchLanguage(lang) {
  textElements.forEach((element) => {
    const text = element.getAttribute(`data-${lang}`);
    if (text) element.textContent = text;
  });

  langToggle.textContent = lang === 'en' ? 'Hindi' : 'English';
  document.documentElement.lang = lang === 'en' ? 'en' : 'hi';
  currentLang = lang;
}

function setActiveFilter(filter) {
  tagButtons.forEach((button) => {
    const isActive = button.dataset.filter === filter;
    button.classList.toggle('active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });

  themeCards.forEach((card) => {
    const tags = card.dataset.tags.split(' ');
    card.classList.toggle('is-hidden', filter !== 'all' && !tags.includes(filter));
  });
}

function updateCardTilt(event) {
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  const rotateY = ((x / rect.width) - 0.5) * 12;
  const rotateX = ((y / rect.height) - 0.5) * -12;

  card.style.setProperty('--rx', `${rotateX.toFixed(2)}deg`);
  card.style.setProperty('--ry', `${rotateY.toFixed(2)}deg`);
}

function resetCardTilt(event) {
  const card = event.currentTarget;
  card.style.setProperty('--rx', '0deg');
  card.style.setProperty('--ry', '0deg');
}

langToggle.addEventListener('click', () => {
  const nextLang = currentLang === 'en' ? 'hi' : 'en';
  switchLanguage(nextLang);
});

tagButtons.forEach((button) => {
  button.setAttribute('aria-pressed', String(button.classList.contains('active')));
  button.addEventListener('click', () => setActiveFilter(button.dataset.filter));
});

themeCards.forEach((card) => {
  card.addEventListener('pointermove', updateCardTilt);
  card.addEventListener('pointerleave', resetCardTilt);
});

switchLanguage('en');
