const $ = id => document.getElementById(id);
function el(tag, text, cls) {
  const e = document.createElement(tag);
  if (text) e.textContent = text;
  if (cls) e.className = cls;
  return e;
}
let kategoria = 'Wszystkie';

$('logo').textContent = STRONA.nazwa;
$('haslo').textContent = STRONA.haslo;
$('opis').textContent = STRONA.opis;
document.querySelector('footer').textContent = `© ${new Date().getFullYear()} ${STRONA.nazwa}`;
if (STRONA.discord) { $('discord').href = STRONA.discord; $('discord').hidden = false; }

function karta(m) {
  const a = el('article', '', m.polecany ? 'polecany' : '');
  const img = el(m.obrazek ? 'img' : 'div', m.obrazek ? '' : m.nazwa[0], 'obraz');
  if (m.obrazek) { img.src = m.obrazek; img.alt = m.nazwa; }
  const t = el('div', '', 'tresc');
  t.append(el('h2', m.nazwa),
    el('p', [m.kategoria, 'wersja ' + m.wersja, m.rozmiar].filter(Boolean).join(', '), 'info'),
    el('p', m.opis));
  if (m.instrukcja) {
    const d = el('details');
    d.append(el('summary', 'Jak zainstalować'), el('p', m.instrukcja));
    t.append(d);
  }
  const b = el(m.link ? 'a' : 'span', m.link ? 'Pobierz' : 'Wkrótce', 'pobierz');
  if (m.link) b.href = m.link;
  t.append(b);
  a.append(img, t);
  return a;
}

function pokaz() {
  const q = $('szukaj').value.toLowerCase();
  const wyniki = MODY.filter(m =>
    (kategoria === 'Wszystkie' || m.kategoria === kategoria) &&
    (m.nazwa + ' ' + m.opis).toLowerCase().includes(q));
  $('lista').replaceChildren(...wyniki.map(karta));
  if (!wyniki.length) $('lista').textContent = 'Nie znaleziono modów.';
}

['Wszystkie', ...new Set(MODY.map(m => m.kategoria))].forEach(k => {
  const b = el('button', k);
  b.setAttribute('aria-pressed', k === kategoria);
  b.onclick = () => {
    kategoria = k;
    [...$('filtry').children].forEach(x => x.setAttribute('aria-pressed', x === b));
    pokaz();
  };
  $('filtry').append(b);
});
$('szukaj').oninput = pokaz;
pokaz();
