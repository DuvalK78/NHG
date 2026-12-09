import './style.css';
import { divisions, matches, articles } from './data.js';

const divisionGrid = document.querySelector('#division-grid');
divisionGrid.innerHTML = divisions.map(item => `
  <article class="division-card">
    <img src="${item.image}" alt="Ambiance gaming — ${item.game}" loading="lazy">
    <div class="card-shade"></div><span class="division-number">${item.number} / 04</span>
    <div class="division-info"><span>${item.category}</span><h3>${item.game}</h3><p>${item.description}</p><a href="#contact" aria-label="En savoir plus sur ${item.game}">EXPLORE DIVISION <b>↗</b></a></div>
    <span class="division-short">${item.short}</span>
  </article>`).join('');

const matchList = document.querySelector('#match-list');
matchList.innerHTML = matches.map((match, index) => `
  <article class="match-row"><div class="match-game"><span class="match-index">0${index + 1}</span><div><strong>${match.game}</strong><small>${match.event}</small></div></div><div class="match-contest"><strong>NHG</strong><span class="match-score">${match.score}</span><strong>${match.opponent}</strong></div><div class="match-meta"><span>${match.date}</span><small>${match.note}</small></div><span class="match-status">${match.status}</span></article>`).join('');

const newsGrid = document.querySelector('#news-grid');
newsGrid.innerHTML = articles.map(article => `
  <article class="news-card"><div class="news-image"><img src="${article.image}" alt="Illustration — ${article.title}" loading="lazy"><span>${article.number}</span></div><div class="news-meta"><span>${article.category}</span><span>${article.date}</span></div><h3>${article.title}</h3><p>${article.excerpt}</p><a href="#contact" class="news-read">READ MORE <b>↗</b></a></article>`).join('');

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.desktop-nav');
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('nav-open', open);
  document.body.classList.toggle('menu-open', open);
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('nav-open'); menuButton.setAttribute('aria-expanded', 'false'); document.body.classList.remove('menu-open');
}));

const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav-link');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
  });
}, { rootMargin: '-35% 0px -55% 0px' });
sections.forEach(section => observer.observe(section));

const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) { entry.target.classList.add('is-visible'); revealObserver.unobserve(entry.target); }
}), { threshold: 0.12 });
document.querySelectorAll('.division-card, .news-card, .section-heading, .match-row, .manifesto-content, .partner-placeholder').forEach(el => {
  el.classList.add('reveal'); revealObserver.observe(el);
});
