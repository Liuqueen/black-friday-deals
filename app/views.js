// HTML for each page, built from the deal data. Every value is escaped
// before it goes into the page, so a deal's text can never break the markup.

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => `$${Number(n).toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;
export const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);
const day = (iso) => new Date(iso).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' }) + ' UTC';

const VERDICTS = {
  real: { label: 'Real deal', hint: 'A big cut against the source’s own usual price, or a documented lowest price.' },
  strong: { label: 'Strong price', hint: 'A solid cut against the source’s usual price.' },
  modest: { label: 'Modest cut', hint: 'A real cut, but a small one — worth it only if you wanted it anyway.' },
  check: { label: 'Check first', hint: 'The price could not be re-confirmed today — check it at the store before you pay.' },
};

export function verdictBadge(d) {
  const v = VERDICTS[d.verdict] || VERDICTS.check;
  return `<span class="verdict verdict-${d.verdict}" title="${escape(v.hint)}">${escape(v.label)}</span>`;
}

export function dealCard(d) {
  return `<article class="deal-card">
  <div class="card-top"><span class="store">${escape(d.store)}</span><span class="category">${escape(d.category)}</span></div>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <p class="prices"><span class="price">${usd(d.price)}</span> <s class="was">${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
  <p class="card-verdict">${verdictBadge(d)}</p>
  <p class="checked-line">Checked ${day(d.checked)}</p>
  <p class="card-link"><a href="${escape(d.url)}" rel="noopener" target="_blank">View at ${escape(d.store)} &rarr;</a></p>
</article>`;
}

export function rows(deals) {
  if (deals.length === 0) {
    return '<li class="empty">No deal matches that search. Try a different word, category or store.</li>';
  }
  return deals.map((d) => `<li>${dealCard(d)}</li>`).join('');
}

export function filterBar(state, categories, stores) {
  const catOptions = ['All categories', ...categories].map(
    (c) => `<option value="${escape(c)}"${state.category === c ? ' selected' : ''}>${escape(c)}</option>`,
  ).join('');
  const storeOptions = ['All stores', ...stores].map(
    (s) => `<option value="${escape(s)}"${state.store === s ? ' selected' : ''}>${escape(s)}</option>`,
  ).join('');
  const minOptions = [0, 20, 30, 40, 50].map(
    (m) => `<option value="${m}"${state.minOff === m ? ' selected' : ''}>${m === 0 ? 'Any discount' : m + '% off or more'}</option>`,
  ).join('');
  const sortOptions = [
    ['off', 'Biggest discount first'],
    ['price-asc', 'Lowest price first'],
    ['price-desc', 'Highest price first'],
    ['name', 'Name A–Z'],
  ].map(([v, label]) => `<option value="${v}"${state.sort === v ? ' selected' : ''}>${label}</option>`).join('');
  return `<section class="filters" aria-label="Search and filters">
  <label class="search-label">Search <input id="q" type="search" placeholder="Try “Dyson”, “TV” or “headphones”…" value="${escape(state.q)}"></label>
  <label>Category <select id="category">${catOptions}</select></label>
  <label>Store <select id="store">${storeOptions}</select></label>
  <label>Discount <select id="minOff">${minOptions}</select></label>
  <label>Sort <select id="sort">${sortOptions}</select></label>
</section>`;
}

export function list(deals, shown, state, categories, stores, total) {
  return `<h1>Black Friday deals, checked today</h1>
<p class="intro">20 deals from 4 stores, each one read by hand on Friday 27 November 2026 — with its sale price, its usual price, when it was checked, and an honest verdict on whether the cut is real. Cyber Monday is Monday 30 November.</p>
${filterBar(state, categories, stores)}
<p class="count" aria-live="polite">Showing <strong>${shown.length}</strong> of ${total} deals</p>
<ul class="deals">${rows(shown)}</ul>
<p class="how">How the verdict works: <strong>Real deal</strong> is a cut of 40% or more against the source’s own usual price, or a documented lowest price. <strong>Strong price</strong> is a solid cut. <strong>Modest cut</strong> is real but small. <strong>Check first</strong> means the price could not be re-confirmed today.</p>`;
}

export function deal(d) {
  const v = VERDICTS[d.verdict] || VERDICTS.check;
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <div class="card-top"><span class="store">${escape(d.store)}</span><span class="category">${escape(d.category)}</span></div>
  <h1>${escape(d.title)}</h1>
  <p class="prices big"><span class="price">${usd(d.price)}</span> <s class="was">${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
  <p class="save-line">You save ${usd(d.was - d.price)}.</p>
  <p class="detail-verdict">${verdictBadge(d)} <span class="verdict-note">${escape(d.verdictNote)}</span></p>
  <dl class="facts">
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Category</dt><dd>${escape(d.category)}</dd>
    <dt>Price checked</dt><dd>${day(d.checked)}</dd>
    <dt>Read in</dt><dd>${escape(d.source)}</dd>
  </dl>
  <p class="buy"><a href="${escape(d.url)}" rel="noopener" target="_blank">View this deal at ${escape(d.store)} &rarr;</a></p>
  <p class="caution">Prices move all day on Black Friday. Check the price at the store before you pay — the check time above is when this price was read.</p>
</article>`;
}

export function missing() {
  return `<h1>Not found</h1>
<p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
