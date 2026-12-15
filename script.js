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
        card.setAttribute('aria-label', 'Ver ' + w.title);
    card.innerHTML = `<div class="sheet"><img src="${w.image}" alt="${w.title}" loading="lazy"></div>
      <div class="meta"><div><strong>${w.title}</strong><span class="detail">${[w.medium, w.size].filter(Boolean).join(" · ")}</span></div><span class="fig">Fig. ${String(i + 1).padStart(2, "0")} · ${w.year}</span></div>`;
    card.addEventListener('click', () => open(w));
    grid.appendChild(card);
  });
}

function open(w) {
  lbImg.innerHTML = `<img src="${w.image}" alt="${w.title}">`;
  const detalle = [w.medium, w.size].filter(Boolean).join(' · ');
  lbCap.innerHTML = `<strong>${w.title}</strong> · ${w.year}${detalle ? '<br>' + detalle : ''}`;
  lb.hidden = false;
  document.body.style.overflow = 'hidden';
}
function close() { lb.hidden = true; document.body.style.overflow = ''; }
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
