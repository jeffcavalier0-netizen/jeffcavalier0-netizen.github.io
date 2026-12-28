(() => {
  const d = document, r = d.documentElement, b = d.querySelector('.conceptbar'), m = d.querySelector('.menub'), n = d.getElementById('nav');
  const f = () => r.style.setProperty('--bar', b.offsetHeight + 'px'); f(); addEventListener('resize', f); if (window.ResizeObserver) new ResizeObserver(f).observe(b);
  m.addEventListener('click', () => { const o = m.getAttribute('aria-expanded') !== 'true'; m.setAttribute('aria-expanded', o); m.textContent = o ? 'Close' : 'Menu'; n.classList.toggle('on', o); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && n.classList.contains('on')) m.click(); });
  const p = location.pathname.split('/').pop() || 'index.html'; n.querySelectorAll('a').forEach((a) => { if (a.getAttribute('href') === p) a.setAttribute('aria-current', 'page'); });
  // cart
  const K = 'mbmg-cart', dlg = d.querySelector('.cart'), cl = dlg.querySelector('.cl'), cf = dlg.querySelector('.cf'), cb = d.querySelector('.cartb'); let items = [];
  try { items = JSON.parse(localStorage.getItem(K)) || []; } catch (e) { items = []; }
  const save = () => { try { localStorage.setItem(K, JSON.stringify(items)); } catch (e) {} }, money = (x) => '$' + x.toFixed(2), esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const draw = () => {
    const c = items.reduce((s, i) => s + i.n, 0), t = items.reduce((s, i) => s + i.n * i.p, 0); cb.querySelector('i').textContent = c;
    cl.innerHTML = items.length ? items.map((i, k) => `<div class="ci"><img src="${esc(i.img)}" alt="" width="84" height="84" style="background:${esc(i.bg || '#fff')}"><div><b>${esc(i.t)}</b>${(i.o || []).map((o) => `<span>${esc(o)}</span>`).join('')}<em>${money(i.p)}</em></div><div class="q"><button type="button" data-m="${k}" aria-label="One less ${esc(i.t)}">−</button><span aria-live="polite">${i.n}</span><button type="button" data-a="${k}" aria-label="One more ${esc(i.t)}">+</button></div></div>`).join('') : '<p class="ce">Nothing in here yet. <a href="box.html">Make a music box</a> or <a href="shop.html">look through all the gifts</a>.</p>';
    cf.innerHTML = items.length ? `<p class="ct"><span>Total before shipping</span><b>${money(t)}</b></p><button type="button" class="btn co">Go to checkout</button><p class="cn" role="status"></p>` : '';
  };
  window.addToCart = (it) => { const k = JSON.stringify([it.t, it.o]); const e = items.find((i) => JSON.stringify([i.t, i.o]) === k); e ? e.n++ : items.push({ ...it, n: 1 }); save(); draw(); if (!dlg.open) dlg.showModal(); };
  cb.addEventListener('click', () => { draw(); dlg.showModal(); }); dlg.querySelector('.x').addEventListener('click', () => dlg.close()); dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); const t = e.target; if (t.dataset && t.dataset.a) { items[+t.dataset.a].n++; save(); draw(); } if (t.dataset && t.dataset.m) { const i = +t.dataset.m; if (--items[i].n < 1) items.splice(i, 1); save(); draw(); } if (t.classList && t.classList.contains('co')) dlg.querySelector('.cn').textContent = 'This is a design preview, so card payments are not switched on yet. Nothing was ordered.'; });
  draw();
})();
