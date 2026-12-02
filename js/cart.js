const $ = id => document.getElementById(id);
const scrim = $('scrim'), modal = $('modal'), drawer = $('drawer');
function toast(msg) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._t);
  t._t = setTimeout(() => t.classList.remove('show'), 2200);
}
const store = {
  get() { try { return JSON.parse(localStorage.getItem('reeva-bag')) || []; } catch (e) { return this._mem || []; } },
  set(v) { this._mem = v; try { localStorage.setItem('reeva-bag', JSON.stringify(v)); } catch (e) {} }
};
let bag = store.get().filter(id => typeof findProduct === 'function' && findProduct(id));
function renderBag(bump) {
  const c = $('bagCount');
  c.textContent = bag.length;
  if (bump) { c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); }
  const list = $('dList');
  if (!bag.length) {
    list.innerHTML = '<li class="drawer__empty">Your bag is empty.<br>Every piece here is one of one, so don\'t wait too long.</li>';
  } else {
    list.innerHTML = bag.map(id => {
      const p = findProduct(id);
      return `<li class="drawer__item"><img src="${productImg(p)}" alt="${p.name}"><div><b>${p.name}</b><small>$${p.price} · Size ${p.size}</small></div>
              <button class="drawer__rm" data-rm="${p.id}" aria-label="Remove ${p.name}">&times;</button></li>`;
    }).join('');
  }
  $('dTotal').textContent = '$' + bag.reduce((s, id) => s + findProduct(id).price, 0);
  $('dCheckout').setAttribute('aria-disabled', bag.length ? 'false' : 'true');
  document.dispatchEvent(new CustomEvent('reeva:bag'));   // avisa a checkout.js
}
function addToBag(id) {
  const p = findProduct(id);
  if (!p) return false;
  if (bag.includes(id)) { toast('Already in your bag — it\'s one of one!'); return false; }
  bag.push(id);
  store.set(bag);
  renderBag(true);
  toast(p.name + ' added to your bag');
  return true;
}
function removeFromBag(id) { bag = bag.filter(x => x !== id); store.set(bag); renderBag(); }
function clearBag() { bag = []; store.set(bag); renderBag(); }
window.removeFromBag = removeFromBag;
window.clearBag = clearBag;
window.getBag = () => [...bag];
window.addToBag = addToBag;
window.inBag = id => bag.includes(id);
$('dList').addEventListener('click', e => {
  const b = e.target.closest('[data-rm]');
  if (!b) return;
  removeFromBag(b.dataset.rm);
});
// Checkout es un enlace a checkout.html; con la bolsa vacía no hace nada
$('dCheckout').addEventListener('click', e => { if (!bag.length) e.preventDefault(); });
function openLayer(el) { scrim.classList.add('open'); el.classList.add('open'); document.body.style.overflow = 'hidden'; }
function closeLayers() {
  [scrim, modal, drawer].forEach(el => el.classList.remove('open'));
  document.body.style.overflow = '';
  $('dNote').textContent = '';
}
$('bagBtn').addEventListener('click', () => { renderBag(); openLayer(drawer); });
$('dClose').addEventListener('click', closeLayers);
$('mClose').addEventListener('click', closeLayers);
scrim.addEventListener('click', closeLayers);
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeLayers(); mmenu.classList.remove('open'); } });
function quickView(id) {
  const p = findProduct(id);
  if (!p) return;
  $('mImg').src = productImg(p);
  $('mImg').alt = p.name;
  $('mCat').textContent = CATS[p.cat] + ' · one of one';
  $('mName').textContent = p.name;
  $('mPrice').innerHTML = p.oldPrice ? `$${p.price} <s>$${p.oldPrice}</s>` : '$' + p.price;   // precios numéricos de products.js
  $('mChips').innerHTML = `<span class="chip on">Size ${p.size}</span><span class="chip">Upcycled</span><span class="chip">Made in Panamá</span>${p.oldPrice ? '<span class="chip">Sale</span>' : ''}`;
  $('mStory').textContent = p.story;
  $('mMade').textContent = 'Made from: ' + p.made;
  // Nota del diseñador (solo las prendas que tienen maker)
  const mk = $('mMaker');
  mk.hidden = !p.maker;
  if (p.maker) mk.textContent = p.maker.n + ': “' + p.maker.note + '”';
  const add = $('mAdd');
  add.innerHTML = inBag(id) ? 'In your bag ✓' : 'Add to bag <span class="arr">&rarr;</span>';
  add.onclick = () => { if (addToBag(id)) add.innerHTML = 'In your bag ✓'; };
  openLayer(modal);
}
window.quickView = quickView;
// ----- Favoritos: se guardan en localStorage ("reeva-favs"); la tarjeta muestra un corazón -----
const favs = {
  get() { try { return JSON.parse(localStorage.getItem('reeva-favs')) || []; } catch (e) { return this._mem || []; } },
  set(v) { this._mem = v; try { localStorage.setItem('reeva-favs', JSON.stringify(v)); } catch (e) {} }
};
window.isFav = id => favs.get().includes(id);
window.toggleFav = id => {
  const list = favs.get();
  const next = list.includes(id) ? list.filter(x => x !== id) : [...list, id];
  favs.set(next);
  document.querySelectorAll(`[data-fav="${id}"]`).forEach(el => {
    el.classList.toggle('on', next.includes(id));
    el.setAttribute('aria-pressed', next.includes(id));
  });
  toast(next.includes(id) ? 'Saved to favorites ♥' : 'Removed from favorites');
  document.dispatchEvent(new CustomEvent('reeva:favs'));
};
window.favCount = () => favs.get().filter(id => findProduct(id)).length;

// ----- Tarjeta de prenda: Sale + precio viejo, segunda foto al pasar el mouse, "Designed by" y favorito -----
window.productCard = p => `
  <button class="pcard reveal" type="button" data-qv="${p.id}" data-cat="${p.cat}">
    <span class="pcard__tile">
      ${p.isNew ? '<span class="pcard__badge">NEW DROP</span>' : ''}
      ${p.oldPrice ? '<span class="pcard__sale">Sale</span>' : ''}
      <img src="${productImg(p)}" alt="${p.name}" loading="lazy"${p.img ? ' class="is-photo"' : ''}>
      ${p.img2 ? `<img class="is-photo pcard__alt" src="${productImg2(p)}" alt="${p.name}, second photo" loading="lazy">` : ''}
      <span class="pcard__fav${isFav(p.id) ? ' on' : ''}" role="button" tabindex="0" data-fav="${p.id}" aria-pressed="${isFav(p.id)}" aria-label="Save ${p.name} to favorites">♥</span>
      <span class="pcard__quick">Quick view +</span>
    </span>
    <span class="pcard__meta"><span class="pcard__name">${p.name}</span><span class="pcard__price">${p.oldPrice ? `<s>$${p.oldPrice}</s> ` : ''}$${p.price}</span></span>
    ${p.maker ? `<span class="pcard__by">Designed by ${p.maker.n}</span>` : ''}
    <span class="pcard__sub">${CATS[p.cat]} · Size ${p.size}</span>
  </button>`;
document.addEventListener('click', e => {
  const f = e.target.closest('[data-fav]');
  if (f) { e.stopPropagation(); toggleFav(f.dataset.fav); return; }     // el corazón no abre la vista rápida
  const c = e.target.closest('[data-qv]');
  if (c) quickView(c.dataset.qv);
});
document.addEventListener('keydown', e => {
  const f = e.target.closest && e.target.closest('[data-fav]');
  if (f && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toggleFav(f.dataset.fav); }
});
