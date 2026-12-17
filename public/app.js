const $ = id => document.getElementById(id);
function el(tag, text, cls) {
  const e = document.createElement(tag);
  if (text) e.textContent = text;
  if (cls) e.className = cls;
  return e;
}
let strona = 0;
const NA_STRONE = 4;

$('logo').textContent = STRONA.nazwa;
$('haslo').textContent = STRONA.haslo;
$('opis').textContent = STRONA.opis;
document.querySelector('footer').textContent = `© ${new Date().getFullYear()} ${STRONA.nazwa}`;
if (STRONA.discord) { $('discord').href = STRONA.discord; $('discord').hidden = false; }

function karta(m) {
  const a = el('article');
  const img = el(m.obrazek ? 'img' : 'div', m.obrazek ? '' : m.nazwa[0], 'obraz');
  if (m.obrazek) { img.src = m.obrazek; img.alt = m.nazwa; }
  const t = el('div', '', 'tresc');
  t.append(el('h2', m.nazwa),
    el('p', ['wersja ' + m.wersja, m.rozmiar].filter(Boolean).join(', '), 'info'),
    el('p', m.opis));
  if (m.instrukcja) {
    const d = el('details');
    d.append(el('summary', 'Jak zainstalować'), el('p', m.instrukcja));
    t.append(d);
  }
  const b = el(m.link ? 'a' : 'span', m.link ? 'Pobierz' : 'Wkrótce', 'pobierz');
  if (m.link) { b.href = m.link; if (m.link.startsWith('mods/')) b.download = ''; }
  t.append(b);
  a.append(img, t);
  return a;
}

function pokaz() {
  const q = $('szukaj').value.toLowerCase();
  const wyniki = MODY.filter(m => (m.nazwa + ' ' + m.opis).toLowerCase().includes(q));
  const ile = Math.max(1, Math.ceil(wyniki.length / NA_STRONE));
  strona = Math.min(strona, ile - 1);
  const karty = wyniki.slice(strona * NA_STRONE, (strona + 1) * NA_STRONE).map(karta);
  while (!q && karty.length < NA_STRONE) karty.push(el('article', 'Wkrótce nowy mod', 'pusta'));
  $('lista').replaceChildren(...karty);
  if (!karty.length) $('lista').textContent = 'Nie znaleziono modów.';
  $('strony').replaceChildren(...Array.from({ length: ile }, (_, i) => {
    const b = el('button', String(i + 1));
    b.setAttribute('aria-pressed', i === strona);
    b.onclick = () => { strona = i; pokaz(); };
    return b;
  }));
}

$('szukaj').oninput = () => { strona = 0; pokaz(); };
pokaz();
