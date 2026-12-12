(() => {
  const root = document.getElementById("wish");
  if (!root) return;
  const ar = document.documentElement.lang === "ar";
  const q = selector => root.querySelector(selector);
  const boxes = [...root.querySelectorAll("input[type=checkbox]")];
  const ids = new Map(boxes.map(box => [box.value, box]));
  const message = q("[data-status]");
  const fallback = q("[readonly]");
  const ask = q("[data-ask]");
  const shop = q("[data-shop]");
  const discovery = q("[data-discovery]");
  const endpoint = new URL(ask.href);
  const languages = document.querySelectorAll("a[hreflang][lang]");
  const fragment = () => {
    const keys = boxes.filter(box => box.checked).map(box => box.value.slice(8));
    return keys.length ? "#list=" + keys.join(",") : "";
  };
  const link = () => root.dataset.url + fragment();
  function update() {
    const chosen = boxes.filter(box => box.checked);
    const empty = !chosen.length;
    q("[data-total]").textContent = ar ? "القطع المختارة " + chosen.length + " من " + boxes.length :
      "Selected " + chosen.length + " of " + boxes.length;
    message.textContent = "";
    fallback.hidden = true;
    q("[data-picks]").replaceChildren(...chosen.map(box => {
      const item = box.closest(".wish-item");
      const row = document.createElement("a");
      row.href = "#" + item.id;
      const img = item.closest(".wish-card").querySelector("img").cloneNode();
      img.alt = "";
      img.sizes = "64px";
      const name = document.createElement("span");
      const position = item.querySelector("small")?.textContent;
      name.textContent = [box.dataset.format, item.querySelector("span").textContent, position].filter(Boolean).join(" · ") + " ";
      name.append(item.querySelector("bdi").cloneNode(true));
      row.append(img, name);
      return row;
    }));
    for (const selector of ["[data-share]", "[data-copy]", "[data-reset]"]) q(selector).disabled = empty;
    languages.forEach(a => { if (new URL(a.href).pathname.endsWith("/animal-carnival-checklist/")) a.hash = fragment(); });
    ask.hidden = empty;
    shop.hidden = empty;
    shop.hash = empty ? "order-sheet" : fragment();
    discovery.closest("label").hidden = empty;
    if (empty) discovery.value = "";
    root.dispatchEvent(new CustomEvent("wish-selection", {detail: link()}));
    const intro = ar ? "مرحباً ميوز، هل تتوفر هذه القطع بالاسم؟ أرجو تأكيد السعر مع التوصيل. المدينة __، الكمية __." :
      "Hello MUSE, can I order these specific pieces? Please confirm the price with delivery. City __, quantity __.";
    const lines = [intro, ...chosen.map(box => box.value)];
    if (discovery.value) lines.push(discovery.dataset.intro + " " + discovery.value);
    endpoint.searchParams.set("text", [...lines, root.dataset.url].join("\n"));
    ask.href = endpoint.href;
  }
  function restore() {
    discovery.value = "";
    const hash = location.hash;
    const seed = hash.startsWith("#pick-") ? document.getElementById(hash.slice(1))?.querySelector("input[type=checkbox]") : null;
    const keys = hash.startsWith("#list=") && hash.length < 400 ? hash.slice(6).split(",").map(k => "DXD-ACP-" + k) : [];
    const valid = keys.length && keys.length <= boxes.length && keys.every(k => ids.has(k)) && new Set(keys).size === keys.length;
    boxes.forEach(box => {
      box.hidden = false;
      box.checked = valid ? keys.includes(box.value) : box === seed;
    });
    update();
    if (hash.startsWith("#list=") && !valid) {
      message.textContent = ar ? "تعذّر فتح هذه القائمة. اطلب الرابط كاملاً." : "This list could not be opened. Ask for the complete link.";
    }
  }
  function keepPicks() {
    update();
    history.replaceState(null, "", location.pathname + location.search + fragment());
  }
  root.addEventListener("change", event => {
    if (event.target === discovery) update();
    else keepPicks();
  });
  q("[data-reset]").onclick = () => {
    boxes.forEach(box => { box.checked = false; });
    keepPicks();
    q("[data-print]").focus({preventScroll:true});
  };
  q("[data-copy]").onclick = async () => {
    const url = link();
    try {
      await navigator.clipboard.writeText(url);
      if (url === link()) message.textContent = ar ? "تم نسخ الرابط" : "Wishlist link copied";
    } catch {
      if (url !== link()) return;
      fallback.value = url;
      fallback.hidden = false;
      fallback.select();
      message.textContent = ar ? "انسخ الرابط المحدّد" : "Copy the selected link";
    }
  };
  if (navigator.share) {
    q("[data-share]").hidden = false;
    q("[data-share]").onclick = async () => {
      try { await navigator.share({title: document.title, url: link()}); }
      catch (e) {
        if (e.name !== "AbortError") message.textContent = ar ? "استخدم زر النسخ" : "Use Copy wishlist link instead";
      }
    };
  }
  q("[data-print]").onclick = () => window.print();
  q(".wish-tools").hidden = false;
  root.addEventListener("click", event => {
    const anchor = event.target.closest('a[href^="#"]');
    if (!anchor || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = document.getElementById(anchor.hash.slice(1));
    if (!target) return;
    event.preventDefault();
    target.tabIndex = -1;
    target.focus({preventScroll:true});
    target.scrollIntoView({block:"start"});
  });
  window.addEventListener("hashchange", () => {
    if (location.hash.startsWith("#list=") || location.hash.startsWith("#pick-") || !location.hash) restore();
  });
  restore();
  if (location.hash.startsWith("#list=")) root.scrollIntoView({block:"start"});
})();
