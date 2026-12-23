// A chave: online cobre a foto de avisos e tira a cor, offline devolve a serra.
const h = document.querySelector('.chave');
if (h) { const b = h.querySelector('button'), liga = v => { h.classList.toggle('ligada', v); b.setAttribute('aria-checked', v); b.setAttribute('aria-label', v ? 'Celular ligado' : 'Celular desligado'); }; b.addEventListener('click', () => liga(!h.classList.contains('ligada'))); liga(true); }
