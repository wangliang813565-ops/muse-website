(() => {
    "use strict";
    const cfg = window.RF_MATERIALS;
    const $ = id => document.getElementById(id);
    const params = new URL(location.href);
    const [hashSku, hashView] = params.hash.slice(1).split("/");
    const codes = Object.keys(cfg.models);
    const choose = (options, value, fallback) => options.includes(value) ? value : fallback;
    const initial = choose(codes, (params.searchParams.get("sku") || hashSku || "").toUpperCase(), "B");
    const views = Object.keys(cfg.views);
    const isGallery = document.body.dataset.page === "renders";
    let current = initial;
    let view = choose(views, params.searchParams.get("view") || hashView, "three");
    let phase = "poster";
    let controller;
    const asset = file => cfg.assets + file;
    const imageURL = (code, angle) => asset(code + "-" + angle + ".webp");
    function href(file, code, angle) {
        const u = new URL(file, location.href);
        u.searchParams.set("sku", code);
        if (angle) u.searchParams.set("view", angle);
        return u.href;
    }
    function updateUrl() {
        const u = new URL(location.href);
        u.hash = "";
        u.searchParams.set("sku", current);
        if (view === "three") u.searchParams.delete("view"); else u.searchParams.set("view", view);
        history.replaceState(null, "", u);
        $("returnReview").href = href(isGallery ? "./" : "renders.html", current, view);
        $("patterns").href = href("patterns.html", current);
    }
    function pressed(attr, value) {
        for (const b of document.querySelectorAll("[data-" + attr + "]")) {
            b.setAttribute("aria-pressed", String(b.dataset[attr] === value));
        }
    }
    function angle(next) {
        view = choose(views, next, "three");
        pressed("view", view);
        const poster = $("poster");
        if (!poster.hidden || isGallery) {
            poster.src = imageURL(current, view);
            poster.alt = cfg.models[current].name + " · " + cfg.views[view];
        }
        if ($("fullImage")) $("fullImage").href = imageURL(current, view);
        updateUrl();
    }
    function show(code) {
        current = code;
        const m = cfg.models[code];
        pressed("code", code);
        $("product").textContent = m.name;
        $("size").textContent = m.size;
        $("description").textContent = m.description;
        $("reference").href = code + ".png";
        if ($("poster")) $("poster").hidden = false;
        angle(view);
    }
    function start(code) {
        controller?.abort();
        controller = new AbortController();
        phase = "loading";
        $("retry").hidden = true;
        $("viewport").setAttribute("aria-busy", "true");
        if (code !== current) view = "three";
        show(code);
    }
    function failed(code) {
        if (code !== current || isGallery) return;
        phase = "failed";
        $("viewport").setAttribute("aria-busy", "false");
        $("status").hidden = false;
        $("status").textContent = "3D 暂未载入，可切换视角查看渲染图。";
        $("retry").hidden = false;
        $("poster").hidden = false;
        angle(view);
    }
    function ready(code) {
        if (code !== current) return;
        phase = "ready";
        $("poster").hidden = true;
        $("viewport").setAttribute("aria-busy", "false");
        $("retry").hidden = true;
    }
    async function getPart(m, n, signal) {
        const size = Math.min(cfg.chunkSize, m.compressedBytes - n * cfg.chunkSize);
        const name = "models/" + m.prefix + "-" + String(n+1).padStart(2, "0") + ".bin";
        let last;
        for (let i=0; i<3; i++) {
            if (signal.aborted) throw new DOMException("Aborted", "AbortError");
            const attempt = new AbortController();
            const stop = () => attempt.abort();
            signal.addEventListener("abort", stop, {once:true});
            const timeout = setTimeout(stop, 35000);
            try {
                const base = cfg.modelOrigins[i % cfg.modelOrigins.length];
                const response = await fetch(base + name, {signal:attempt.signal, credentials:"omit", cache:i ? "reload" : "default"});
                if (!response.ok) throw Error("HTTP " + response.status);
                const part = new Uint8Array(await response.arrayBuffer());
                if (part.length !== size) throw Error("Incomplete model segment");
                return part;
            } catch (error) {
                if (signal.aborted) throw error;
                last = error;
            } finally {
                clearTimeout(timeout);
                signal.removeEventListener("abort", stop);
            }
        }
        throw last;
    }
    async function load(code) {
        const signal = controller.signal;
        const m = cfg.models[code];
        const chunks = Array(m.parts);
        let cursor = 0, received = 0;
        async function worker() {
            while (cursor < chunks.length) {
                const n = cursor++;
                chunks[n] = await getPart(m, n, signal);
                received += chunks[n].length;
                if (signal.aborted) throw new DOMException("Aborted", "AbortError");
                $("status").textContent = received === m.compressedBytes ? "正在铺设绒毛…" :
                    "载入 3D · " + Math.round(received / m.compressedBytes * 100) + "%";
            }
        }
        await Promise.all(Array.from({length: Math.min(4, m.parts)}, worker));
        const packed = new Blob(chunks);
        let buffer;
        if (typeof DecompressionStream === "function") {
            buffer = await new Response(packed.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
        } else {
            const data = window.fflate.gunzipSync(new Uint8Array(await packed.arrayBuffer()));
            buffer = data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength);
        }
        if (buffer.byteLength !== m.bytes) throw Error("Incomplete GLB");
        if (crypto.subtle) {
            const digest = await crypto.subtle.digest("SHA-256", buffer);
            const hex = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, "0")).join("");
            if (hex !== m.sha256) throw Error("Incorrect GLB digest");
        }
        return buffer;
    }
    window.rfOnline = {initial: () => initial, view: () => view, isReady: () => phase === "ready", start, load, angle, ready, failed};
    show(initial);
    for (const btn of document.querySelectorAll("[data-code]")) btn.onclick = () => {
        if (btn.dataset.code !== current) view = "three";
        show(btn.dataset.code);
    };
    for (const btn of document.querySelectorAll("[data-view]")) btn.onclick = () => angle(btn.dataset.view);
    if (!isGallery) {
        $("retry").onclick = () => window.modelcheck ? window.modelcheck.select(current) : location.reload();
        window.addEventListener("error", event => {
            if (!window.modelcheck && (event.target?.id === "engine" || event.message)) failed(current);
        }, true);
    }
})();
