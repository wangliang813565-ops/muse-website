(() => {
  const form=document.querySelector('#cm-builder');
  if (!form) return;
  const el=(selector,root=form)=>root.querySelector(selector);
  const ar=document.documentElement.lang==='ar';
  const label=(en,arabic)=>ar?arabic:en;
  const rows=el('[data-rows]'),result=el('[data-result]'),text=el('pre'),link=el('[data-chat]');
  const base=link.href.split('?')[0],canonical=document.querySelector('link[rel="canonical"]').href;
  const journalKey=new URLSearchParams(location.search).get('journal');
  const article=journalKey && Array.from(document.querySelectorAll('a[data-journal]'))
    .find(a=>a.dataset.journal===journalKey);
  const normalized=value=>value.trim().replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[۰-۹]/g,c=>String(c.charCodeAt(0)-1776)).replace(/[٫,]/g,'.');
  const sections=()=>Array.from(rows.children);
  const isCharm=row=>el('select',row).selectedOptions[0].hasAttribute('data-charm');
  const mm=(row,selector)=>normalized(el(selector,row).value);
  const totalText=n=>label('Total pieces','إجمالي القطع')+' · '+n;
  const clear=()=>{
    result.hidden=true;
    link.removeAttribute('href');
    text.textContent='';
    el('[role=status]').textContent='';
  };
  function refresh(){
    clear();
    let total=0,complete=true;
    sections().forEach((row,i)=>{
      el('legend span',row).textContent=i+1;
      el('[data-remove]',row).hidden=rows.children.length===1;
      const q=el('[data-qty]',row),qty=normalized(q.value);
      const charm=isCharm(row);
      row.classList.toggle('charm-row',charm);
      el('[data-standard-size]',row).hidden=charm;
      el('[data-charm-size]',row).hidden=!charm;
      const valid=/^[0-9]{1,9}$/.test(qty) && Number(qty)>0;
      q.setCustomValidity(valid?'':label('Enter a positive whole number of up to nine digits.','أدخل عدداً صحيحاً موجباً لا يتجاوز تسعة أرقام.'));
      for(const input of row.querySelectorAll('[inputmode="decimal"]')){
        input.disabled=input.hasAttribute('data-size') ? charm : !charm;
        const size=normalized(input.value);
        const validSize=input.disabled || !size || (size.length<=9 && /^\d+(?:\.\d+)?$/.test(size) && Number(size)>0);
        input.setCustomValidity(validSize?'':label('Enter a positive measurement using up to nine characters.','أدخل قياساً موجباً لا يتجاوز تسع خانات.'));
      }
      if(valid) total+=Number(qty); else complete=false;
    });
    el('output').textContent=complete?totalText(total):'';
  }
  function add(focus){
    const row=el('template').content.firstElementChild.cloneNode(true);
    if(article && article.hasAttribute('data-charm-guide')) el('[data-charm]',row).defaultSelected=true;
    rows.append(row);
    refresh();
    if(focus) el('select',row).focus();
  }
  el('[data-add]').addEventListener('click',()=>add(true));
  rows.addEventListener('click',e=>{
    if (!e.target.matches('[data-remove]') || rows.children.length===1)return;
    const row=e.target.closest('fieldset'),next=row.nextElementSibling||row.previousElementSibling;
    row.remove();
    refresh();
    el('select',next).focus();
  });
  form.addEventListener('reset',()=>{
    rows.replaceChildren();
    add(false);
  });
  form.addEventListener('input',refresh);
  form.addEventListener('change',refresh);
  form.addEventListener('submit',event=>{
    event.preventDefault();
    refresh();
    if(!form.reportValidity()) return;
    const lines=sections().map((row,i)=>{
      const size=normalized(el('[data-size]',row).value);
      const dimensions=isCharm(row)
        ? [label('Body height (mm)','ارتفاع الجسم (مم)')+' '+(mm(row,'[data-body-mm]')||'__'),
           label('Full hanging length with clip (mm)','الطول الكامل مع المشبك (مم)')+' '+(mm(row,'[data-drop-mm]')||'__')]
        : [size?size+label(' cm',' سم'):''];
      return [label('Design ','التصميم ')+(i+1),el('select',row).value,...dimensions,Number(normalized(el('[data-qty]',row).value))+label(' pcs',' قطعة')].filter(Boolean).join(' · ');
    });
    const body=[
      label('Hello MUSE, please quote these custom items.','مرحباً ميوز، أودّ عرض سعر لهذه المنتجات المخصّصة.'),
      ...lines,el('output').textContent,
      ...(sections().some(isCharm) ? [label('Please confirm each charm measurement and tolerance separately with a ruler photo.','يرجى تأكيد كل قياس للتعليقة وهامش التفاوت الخاص به بصورة بجوار مسطرة.')] : []),
      label('Artwork','الرسم')+' · '+el('[data-art]').value,
      label('Packaging','التغليف')+' · '+el('[data-pack]').value,
      label('Colours by design __. City __. Required date __.','الألوان لكل تصميم __. المدينة __. تاريخ الاستلام __.'),
      label('Please confirm the minimum per design, sample cost, production time and delivered price.','يرجى تأكيد الحد الأدنى لكل تصميم وتكلفة العيّنة ومدة الإنتاج والسعر شاملاً التوصيل.'),
      ...(article ? [label('Reference article','المقالة المرجعية')+' · '+article.href] : []),
      canonical
    ].join('\n');
    text.textContent=body;
    result.hidden=false;
    const url=base+'?text='+encodeURIComponent(body);
    link.hidden=url.length>4000;
    if(link.hidden)el('[role=status]').textContent=label('Copy the full request to share all lines.','انسخ الطلب كاملاً لمشاركة كل البنود.');
    else link.href=url;
    result.scrollIntoView({block:'nearest'});
  });
  el('[data-copy]').addEventListener('click',async()=>{
    try{
      await navigator.clipboard.writeText(text.textContent);
      el('[role=status]').textContent=label('Request copied.','تم نسخ الطلب.');
    }catch{
      const range=document.createRange();range.selectNodeContents(text);
      const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);
      el('[role=status]').textContent=label('Copy the selected request.','انسخ الطلب المحدّد.');
    }
  });
  add(false);
  form.hidden=false;
  document.querySelector('[data-basic]').hidden=true;
})();
