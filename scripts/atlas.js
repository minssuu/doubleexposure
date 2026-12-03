/* 세계관 지도 페이지
   content/atlas.js의 위도·경도로 선 지도(라인워크)를 그리고, 장소를 누르면 아래에 설명을 띄웁니다.
   서울·미니애폴리스처럼 장소가 몰린 곳은 묶음 표시를 누르면 확대됩니다.
   탑승권 버튼을 누르면 구름 사이로 비행기가 지나가며 한국 ↔ 미국 지도가 바뀝니다. */
(() => {
  "use strict";
  const NS = "http://www.w3.org/2000/svg";
  const svgEl = (tag, attrs = {}, cls) => {
    const node = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
    if (cls) node.setAttribute("class", cls);
    return node;
  };
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const KM_PER_DEG = 111.32;

  // 점 목록을 부드러운 곡선 경로로 (Catmull-Rom → 베지어)
  function smoothPath(pts, closed) {
    if (pts.length < 2) return "";
    const p = closed ? [pts.at(-1), ...pts, pts[0], pts[1]] : [pts[0], ...pts, pts.at(-1)];
    let d = "M" + pts[0][0].toFixed(1) + " " + pts[0][1].toFixed(1);
    const last = closed ? pts.length : pts.length - 1;
    for (let i = 1; i <= last; i++) {
      const p0 = p[i - 1], p1 = p[i], p2 = p[i + 1], p3 = p[i + 2];
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
      const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += "C" + [c1, c2, p2].map(q => q[0].toFixed(1) + " " + q[1].toFixed(1)).join(" ");
    }
    return d + (closed ? "Z" : "");
  }

  window.createAtlas = function createAtlas({el, icon, play, motion, reduced, sfx, host, image}) {
    const data = window.ATLAS || {};
    let country = "korea";

    function makePage() {
      const page = el("div","atlas-page");
      const hero = el("div","world-hero atlas-hero");
      if (image) hero.style.setProperty("--photo", "url(" + JSON.stringify(new URL(image, document.baseURI).href) + ")");
      const head = el("div","atlas-title");
      head.append(el("small","","WORLD MAP"), el("h1","","세계관"), el("p","","지도 위 장소를 눌러 보세요."));
      hero.append(head);
      const card = el("section","atlas-card");
      const stage = el("div","atlas-stage");
      const ticketSlot = el("div","atlas-ticket-slot");
      page.append(hero, card, ticketSlot);
      let map = null;
      const build = () => {
        map?.destroy();
        map = buildMap(data[country], card);
        ticketSlot.replaceChildren(makeTicket(data[country].ticket));
      };
      function makeTicket(t) {
        const ticket = el("button","atlas-ticket");
        ticket.setAttribute("aria-label", t.label + " 가는 탑승권 — 누르면 " + t.toName + " 지도로 이동");
        const main = el("span","tk-main");
        const route = el("span","tk-route");
        route.append(el("b","",t.from), el("i","tk-plane"), el("b","",t.to));
        route.querySelector(".tk-plane").innerHTML = '<svg viewBox="0 0 24 24"><path d="M2.5 13.2 21 7.6c.9-.3 1.5.9.7 1.4L6.6 17.4l-3.1-1.3 2-1.2-3.5-1.1z" fill="currentColor" stroke="none"/></svg>';
        const names = el("span","tk-names");
        names.append(el("span","",t.fromName), el("span","",t.toName));
        main.append(el("small","tk-kicker","BOARDING PASS · 탑승권"), route, names);
        const stub = el("span","tk-stub");
        stub.append(el("small","","GATE"), el("strong","",t.label), icon("arrow"));
        ticket.append(main, stub);
        ticket.addEventListener("click", () => fly(t));
        return ticket;
      }
      let flying = false;
      function fly(t) {
        if (flying) return;
        flying = true;
        sfx("jet");
        const next = country === "korea" ? "usa" : "korea";
        const swap = () => { country = next; build(); };
        if (reduced.matches) {
          card.style.opacity = "0";
          setTimeout(() => { swap(); card.style.opacity = ""; flying = false; }, 220);
          return;
        }
        const layer = el("div","flight");
        layer.setAttribute("aria-hidden","true");
        const sky = el("div","flight-sky");
        layer.append(sky);
        const clouds = [];
        for (let n = 0; n < 14; n++) {
          const c = el("i","cloud");
          const size = 38 + (n * 37) % 46;
          c.style.width = size + "%";
          c.style.top = ((n * 23) % 96 - 12) + "%";
          c.style.left = (60 + (n * 41) % 70) + "%";
          layer.append(c);
          clouds.push(c);
        }
        const plane = el("div","flight-plane");
        plane.innerHTML = '<svg viewBox="0 0 64 64"><path d="M4 35.5 58 18c2.6-.8 4.2 2.6 1.9 4.1L17 47.5l-8.6-3.7 5.6-3.4L4 37.3z" fill="#f3f6fa" stroke="none"/><path d="m24 31.5-5.4-14.3 5.2-1.6 13.2 10.4z" fill="#dfe7f0" stroke="none"/></svg>';
        const trail = el("i","flight-trail");
        layer.append(trail, plane);
        host.append(layer);
        const HW = host.clientWidth, HH = host.clientHeight;
        const D = 2300;
        const run = (node, frames, opts) => node.animate(frames, {fill:"forwards", ...opts});
        run(sky, [{opacity:0},{opacity:1, offset:.28},{opacity:1, offset:.62},{opacity:0}], {duration:D, easing:"ease-in-out"});
        clouds.forEach((c, n) => {
          const speed = .8 + (n % 5) * .12;
          run(c, [{transform:"translateX(0) scale(" + (.8 + n % 3 * .15) + ")", opacity:0},
            {opacity:.95, offset:.25},{opacity:.95, offset:.7},
            {transform:"translateX(-" + (190 * speed) + "%) scale(" + (1.15 + n % 3 * .1) + ")", opacity:0}],
            {duration:D, delay:n * 18, easing:"cubic-bezier(.45,.05,.55,.95)"});
        });
        run(plane, [{transform:`translate(${-.3 * HW}px, ${.72 * HH}px) rotate(-16deg) scale(.7)`},{transform:`translate(${1.2 * HW}px, ${-.12 * HH}px) rotate(-22deg) scale(1.15)`}],
          {duration:D * .82, delay:D * .08, easing:"cubic-bezier(.3,.1,.4,1)"});
        run(trail, [{opacity:0, transform:`translate(${-.25 * HW}px, ${.72 * HH}px) rotate(-19deg) scaleX(0)`},{opacity:.7, offset:.4},{opacity:0, transform:`translate(${.1 * HW}px, ${.4 * HH}px) rotate(-19deg) scaleX(1)`}],
          {duration:D * .9, delay:D * .1, easing:"ease-out"});
        setTimeout(swap, D * .48);
        setTimeout(() => { layer.remove(); flying = false; }, D + 140);
      }
      build();
      page.destroy = () => map?.destroy();
      return page;
    }

    // ── 지도 한 장 (나라 하나) ──
    function buildMap(conf, card) {
      const b = conf.bounds;
      const midLat = (b.north + b.south) / 2;
      const cos = Math.cos(midLat * Math.PI / 180);
      const S = 1000 / ((b.east - b.west) * cos);
      const W = 1000, H = (b.north - b.south) * S;
      const P = (lat, lon) => [(lon - b.west) * cos * S, (b.north - lat) * S];
      const PP = pts => pts.map(([la, lo]) => P(la, lo));

      const head = el("header","atlas-head");
      const tag = el("span","atlas-code", conf.code);
      const name = el("strong","atlas-name", conf.name);
      const out = el("button","atlas-out");
      out.append(icon("back"), el("span","","전체 지도"));
      out.hidden = true;
      head.append(tag, name, out);
      const frame = el("div","atlas-map");
      frame.style.aspectRatio = W + " / " + H;
      const svg = svgEl("svg", {viewBox:"0 0 " + W + " " + H, role:"img", "aria-label":conf.name + " 지도"});
      const defs = svgEl("defs");
      const hatchId = "hatch-" + conf.code;
      const pat = svgEl("pattern", {id:hatchId, width:9, height:9, patternUnits:"userSpaceOnUse", patternTransform:"rotate(35)"});
      pat.append(svgEl("line", {x1:0, y1:0, x2:0, y2:9}, "hatch"));
      defs.append(pat);
      svg.append(defs);
      const g = name => { const n = svgEl("g", {}, name); svg.append(n); return n; };
      const layers = {sea:g("sea"), land:g("land"), grid:g("grid"), water:g("water"), detail:g("detail"), rivers:g("rivers"), borders:g("borders"), marks:g("marks"), labels:g("labels"), spots:g("spots")};
      // 바다(빗금) → 육지
      if (conf.land) {
        layers.sea.append(svgEl("rect", {x:-W, y:-H, width:W * 3, height:H * 3, fill:"url(#" + hatchId + ")"}));
        for (const poly of conf.land) layers.land.append(svgEl("path", {d:smoothPath(PP(poly), true)}, "land-shape"));
      }
      if (conf.state) {
        layers.land.append(svgEl("path", {d:smoothPath(PP(conf.state), true)}, "state-shape"));
      }
      for (const poly of conf.water || []) layers.water.append(svgEl("path", {d:smoothPath(PP(poly), true), fill:"url(#" + hatchId + ")"}, "lake-shape"));
      const ellipse = (L, parent) => {
        const [cx, cy] = P(L.lat, L.lon);
        parent.append(svgEl("ellipse", {cx, cy, rx:L.rx * cos * S, ry:L.ry * S}, "lake"));
      };
      for (const L of conf.lakes || []) ellipse(L, layers.water);
      // 위도·경도 눈금(옅은 점선)
      const step = (b.east - b.west) > 3 ? 1 : .25;
      for (let lat = Math.ceil(b.south / step) * step; lat < b.north; lat += step) {
        const [, y] = P(lat, b.west);
        layers.grid.append(svgEl("line", {x1:0, y1:y, x2:W, y2:y}, "graticule"));
      }
      for (let lon = Math.ceil(b.west / step) * step; lon < b.east; lon += step) {
        const [x] = P(b.north, lon);
        layers.grid.append(svgEl("line", {x1:x, y1:0, x2:x, y2:H}, "graticule"));
      }
      for (const br of conf.bridges || []) layers.borders.append(svgEl("path", {d:"M" + PP(br).map(q => q.join(" ")).join("L")}, "bridge"));
      for (const r of conf.rivers || []) {
        const d = smoothPath(PP(r.pts), false);
        layers.rivers.append(svgEl("path", {d, "stroke-width":(r.width * S / 1000).toFixed(2)}, "river-band"));
        layers.rivers.append(svgEl("path", {d}, "river-line" + (r.width < 2.5 ? " minor" : "")));
      }
      for (const bd of conf.borders || []) layers.borders.append(svgEl("path", {d:smoothPath(PP(bd), true)}, "border"));
      if (conf.state) layers.borders.append(svgEl("path", {d:smoothPath(PP(conf.state), true)}, "state-line"));

      // 화면 크기와 상관없이 같은 크기로 보여야 하는 것들(글자·핀·산 표시)
      const fixed = [];
      const pinAt = (lat, lon, parent, cls) => {
        const [x, y] = P(lat, lon);
        const node = svgEl("g", {}, cls);
        node.dataset.x = x; node.dataset.y = y;
        parent.append(node);
        fixed.push(node);
        return node;
      };
      for (const [la, lo] of conf.mountains || []) {
        const m = pinAt(la, lo, layers.marks, "mount overview");
        m.append(svgEl("path", {d:"M-7 3 L-2 -4 L1 0 L3 -2 L8 3"}));
      }
      const addLabel = (L, parent, extra = "") => {
        const node = pinAt(L.lat, L.lon, parent, "lbl " + (L.size || "s") + extra);
        const text = svgEl("text", {"text-anchor":"middle", "dominant-baseline":"middle", transform:L.rot ? "rotate(" + L.rot + ")" : ""});
        text.textContent = L.t;
        node.append(text);
      };
      for (const L of conf.labels || []) addLabel(L, layers.labels, " overview");

      // 확대 지역: 길·공원·지명은 확대했을 때만 보입니다.
      const zoomGroups = {};
      for (const [key, z] of Object.entries(conf.zooms || {})) {
        const zg = svgEl("g", {}, "zoom-detail z-" + key);
        layers.detail.append(zg);
        for (const r of z.roads || []) zg.append(svgEl("path", {d:smoothPath(PP(r), false)}, "road"));
        for (const pk of z.parks || []) zg.append(svgEl("path", {d:smoothPath(PP(pk), true)}, "park"));
        for (const L of z.lakes || []) {
          const [cx, cy] = P(L.lat, L.lon);
          zg.append(svgEl("ellipse", {cx, cy, rx:L.rx * cos * S, ry:L.ry * S}, "lake small-lake"));
        }
        const zl = svgEl("g", {}, "zoom-labels z-" + key);
        layers.labels.append(zl);
        for (const L of z.labels || []) addLabel(L, zl);
        zoomGroups[key] = [zg, zl];
      }

      // 장소 핀
      const spotNodes = new Map();
      const sideOf = {};
      // 글자가 겹치지 않도록 장소마다 이름표 방향을 정해 둡니다.
      const SIDE = {icn:"b", church:"t", kang:"b", hq:"r", artcenter:"r", office:"b", "jen-seoul":"t", bennett:"b", "jen-apt":"l", northfield:"r", umn:"b"};
      for (const s of conf.spots) {
        const node = pinAt(s.lat, s.lon, layers.spots, "spot" + (s.zoom ? " in-zoom z-" + s.zoom : " overview"));
        node.setAttribute("tabindex","0");
        node.setAttribute("role","button");
        node.setAttribute("aria-label", s.title + " — " + s.place);
        node.append(svgEl("circle", {r:13}, "spot-hit"), svgEl("circle", {r:9}, "spot-ring"), svgEl("circle", {r:4.6}, "spot-dot"));
        const side = SIDE[s.id] || "r";
        sideOf[s.id] = side;
        const pos = {r:[12, 0, "start"], l:[-12, 0, "end"], t:[0, -15, "middle"], b:[0, 17, "middle"]}[side];
        const t = svgEl("text", {x:pos[0], y:pos[1], "text-anchor":pos[2], "dominant-baseline":"middle"}, "spot-name");
        t.textContent = s.short || s.title;
        node.append(t);
        const choose = () => select(s.id, true);
        node.addEventListener("click", choose);
        node.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(); } });
        spotNodes.set(s.id, node);
      }
      // 묶음 표시(서울 4곳 / Minneapolis 3곳)
      const clusterNodes = {};
      for (const [key, z] of Object.entries(conf.zooms || {})) {
        const node = pinAt(z.lat, z.lon, layers.spots, "cluster overview");
        node.setAttribute("tabindex","0");
        node.setAttribute("role","button");
        node.setAttribute("aria-label", z.label + " 확대해서 보기");
        const label = z.label + "  " + z.count;
        const w = 22 + label.length * 7.6;
        node.append(svgEl("circle", {r:16}, "cluster-pulse"));
        node.append(svgEl("rect", {x:-w / 2, y:-13, width:w, height:26, rx:13}, "cluster-pill"));
        const t = svgEl("text", {"text-anchor":"middle", "dominant-baseline":"middle", y:.5});
        t.textContent = label;
        node.append(t);
        const go = () => { sfx("tap"); zoomTo(key); };
        node.addEventListener("click", go);
        node.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
        clusterNodes[key] = node;
      }

      const overlay = el("div","atlas-overlay");
      const scale = el("div","atlas-scale");
      scale.append(el("i"), el("span"));
      const compass = el("div","atlas-compass");
      compass.innerHTML = '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="15" class="c-ring"/><path d="M20 6 23.5 20 20 34 16.5 20Z" class="c-needle"/><path d="M20 6 23.5 20 16.5 20Z" class="c-north"/></svg><b>N</b>';
      overlay.append(scale, compass);
      if (conf.inset) {
        const ib = conf.inset.bounds;
        const icos = Math.cos(37 * Math.PI / 180);
        const iS = 100 / ((ib.east - ib.west) * icos);
        const IP = ([la, lo]) => [(lo - ib.west) * icos * iS, (ib.north - la) * iS];
        const ih = (ib.north - ib.south) * iS;
        const inset = svgEl("svg", {viewBox:"-4 -4 108 " + (ih + 8)}, "atlas-inset");
        inset.append(svgEl("path", {d:smoothPath(conf.inset.outline.map(IP), true)}, "inset-us"));
        inset.append(svgEl("path", {d:"M" + conf.state.map(IP).map(q => q[0].toFixed(1) + " " + q[1].toFixed(1)).join("L") + "Z"}, "inset-mn"));
        const box = el("div","atlas-inset-box");
        box.append(inset, el("small","","USA"));
        overlay.append(box);
      }
      frame.append(svg, overlay);

      const info = el("div","atlas-info");
      info.setAttribute("aria-live","polite");
      const list = el("div","atlas-list");
      for (const s of conf.spots) {
        const chip = el("button","atlas-chip");
        chip.dataset.spot = s.id;
        chip.append(el("i"), el("span","",s.title));
        chip.addEventListener("click", () => select(s.id, true, true));
        list.append(chip);
      }
      card.replaceChildren(head, frame, info, list);
      card.dataset.country = conf.code.toLowerCase();

      // ── 보기 상자(viewBox) 움직임 ──
      let view = [0, 0, W, H], zoomKey = "", anim = 0;
      const boxFor = key => {
        if (!key) return [0, 0, W, H];
        const zb = conf.zooms[key].bounds;
        const [x0, y0] = P(zb.north, zb.west), [x1, y1] = P(zb.south, zb.east);
        let w = x1 - x0, h = y1 - y0;
        const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
        // 지도 칸 비율에 맞춰 넓힘
        if (w / h > W / H) h = w * H / W; else w = h * W / H;
        return [cx - w / 2, cy - h / 2, w, h];
      };
      let pxPerUnit = 1;
      function paint() {
        svg.setAttribute("viewBox", view.map(v => v.toFixed(2)).join(" "));
        const k = view[2] / Math.max(1, frame.clientWidth);   // 화면 1px = 지도 몇 단위
        pxPerUnit = 1 / k;
        for (const node of fixed) node.setAttribute("transform", "translate(" + node.dataset.x + " " + node.dataset.y + ") scale(" + k.toFixed(4) + ")");
        // 축척 막대
        const kmPerPx = k * KM_PER_DEG / S;
        const nice = [.1,.2,.5,1,2,5,10,20,50,100,200,500].find(v => v / kmPerPx >= 46) || 500;
        scale.firstChild.style.width = (nice / kmPerPx).toFixed(1) + "px";
        scale.lastChild.textContent = nice < 1 ? Math.round(nice * 1000) + " m" : nice + " km";
      }
      function zoomTo(key, then) {
        cancelAnimationFrame(anim);
        const from = view.slice(), to = boxFor(key);
        zoomKey = key;
        card.classList.toggle("zoomed", Boolean(key));
        for (const [k2, [zg, zl]] of Object.entries(zoomGroups)) { zg.classList.toggle("on", k2 === key); zl.classList.toggle("on", k2 === key); }
        svg.classList.toggle("is-zoomed", Boolean(key));
        svg.dataset.zoom = key;
        out.hidden = !key;
        name.textContent = key ? conf.zooms[key].name : conf.name;
        if (key && selected && conf.spots.find(s => s.id === selected)?.zoom !== key) clearSelection();
        if (!key && selected && conf.spots.find(s => s.id === selected)?.zoom) clearSelection();
        const dur = reduced.matches ? 1 : 950;
        const t0 = performance.now();
        const step = now => {
          const t = Math.min(1, (now - t0) / dur), e = ease(t);
          const w = from[2] * Math.pow(to[2] / from[2], e);
          const f = Math.abs(from[2] - to[2]) < 1e-6 ? e : (from[2] - w) / (from[2] - to[2]);
          const cx = (from[0] + from[2] / 2) + ((to[0] + to[2] / 2) - (from[0] + from[2] / 2)) * f;
          const cy = (from[1] + from[3] / 2) + ((to[1] + to[3] / 2) - (from[1] + from[3] / 2)) * f;
          const h = w * from[3] / from[2];
          view = [cx - w / 2, cy - h / 2, w, h];
          paint();
          if (t < 1) anim = requestAnimationFrame(step); else { view = to; paint(); then?.(); }
        };
        anim = requestAnimationFrame(step);
      }
      out.addEventListener("click", () => { sfx("tap"); zoomTo(""); });

      // ── 장소 고르기 ──
      let selected = "";
      function clearSelection() {
        selected = "";
        for (const n of spotNodes.values()) n.classList.remove("on");
        for (const c of list.children) c.classList.remove("on");
        showInfo(null);
      }
      function showInfo(s) {
        info.replaceChildren();
        if (!s) {
          info.classList.remove("filled");
          info.append(el("p","atlas-hint", zoomKey ? "확대한 지도에서 장소를 골라 보세요." : "핀을 누르면 장소 이야기가 여기 떠요."));
          return;
        }
        info.classList.add("filled");
        const top = el("div","ai-top");
        top.append(el("small","ai-place", s.place));
        if (s.who) top.append(el("span","ai-who", s.who));
        info.append(top, el("h2","", s.title), el("p","", s.text));
        if (!reduced.matches) info.animate([{opacity:0, translate:"0 6px"},{opacity:1, translate:"0 0"}], {duration:420, easing:"cubic-bezier(.25,.8,.25,1)"});
      }
      function select(id, sound, fromList) {
        const s = conf.spots.find(x => x.id === id);
        if (!s) return;
        if (sound) sfx("tap");
        const apply = () => {
          selected = id;
          for (const [k2, n] of spotNodes) n.classList.toggle("on", k2 === id);
          for (const c of list.children) c.classList.toggle("on", c.dataset.spot === id);
          showInfo(s);
          if (fromList) info.scrollIntoView?.({block:"nearest", behavior:reduced.matches ? "auto" : "smooth"});
        };
        const need = s.zoom || "";
        if (need !== zoomKey) zoomTo(need, apply); else apply();
      }
      showInfo(null);
      const ro = new ResizeObserver(paint);
      ro.observe(frame);
      requestAnimationFrame(paint);
      return {destroy() { ro.disconnect(); cancelAnimationFrame(anim); }};
    }

    return {makePage};
  };
})();
