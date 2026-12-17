const lista = document.getElementById('lista');
const szukaj = document.getElementById('szukaj');
let mody = [];

function el(tag, text, cls) {
  const e = document.createElement(tag);
  if (text) e.textContent = text;
  if (cls) e.className = cls;
  return e;
}

function pokaz() {
  const q = szukaj.value.toLowerCase();
  const wyniki = mody.filter(m => (m.nazwa + ' ' + m.kategoria).toLowerCase().includes(q));
  lista.replaceChildren(...wyniki.map(m => {
    const a = el('article'), info = el('div');
    info.append(el('h2', m.nazwa), el('p', `${m.kategoria}, wersja ${m.wersja}`), el('p', m.opis));
    const b = el(m.link ? 'a' : 'span', m.link ? 'Pobierz' : 'Wkrótce', m.link ? 'pobierz' : 'brak');
    if (m.link) b.href = m.link;
    a.append(info, b);
    return a;
  }));
  if (!wyniki.length) lista.textContent = 'Nie znaleziono modów.';
}

szukaj.addEventListener('input', pokaz);
fetch('mods.json')
  .then(r => r.json())
  .then(d => { mody = d; pokaz(); })
  .catch(() => lista.textContent = 'Nie udało się wczytać listy. Sprawdź plik mods.json.');
