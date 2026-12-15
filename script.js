const grid = document.getElementById('grid');
const filtersEl = document.getElementById('filters');
const lb = document.getElementById('lightbox');
const lbImg = document.getElementById('lb-img');
const lbCap = document.getElementById('lb-cap');

document.getElementById('year').textContent = new Date().getFullYear();

// Pieza de ejemplo: recortes de colores generados (se usa si no hay imagen)
function placeholder(w, i) {
  const [a, b, c] = w.colors;
  const r = (n) => ((i * 37 + n * 53) % 60) - 30;
  return `<svg viewBox="0 0 100 ${100 * w.ratio}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${w.title}">
    <rect width="100" height="${100 * w.ratio}" fill="${c}"/>
    <polygon points="0,0 70,${8 + i} 55,${60 * w.ratio} 0,${50 * w.ratio}" fill="${a}"/>
    <polygon points="100,${100 * w.ratio} 30,${100 * w.ratio} 45,${45 * w.ratio} 100,${55 * w.ratio}" fill="${b}"/>
    <circle cx="${55 + r(1) / 2}" cy="${30 * w.ratio + 10}" r="${14 + (i % 3) * 3}" fill="${c}" opacity=".9"/>
    <rect x="${20 + r(2) / 3}" y="${60 * w.ratio}" width="28" height="18" fill="${b}" transform="rotate(${r(3) / 2} 40 ${65 * w.ratio})"/>
  </svg>`;
}

function media(w, i) {
  return w.image
    ? `<img src="${w.image}" alt="${w.title}" loading="lazy">`
    : placeholder(w, i);
}

function render(series) {
  grid.innerHTML = '';
  WORKS.forEach((w, i) => {
    if (series !== 'Todas' && w.series !== series) return;
    const card = document.createElement('button');
    card.className = 'card';
    card.style.setProperty('--rot', ((i * 7) % 5 - 2) * 0.8 + 'deg');
    card.innerHTML = `<div class="media">${media(w, i)}</div>
      <div class="meta"><strong>${w.title}</strong><span>${w.year}</span></div>`;
    card.addEventListener('click', () => open(w, i));
    grid.appendChild(card);
  });
}

function open(w, i) {
  lbImg.innerHTML = media(w, i);
  lbCap.innerHTML = `<strong>${w.title}</strong> · ${w.year}<br>${w.medium} · ${w.size}`;
  lb.hidden = false;
  document.body.style.overflow = 'hidden';
}
function close() { lb.hidden = true; document.body.style.overflow = ''; }
document.getElementById('close').onclick = close;
lb.addEventListener('click', e => { if (e.target === lb) close(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

const series = ['Todas', ...new Set(WORKS.map(w => w.series))];
series.forEach((s, i) => {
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
render('Todas');
