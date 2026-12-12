(() => {
  'use strict';
  const sheet = document.getElementById('order-sheet');
  if (!sheet) return;
  const ar = document.documentElement.lang === 'ar';
  const fields = Array.from(sheet.querySelectorAll('input'));
  const anchor = sheet.querySelector('.cta');
  const original = anchor.href;
  const source = document.querySelector('link[rel="canonical"]').href;
  const total = sheet.querySelector('output');
  const draft = sheet.querySelector('pre');
  const copy = sheet.querySelector('[data-copy-order]');
  const clear = sheet.querySelector('[data-clear]');
  const status = sheet.querySelector('p[role="status"]:not([data-order-picks])');
  const discovery = sheet.querySelector('[data-discovery]');
  const notice = sheet.querySelector('[data-order-picks]');
  const wishlist = sheet.querySelector('[data-return-list]');
  const codes = new Map(fields.slice(2).map(field => [field.dataset.sku.slice(8), field]));
  let selected = [];
  function restorePicks() {
    const hash = location.hash;
    const fromList = hash.startsWith('#list=');
    const keys = fromList && hash.length < 400 ? hash.slice(6).split(',') : [];
    const valid = keys.length && keys.every(k => codes.has(k)) && new Set(keys).size === keys.length;
    selected = valid ? keys : [];
    notice.textContent = !fromList ? '' : valid
      ? (ar ? 'اختياراتك مميّزة باللون. أدخل الكمية المطلوبة لكل رمز.' : 'Your picks are highlighted. Enter the quantity for each code.')
      : (ar ? 'تعذّر فتح القائمة. اطلب الرابط كاملاً.' : 'Invalid list. Ask for the complete link.');
    codes.forEach((field, key) => {
      const picked = selected.includes(key);
      field.closest('.sku-line').classList.toggle('picked', picked);
      if (picked) field.closest('details').open = true;
    });
    update();
    if (fromList) sheet.scrollIntoView({block:'start'});
  }
  const digits = text => text.trim().replace(/[٠-٩۰-۹]/g, ch => String(ch.charCodeAt(0) & 15));
  function update() {
    status.textContent = '';
    const lines = [];
    const values = fields.map(field => {
      const value = digits(field.value);
      const valid = /^\d{0,6}$/.test(value);
      field.setAttribute('aria-invalid', String(!valid));
      if (!valid && field.closest('details')) field.closest('details').open = true;
      if (field.dataset.sku && valid && Number(value)) lines.push(field.dataset.sku + ' × ' + Number(value));
      return valid ? Number(value) : null;
    });
    draft.textContent = '';
    draft.hidden = true;
    copy.disabled = true;
    const picked = [...codes].filter(([, f]) => Number(digits(f.value)) > 0 && f.getAttribute('aria-invalid') === 'false').map(([id]) => id);
    const keys = picked.length ? picked : selected;
    wishlist.hash = keys.length ? 'list=' + keys.join(',') : '';
    anchor.href = original;
    anchor.hidden = values.includes(null);
    if (anchor.hidden) {
      total.textContent = ar ? 'أدخل كميات صحيحة من صفر إلى ٩٩٩٩٩٩ لكل خانة.' : 'Use whole quantities from 0 to 999999 per field.';
      return;
    }
    const [figures, charms, ...pieces] = values;
    const named = pieces.reduce((sum, x) => sum + x, 0);
    const sealed = figures + charms;
    total.textContent = ar ? 'علب مغلقة ' + sealed + ' · قطع محددة ' + named : 'Sealed boxes ' + sealed + ' · Identified pieces ' + named;
    if (!sealed && !named && !discovery.value) return;
    const message = [ar ? 'أرغب في تسعير الجملة لمجموعة كرنفال الحيوانات.' : 'Please quote Animal Carnival for my UAE shop.'];
    if (figures) message.push((ar ? 'علب مجسّمات عشوائية مغلقة × ' : 'Sealed random figure boxes × ') + figures);
    if (charms) message.push((ar ? 'علب تعليقات عشوائية مغلقة × ' : 'Sealed random charm boxes × ') + charms);
    if (named) message.push(ar ? 'قطع محددة حسب الرمز' : 'Identified pieces by SKU', ...lines);
    message.push(ar ? 'المدينة __، تاريخ الاستلام __. يرجى تأكيد التوافر والحد الأدنى ومحتويات الكرتون والتكلفة مع التوصيل.' :
      'City __, arrival date __. Please confirm availability, minimums, carton contents and delivered cost.');
    if (discovery.value) message.push(discovery.dataset.intro + ' ' + discovery.value);
    message.push(source);
    draft.textContent = message.join('\n');
    draft.hidden = false;
    copy.disabled = false;
    const target = new URL(original);
    target.searchParams.set('text', draft.textContent);
    anchor.href = target.href;
  }
  sheet.addEventListener('input', update);
  discovery.addEventListener('change', update);
  clear.addEventListener('click', () => {
    fields.forEach(field => { field.value = ''; });
    discovery.value = '';
    update();
    fields[0].focus();
  });
  copy.addEventListener('click', async () => {
    const text = draft.textContent;
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      if (draft.textContent === text) status.textContent = ar ? 'تم نسخ الطلب.' : 'Enquiry copied.';
    } catch {
      if (draft.textContent !== text) return;
      const selection = window.getSelection(), range = document.createRange();
      range.selectNodeContents(draft);
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = ar ? 'انسخ النص المحدد.' : 'Copy the selected enquiry.';
    }
  });
  sheet.querySelector('[data-order-inputs]').hidden = false;
  discovery.closest('label').hidden = false;
  fields.forEach(field => { field.hidden = false; });
  copy.hidden = clear.hidden = false;
  window.addEventListener('pageshow', update);
  window.addEventListener('hashchange', restorePicks);
  restorePicks();
})();
