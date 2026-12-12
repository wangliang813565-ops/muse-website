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
  const status = sheet.querySelector('[role="status"]');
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
    if (!sealed && !named) return;
    const message = [ar ? 'أرغب في تسعير الجملة لمجموعة كرنفال الحيوانات.' : 'Please quote Animal Carnival for my UAE shop.'];
    if (figures) message.push((ar ? 'علب مجسّمات عشوائية مغلقة × ' : 'Sealed random figure boxes × ') + figures);
    if (charms) message.push((ar ? 'علب تعليقات عشوائية مغلقة × ' : 'Sealed random charm boxes × ') + charms);
    if (named) message.push(ar ? 'قطع محددة حسب الرمز' : 'Identified pieces by SKU', ...lines);
    message.push(ar ? 'المدينة __، تاريخ الاستلام __. يرجى تأكيد التوافر والحد الأدنى ومحتويات الكرتون والتكلفة مع التوصيل.' :
      'City __, arrival date __. Please confirm availability, minimums, carton contents and delivered cost.', source);
    draft.textContent = message.join('\n');
    draft.hidden = false;
    copy.disabled = false;
    const target = new URL(original);
    target.searchParams.set('text', draft.textContent);
    anchor.href = target.href;
  }
  sheet.addEventListener('input', update);
  clear.addEventListener('click', () => {
    fields.forEach(field => { field.value = ''; });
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
  fields.forEach(field => { field.hidden = false; });
  copy.hidden = clear.hidden = false;
  window.addEventListener('pageshow', update);
  update();
})();
