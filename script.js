const grid = document.getElementById('grid');
const filtersEl = document.getElementById('filters');
const lb = document.getElementById('lightbox');
const lbImg = document.getElementById('lb-img');
const lbCap = document.getElementById('lb-cap');

document.getElementById('year').textContent = new Date().getFullYear();

function render(series) {
  grid.innerHTML = '';
  WORKS.forEach((w, i) => {
    if (series !== 'Todas' && w.series !== series) return;
    const card = document.createElement('button');
    card.className = 'card';
    const nombre = w.title || 'Collage ' + (i + 1);
    card.setAttribute('aria-label', 'Ver ' + nombre);
    const pie = w.title
      ? `<div class="meta"><div><strong>${w.title}</strong><span class="detail">${[w.medium, w.size].filter(Boolean).join(' · ')}</span></div><span class="fig">${w.year || ''}</span></div>`
      : '';
    card.innerHTML = `<div class="sheet"><img src="${w.image}" alt="${nombre}" loading="lazy"></div>${pie}`;
    card.addEventListener('click', () => open(w, nombre));
    grid.appendChild(card);
  });
}

const esVideo = src => src.endsWith('.mp4');

function open(w, nombre) {
  lbImg.innerHTML = esVideo(w.image)
    ? `<video src="${w.image}" aria-label="${nombre}" autoplay loop muted playsinline controls></video>`
    : `<img src="${w.image}" alt="${nombre}">`;
  const detalle = [w.title, w.year, w.medium, w.size].filter(Boolean).join(' · ');
  lbCap.textContent = detalle;
  lbCap.hidden = !detalle;
  lb.hidden = false;
  document.body.style.overflow = 'hidden';
}
function close() { lb.hidden = true; lbImg.innerHTML = ''; document.body.style.overflow = ''; }
document.getElementById('close').onclick = close;
lb.addEventListener('click', e => { if (e.target === lb) close(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

// Los filtros solo aparecen si hay más de una serie
const series = [...new Set(WORKS.map(w => w.series))];
if (series.length > 1) {
  ['Todas', ...series].forEach((s, i) => {
    const b = document.createElement('button');
    b.textContent = s;
    if (i === 0) b.classList.add('on');
    b.onclick = () => {
      filtersEl.querySelectorAll('button').forEach(x => x.classList.remove('on'));
      b.classList.add('on');
      render(s);
    };
    filtersEl.appendChild(b);
  });
} else {
  filtersEl.hidden = true;
}
render('Todas');

// Fotos y videos de talleres (si no hay ninguno, no se muestra la cuadrícula)
const photos = document.getElementById('photos');
TALLERES.forEach((src, i) => {
  const b = document.createElement('button');
  const nombre = (esVideo(src) ? 'Video' : 'Foto') + ' de taller ' + (i + 1);
  b.className = 'photo';
  b.setAttribute('aria-label', 'Ver ' + nombre.toLowerCase());
  b.innerHTML = esVideo(src)
    ? `<video src="${src}" autoplay loop muted playsinline></video>`
    : `<img src="${src}" alt="${nombre}" loading="lazy">`;
  b.addEventListener('click', () => open({ image: src }, nombre));
  photos.appendChild(b);
});
