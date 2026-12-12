(() => {
  'use strict';
  const panel = document.querySelector('[data-restock]');
  if (!panel) return;
  const ar = document.documentElement.lang === 'ar';
  const fields = Array.from(panel.querySelectorAll('input'));
  const answer = panel.querySelector('output');
  const digits = text => text.trim().replace(/[٠-٩۰-۹]/g,
    ch => String(ch.charCodeAt(0) & 15));
  function update() {
    const numbers = fields.map((field, i) => {
      const value = digits(field.value);
      const valid = /^\d{1,9}$/.test(value) && (i !== 3 || Number(value) > 0);
      field.setAttribute('aria-invalid', String(!valid && !!value));
      return valid ? Number(value) : null;
    });
    if (numbers.includes(null)) {
      answer.textContent = ar ? 'أدخل أربعة أعداد صحيحة غير سالبة، حتى تسعة أرقام لكل عدد. يجب أن يضم الكرتون وحدة واحدة على الأقل.' :
        'Enter four non-negative whole numbers of up to nine digits each. Use at least one unit per carton.';
      return;
    }
    const [target, stock, incoming, pack] = numbers;
    const need = Math.max(0, target - stock - incoming);
    const cartons = Math.ceil(need / pack);
    const units = cartons * pack;
    const extra = units - need;
    answer.textContent = ar ?
      `الكمية الناقصة ${need} · عدد الكراتين ${cartons} · وحدات الشراء ${units} · الفائض بسبب التعبئة ${extra}` :
      `Shortfall ${need} · Full cartons ${cartons} · Units to buy ${units} · Extra from rounding ${extra}`;
  }
  panel.addEventListener('input', update);
  panel.querySelector('button').addEventListener('click', () => {
    fields.forEach(field => { field.value = ''; });
    update();
    fields[0].focus();
  });
  update();
  panel.hidden = false;
})();
