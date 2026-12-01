'use strict';
// SUBSTITUIR: número real com DDI+DDD, só dígitos (ex.: 5511999999999). Valor abaixo é DEMONSTRAÇÃO.
const WHATSAPP_NUMBER = '5500000000000';

document.documentElement.classList.add('js');
document.addEventListener('DOMContentLoaded', () => {
  // Links de WhatsApp (mensagem codificada; sem innerHTML)
  document.querySelectorAll('[data-wa]').forEach(a => {
    const msg = encodeURIComponent(a.dataset.msg || 'Olá!');
    a.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
  });

  // Menu mobile
  const btn = document.getElementById('menuBtn');
  const menu = document.getElementById('menu');
  const setMenu = open => {
    menu.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  };
  btn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  // Ano do rodapé
  document.getElementById('year').textContent = new Date().getFullYear();

  // Animação discreta de entrada
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: 0.15 });
    items.forEach(i => io.observe(i));
  } else items.forEach(i => i.classList.add('in'));
});
