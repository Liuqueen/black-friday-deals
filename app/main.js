// Bargain Beacon: the list, the filters and a page for each deal, on hash
// routes. The deals live in data.js, so the site needs no network to show
// them; each deal links out to its store. Search and every filter re-render
// the list in place, and the count line always says how many deals match.
//
//   #/            the list, with search and filters
//   #/deal/<id>  one deal
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals, CATEGORIES, STORES } from './data.js';
import { deal, list, missing, rows, percentOff } from './views.js';

const app = document.getElementById('app');

const state = { q: '', category: 'All categories', store: 'All stores', minOff: 0, sort: 'off' };

function applyFilters() {
  const q = state.q.trim().toLowerCase();
  let shown = deals.filter((d) => {
    if (q !== '' && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    if (state.category !== 'All categories' && d.category !== state.category) return false;
    if (state.store !== 'All stores' && d.store !== state.store) return false;
    if (percentOff(d) < state.minOff) return false;
    return true;
  });
  if (state.sort === 'off') shown = [...shown].sort((a, b) => percentOff(b) - percentOff(a));
  else if (state.sort === 'price-asc') shown = [...shown].sort((a, b) => a.price - b.price);
  else if (state.sort === 'price-desc') shown = [...shown].sort((a, b) => b.price - a.price);
  else if (state.sort === 'name') shown = [...shown].sort((a, b) => a.title.localeCompare(b.title));
  return shown;
}

function bindFilters() {
  const q = app.querySelector('#q');
  const category = app.querySelector('#category');
  const store = app.querySelector('#store');
  const minOff = app.querySelector('#minOff');
  const sort = app.querySelector('#sort');
  const refresh = () => {
    const shown = applyFilters();
    const listEl = app.querySelector('.deals');
    const countEl = app.querySelector('.count');
    if (listEl) listEl.innerHTML = rows(shown);
    if (countEl) countEl.innerHTML = `Showing <strong>${shown.length}</strong> of ${deals.length} deals`;
  };
  q.addEventListener('input', () => { state.q = q.value; refresh(); });
  category.addEventListener('change', () => { state.category = category.value; refresh(); });
  store.addEventListener('change', () => { state.store = store.value; refresh(); });
  minOff.addEventListener('change', () => { state.minOff = Number(minOff.value); refresh(); });
  sort.addEventListener('change', () => { state.sort = sort.value; refresh(); });
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : 'Not found'} | Bargain Beacon`;
    app.innerHTML = found ? deal(found) : missing();
  } else {
    document.title = 'Bargain Beacon — Black Friday Deal Finder';
    app.innerHTML = list(deals, applyFilters(), state, CATEGORIES, STORES, deals.length);
    bindFilters();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
