import qrcode from './vendor/qrcode-generator-2.0.4.mjs';

const root = document.querySelector('#swap');
const el = name => document.getElementById('sw-' + name);
const ar = document.documentElement.lang === 'ar';
const say = (en, arabic) => ar ? arabic : en;
const names = {s:say('Spare','أعرض'), w:say('Wanted','أطلب'), x:say('Unmarked','غير محدّد')};
const invalid = say('Check the full MUSE swap link.','تحقّق من رابط التبادل كاملاً.');
const valid = value => /^[swx]{2,36}$/.test(value) && /[sw]/.test(value);
const peerURL = new URL(root.dataset.url);
const quote = el('quote');
const baseQuote = quote.href;
const guideQuote = document.querySelector('.guide-contact .cta');
const article = el('journal');
const fromArticle = new URLSearchParams(location.search).get('journal') === article.dataset.journal;
const english = '/guides/blind-box-swap-list/';
const paths = [english, '/ar' + english];
const langs = [...document.querySelectorAll('a[hreflang], .guide-language a, header a')].filter(a=>paths.includes(a.pathname) && a.pathname!==location.pathname);
let mine = [], peer = '', mode = 's';
const any = () => mine.some(x=>x!=='x');
const numbers = (data,mark,other,match) => Array.from(data, (v,i)=>v===mark && (!other || other[i]===match) ? i+1 : null).filter(Boolean);
const join = values => values.join(ar?'، ':', ') || '—';
const describe = data => names.s+' · '+join(numbers(data,'s'))+'\n'+names.w+' · '+join(numbers(data,'w'));
const uri = () => root.dataset.url + '#swap=' + mine.join('');
function updateEnquiry() {
  const wanted = numbers(mine, 'w');
  el('enquiry').hidden = !wanted.length;
  const url = new URL(baseQuote);
  const lines = url.searchParams.get('text').split('\n');
  const source = lines.pop();
  if (wanted.length) {
    lines.push(say('Wanted positions in the lineup photo', 'المواضع المطلوبة في صورة المجموعة') + ' · ' + join(wanted));
    lines.push(say('Edition __. Acceptable alternatives __. Please confirm the exact figures before dispatch.',
      'الإصدار __. البدائل المقبولة __. أرجو تأكيد الشخصيات المحددة قبل الشحن.'));
  }
  if (fromArticle) lines.push(article.href);
  url.searchParams.set('text', [...lines, source].join('\n'));
  quote.href = url.href;
  if (guideQuote) guideQuote.href = url.href;
}
function qr(url) {
  const code = qrcode(0,'M');
  code.addData(url,'Byte');
  code.make();
  const n = code.getModuleCount(), canvas = root.querySelector('canvas');
  canvas.width = canvas.height = (n+8)*10;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.fillStyle='#000';
  for(let i=0;i<n;i++) for(let j=0;j<n;j++) if(code.isDark(i,j))ctx.fillRect(40+10*j,40+10*i,10,10);
}
function show() {
  const empty=!any();
  el('feedback').textContent='';
  el('count').value=mine.length;
  el('count').disabled=!!peer;
  el('other').hidden=!peer;
  el('peer').textContent=peer ? describe(peer) : '';
  el('adopt').hidden=!empty;
  el('me').textContent=say('My list','قائمتي')+'\n'+describe(mine);
  updateEnquiry();
  el('match').hidden=!peer;
  if(peer){
    const give=numbers(mine,'s',peer,'w'), get=numbers(mine,'w',peer,'s');
    const label=empty ? say('Mark your own pieces above to compare.','حدّد قطعك في الأعلى للمقارنة.') :
      give.length && get.length ? say('You have a two-way match. Check each piece before agreeing.','هناك تطابق في الاتجاهين. تحقّقا من كل قطعة قبل الاتفاق.') :
      say('No two-way match yet.','لا يوجد تطابق في الاتجاهين حتى الآن.');
    el('match').textContent=label+(empty?'':'\n'+say('You can offer','يمكنك أن تعرض')+' · '+join(give)+'\n'+say('You could receive','يمكنك أن تحصل على')+' · '+join(get));
  }
  if(el('grid').children.length!==mine.length) {
    el('grid').replaceChildren(...mine.map((_,i)=>{
      const button=document.createElement('button');
      button.onclick=()=>{mine[i]=mine[i]===mode?'x':mode;show()};
      return button;
    }));
  }
  mine.forEach((m,i)=>{
    const b=el('grid').children[i];
    b.dataset.mark=m;
    b.textContent=({s:'+ ',w:'♡ ',x:''})[m]+(i+1);
    b.setAttribute('aria-label',(i+1)+' · '+names[m]);
    b.setAttribute('aria-pressed',String(m!=='x'));
  });
  for(const id of ['clear','send','copy'])el(id).disabled=empty;
  el('card').hidden=empty;
  el('link').value=empty?'':uri();
  if(!empty)qr(uri());
  // Only the language buttons may carry local draft state. Shared links contain just my side.
  const state = (peer?'swap='+peer:'') + (empty?'':(peer?'&':'')+'draft='+mine.join(''));
  langs.forEach(a=>{
    a.hash=state;
    if (fromArticle) a.search='?journal='+article.dataset.journal;
  });
}
function read(hash) {
  const match=/^#swap=([swx]{2,36})$/.exec(hash);
  return match && valid(match[1]) ? match[1] : '';
}
function openList(){
  const hash=location.hash==='#swap'?'':location.hash, parts=hash.split('&');
  const incoming=read(parts[0]), draft=(incoming?parts[1]:hash.slice(1))||'';
  const local=draft.startsWith('draft=')?draft.slice(6):'';
  const ok=(!hash || incoming || hash.startsWith('#draft=')) &&
    parts.length<=(incoming?2:1) && (!draft || (valid(local)&&(!incoming || local.length===incoming.length)));
  peer=ok?incoming:'';
  mine=Array.from(ok && local ? local : 'x'.repeat(peer.length||9));
  el('note').textContent=ok?'':invalid;
  el('error').textContent=el('paste').value='';
  show();
}
root.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{
  mode=b.dataset.mode;
  root.querySelectorAll('[data-mode]').forEach(x=>x.setAttribute('aria-pressed',String(b===x)));
});
el('count').onchange=()=>{
  const n=Number(el('count').value);
  if(peer || !Number.isInteger(n) || n<2 || n>36 || mine.slice(n).some(m=>m!=='x')) {
    el('note').textContent=say('Clear the higher numbers before reducing the size.','ألغِ اختيارات الأرقام الأكبر قبل تقليل العدد.');
    el('count').value=mine.length;return;
  }
  el('note').textContent='';
  mine=Array.from(mine.join('').padEnd(n,'x').slice(0,n));show();
};
el('clear').onclick=()=>{mine.fill('x');el('note').textContent='';show()};
el('adopt').onclick=()=>{mine=Array.from(peer);peer='';show()};
el('compare').onclick=()=>{
  let incoming='';
  try {
    const u=new URL(el('paste').value.trim());
    if (u.origin===peerURL.origin && paths.includes(u.pathname) && !u.search && !u.username && !u.password) incoming=read(u.hash);
  } catch {}
  if(!incoming || (incoming.length!==mine.length && any())){
    el('error').textContent=!incoming?invalid:say('Different lineup sizes. Use the same lineup photo.','العددان مختلفان. استخدما صورة السلسلة نفسها.');return;
  }
  el('note').textContent=el('error').textContent=el('paste').value='';
  peer=incoming;
  if(!any())mine=Array(peer.length).fill('x');
  el('load').open=false;show();
  el('match').scrollIntoView({block:'center'});
};
el('copy').onclick=async()=>{
  const value=uri();
  try{
    await navigator.clipboard.writeText(value);
    if(value===uri())el('feedback').textContent=say('Link copied. Send the lineup photo too.','تم نسخ الرابط. أرسل صورة السلسلة أيضاً.');
  } catch {
    el('link').select();el('feedback').textContent=say('Copy the selected link.','انسخ الرابط المحدّد.');
  }
};
el('send').hidden=typeof navigator.share!=='function';
el('send').onclick=async()=>{
  try {await navigator.share({title:document.title,text:describe(mine),url:uri()});}
  catch(e){if(e.name!=='AbortError')el('feedback').textContent=say('Use Copy my link instead.','استخدم زر نسخ الرابط.');}
};
window.addEventListener('hashchange',openList);
openList();
root.hidden=false;
