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
      const q=el('[data-qty]',row),s=el('[data-size]',row);
      const qty=normalized(q.value),size=normalized(s.value);
      const valid=/^[0-9]{1,9}$/.test(qty) && Number(qty)>0;
      q.setCustomValidity(valid?'':label('Enter a positive whole number of up to nine digits.','أدخل عدداً صحيحاً موجباً لا يتجاوز تسعة أرقام.'));
      const validSize=!size || (size.length<=9 && /^\d+(?:\.\d+)?$/.test(size) && Number(size)>0);
      s.setCustomValidity(validSize?'':label('Enter a positive size in cm using up to nine characters.','أدخل مقاساً موجباً بالسنتيمتر لا يتجاوز تسع خانات.'));
      if(valid) total+=Number(qty); else complete=false;
    });
    el('output').textContent=complete?totalText(total):'';
  }
  function add(focus){
    const row=el('template').content.firstElementChild.cloneNode(true);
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
      return [label('Design ','التصميم ')+(i+1),el('select',row).value,size?size+label(' cm',' سم'):'',Number(normalized(el('[data-qty]',row).value))+label(' pcs',' قطعة')].filter(Boolean).join(' · ');
    });
    const body=[
      label('Hello MUSE, please quote these custom items.','مرحباً ميوز، أودّ عرض سعر لهذه المنتجات المخصّصة.'),
      ...lines,el('output').textContent,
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
