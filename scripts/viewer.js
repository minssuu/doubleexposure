"use strict";
/* 소품 크게 보기: 한 장짜리(네컷·여권·사진)는 크게 띄우고,
   book:true(일기장·앨범)는 한 장씩 넘기며 책장 넘김 소리를 냅니다. */
function createViewer({frame, motion, play, reduced, onPage, onOpen, onRequestClose}) {
  let overlay = null, stage = null, item = null, index = 0, turning = null, lastFocus = null;
  let flipped = false, flipping = null;

  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function makePage(n) {
    const page = el("div","iv-page");
    const img = el("img");
    img.src = item.pages[n];
    img.alt = item.title + (item.pages.length > 1 ? " " + (n + 1) + "쪽" : "");
    img.draggable = false;
    page.append(img);
    return page;
  }
  function preload(n) {
    if (n < 0 || n >= item.pages.length) return;
    const img = new Image();
    img.src = item.pages[n];
  }
  function paint() {
    const many = item.pages.length > 1;
    overlay.classList.toggle("single", !many);
    // 앞뒷면 사진은 안내 문구 없이 둡니다 — 눌러 본 사람만 뒷면을 발견하는 이스터에그.
    overlay.querySelector(".iv-count").textContent = many && !item.back ? (index + 1) + " / " + item.pages.length : "";
    overlay.querySelector(".iv-prev").disabled = index === 0;
    overlay.querySelector(".iv-next").disabled = index === item.pages.length - 1;
    preload(index + 1);
    preload(index - 1);
  }
  function go(dir) {
    const target = index + dir;
    if (!overlay || target < 0 || target >= item.pages.length) {
      if (overlay) play(stage.lastElementChild, [{translate:(dir * -14) + "px 0"}], motion.press);
      return;
    }
    if (turning) turning.finish();
    const old = stage.lastElementChild;
    const fresh = makePage(target);
    index = target;
    paint();
    onPage?.();
    if (reduced.matches) { old.remove(); stage.append(fresh); return; }
    const timing = {duration:640, easing:"cubic-bezier(.45,.05,.25,1)"};
    if (!item.book) {
      stage.append(fresh);
      play(fresh, [{opacity:0, translate:(dir * 40) + "px 0"}], motion.ui);
      const out = old.animate([{opacity:1},{opacity:0}], {duration:200, fill:"forwards"});
      out.finished.then(() => old.remove()).catch(() => old.remove());
      return;
    }
    // 책장 넘김: 페이지 틀 안에서만 닦아 내듯 넘어가고, 접히는 가장자리에 그림자가 따라갑니다.
    const curl = el("i","iv-curl");
    stage.append(curl);
    const edge = dir > 0 ? ["100%","0%"] : ["0%","100%"];
    curl.animate([{left:edge[0], opacity:0},{opacity:1, offset:.12},{opacity:1, offset:.85},{left:edge[1], opacity:0}], timing);
    if (dir > 0) {
      stage.insertBefore(fresh, old);
      old.classList.add("turning");
      turning = old.animate([{clipPath:"inset(0 0% 0 0)"},{clipPath:"inset(0 100% 0 0)"}], timing);
      fresh.animate([{filter:"brightness(.82)"},{filter:"brightness(1)"}], timing);
      turning.finished.then(() => old.remove()).catch(() => old.remove()).finally(() => { turning = null; curl.remove(); });
    } else {
      stage.insertBefore(fresh, curl);
      fresh.classList.add("turning");
      turning = fresh.animate([{clipPath:"inset(0 100% 0 0)"},{clipPath:"inset(0 0% 0 0)"}], timing);
      old.animate([{filter:"brightness(1)"},{filter:"brightness(.82)"}], {...timing, fill:"forwards"});
      turning.finished.then(() => { old.remove(); fresh.classList.remove("turning"); })
        .catch(() => old.remove()).finally(() => { turning = null; curl.remove(); });
    }
  }
  // 앞뒷면이 있는 사진: 누를 때마다 제자리에서 뒤집힙니다.
  function flip() {
    if (!overlay || !item.back || flipping) return;
    const img = stage.lastElementChild.querySelector("img");
    const swap = () => {
      flipped = !flipped;
      img.src = flipped ? item.back : item.pages[0];
      img.alt = item.title + (flipped ? " 뒷면" : "");
      paint();
    };
    onPage?.();
    if (reduced.matches) { swap(); return; }
    stage.style.transformOrigin = "50% 50%";
    flipping = stage.animate([{transform:"perspective(1600px) rotateY(0deg)"},{transform:"perspective(1600px) rotateY(90deg)"}], {duration:230, easing:"cubic-bezier(.45,0,1,1)"});
    flipping.finished.then(() => {
      swap();
      return stage.animate([{transform:"perspective(1600px) rotateY(-90deg)"},{transform:"perspective(1600px) rotateY(0deg)"}], {duration:380, easing:"cubic-bezier(0,0,.2,1)"}).finished;
    }).catch(() => {}).finally(() => { flipping = null; });
  }
  function onKey(event) {
    if (!overlay) return;
    if (event.key === "ArrowRight") go(1);
    else if (event.key === "ArrowLeft") go(-1);
    else if (event.key === "Escape") { event.stopPropagation(); onRequestClose(); }
    else if ((event.key === "Enter" || event.key === " ") && item?.back) { event.preventDefault(); flip(); }
  }
  function open(data, origin) {
    onOpen?.(data);
    if (overlay) teardown();
    item = data;
    index = 0;
    flipped = false;
    if (data.back) new Image().src = data.back;
    lastFocus = document.activeElement;
    overlay = el("div","iv-overlay" + (data.book ? " book" : "") + (data.back ? " flippable" : ""));
    overlay.setAttribute("role","dialog");
    overlay.setAttribute("aria-modal","true");
    overlay.setAttribute("aria-label", data.title);
    const backdrop = el("div","iv-backdrop");
    const head = el("div","iv-head");
    head.append(el("b","iv-title",data.title), el("span","iv-count"));
    const close = el("button","iv-close");
    close.innerHTML = '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>';
    close.setAttribute("aria-label","닫기");
    stage = el("div","iv-stage");
    stage.append(makePage(0));
    const nav = el("div","iv-nav");
    const prev = el("button","iv-btn iv-prev");
    prev.innerHTML = '<svg viewBox="0 0 24 24"><path d="m14.5 5-7 7 7 7"/></svg>';
    prev.setAttribute("aria-label","앞 장");
    const next = el("button","iv-btn iv-next");
    next.innerHTML = '<svg viewBox="0 0 24 24"><path d="m9.5 5 7 7-7 7"/></svg>';
    next.setAttribute("aria-label","다음 장");
    nav.append(prev, next);
    overlay.append(backdrop, head, stage, nav, close);
    frame.append(overlay);
    paint();
    backdrop.addEventListener("click", () => onRequestClose());
    close.addEventListener("click", () => onRequestClose());
    prev.addEventListener("click", () => go(-1));
    next.addEventListener("click", () => go(1));
    let start = null;
    stage.addEventListener("pointerdown", e => { start = {x:e.clientX, y:e.clientY}; });
    stage.addEventListener("pointerup", e => {
      if (!start) return;
      const dx = e.clientX - start.x, dy = e.clientY - start.y;
      start = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
      else if (Math.abs(dx) < 8 && Math.abs(dy) < 8) flip();
    });
    document.addEventListener("keydown", onKey);
    const box = stage.getBoundingClientRect();
    if (origin) stage.style.transformOrigin = (origin.x - box.left) + "px " + (origin.y - box.top) + "px";
    play(stage, [{scale:.15, opacity:0, offset:0},{opacity:1, offset:.3},{scale:1, opacity:1}], motion.zoom);
    play(backdrop, [{opacity:0}], motion.soft);
    [head, nav, close].forEach((node, n) => play(node, [{opacity:0, translate:"0 10px"}], motion.soft, {delay:120 + n * 40, fill:"backwards"}));
    overlay.tabIndex = -1;
    overlay.focus({preventScroll:true});
    return true;
  }
  function teardown() {
    document.removeEventListener("keydown", onKey);
    overlay?.remove();
    overlay = stage = null;
  }
  function close() {
    if (!overlay) return;
    const node = overlay, st = stage;
    document.removeEventListener("keydown", onKey);
    overlay = stage = null;
    item = null;
    node.style.pointerEvents = "none";
    lastFocus?.focus?.({preventScroll:true});
    if (reduced.matches) { node.remove(); return; }
    const out = play(st, [{scale:1, opacity:1},{scale:.9, opacity:0}], {duration:240, easing:"cubic-bezier(.4,0,1,1)"}, {fill:"forwards"});
    play(node, [{opacity:1},{opacity:0}], {duration:280, easing:"ease-out"}, {fill:"forwards"});
    out.finished.catch(() => {}).finally(() => node.remove());
  }
  return {open, close, get isOpen() { return Boolean(overlay); }, get current() { return overlay ? item?.id : ""; }};
}
