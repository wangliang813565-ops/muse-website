(() => {
  'use strict';
  const root = document.getElementById('pack-guide');
  if (!root) return;
  const ar = document.documentElement.lang === 'ar';
  const find = sel => root.querySelector(sel);
  const search = find('#pg-find'), pack = find('#pg-count');
  const result = find('.pg-result'), draft = find('pre'), quote = result.querySelector('a');
  const quotePath = quote.href.split('?')[0], source = document.querySelector('link[rel="canonical"]').href;
  const total = find('#pg-total'), feedback = result.querySelector('[role="status"]');
  const digits = s => s.trim().replace(/[٠-٩۰-۹]/g, c => String(c.charCodeAt(0) & 15));
  const normal = s => digits(s).toLowerCase().normalize('NFKD').replace(/[\u064b-\u065f\u0640\s-]/g, '');
  const cards = [...root.querySelectorAll('.pg-card')].map(card => ({
    card, code:card.id, name:card.querySelector('h3').textContent, field:card.querySelector('input'),
    out:card.querySelector('output'), words:normal(card.id + ' ' + card.dataset.names),
    display:Number(card.dataset.display), carton:Number(card.dataset.carton)
  }));
  let shared = [];
  const info = find('#pg-shared'), linkBox = find('#pg-link');
  const switches = document.querySelectorAll('.guide-language a, header a[hreflang]');
  function filter() {
    const q = normal(search.value);
    let count = 0;
    for (const row of cards) {
      row.card.hidden = !((!shared.length || shared.includes(row.code)) && row.words.includes(q) && (!pack.value || row.display === Number(pack.value)));
      if (!row.card.hidden) count++;
    }
    find('#pg-found').textContent = count ? (ar ? 'عدد الأصناف المعروضة ' : 'Showing ') + count + ' / ' + cards.length :
      (ar ? 'لا توجد نتائج. جرّب رمزاً آخر أو اعرض الكل.' : 'No matches. Try a different code or show all.');
  }
  function all() {
    shared = [];
    info.hidden = true;
    if (location.hash.startsWith('#compare=')) history.replaceState(null, '', location.pathname + location.search);
    switches.forEach(link => link.hash = '');
    search.value = ''; pack.value = ''; filter(); }
  let selected = [];
  function update() {
    selected = [];
    let demand = 0, units = 0, invalid;
    feedback.textContent = draft.textContent = '';
    linkBox.hidden = true;
    result.hidden = true;
    quote.removeAttribute('href');
    for (const row of cards) {
      const value = digits(row.field.value);
      const ok = /^\d{0,6}$/.test(value);
      row.field.setAttribute('aria-invalid', String(!ok));
      row.out.textContent = '';
      if (!ok) {
        invalid ||= row;
        row.out.textContent = ar ? 'أدخل عدداً صحيحاً من ٠ إلى ٩٩٩٩٩٩.' : 'Enter a whole number from 0 to 999999.';
        continue;
      }
      const target = Number(value);
      if (!target) continue;
      const displays = Math.ceil(target / row.display);
      const pieces = displays * row.display;
      demand += target;
      units += pieces;
      selected.push({...row, target, displays, pieces});
      row.out.textContent = ar ? `علب العرض ${displays} · القطع ${pieces} · الفائض ${pieces-target}` :
        `${displays} × ${row.display} = ${pieces} pieces · ${pieces-target} extra`;
    }
    if (invalid) {
      const fix = document.createElement('a');
      fix.href = '#' + invalid.code;
      fix.textContent = (ar ? 'صحّح الكمية للصنف ' : 'Correct the quantity for ') + invalid.code;
      fix.addEventListener('click', all);
      total.replaceChildren(fix);
      return;
    }
    if (!selected.length) {
      total.textContent = ar ? 'أدخل عدد القطع المطلوبة تحت صورة الصنف.' : 'Enter target pieces under a photo to see the order.';
      return;
    }
    total.textContent = ar ? `المطلوب ${demand} · القطع في علب كاملة ${units} · الفائض ${units-demand}` :
      `Target ${demand} · Pieces in whole displays ${units} · Extra ${units-demand}`;
    const lines = selected.map(r => r.code + ' ' + r.displays + 'x' + r.display + '=' + r.pieces);
    const message = [
      ar ? 'يرجى تسعير علب عرض كاملة. الرمز، عدد العلب × القطع في العلبة وإجمالي القطع' :
        'Please quote whole displays. Code, displays × pieces per display and total pieces',
      ...lines,
      ar ? 'المدينة __، تاريخ الاستلام __. يرجى تأكيد التعبئة والحد الأدنى والتوافر والتكلفة مع التوصيل.' :
        'City __, arrival date __. Please confirm packing, minimums, availability and delivered cost.',
      source
    ].join('\n');
    draft.textContent = message;
    quote.href = quotePath + '?text=' + encodeURIComponent(message);
    result.hidden = false;
  }
  search.addEventListener('input', filter);
  pack.addEventListener('change', filter);
  find('#pg-all').addEventListener('click', all);
  for (const row of cards) row.field.addEventListener('input', update);
  find('#pg-copy').addEventListener('click', async () => {
    const message = draft.textContent;
    if (!message) return;
    try {
      await navigator.clipboard.writeText(message);
      if (draft.textContent === message) feedback.textContent = ar ? 'تم نسخ الطلب.' : 'Enquiry copied.';
    } catch (_) {
      const range = document.createRange();
      range.selectNodeContents(draft);
      const selection = getSelection();
      selection.removeAllRanges(); selection.addRange(range);
      feedback.textContent = ar ? 'انسخ النص المحدد.' : 'Copy the selected text.';
    }
  });
  find('#pg-share').addEventListener('click', async () => {
    if (result.hidden) return;
    const url = source + '#compare=' + selected.map(r => r.code).join(',');
    linkBox.value = url;
    linkBox.hidden = false;
    try {
      await navigator.clipboard.writeText(url);
      if (linkBox.value === url && !linkBox.hidden)
        feedback.textContent = ar ? 'تم نسخ رابط الأصناف فقط.' : 'Product link copied. Quantities stay here.';
    } catch (_) {
      linkBox.select();
      feedback.textContent = ar ? 'انسخ الرابط المحدد.' : 'Copy the selected link.';
    }
  });
  find('#pg-export').addEventListener('click', () => {
    if (result.hidden) return;
    const headings = ar ? ['الرمز','الصنف','القطع المطلوبة','قطع في علبة العرض','علب العرض','القطع الإجمالية','الفائض','قطع في الكرتون','الرابط'] :
      ['Code','Series','Target pieces','Pieces per display','Displays','Whole display pieces','Extra pieces','Pieces per carton','Link'];
    const rows = selected.map(r => [r.code,r.name,r.target,r.display,r.displays,r.pieces,r.pieces-r.target,r.carton,source+'#'+r.code]);
    const csv = [headings,...rows].map(line => line.map(value => '"' + String(value).replace(/"/g,'""') + '"').join(',')).join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['\uFEFF', csv],{type:'text/csv;charset=utf-8'}));
    a.download = 'MUSE-displays-' + (ar ? 'ar' : 'en') + '.csv';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  });
  function reveal() {
    const item = cards.find(r => '#' + r.code === location.hash);
    if (item && item.card.hidden) { all(); item.card.scrollIntoView(); }
    if (location.hash.startsWith('#compare=')) {
      const entries = location.hash.slice(9).split(',');
      shared = cards.filter(r => entries.includes(r.code)).map(r => r.code);
      info.hidden = false;
      info.textContent = shared.length === entries.length ?
        (ar ? 'الأصناف التي شاركها زميلك. أدخل الكميات المطلوبة لمتجرك.' : 'Shared products. Enter the quantities you need for your shop.') :
        (ar ? 'بعض الرموز غير متاحة. اعرض الكل لمراجعة الدليل.' : 'Some codes could not be matched. Show all to check the catalogue.');
      search.value = ''; pack.value = ''; filter();
      root.scrollIntoView();
    }
    const fragment = item ? item.code : shared.length ? 'compare=' + shared.join(',') : '';
    switches.forEach(link => link.hash = fragment);
  }
  for (const el of root.querySelectorAll('[hidden]')) if (el !== result && el !== info && el !== linkBox) el.hidden = false;
  window.addEventListener('hashchange', reveal);
  window.addEventListener('pageshow', () => { filter(); update(); reveal(); });
  filter(); update(); reveal();
})();
