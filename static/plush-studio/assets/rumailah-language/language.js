(() => {
    "use strict";
    const words = window.RF_TRANSLATIONS;
    const reverse = new Map(Object.entries(words).map(([zh,en])=>[en,zh]));
    const savedKey = "muse.plush.language";
    const fields = ["alt","title","aria-label","placeholder"];
    const originals = new WeakMap();
    const currentURL = new URL(location.href);
    let saved;
    try { saved = localStorage.getItem(savedKey); } catch {}
    const requested = currentURL.searchParams.get("lang");
    const isLanguage = l => l === "en" || l === "zh";
    let lang = isLanguage(requested) ? requested : currentURL.pathname.endsWith(".en.html") ? "en" :
        isLanguage(saved) ? saved : /^en\b/i.test(navigator.language || "") ? "en" : "zh";

    function pathFor(url, l) {
        const matches = url.pathname.match(/^(.*\/plush-studio\/(?:rumailah-farm\/)?)(?:(index|patterns|renders)(?:\.en)?\.html)?$/);
        if (!matches || url.origin !== location.origin) return null;
        const stem = matches[2] || "index";
        url.pathname = matches[1] + (l === "en" ? stem+".en.html" : stem === "index" ? "" : stem+".html");
        url.searchParams.set("lang",l);
        return url;
    }
    function translated(s) {
        if (Object.hasOwn(words,s)) return words[s];
        let m;
        if ((m=s.match(/^正在加载(.+)…$/))) return "Loading "+(words[m[1]] || m[1])+"…";
        if ((m=s.match(/^载入 3D\s*·\s*(\d+%)$/))) return "Loading 3D · "+m[1];
        if ((m=s.match(/^裁\s*(\d+)\s*片\s*·\s*单边缝份\s*([\d.]+)\s*mm$/))) return "Cut "+m[1]+" · Seam allowance "+m[2]+" mm ";
        if ((m=s.match(/^打印第\s*(\d+)\s*页\s*↗$/))) return "Print page "+m[1]+" ↗";
        if ((m=s.match(/^查看配片\s*(.+)$/))) return "Inspect matching piece "+m[1];
        if ((m=s.match(/^已生成\s*(\d+)\s*片、(\d+)\s*对配缝。先实量首页\s*50\s*mm\s*校准框。$/))) return m[1]+" panels and "+m[2]+" seam pairs generated. Measure the 50 mm calibration square on the first page.";
        if ((m=s.match(/^未导出。(.*)$/))) return "Export failed. "+(words[m[1]] || m[1]);
        if ((m=s.match(/^(.+) · ([^·]+)。拖动查看正反面，选择「全部部件」返回。$/))) return (words[m[1]] || m[1])+" · "+(words[m[2]] || m[2])+". Rotate to inspect both sides. Choose All parts to return.";
        return s;
    }
    function mapField(node,key,value,write) {
        if (!value || !value.trim()) return;
        let state=originals.get(node);
        if (!state) {state={};originals.set(node,state);}
        const old=state[key];
        const clean=value.trim();
        const source = old && old.shown === value ? old.source : value.replace(clean,reverse.get(clean)||clean);
        const keyText=source.trim();
        const next=lang==="en" ? source.replace(keyText,()=>translated(keyText)) : source;
        state[key]={source,shown:next};
        if(next!==value)write(next);
    }
    function refreshAnchor(a) {
        if(!a.hasAttribute("href"))return;
        const choice=a.dataset.rfLang;
        const source=choice ? new URL(location.href) : new URL(a.getAttribute("href"),location.href);
        if (!choice && (a.hasAttribute("download") || a.getAttribute("href")==="#" || !a.getAttribute("href")))return;
        const out=pathFor(source,choice || lang);
        if(!out)return;
        if(a.href!==out.href)a.href=out.href;
        if(choice){
            if(choice===lang){if(a.getAttribute("aria-current")!=="true")a.setAttribute("aria-current","true");}
            else a.removeAttribute("aria-current");
        }
    }
    function localize(node) {
        if(node.nodeType===Node.TEXT_NODE){
            if(!node.parentElement || node.parentElement.closest("script,style,[data-rf-switch]"))return;
            mapField(node,"text",node.nodeValue,changed=>{node.nodeValue=changed;});
            return;
        }
        if(node.nodeType!==Node.ELEMENT_NODE || /^(SCRIPT|STYLE)$/.test(node.tagName))return;
        if(node.matches("a"))refreshAnchor(node);
        if(node.matches("[data-rf-switch]")) {
            const label=lang==="en"?"Language":"语言";
            if(node.getAttribute("aria-label")!==label)node.setAttribute("aria-label",label);
            node.querySelectorAll("a").forEach(refreshAnchor);
            return;
        }
        for(const key of fields)if(node.hasAttribute(key))mapField(node,key,node.getAttribute(key),s=>node.setAttribute(key,s));
        if(node.matches("meta[name=description]"))mapField(node,"content",node.content,s=>{node.content=s;});
        for(const child of node.childNodes)localize(child);
    }
    function syncLocation(){
        const u=pathFor(new URL(location.href), lang);
        if(u && u.href!==location.href)history.replaceState(history.state,"",u);
        document.querySelectorAll("[data-rf-lang]").forEach(refreshAnchor);
    }
    function apply(next,persist){
        lang=next;
        document.documentElement.lang=lang==="en"?"en":"zh-CN";
        if(persist){try{localStorage.setItem(savedKey,lang);}catch{}}
        syncLocation();
        localize(document.head);
        localize(document.body);
        const canonical=document.querySelector('link[rel="canonical"]');
        if(canonical){const out=new URL(location.pathname,"https://toys.aimuse.ae");canonical.href=out.href;}
    }
    document.addEventListener("click",event=>{
        const a=event.target.closest?.("a[data-rf-lang]");
        if(!a || event.defaultPrevented || event.button!==0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey)return;
        event.preventDefault();apply(a.dataset.rfLang,true);
    });
    apply(lang,false);
    new MutationObserver(records=>{
        const changed=new Set();
        for(const r of records){
            if(r.type==="childList")for(const n of r.addedNodes)changed.add(n);
            else if(r.type==="attributes" && r.attributeName==="href"){
                if(r.target.tagName==="A")refreshAnchor(r.target);
            } else changed.add(r.target);
        }
        changed.forEach(localize);
        document.querySelectorAll("[data-rf-lang]").forEach(refreshAnchor);
    }).observe(document.documentElement,{childList:true,characterData:true,subtree:true,attributes:true,attributeFilter:[...fields,"href","content"]});
    window.RF_LANGUAGE={get:()=>lang,set:l=>{if(isLanguage(l))apply(l,true);}};
})();
