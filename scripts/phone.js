"use strict";
/* 인물 핸드폰: 잠금화면 → (암호) → 홈화면 → 앱.
   화면은 실제 아이폰 크기(390×844)로 그린 뒤 기기 크기에 맞춰 통째로 줄입니다. */
function createPhone({frame, motion, play, reduced, onRequestClose, sfx = () => {}, onVoice = () => {}}) {
  const W = 390, H = 844;
  const data = window.PHONES || {};
  const unlocked = new Set();
  const dmOpened = new Set();
  const T = {
    ko: {swipe:"위로 쓸어올려서 열기", enter:"암호 입력", emergency:"비상", cancel:"취소", del:"삭제", search:"검색",
      phone:"전화", messages:"메시지", camera:"카메라", photos:"사진", recents:"최근 기록", all:"전체", missed:"부재중",
      fav:"즐겨찾기", contacts:"연락처", keypad:"키패드", voicemail:"음성 사서함", library:"보관함", foryou:"추천 항목",
      albums:"앨범", read:"읽음", delivered:"전송됨", chats:"채팅", friends:"친구", openchat:"오픈채팅", shopping:"쇼핑",
      more:"더보기", input:"메시지 입력", imsg:"iMessage", select:"선택", edit:"편집", photo:"사진", close:"휴대폰 내려놓기",
      home:"홈으로", back:"뒤로", photoCount:n => "사진 " + n + "장", noPhotos:"사진 없음", requests:"요청", note:"메모",
      seen:"읽음", today:"오늘", active:"활동 중", dial:"통화", unlocking:"잠금 해제됨", hint:"힌트",
      callIn:"수신 전화", callOut:"발신 전화", callMissed:"부재중 전화", recording:"통화 녹음", noAnswer:"응답 없음", mobile:"휴대전화",
      msgBtn:"메시지", callBtn:"통화", videoBtn:"영상", mailBtn:"메일"},
    en: {swipe:"Swipe up to open", enter:"Enter Passcode", emergency:"Emergency", cancel:"Cancel", del:"Delete", search:"Search",
      phone:"Phone", messages:"Messages", camera:"Camera", photos:"Photos", recents:"Recents", all:"All", missed:"Missed",
      fav:"Favorites", contacts:"Contacts", keypad:"Keypad", voicemail:"Voicemail", library:"Library", foryou:"For You",
      albums:"Albums", read:"Read", delivered:"Delivered", chats:"Chats", friends:"Friends", openchat:"Open Chat", shopping:"Shopping",
      more:"More", input:"Message...", imsg:"iMessage", select:"Select", edit:"Edit", photo:"Photo", close:"Put the phone down",
      home:"Home", back:"Back", photoCount:n => n + " Photos", noPhotos:"No Photos", requests:"Requests", note:"Note",
      seen:"Seen", today:"Today", active:"Active now", dial:"Call", unlocking:"Unlocked", hint:"Hint",
      callIn:"Incoming Call", callOut:"Outgoing Call", callMissed:"Missed Call", recording:"Call Recording", noAnswer:"No Answer", mobile:"mobile",
      msgBtn:"message", callBtn:"call", videoBtn:"video", mailBtn:"mail"}
  };
  const ns = "http://www.w3.org/2000/svg";
  const ICON = {
    signal:'<svg viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>',
    wifi:'<svg viewBox="0 0 16 12"><path d="M8 11.6 5.6 9.2a3.4 3.4 0 0 1 4.8 0z"/><path d="M3.4 7a6.5 6.5 0 0 1 9.2 0l-1.3 1.3a4.6 4.6 0 0 0-6.6 0z"/><path d="M1.1 4.7a9.8 9.8 0 0 1 13.8 0l-1.3 1.3a8 8 0 0 0-11.2 0z"/></svg>',
    back:'<svg viewBox="0 0 12 20" class="ln"><path d="M10 2 2 10l8 8"/></svg>',
    search:'<svg viewBox="0 0 20 20" class="ln"><circle cx="8.5" cy="8.5" r="6"/><path d="m13 13 5 5"/></svg>',
    plusChat:'<svg viewBox="0 0 22 22" class="ln"><path d="M11 3C6 3 2 6.2 2 10.2c0 2.5 1.6 4.7 4 6l-.8 3.3 3.8-2.4c.6.1 1.3.2 2 .2 5 0 9-3.2 9-7.1S16 3 11 3z"/><path d="M11 7v6M8 10h6"/></svg>',
    gear:'<svg viewBox="0 0 22 22" class="ln"><circle cx="11" cy="11" r="3"/><path d="M11 2v3m0 12v3M2 11h3m12 0h3M4.6 4.6l2.1 2.1m8.6 8.6 2.1 2.1m0-12.8-2.1 2.1m-8.6 8.6-2.1 2.1"/></svg>',
    menu:'<svg viewBox="0 0 22 22" class="ln"><path d="M3 6h16M3 11h16M3 16h16"/></svg>',
    person:'<svg viewBox="0 0 40 40"><circle cx="20" cy="15" r="7.5" fill="#fff"/><path d="M5 38c1.5-8 7.6-12.5 15-12.5S33.5 30 35 38z" fill="#fff"/></svg>',
    info:'<svg viewBox="0 0 22 22" class="ln"><circle cx="11" cy="11" r="9"/><path d="M11 10v6"/><circle cx="11" cy="6.6" r=".6" fill="currentColor"/></svg>',
    outCall:'<svg viewBox="0 0 16 16"><path d="M5 11 12 4M7 4h5v5" class="ln"/></svg>',
    phone:'<svg viewBox="0 0 24 24"><path d="M6.6 2.8c.6-.4 1.4-.2 1.8.4l2 3.1c.3.6.2 1.3-.2 1.7l-1.4 1.3c.9 2 2.5 3.7 4.5 4.6l1.3-1.4c.5-.5 1.2-.6 1.7-.2l3.1 2c.6.4.8 1.2.4 1.8l-1.1 1.9c-.5.8-1.4 1.2-2.3 1C9.8 17.6 6.2 14 4.8 7.4c-.2-.9.2-1.8 1-2.3z"/></svg>',
    bubble:'<svg viewBox="0 0 24 24"><path d="M12 3.5c-5 0-9 3.2-9 7.3 0 2.4 1.4 4.5 3.6 5.8-.2 1.3-.9 2.6-1.9 3.6 2-.1 3.8-.9 5.1-2 .7.1 1.4.2 2.2.2 5 0 9-3.3 9-7.4S17 3.5 12 3.5z"/></svg>',
    cam:'<svg viewBox="0 0 24 24"><path d="M4 7.5h3.2l1.6-2.2h6.4l1.6 2.2H20a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 20 19.5H4A1.5 1.5 0 0 1 2.5 18V9A1.5 1.5 0 0 1 4 7.5z"/><circle cx="12" cy="13.2" r="3.8" fill="#3a3d42"/><circle cx="12" cy="13.2" r="2.4" fill="#5b6470"/></svg>',
    flash:'<svg viewBox="0 0 24 24" class="ln"><path d="M9 3h6l-1 6h3l-6 12 1-8H9z"/></svg>',
    tabFriends:'<svg viewBox="0 0 24 24" class="ln"><circle cx="12" cy="8" r="4"/><path d="M4 21c.8-4.4 4-7 8-7s7.2 2.6 8 7"/></svg>',
    tabChat:'<svg viewBox="0 0 24 24"><path d="M12 3.5c-5 0-9 3.2-9 7.3 0 2.4 1.4 4.5 3.6 5.8l-.8 3.4 3.7-2.2c.8.2 1.6.3 2.5.3 5 0 9-3.3 9-7.4S17 3.5 12 3.5z"/></svg>',
    tabOpen:'<svg viewBox="0 0 24 24" class="ln"><path d="M12 4c-5 0-8.5 3-8.5 6.8 0 2.2 1.3 4.2 3.4 5.4L6.2 20l3.6-2.1c.7.1 1.4.2 2.2.2 5 0 8.5-3 8.5-6.9S17 4 12 4z"/><circle cx="8.5" cy="11" r=".6"/><circle cx="12" cy="11" r=".6"/><circle cx="15.5" cy="11" r=".6"/></svg>',
    tabShop:'<svg viewBox="0 0 24 24" class="ln"><path d="M5 8h14l-1 12H6z"/><path d="M9 8a3 3 0 0 1 6 0"/></svg>',
    tabMore:'<svg viewBox="0 0 24 24" class="ln"><circle cx="6" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="18" cy="12" r="1.2"/></svg>',
    heart:'<svg viewBox="0 0 24 24" class="ln"><path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/></svg>',
    video:'<svg viewBox="0 0 24 24" class="ln"><rect x="3" y="6.5" width="12.5" height="11" rx="2.5"/><path d="m15.5 10.5 5-3v9l-5-3"/></svg>',
    callLn:'<svg viewBox="0 0 24 24" class="ln"><path d="M6.6 2.8c.6-.4 1.4-.2 1.8.4l2 3.1c.3.6.2 1.3-.2 1.7l-1.4 1.3c.9 2 2.5 3.7 4.5 4.6l1.3-1.4c.5-.5 1.2-.6 1.7-.2l3.1 2c.6.4.8 1.2.4 1.8l-1.1 1.9c-.5.8-1.4 1.2-2.3 1C9.8 17.6 6.2 14 4.8 7.4c-.2-.9.2-1.8 1-2.3z"/></svg>',
    compose:'<svg viewBox="0 0 24 24" class="ln"><path d="M14 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="m11 13 9-9"/></svg>',
    chevD:'<svg viewBox="0 0 12 8" class="ln"><path d="m1 1.5 5 5 5-5"/></svg>',
    chevR:'<svg viewBox="0 0 8 14" class="ln"><path d="m1.5 1.5 5 5.5-5 5.5"/></svg>',
    plus:'<svg viewBox="0 0 22 22" class="ln"><path d="M11 4v14M4 11h14"/></svg>',
    smile:'<svg viewBox="0 0 22 22" class="ln"><circle cx="11" cy="11" r="8.5"/><path d="M7.5 13c1.8 2.2 5.2 2.2 7 0"/><circle cx="8.3" cy="9" r=".5"/><circle cx="13.7" cy="9" r=".5"/></svg>',
    hash:'<svg viewBox="0 0 22 22" class="ln"><path d="M8.5 3 7 19M15 3l-1.5 16M4 8h15M3 14h15"/></svg>',
    mic:'<svg viewBox="0 0 22 22" class="ln"><rect x="8" y="3" width="6" height="11" rx="3"/><path d="M5 11a6 6 0 0 0 12 0M11 17v3"/></svg>',
    image:'<svg viewBox="0 0 22 22" class="ln"><rect x="3" y="4" width="16" height="14" rx="3"/><circle cx="8" cy="9" r="1.6"/><path d="m4 16 5-5 4 4 2-2 4 4"/></svg>',
    send:'<svg viewBox="0 0 22 22"><circle cx="11" cy="11" r="10"/><path d="M11 15.5V7m-3.5 3.5L11 7l3.5 3.5" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    star:'<svg viewBox="0 0 24 24" class="ln"><path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z"/></svg>',
    clock:'<svg viewBox="0 0 24 24" class="ln"><circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/></svg>',
    people:'<svg viewBox="0 0 24 24" class="ln"><circle cx="12" cy="8" r="3.8"/><path d="M4.5 20c.8-4 3.8-6.3 7.5-6.3s6.7 2.3 7.5 6.3"/></svg>',
    grid:'<svg viewBox="0 0 24 24"><circle cx="6" cy="6" r="1.8"/><circle cx="12" cy="6" r="1.8"/><circle cx="18" cy="6" r="1.8"/><circle cx="6" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="18" cy="12" r="1.8"/><circle cx="6" cy="18" r="1.8"/><circle cx="12" cy="18" r="1.8"/><circle cx="18" cy="18" r="1.8"/></svg>',
    tape:'<svg viewBox="0 0 24 24" class="ln"><circle cx="7" cy="12" r="3.5"/><circle cx="17" cy="12" r="3.5"/><path d="M7 15.5h10"/></svg>',
    photoLib:'<svg viewBox="0 0 24 24"><rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="8" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/><rect x="13" y="13" width="8" height="8" rx="1.5"/></svg>',
    heartFill:'<svg viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/></svg>',
    albums:'<svg viewBox="0 0 24 24" class="ln"><rect x="4" y="7" width="16" height="13" rx="2"/><path d="M7 4h10"/></svg>'
  };

  // ── 작은 도우미 ──
  function h(tag, cls, html) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (html !== undefined) node.innerHTML = html;
    return node;
  }
  function t(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  const svg = name => ICON[name] || "";
  function hashHue(text) { let n = 0; for (const c of text) n = (n * 31 + c.codePointAt(0)) % 360; return n; }

  function parseScript(src, chatName) {
    const items = [];
    let last = null;
    for (const raw of String(src || "").split("\n")) {
      const line = raw.trim();
      if (!line) continue;
      if (line.startsWith("---")) { items.push({type:"date", text:line.replace(/^-+/,"").trim()}); last = null; continue; }
      if (line.startsWith("+")) { if (last) last.text += "\n" + line.slice(1).trim(); continue; }
      if (line.startsWith("=")) { items.push({type:"sys", text:line.slice(1).trim()}); last = null; continue; }
      const mark = line[0];
      if (mark !== ">" && mark !== "<") continue;
      let rest = line.slice(1).trim();
      let sender = mark === ">" ? "" : chatName;
      const tag = rest.match(/^\[([^\]]+)\]\s*/);
      if (tag && mark === "<" && !/^\[(사진|photo|story|스토리)\]/i.test(rest)) { sender = tag[1]; rest = rest.slice(tag[0].length); }
      let time = "", text = rest;
      const bar = rest.indexOf("|");
      if (bar >= 0) { time = rest.slice(0, bar).trim(); text = rest.slice(bar + 1).trim(); }
      const msg = {type:"msg", mine:mark === ">", sender, time, text};
      const pic = text.match(/^\[(사진|photo|story|스토리)\]\s*(.*)$/i);
      if (pic) { msg.image = pic[2].trim() || true; msg.text = ""; msg.story = /story|스토리/i.test(pic[1]); }
      items.push(msg);
      last = msg;
    }
    return items;
  }
  function lastMessage(items) { for (let i = items.length - 1; i >= 0; i--) if (items[i].type === "msg") return items[i]; return null; }

  // ── 시계 ──
  function clockParts() {
    const now = new Date();
    const hh = now.getHours() % 12 || 12;
    const time = conf.time || (hh + ":" + String(now.getMinutes()).padStart(2, "0"));
    let date = pick(conf,"date");
    if (!date) {
      date = lang === "en"
        ? now.toLocaleDateString("en-US", {weekday:"long", month:"long", day:"numeric"})
        : (now.getMonth() + 1) + "월 " + now.getDate() + "일 " + "일월화수목금토"[now.getDay()] + "요일";
    }
    return {time, date, day:now.getDate(), weekday: lang === "en"
      ? now.toLocaleDateString("en-US", {weekday:"long"}).toUpperCase()
      : "일월화수목금토"[now.getDay()] + "요일"};
  }

  // ── 상태 ──
  let overlay = null, device = null, screen = null, viewport = null;
  let conf = null, L = T.ko, phoneId = "", state = "closed", openApp = null;
  // 화면 언어. translatable인 폰은 '번역' 버튼으로 영어 ↔ 한국어를 바꿉니다.
  let lang = "ko";
  const pick = (obj, key) => (lang === "ko" && obj?.[key + "Ko"] !== undefined) ? obj[key + "Ko"] : obj?.[key];
  const photoTitle = p => (lang === "en" && p.titleEn) ? p.titleEn : (p.title || p.date || "");
  let scale = 1, clockTimer = 0, resizeObs = null, lastFocus = null;

  function fit() {
    if (!viewport || !screen) return;
    scale = viewport.clientWidth / W;
    screen.style.transform = "scale(" + scale + ")";
  }
  function screenRect(node) {
    const r = node.getBoundingClientRect(), s = screen.getBoundingClientRect();
    return {x:(r.left - s.left) / scale, y:(r.top - s.top) / scale, w:r.width / scale, h:r.height / scale};
  }
  function setBar(tone) { screen.dataset.bar = tone; }
  // 단계마다 배경이 바뀝니다: 잠금·암호는 잠금화면 배경, 홈·앱은 홈화면 배경.
  function setStage(stage) { screen.dataset.stage = stage; }

  // ── 상단 상태 표시줄 ──
  function buildStatus() {
    const bar = h("div","ph-status");
    const time = t("span","st-time");
    const right = h("span","st-right", svg("signal") + svg("wifi"));
    const battery = h("span","st-batt");
    const level = Math.max(5, Math.min(100, conf.battery ?? 80));
    battery.innerHTML = '<i style="width:' + level + '%"></i>';
    if (level <= 20) battery.classList.add("low");
    right.append(battery);
    bar.append(time, right);
    return bar;
  }
  function tick() {
    if (!screen) return;
    const c = clockParts();
    screen.querySelectorAll(".st-time,.lk-time").forEach(n => { n.textContent = c.time; });
    const date = screen.querySelector(".lk-date");
    if (date) date.textContent = c.date;
  }

  // ── 잠금화면 ──
  function appMeta(key) {
    const m = conf.messenger || {};
    if (key === "messenger") return {name:m.name || "Chat", icon:"ic-" + (m.type || "kakao"), glyph:"bubble"};
    if (key === "phone") return {name:L.phone, icon:"ic-phone", glyph:"phone"};
    if (key === "messages") return {name:L.messages, icon:"ic-messages", glyph:"bubble"};
    if (key === "photos") return {name:L.photos, icon:"ic-photos", glyph:""};
    if (key === "camera") return {name:L.camera, icon:"ic-camera", glyph:"cam"};
    if (key === "radar") return {name:conf.radar?.name || "레이더", icon:"ic-radar", glyph:""};
    if (key === "study") return {name:pick(conf.study,"name") || "Hanmadi", icon:"ic-study", glyph:""};
    return {name:key, icon:"", glyph:""};
  }
  function appIcon(key, small) {
    const meta = appMeta(key);
    const icon = h("span","ic " + meta.icon + (small ? " sm" : ""));
    if (key === "photos") icon.innerHTML = '<i class="sun"></i><i class="hill a"></i><i class="hill b"></i>';
    else if (key === "radar") icon.innerHTML = '<svg viewBox="0 0 64 64"><path d="M40 13a19 19 0 0 1 11 11" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity=".75"/><path d="M40 6a26 26 0 0 1 18 18" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity=".45"/><path d="M19 14v32h22" fill="none" stroke="#fff" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    else if (key === "study") icon.innerHTML = '<b class="st-glyph">한</b>';
    else icon.innerHTML = svg(meta.glyph);
    if (key === "messenger" && conf.messenger?.type === "kakao") icon.innerHTML = svg("bubble") + '<i class="dots"><b></b><b></b><b></b></i>';
    if (key === "messenger" && conf.messenger?.type === "instagram") icon.innerHTML = svg("bubble") + '<i class="heart">' + svg("heartFill") + "</i>";
    return icon;
  }
  function buildLock() {
    const lock = h("div","ph-lock");
    const top = h("div","lk-top");
    top.append(t("div","lk-date"), t("div","lk-time"));
    const notes = h("div","lk-notes");
    for (const n of conf.notifications || []) {
      const card = h("div","lk-note");
      const head = h("div","nt-head");
      head.append(appIcon(n.app === "phone" ? "phone" : n.app === "messages" ? "messages" : "messenger", true), t("span","nt-app",appMeta(n.app === "phone" ? "phone" : n.app === "messages" ? "messages" : "messenger").name), t("span","nt-time",pick(n,"time") || ""));
      card.append(head, t("b","nt-title",pick(n,"title") || ""), t("p","nt-text",pick(n,"text") || ""));
      notes.append(card);
    }
    const bottom = h("div","lk-bottom");
    bottom.append(h("span","lk-btn",svg("flash")), t("button","lk-hint",L.swipe), h("span","lk-btn",svg("cam")));
    lock.append(top, notes, bottom);
    return lock;
  }

  // ── 암호 ──
  let code = "";
  function buildCode() {
    const view = h("div","ph-code");
    view.hidden = true;
    const dots = h("div","cd-dots");
    for (let i = 0; i < 4; i++) dots.append(t("i"));
    const pad = h("div","cd-pad");
    const letters = ["","ABC","DEF","GHI","JKL","MNO","PQRS","TUV","WXYZ"];
    for (let n = 1; n <= 9; n++) {
      const key = h("button","cd-key");
      key.dataset.digit = String(n);
      key.append(t("b","",String(n)), t("small","",letters[n - 1]));
      pad.append(key);
    }
    const zero = h("button","cd-key zero");
    zero.dataset.digit = "0";
    zero.append(t("b","","0"));
    pad.append(t("span"), zero, t("span"));
    const foot = h("div","cd-foot");
    // 암호 힌트: 누르면 몇 초 동안 흐릿하게 떴다가 사라집니다.
    const hintText = conf.passcodeHint || "";
    foot.append(t("button","cd-emergency", hintText ? L.hint : L.emergency), t("button","cd-cancel",L.cancel));
    const hint = t("div","cd-hint",hintText);
    hint.setAttribute("aria-live","polite");
    view.append(t("div","cd-title",L.enter), dots, hint, pad, foot);
    view.addEventListener("click", event => {
      const key = event.target.closest("[data-digit]");
      if (key) { sfx("key"); press(key.dataset.digit); return; }
      if (event.target.closest(".cd-cancel")) { sfx("key"); if (code) { code = code.slice(0, -1); paintDots(); } else relock(); }
      if (event.target.closest(".cd-emergency") && hintText) {
        hint.getAnimations().forEach(a => a.cancel());
        hint.animate([{opacity:0, scale:.92},{opacity:.85, scale:1, offset:.035},{opacity:.85, scale:1, offset:.82},{opacity:0, scale:1}], {duration:4000, easing:"linear"});
      }
    });
    return view;
  }
  function paintDots() {
    screen.querySelectorAll(".cd-dots i").forEach((dot, n) => dot.classList.toggle("on", n < code.length));
    const cancel = screen.querySelector(".cd-cancel");
    if (cancel) cancel.textContent = code ? L.del : L.cancel;
  }
  function press(digit) {
    if (state !== "code" || code.length >= 4) return;
    code += digit;
    paintDots();
    if (code.length < 4) return;
    if (code === String(conf.passcode)) {
      unlocked.add(phoneId);
      setTimeout(() => { sfx("unlock"); goHome("code"); }, 140);
    } else {
      navigator.vibrate?.([40, 40, 40]);
      setTimeout(() => sfx("wrong"), 60);
      const dots = screen.querySelector(".cd-dots");
      const shake = dots.animate([{translate:"0 0"},{translate:"-22px 0"},{translate:"18px 0"},{translate:"-12px 0"},{translate:"7px 0"},{translate:"0 0"}], {duration:420, easing:"ease-out"});
      shake.finished.then(() => { code = ""; paintDots(); }).catch(() => {});
    }
  }

  // ── 홈화면 ──
  function unreadOf(list) { return (list || []).reduce((sum, c) => sum + (c.unread || 0), 0); }
  function buildHome() {
    const home = h("div","ph-home");
    const grid = h("div","hm-grid");
    const c = clockParts();
    const widget = h("div","hm-widget");
    // widget.top / widget.big을 주면 그 글자로, 없으면 오늘 요일·날짜로
    const wg = conf.widget || {};
    const big = pick(wg,"big");
    widget.append(t("b","wd-day",pick(wg,"top") || c.weekday), t("strong","wd-num" + (big && /\D/.test(big) ? " custom" : ""),big || String(c.day)));
    const lines = h("div","wd-lines");
    lines.append(t("span","wd-title",pick(wg,"title") || L.today));
    for (const line of pick(wg,"lines") || []) lines.append(t("span","",line));
    widget.append(lines);
    grid.append(widget);
    const badges = {
      messenger: unreadOf(conf.messenger?.chats),
      messages: unreadOf(conf.messages?.threads),
      phone: (conf.calls || []).filter(c => c.kind === "missed" && !c.seen).reduce((s, c) => s + (c.count || 1), 0)
    };
    const makeApp = (key, label = true) => {
      const button = h("button","hm-app");
      button.dataset.app = key;
      button.setAttribute("aria-label", appMeta(key).name);
      const icon = appIcon(key);
      if (badges[key]) icon.append(t("em","badge", badges[key] > 99 ? "99+" : String(badges[key])));
      button.append(icon);
      if (label) button.append(t("span","lb",appMeta(key).name));
      return button;
    };
    grid.append(makeApp("messenger"), makeApp("photos"));
    // 인물별로 더 들어가는 앱 (extraApps: ["radar"] / ["study"])
    for (const key of conf.extraApps || []) grid.append(makeApp(key));
    const pill = h("div","hm-search", svg("search"));
    pill.append(t("span","",L.search));
    const dock = h("div","hm-dock");
    dock.append(makeApp("phone", false), makeApp("messages", false), makeApp("camera", false));
    home.append(grid, pill, dock);
    home.addEventListener("click", event => {
      const app = event.target.closest("[data-app]");
      if (!app || state !== "home") return;
      const off = app.dataset.app === "camera" || (conf.disabledApps || []).includes(app.dataset.app);
      sfx("tap");
      if (off) { play(app.querySelector(".ic"), [{scale:.86}], motion.press); return; }
      launch(app.dataset.app, app.querySelector(".ic"));
    });
    return home;
  }

  // ── 화면 단계 전환 ──
  function showLock(animate) {
    state = "lock";
    setBar("light");
    const lock = screen.querySelector(".ph-lock"), home = screen.querySelector(".ph-home");
    lock.hidden = false; lock.style.translate = ""; lock.style.opacity = "";
    home.hidden = true;
    screen.querySelector(".ph-code").hidden = true;
    setStage("lock");
    if (animate) play(lock, [{opacity:0, scale:1.06}], motion.soft);
  }
  function relock() {
    sfx("swipe");
    state = "lock";
    code = ""; paintDots();
    const lock = screen.querySelector(".ph-lock"), codeView = screen.querySelector(".ph-code");
    play(codeView, [{opacity:1},{opacity:0}], motion.soft, {fill:"forwards"})?.finished.then(() => { codeView.hidden = true; codeView.getAnimations().forEach(a => a.cancel()); }).catch(() => {});
    if (reduced.matches) codeView.hidden = true;
    lock.hidden = false;
    play(lock, [{translate:"0 " + (-H) + "px", opacity:0},{translate:"0 0", opacity:1}], motion.ui);
    lock.style.translate = ""; lock.style.opacity = "";
    setStage("lock");
  }
  function unlockFrom(dy) {
    const lock = screen.querySelector(".ph-lock");
    sfx(conf.passcode && !unlocked.has(phoneId) ? "swipe" : "unlock");
    const from = [{translate:"0 " + dy + "px", opacity:Math.max(0, 1 + dy / (H * .6))}];
    lock.style.translate = ""; lock.style.opacity = "";
    const gone = play(lock, [...from, {translate:"0 " + (-H) + "px", opacity:0}], motion.ui, {fill:"forwards"});
    const finish = () => { lock.hidden = true; lock.getAnimations().forEach(a => a.cancel()); };
    if (gone) gone.finished.then(finish).catch(() => {}); else finish();
    if (conf.passcode && !unlocked.has(phoneId)) {
      state = "code";
      code = ""; paintDots();
      const codeView = screen.querySelector(".ph-code");
      codeView.hidden = false;
      setStage("code");
      play(codeView, [{opacity:0, scale:1.08}], motion.ui);
    } else goHome("lock");
  }
  function goHome(from) {
    state = "home";
    setBar("light");
    const home = screen.querySelector(".ph-home");
    home.hidden = false;
    setStage("home");
    if (from === "code") {
      const codeView = screen.querySelector(".ph-code");
      play(codeView, [{opacity:1, scale:1},{opacity:0, scale:.92}], motion.ui, {fill:"forwards"})?.finished
        .then(() => { codeView.hidden = true; codeView.getAnimations().forEach(a => a.cancel()); }).catch(() => {});
      if (reduced.matches) codeView.hidden = true;
    }
    [...home.querySelectorAll(".hm-widget,.hm-app,.hm-search,.hm-dock")].forEach((node, n) =>
      play(node, [{opacity:0, scale:1.35}], motion.ui, {delay: Math.min(n, 6) * 18, fill:"backwards"}));
  }

  // 잠금화면 쓸어올리기
  function bindLockGesture(lock) {
    let start = null, samples = [];
    lock.addEventListener("pointerdown", event => {
      if (state !== "lock") return;
      start = {y:event.clientY, time:performance.now(), target:event.target};
      samples = [{y:event.clientY, time:start.time}];
      lock.setPointerCapture(event.pointerId);
      lock.getAnimations().forEach(a => a.cancel());
    });
    lock.addEventListener("pointermove", event => {
      if (!start) return;
      const dy = Math.min(0, (event.clientY - start.y) / scale);
      lock.style.translate = "0 " + dy + "px";
      lock.style.opacity = String(Math.max(0, 1 + dy / (H * .6)));
      samples.push({y:event.clientY, time:performance.now()});
      if (samples.length > 6) samples.shift();
    });
    const end = event => {
      if (!start) return;
      const dy = Math.min(0, (event.clientY - start.y) / scale);
      const first = samples[0], now = performance.now();
      const velocity = (event.clientY - first.y) / scale / Math.max(1, now - first.time);
      const moved = Math.abs(event.clientY - start.y) > 6;
      const onHint = start.target.closest?.(".lk-hint");
      start = null;
      if (!moved) {
        if (onHint) { unlockFrom(0); return; }
        lock.style.translate = ""; lock.style.opacity = "";
        play(lock, [{translate:"0 0"},{translate:"0 -34px", offset:.35},{translate:"0 0"}], {duration:620, easing:"cubic-bezier(.3,.7,.3,1)"});
        return;
      }
      if (dy < -H * .14 || velocity < -.45) { unlockFrom(dy); return; }
      lock.style.translate = ""; lock.style.opacity = "";
      play(lock, [{translate:"0 " + dy + "px", opacity:1 + dy / (H * .6)},{translate:"0 0", opacity:1}], motion.ui);
    };
    lock.addEventListener("pointerup", end);
    lock.addEventListener("pointercancel", end);
  }

  // ── 앱 실행/닫기 ──
  function launch(key, iconNode, instant = false) {
    const builder = {messenger:buildMessenger, messages:buildMessages, phone:buildPhoneApp, photos:buildPhotos, radar:buildRadar, study:buildStudy}[key];
    if (!builder) return;
    const win = h("div","app-win");
    win.dataset.app = key;
    const stack = h("div","app-stack");
    win.append(stack);
    win.stack = [];
    win.pushView = (view, animate = true, token = null) => { view.token = token; pushView(win, view, animate); };
    win.popView = () => popView(win);
    builder(win);
    screen.querySelector(".ph-apps").append(win);
    openApp = {key, win, icon:iconNode};
    state = "app";
    updateBar();
    const home = screen.querySelector(".ph-home");
    // 홈 화면은 투명도를 애니메이션하지 않고, 앱이 다 열리면 아예 숨깁니다.
    // (안드로이드 일부 브라우저에서 흐림 효과가 든 홈 화면의 투명도를 움직이면, 돌아왔을 때 아이콘이 통째로 안 그려지는 문제가 있음)
    const hideHome = () => { if (openApp?.win === win) { home.getAnimations().forEach(a => a.cancel()); home.hidden = true; } };
    if (instant) { hideHome(); return win; }
    const r = screenRect(iconNode);
    const sx = r.w / W;
    const cx = r.x + r.w / 2 - W / 2, cy = r.y + r.h / 2 - H / 2;
    const crop = (H - W) / 2;
    play(win, [
      {transform:"translate(" + cx + "px," + cy + "px) scale(" + sx + ")", clipPath:"inset(" + crop + "px 0 " + crop + "px 0 round " + (W * .23) + "px)"},
      {transform:"none", clipPath:"inset(0 0 0 0 round 48px)"}
    ], motion.zoom);
    const fadeIn = play(win, [{opacity:0},{opacity:1}], {duration:150, easing:"ease-out"});
    play(home, [{scale:1},{scale:1.08}], motion.zoom, {fill:"forwards"});
    if (fadeIn) setTimeout(hideHome, motion.zoom.duration); else hideHome();
    return win;
  }
  function closeApp() {
    if (!openApp) return;
    const {win, icon} = openApp;
    openApp = null;
    stopVoice();
    state = "home";
    sfx("swipe");
    setBar("light");
    const home = screen.querySelector(".ph-home");
    home.getAnimations().forEach(a => a.cancel());
    home.style.opacity = "";
    home.hidden = false;
    const r = screenRect(icon);
    const sx = r.w / W, cx = r.x + r.w / 2 - W / 2, cy = r.y + r.h / 2 - H / 2, crop = (H - W) / 2;
    const shrink = play(win, [
      {transform:"none", clipPath:"inset(0 0 0 0 round 48px)"},
      {transform:"translate(" + cx + "px," + cy + "px) scale(" + sx + ")", clipPath:"inset(" + crop + "px 0 " + crop + "px 0 round " + (W * .23) + "px)"}
    ], motion.zoom, {fill:"forwards"});
    play(win, [{opacity:1},{opacity:0}], {duration:170, easing:"ease-in"}, {delay:motion.zoom.duration * .28, fill:"forwards"});
    play(home, [{scale:1.08},{scale:1}], motion.zoom);
    if (shrink) shrink.finished.then(() => win.remove()).catch(() => win.remove()); else win.remove();
  }
  function pushView(win, view, animate) {
    const stack = win.querySelector(".app-stack");
    const prev = win.stack.at(-1);
    win.stack.push(view);
    stack.append(view);
    updateBar();
    if (!animate || !prev) return;
    sfx("tap");
    play(view, [{translate:"100% 0"},{translate:"0 0"}], motion.ui);
    play(prev, [{translate:"0 0", filter:"brightness(1)"},{translate:"-30% 0", filter:"brightness(.75)"}], motion.ui, {fill:"forwards"})
      ?.finished.then(() => { if (win.stack.includes(prev)) prev.hidden = true; prev.getAnimations().forEach(a => a.cancel()); }).catch(() => {});
    if (reduced.matches) prev.hidden = true;
  }
  function popView(win) {
    if (win.stack.length < 2) return false;
    const view = win.stack.pop(), prev = win.stack.at(-1);
    if (voice && view.contains(view.querySelector(".cdt-rec"))) stopVoice();
    prev.hidden = false;
    sfx("swipe");
    updateBar();
    const out = play(view, [{translate:"0 0"},{translate:"100% 0"}], motion.ui, {fill:"forwards"});
    play(prev, [{translate:"-30% 0", filter:"brightness(.75)"},{translate:"0 0", filter:"brightness(1)"}], motion.ui);
    if (out) out.finished.then(() => view.remove()).catch(() => view.remove()); else view.remove();
    return true;
  }
  function updateBar() {
    if (!openApp && state !== "app") return;
    const win = screen.querySelector(".app-win:last-child");
    const view = win?.stack?.at(-1);
    setBar(view?.dataset.bar || "dark");
  }
  function navBar(win, title, opts = {}) {
    const bar = h("div","nav-bar " + (opts.cls || ""));
    const back = h("button","nav-back", svg("back"));
    back.setAttribute("aria-label", L.back);
    if (opts.backText) back.append(t("span","",opts.backText));
    back.addEventListener("click", () => win.popView());
    bar.append(back);
    if (title !== undefined) bar.append(t("b","nav-title",title));
    return bar;
  }

  // ── 아바타 ──
  function avatar(chat, style) {
    const el = h("span","av av-" + style);
    const photo = chat.avatar || conf.messenger?.profiles?.[chat.name];
    if (photo) chat = {...chat, avatar:photo};
    if (chat.avatar) { el.style.backgroundImage = "url(" + JSON.stringify(new URL(chat.avatar, document.baseURI).href) + ")"; el.classList.add("img"); return el; }
    if (style === "kakao") { el.innerHTML = svg("person"); if (chat.members) el.classList.add("group"); return el; }
    const hue = hashHue(chat.name || "?");
    if (style === "insta") el.style.background = "linear-gradient(135deg,hsl(" + hue + " 60% 62%),hsl(" + ((hue + 50) % 360) + " 55% 42%))";
    const letter = (chat.name || "?").replace(/^\([^)]*\)\s*/,"").trim()[0] || "?";
    if (style === "ios" && /[가-힣]/.test(letter)) el.innerHTML = svg("person");
    else el.textContent = letter.toUpperCase();
    return el;
  }
  function photoBox(src, cls = "") {
    const box = h("span","pic " + cls);
    if (typeof src === "string") {
      const href = new URL(src, document.baseURI).href;
      box.style.backgroundImage = "url(" + JSON.stringify(href) + ")";
      box.classList.add("has-img");
      // 실제 사진 비율대로 말풍선 크기를 맞춥니다.
      const probe = new Image();
      probe.onload = () => { box.style.aspectRatio = probe.naturalWidth + " / " + probe.naturalHeight; box.classList.add(probe.naturalWidth >= probe.naturalHeight ? "wide" : "tall"); };
      probe.src = href;
    } else box.innerHTML = svg("image");
    return box;
  }

  // ── 메신저 (카톡형 / 인스타 DM형) ──
  function buildMessenger(win) {
    const m = conf.messenger || {chats:[]};
    win.classList.add(m.type === "instagram" ? "app-insta" : "app-kakao");
    const chats = [...(m.chats || [])].map(c => ({...c, name:pick(c,"name"), listTime:pick(c,"listTime"), items:parseScript(pick(c,"script"), pick(c,"name"))}))
      .sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));
    win.chats = chats;
    // 인스타에 내 프로필이 있으면 프로필이 첫 화면, DM은 오른쪽 위 버튼으로
    if (m.type === "instagram" && m.profile) win.pushView(instaProfile(win, chats, m.profile), false);
    else win.pushView(m.type === "instagram" ? instaInbox(win, chats) : kakaoList(win, chats, m), false);
  }
  function kakaoList(win, chats, m = {}) {
    const view = h("div","vw kk-list");
    view.dataset.bar = "dark";
    const head = h("div","kk-head");
    const headTitle = t("h1","",L.chats);
    head.append(headTitle, h("span","kk-tools", svg("search") + svg("plusChat") + svg("gear")));
    const scroll = h("div","vw-scroll");
    for (const chat of chats) {
      const last = lastMessage(chat.items);
      const row = h("button","kk-row");
      const mid = h("span","mid");
      const name = t("b","",chat.name);
      if (chat.members) name.append(t("i","cnt",String(chat.members)));
      mid.append(name, t("span","prev", last ? (last.image ? L.photo : last.text.split("\n")[0]) : ""));
      const right = h("span","right");
      right.append(t("time","",chat.listTime || last?.time || ""));
      if (chat.unread) right.append(t("em","badge",chat.unread > 300 ? "300+" : String(chat.unread)));
      row.append(avatar(chat,"kakao"), mid, right);
      row.addEventListener("click", () => win.pushView(kakaoRoom(win, chat), true, {chat:chats.indexOf(chat)}));
      scroll.append(row);
    }
    const tabs = h("nav","kk-tabs");
    // 첫 탭(친구)과 둘째 탭(채팅)만 눌러서 바꿀 수 있습니다.
    let friendsView = null;
    const tabEls = [];
    const showTab = n => {
      tabEls.forEach((tab, i) => tab.classList.toggle("on", i === n));
      headTitle.textContent = n === 0 ? L.friends : L.chats;
      if (n === 0) { friendsView = friendsView || kakaoFriends(win, m); scroll.hidden = true; friendsView.hidden = false; if (!friendsView.isConnected) view.insertBefore(friendsView, tabs); }
      else { scroll.hidden = false; if (friendsView) friendsView.hidden = true; }
    };
    [["tabFriends",L.friends],["tabChat",L.chats],["tabOpen",L.openchat],["tabShop",L.shopping],["tabMore",L.more]].forEach(([icon, label], n) => {
      const tab = h(n < 2 && (n === 1 || m.friends) ? "button" : "span","tab" + (n === 1 ? " on" : ""), svg(icon));
      tab.setAttribute("aria-label", label);
      if (n === 0 && m.friends) tab.addEventListener("click", () => { sfx("tap"); showTab(0); });
      if (n === 1) tab.addEventListener("click", () => { sfx("tap"); showTab(1); });
      tabEls.push(tab);
      tabs.append(tab);
    });
    view.append(head, scroll, tabs);
    return view;
  }
  function groupRuns(items) {
    // 같은 사람이 같은 분에 연달아 보낸 말은 한 묶음: 이름·프로필은 첫 줄, 시간은 마지막 줄에만.
    const out = items.map(i => ({...i}));
    for (let i = 0; i < out.length; i++) {
      const cur = out[i];
      if (cur.type !== "msg") continue;
      const prev = out[i - 1], next = out[i + 1];
      const same = (a, b) => a && b && a.type === "msg" && b.type === "msg" && a.mine === b.mine && a.sender === b.sender;
      cur.first = !same(prev, cur);
      cur.lastInRun = !same(cur, next) || (next.time && next.time !== cur.time);
      cur.groupEnd = !same(cur, next);
    }
    return out;
  }
  function kakaoRoom(win, chat) {
    const view = h("div","vw kk-room");
    view.dataset.bar = "dark";
    const bar = navBar(win, undefined, {cls:"kk-rhead"});
    const title = t("b","nav-title",chat.name);
    if (chat.members) title.append(t("i","cnt",String(chat.members)));
    bar.append(title, h("span","kk-tools", svg("search") + svg("menu")));
    const body = h("div","vw-scroll kk-msgs");
    const items = groupRuns(chat.items);
    const lastTheirs = items.map(i => i.type === "msg" && !i.mine).lastIndexOf(true);
    items.forEach((item, idx) => {
      if (item.type === "date") { body.append(h("div","kk-date", "<span>" + escapeHTML(item.text) + "</span>")); return; }
      if (item.type === "sys") { body.append(h("div","kk-sys", "<span>" + escapeHTML(item.text) + "</span>")); return; }
      const row = h("div","kk-msg " + (item.mine ? "me" : "them") + (item.first ? " first" : ""));
      if (!item.mine) {
        const side = h("span","kk-side");
        if (item.first) side.append(avatar({name:item.sender, avatar:item.sender === chat.name ? chat.avatar : null},"kakao"));
        row.append(side);
      }
      const col = h("div","kk-col");
      if (!item.mine && item.first) col.append(t("span","kk-name",item.sender));
      const line = h("div","kk-line");
      const bubble = item.image ? photoBox(item.image,"kk-pic") : t("div","kk-bubble",item.text);
      const meta = h("span","kk-meta");
      if (item.mine && chat.seen === false && idx > lastTheirs) meta.append(t("em","kk-unread","1"));
      if (item.lastInRun && item.time) meta.append(t("time","",item.time));
      line.append(bubble, meta);
      col.append(line);
      row.append(col);
      body.append(row);
    });
    const input = h("div","kk-input");
    input.append(h("span","ki",svg("plus")), t("span","kk-field",L.input), h("span","ki",svg("smile")), h("span","ki",svg("hash")));
    view.append(bar, body, input);
    requestAnimationFrame(() => { body.scrollTop = body.scrollHeight; });
    return view;
  }
  // ── 카톡 친구 탭 + 내 프로필 ──
  function kakaoFriends(win, m) {
    const scroll = h("div","vw-scroll kk-friends");
    const me = m.me || {name:conf.owner || ""};
    const mine = h("button","kk-me");
    const mineMid = h("span","mid");
    mineMid.append(t("b","",me.name || ""));
    if (me.status) mineMid.append(t("span","st",me.status));
    mine.append(avatar({name:me.name, avatar:me.avatar},"kakao"), mineMid);
    if (me.music) mine.append(kakaoMusicPill(me.music));
    mine.addEventListener("click", () => win.pushView(kakaoProfile(win, me), true, {view:"kprofile"}));
    const friends = m.friends || [];
    const favs = friends.filter(f => f.favorite);
    scroll.append(mine);
    // 즐겨찾기(친한 친구)는 친구 목록 위에 따로 모아 보여 줍니다.
    if (favs.length) {
      scroll.append(t("div","kk-sec","즐겨찾기 " + favs.length));
      for (const f of favs) scroll.append(kakaoFriendRow(f));
    }
    scroll.append(t("div","kk-sec","친구 " + friends.length));
    for (const f of friends.filter(f => !f.favorite)) scroll.append(kakaoFriendRow(f));
    return scroll;
  }
  function kakaoFriendRow(f) {
    const row = h("div","kk-friend");
    const mid = h("span","mid");
    mid.append(t("b","",f.name));
    if (f.status) mid.append(t("span","st",f.status));
    row.append(avatar({name:f.name, avatar:f.avatar},"kakao"), mid);
    if (f.music) row.append(kakaoMusicPill(f.music));
    return row;
  }
  function kakaoMusicPill(text) {
    const pill = h("span","kk-music", '<svg viewBox="0 0 16 16"><path d="M6 3v7.3A2.3 2.3 0 1 0 7.5 12V5.5l5-1.3v4.6A2.3 2.3 0 1 0 14 11V2z"/></svg>');
    pill.append(t("span","",text));
    return pill;
  }
  function kakaoProfile(win, me) {
    const view = h("div","vw kk-profile");
    view.dataset.bar = "light";
    const bg = h("div","kp-bg");
    if (me.background) bg.style.backgroundImage = "url(" + JSON.stringify(new URL(me.background, document.baseURI).href) + ")";
    else bg.classList.add("empty");
    const top = h("div","kp-top");
    const close = h("button","kp-close",'<svg viewBox="0 0 22 22" class="ln"><path d="M5 5l12 12M17 5 5 17"/></svg>');
    close.setAttribute("aria-label", L.back);
    close.addEventListener("click", () => win.popView());
    top.append(close, h("span","kp-icons", svg("gear")));
    const center = h("div","kp-center");
    if (me.music) center.append(kakaoMusicPill(me.music));
    const av = avatar({name:me.name, avatar:me.avatar},"kakao");
    av.classList.add("kp-av");
    const big = me.avatarFull || me.avatar;
    if (big) {
      const open = h("button","kp-avbtn");
      open.setAttribute("aria-label","프로필 사진 크게 보기");
      open.addEventListener("click", () => win.pushView(kakaoPhoto(win, big), true, {view:"kphoto"}));
      open.append(av);
      center.append(open);
    } else center.append(av);
    center.append(t("b","kp-name",me.name || ""));
    if (me.status) center.append(t("p","kp-status",me.status));
    const actions = h("div","kp-actions");
    for (const [icon, label] of [[svg("bubble"),"나와의 채팅"],['<svg viewBox="0 0 24 24" class="ln"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>',"프로필 편집"],['<svg viewBox="0 0 24 24" class="ln"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5v9M7.5 12h9"/></svg>',"스토리"]]) {
      const a = h("span","kp-act", icon); a.append(t("span","",label)); actions.append(a);
    }
    view.append(bg, h("div","kp-shade"), top, center, actions);
    return view;
  }
  function kakaoPhoto(win, src) {
    const view = h("div","vw kk-photo");
    view.dataset.bar = "light";
    const close = h("button","kp-close",'<svg viewBox="0 0 22 22" class="ln"><path d="M5 5l12 12M17 5 5 17"/></svg>');
    close.setAttribute("aria-label", L.back);
    close.addEventListener("click", () => win.popView());
    const img = h("img");
    img.src = src; img.alt = ""; img.decoding = "async";
    img.addEventListener("click", () => win.popView());
    view.append(img, close);
    return view;
  }

  // ── 인스타 내 프로필 ──
  const IG = {
    plus:'<svg viewBox="0 0 24 24" class="ln"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><path d="M12 8v8M8 12h8"/></svg>',
    dm:'<svg viewBox="0 0 24 24" class="ln"><path d="M21 3 10.5 13.5M21 3l-6.5 18-4-7.5-7.5-4z"/></svg>',
    home:'<svg viewBox="0 0 24 24" class="ln"><path d="M3.5 10.5 12 3.5l8.5 7V20h-5.5v-6h-6v6H3.5z"/></svg>',
    reels:'<svg viewBox="0 0 24 24" class="ln"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><path d="M3.5 8.5h17M9 3.5l2.5 5M14.5 3.5l2.5 5"/><path d="m10.5 11.5 4 2.5-4 2.5z"/></svg>',
    grid:'<svg viewBox="0 0 24 24" class="ln"><rect x="3.5" y="3.5" width="17" height="17" rx="1.5"/><path d="M9.2 3.5v17M14.8 3.5v17M3.5 9.2h17M3.5 14.8h17"/></svg>',
    tag:'<svg viewBox="0 0 24 24" class="ln"><rect x="3.5" y="3.5" width="17" height="17" rx="2.5"/><circle cx="12" cy="10" r="2.8"/><path d="M7 20c.8-3 2.6-4.4 5-4.4s4.2 1.4 5 4.4"/></svg>',
    dots:'<svg viewBox="0 0 24 24"><circle cx="5.5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="18.5" cy="12" r="1.5"/></svg>',
    bookmark:'<svg viewBox="0 0 24 24" class="ln"><path d="M6 3.5h12v17l-6-4.5-6 4.5z"/></svg>',
    comment:'<svg viewBox="0 0 24 24" class="ln"><path d="M20.5 11.5a8.5 8.5 0 1 1-3.3-6.7 8.4 8.4 0 0 1 3.3 6.7c0 1.6-.4 3-1.2 4.3l1.2 4.4-4.4-1.2"/></svg>'
  };
  const IGL = {
    en:{posts:"posts", followers:"followers", following:"following", edit:"Edit profile", share:"Share profile", postsTitle:"Posts", likes:n => n.toLocaleString("en-US") + " likes"},
    ko:{posts:"게시물", followers:"팔로워", following:"팔로잉", edit:"프로필 편집", share:"프로필 공유", postsTitle:"게시물", likes:n => "좋아요 " + n.toLocaleString("ko-KR") + "개"}
  };
  function igDate(d) {
    const [y, m, day] = d.split("-").map(Number);
    return lang === "en" ? new Date(y, m - 1, day).toLocaleDateString("en-US", {month:"long", day:"numeric", year:"numeric"}) : y + "년 " + m + "월 " + day + "일";
  }
  function instaProfile(win, chats, p) {
    const G = IGL[lang] || IGL.en;
    const view = h("div","vw ig-profile");
    view.dataset.bar = "light";
    const head = h("div","ig-head ig-phead");
    const user = h("b","ig-user");
    user.append(t("span","",conf.handle || ""), h("i","",svg("chevD")));
    const dm = h("button","ig-dm", IG.dm);
    const unread = chats.filter(c => c.unread).length;
    if (unread) dm.append(t("em","badge",String(unread)));
    // 한 번 눌러 보기 전까지 깜빡여서 DM을 열어 보게 합니다.
    if (!dmOpened.has(phoneId)) dm.classList.add("nudge");
    dm.setAttribute("aria-label", L.messages);
    dm.addEventListener("click", () => { dmOpened.add(phoneId); dm.classList.remove("nudge"); win.pushView(instaInbox(win, chats), true, {view:"inbox"}); });
    head.append(user, h("span","ig-tools", IG.plus), dm, h("span","ig-tools", svg("menu")));
    const scroll = h("div","vw-scroll");
    const top = h("div","ig-ptop");
    const av = h("span","ig-pav");
    if (p.avatar) av.style.backgroundImage = "url(" + JSON.stringify(new URL(p.avatar, document.baseURI).href) + ")";
    const stats = h("div","ig-stats");
    for (const [n, label] of [[(p.posts || []).length, G.posts],[p.followers || 0, G.followers],[p.following || 0, G.following]]) {
      const s = h("span"); s.append(t("b","",Number(n).toLocaleString("en-US")), t("small","",label)); stats.append(s);
    }
    top.append(av, stats);
    const info = h("div","ig-pinfo");
    info.append(t("b","",p.name || ""));
    const bio = pick(p,"bio"); if (bio) info.append(t("p","",bio));
    const btns = h("div","ig-pbtns");
    btns.append(t("span","",G.edit), t("span","",G.share));
    const ptabs = h("div","ig-ptabs");
    ptabs.append(h("span","on", IG.grid), h("span","", IG.reels), h("span","", IG.tag));
    const grid = h("div","ig-grid");
    (p.posts || []).forEach((post, n) => {
      const cell = h("button","ig-cell");
      cell.style.backgroundImage = "url(" + JSON.stringify(new URL(post.thumb || post.src, document.baseURI).href) + ")";
      cell.setAttribute("aria-label", post.alt || "");
      cell.addEventListener("click", () => win.pushView(instaPosts(win, p, n), true, {view:"igposts", index:n}));
      grid.append(cell);
    });
    scroll.append(top, info, btns, ptabs, grid);
    const nav = h("nav","ig-nav");
    const me = h("span","ig-nav-me");
    if (p.avatar) me.style.backgroundImage = av.style.backgroundImage;
    nav.append(h("span","", IG.home), h("span","", svg("search")), h("span","", IG.plus), h("span","", IG.reels), me);
    view.append(head, scroll, nav);
    return view;
  }
  function instaPosts(win, p, index) {
    const G = IGL[lang] || IGL.en;
    const view = h("div","vw ig-posts");
    view.dataset.bar = "light";
    const bar = navBar(win, G.postsTitle, {cls:"ig-thead"});
    const scroll = h("div","vw-scroll");
    const cells = [];
    for (const post of p.posts || []) {
      const art = h("article","ig-post");
      const head = h("div","ig-post-head");
      const av = h("span","ig-mini");
      if (p.avatar) av.style.backgroundImage = "url(" + JSON.stringify(new URL(p.avatar, document.baseURI).href) + ")";
      head.append(av, t("b","",conf.handle || ""), h("span","ig-more", IG.dots));
      const img = h("div","ig-post-img");
      img.style.backgroundImage = "url(" + JSON.stringify(new URL(post.src, document.baseURI).href) + ")";
      img.setAttribute("role","img"); img.setAttribute("aria-label", post.alt || "");
      const acts = h("div","ig-acts");
      acts.append(h("span","", svg("heart")), h("span","", IG.comment), h("span","", IG.dm), h("span","ig-save", IG.bookmark));
      const cap = h("p","ig-cap");
      cap.append(t("b","",conf.handle || ""), document.createTextNode(" " + (pick(post,"caption") || "")));
      art.append(head, img, acts, t("b","ig-likes",G.likes(post.likes || 0)), cap, t("time","",igDate(post.date)));
      scroll.append(art);
      cells.push(art);
    }
    view.append(bar, scroll);
    requestAnimationFrame(() => { if (cells[index]) scroll.scrollTop = cells[index].offsetTop - 4; });
    return view;
  }

  function instaInbox(win, chats) {
    const view = h("div","vw ig-inbox");
    view.dataset.bar = "light";
    const head = h("div","ig-head");
    const user = h("b","ig-user");
    user.append(t("span","",conf.handle || conf.owner || ""), h("i","",svg("chevD")));
    head.append(h("span","ig-hback",svg("back")), user, h("span","ig-tools", svg("compose")));
    const search = h("div","ig-search", svg("search"));
    search.append(t("span","",L.search));
    const sub = h("div","ig-sub");
    sub.append(t("b","",L.messages), t("span","",L.requests));
    const scroll = h("div","vw-scroll");
    for (const chat of chats) {
      const last = lastMessage(chat.items);
      const row = h("button","ig-row" + (chat.unread ? " unread" : ""));
      const mid = h("span","mid");
      mid.append(t("b","",chat.name));
      const text = last ? (last.image ? L.photo : last.text.split("\n")[0]) : "";
      const you = lang === "en" ? "You: " : "나: ";
      const preview = last?.mine ? (chat.seen === false ? you + text : L.seen) : text;
      const when = chat.listTime || last?.time || "";
      mid.append(t("span","prev",preview + (when ? " · " + when : "")));
      row.append(avatar(chat,"insta"), mid);
      if (chat.unread) row.append(t("i","dot"));
      row.append(h("span","ig-cam",svg("cam")));
      row.addEventListener("click", () => win.pushView(instaThread(win, chat), true, {chat:chats.indexOf(chat)}));
      scroll.append(row);
    }
    head.querySelector(".ig-hback").addEventListener("click", () => { if (win.stack.length > 1 && win.stack.at(-1) === view) win.popView(); else closeApp(); });
    view.append(head, search, sub, scroll);
    return view;
  }
  function instaThread(win, chat) {
    const view = h("div","vw ig-thread");
    view.dataset.bar = "light";
    const bar = navBar(win, undefined, {cls:"ig-thead"});
    const who = h("span","ig-who");
    const label = h("span","");
    label.append(t("b","",chat.name), t("small","",chat.handle || L.active));
    who.append(avatar(chat,"insta"), label);
    bar.append(who, h("span","ig-tools", svg("callLn") + svg("video")));
    const body = h("div","vw-scroll ig-msgs");
    const items = groupRuns(chat.items);
    const lastMine = items.map(i => i.type === "msg" && i.mine).lastIndexOf(true);
    items.forEach((item, idx) => {
      if (item.type === "date" || item.type === "sys") { body.append(t("div","ig-date",item.text)); return; }
      const row = h("div","ig-msg " + (item.mine ? "me" : "them") + (item.first ? " first" : "") + (item.groupEnd ? " end" : ""));
      if (!item.mine) {
        const side = h("span","ig-side");
        if (item.groupEnd) side.append(avatar(chat,"insta"));
        row.append(side);
      }
      row.append(item.image ? photoBox(item.image, item.story ? "ig-story" : "ig-pic") : t("div","ig-bubble",item.text));
      body.append(row);
      if (item.mine && idx === lastMine && chat.seen !== false) body.append(t("div","ig-seen",L.seen));
    });
    const input = h("div","ig-input");
    input.append(h("span","ig-camb",svg("cam")), t("span","ig-field",L.input), h("span","ki",svg("mic")), h("span","ki",svg("image")));
    view.append(bar, body, input);
    requestAnimationFrame(() => { body.scrollTop = body.scrollHeight; });
    return view;
  }

  // ── 메시지 ──
  function buildMessages(win) {
    win.classList.add("app-ios");
    const threads = (conf.messages?.threads || []).map(c => ({...c, name:pick(c,"name"), listTime:pick(c,"listTime"), items:parseScript(pick(c,"script"), pick(c,"name"))}));
    win.threads = threads;
    const view = h("div","vw ios-list");
    view.dataset.bar = "dark";
    const top = h("div","ios-top");
    top.append(t("span","ios-link",L.edit), h("span","ios-link",svg("compose")));
    const scroll = h("div","vw-scroll");
    scroll.append(t("h1","ios-large",L.messages));
    const search = h("div","ios-search", svg("search"));
    search.append(t("span","",L.search));
    scroll.append(search);
    for (const chat of threads) {
      const last = lastMessage(chat.items);
      const row = h("button","ios-row msg-row" + (chat.unread ? " unread" : ""));
      row.append(t("i","dot"), avatar(chat,"ios"));
      const mid = h("span","mid");
      const top2 = h("span","r1");
      top2.append(t("b","",chat.name), t("time","",chat.listTime || last?.time || ""), h("i","chev",svg("chevR")));
      mid.append(top2, t("span","prev", last ? (last.image ? L.photo : last.text) : ""));
      row.append(mid);
      row.addEventListener("click", () => win.pushView(iosThread(win, chat), true, {thread:threads.indexOf(chat)}));
      scroll.append(row);
    }
    view.append(top, scroll);
    win.pushView(view, false);
  }
  function iosThread(win, chat) {
    const view = h("div","vw ios-thread");
    view.dataset.bar = "dark";
    const bar = navBar(win, undefined, {cls:"ios-thead"});
    const who = h("span","ios-who");
    const name = t("small","",chat.name);
    who.append(avatar(chat,"ios"), name);
    bar.append(who);
    const body = h("div","vw-scroll ios-msgs");
    const items = groupRuns(chat.items);
    const lastMine = items.map(i => i.type === "msg" && i.mine).lastIndexOf(true);
    items.forEach((item, idx) => {
      if (item.type === "date" || item.type === "sys") { body.append(t("div","ios-date",item.text)); return; }
      const row = h("div","ios-msg " + (item.mine ? "me" : "them") + (item.groupEnd ? " end" : ""));
      row.append(item.image ? photoBox(item.image,"ios-pic") : t("div","ios-bubble",item.text));
      body.append(row);
      if (item.mine && idx === lastMine) body.append(t("div","ios-receipt", chat.seen === false ? L.delivered : L.read + (item.time ? " " + item.time : "")));
    });
    const input = h("div","ios-input");
    input.append(h("span","ios-plus",svg("plus")), t("span","ios-field",L.imsg), h("span","ki",svg("mic")));
    view.append(bar, body, input);
    requestAnimationFrame(() => { body.scrollTop = body.scrollHeight; });
    return view;
  }

  // ── 전화 (통화기록) ──
  function buildPhoneApp(win) {
    win.classList.add("app-ios");
    const calls = conf.calls || [];
    const view = h("div","vw ios-list calls");
    view.dataset.bar = "dark";
    const top = h("div","ios-top");
    const seg = h("div","ios-seg");
    const all = t("button","on",L.all), missed = t("button","",L.missed);
    seg.append(all, missed);
    top.append(t("span","ios-link",L.edit), seg, t("span","ios-link spacer",""));
    const scroll = h("div","vw-scroll");
    scroll.append(t("h1","ios-large",L.recents));
    const list = h("div","call-list");
    const render = onlyMissed => {
      list.replaceChildren(...calls.filter(c => !onlyMissed || c.kind === "missed").map(c => {
        const row = h("button","ios-row call-row " + c.kind);
        row.append(h("span","call-kind", c.kind === "out" ? svg("outCall") : ""));
        const mid = h("span","mid");
        const name = h("b","", "");
        name.append(document.createTextNode(pick(c,"name") + (c.count > 1 ? " (" + c.count + ")" : "")));
        if (c.audio) name.append(h("i","call-rec",'<svg viewBox="0 0 16 16"><path d="M8 2.5a2.5 2.5 0 0 0-2.5 2.5v3a2.5 2.5 0 0 0 5 0V5A2.5 2.5 0 0 0 8 2.5zM3.8 7.6a4.2 4.2 0 0 0 8.4 0M8 11.8v2" class="ln"/></svg>'));
        mid.append(name, t("span","prev",pick(c,"label") || L.mobile));
        row.append(mid, t("time","",pick(c,"time") || ""), h("span","call-info",svg("info")));
        row.addEventListener("click", () => win.pushView(callDetail(win, c), true, {view:"call", index:calls.indexOf(c)}));
        return row;
      }));
    };
    render(false);
    seg.addEventListener("click", event => {
      const button = event.target.closest("button");
      if (!button) return;
      sfx("tap");
      all.classList.toggle("on", button === all);
      missed.classList.toggle("on", button === missed);
      render(button === missed);
      play(list, [{opacity:.3}], motion.soft);
    });
    scroll.append(list);
    const tabs = h("nav","ios-tabs");
    [["star",L.fav],["clock",L.recents],["people",L.contacts],["grid",L.keypad],["tape",L.voicemail]].forEach(([icon, label], n) => {
      const tab = h("span","tab" + (n === 1 ? " on" : ""), svg(icon));
      tab.append(t("small","",label));
      tabs.append(tab);
    });
    view.append(top, scroll, tabs);
    win.pushView(view, false);
  }

  // 통화 상세: 날짜별 통화 내역 + (있으면) 통화 녹음 재생
  function callDetail(win, c) {
    const view = h("div","vw call-detail");
    view.dataset.bar = "dark";
    const bar = navBar(win, undefined, {backText:L.recents, cls:"cd-bar"});
    const scroll = h("div","vw-scroll");
    const hero = h("div","cdt-hero");
    const av = avatar({name:pick(c,"name"), avatar:c.avatar},"ios");
    hero.append(av, t("b","cdt-name",pick(c,"name")));
    const acts = h("div","cdt-acts");
    for (const [icon, label] of [[svg("bubble"),L.msgBtn],[svg("phone"),L.callBtn],['<svg viewBox="0 0 24 24"><rect x="2.5" y="6.5" width="13" height="11" rx="3"/><path d="m16.5 10.5 5-3v9l-5-3z"/></svg>',L.videoBtn],['<svg viewBox="0 0 24 24" class="ln"><rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/></svg>',L.mailBtn]]) {
      const a = h("span","cdt-act", icon); a.append(t("small","",label)); acts.append(a);
    }
    hero.append(acts);
    const log = h("div","cdt-card cdt-log");
    log.append(t("b","cdt-date",pick(c,"date") || pick(c,"time") || ""));
    const entries = c.entries || [{clock:c.clock, kind:c.kind, duration:c.duration}];
    for (const e of entries) {
      const row = h("div","cdt-entry" + (e.kind === "missed" ? " missed" : ""));
      const kind = e.kind === "out" ? L.callOut : e.kind === "missed" ? L.callMissed : L.callIn;
      row.append(t("span","clk",pick(e,"clock") || ""), t("span","knd",kind), t("span","dur", e.kind === "missed" ? "" : pick(e,"duration") || ""));
      log.append(row);
    }
    const mobile = h("div","cdt-card cdt-num");
    mobile.append(t("small","",L.mobile), t("span","",c.number || ""));
    scroll.append(hero, log);
    if (c.audio) scroll.append(voicePlayer(c));
    if (c.number) scroll.append(mobile);
    view.append(bar, scroll);
    return view;
  }
  // 통화 녹음 플레이어. 재생하는 동안 사이트 배경음악은 잠시 멈춥니다(onVoice).
  let voice = null;
  function stopVoice() {
    if (!voice) return;
    const v = voice;
    voice = null;
    v.audio.pause();
    v.paint();
    onVoice(false);
  }
  function fmtTime(sec) {
    if (!isFinite(sec)) return "0:00";
    sec = Math.max(0, Math.floor(sec));
    return Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0");
  }
  function voicePlayer(c) {
    const card = h("div","cdt-card cdt-rec");
    const head = h("div","rec-head");
    head.append(h("i","",'<svg viewBox="0 0 16 16"><path d="M8 2.5a2.5 2.5 0 0 0-2.5 2.5v3a2.5 2.5 0 0 0 5 0V5A2.5 2.5 0 0 0 8 2.5zM3.8 7.6a4.2 4.2 0 0 0 8.4 0M8 11.8v2" class="ln"/></svg>'), t("b","",L.recording));
    if (c.recTitle) head.append(t("small","",pick(c,"recTitle")));
    const audio = new Audio();
    audio.preload = "metadata";
    audio.src = c.audio;
    const btn = h("button","rec-play");
    btn.setAttribute("aria-label","재생");
    const ICON_PLAY = '<svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z"/></svg>';
    const ICON_PAUSE = '<svg viewBox="0 0 24 24"><rect x="6.5" y="5" width="4" height="14" rx="1.2"/><rect x="13.5" y="5" width="4" height="14" rx="1.2"/></svg>';
    const range = h("input","rec-seek");
    Object.assign(range, {type:"range", min:0, max:1000, step:1, value:0});
    range.setAttribute("aria-label","재생 위치");
    const cur = t("span","rec-cur","0:00"), left = t("span","rec-left","-" + fmtTime(c.seconds || 0));
    const times = h("div","rec-times"); times.append(cur, left);
    // 자막: 지금 말하는 줄을 진하게, 자막 칸 안에서 가운데로 스크롤. 줄을 누르면 그 대사부터 재생.
    const subs = c.subs || [];
    const subBox = subs.length ? h("div","rec-subs") : null;
    const subRows = subs.map(sub => {
      const row = h("button","rec-sub");
      row.append(t("b","",pick(sub,"who") || ""), t("span","",pick(sub,"text") || ""));
      row.addEventListener("click", () => {
        if (audio.readyState >= 1) audio.currentTime = sub.t + .02;
        else audio.addEventListener("loadedmetadata", () => { audio.currentTime = sub.t + .02; }, {once:true});
        if (!(voice?.audio === audio && !audio.paused)) btn.click();
        paint();
      });
      subBox.append(row);
      return row;
    });
    let activeSub = -2;
    const paintSubs = () => {
      if (!subBox) return;
      const now = audio.currentTime;
      const started = now > 0 || (voice?.audio === audio);
      let k = -1;
      if (started) for (let n = 0; n < subs.length; n++) if (subs[n].t <= now + .05) k = n;
      if (k === activeSub) return;
      activeSub = k;
      subRows.forEach((row, n) => { row.classList.toggle("on", n === k); row.classList.toggle("past", n < k); });
      const row = subRows[Math.max(0, k)];
      const top = row.offsetTop - subBox.clientHeight / 2 + row.offsetHeight / 2;
      subBox.scrollTo({top:Math.max(0, top), behavior:reduced.matches || k < 0 ? "auto" : "smooth"});
    };
    const paint = () => {
      paintSubs();
      const playing = voice?.audio === audio && !audio.paused;
      btn.innerHTML = playing ? ICON_PAUSE : ICON_PLAY;
      card.classList.toggle("playing", playing);
      const d = audio.duration || c.seconds || 0;
      const p = d ? audio.currentTime / d : 0;
      if (!range.dragging) range.value = String(Math.round(p * 1000));
      range.style.setProperty("--filled", (p * 100).toFixed(2) + "%");
      cur.textContent = fmtTime(audio.currentTime);
      left.textContent = "-" + fmtTime(d - audio.currentTime);
    };
    paint();
    btn.addEventListener("click", () => {
      if (voice?.audio === audio && !audio.paused) { audio.pause(); return; }
      if (voice && voice.audio !== audio) stopVoice();
      voice = {audio, paint};
      onVoice(true);
      audio.play().catch(() => { voice = null; onVoice(false); paint(); });
    });
    for (const ev of ["play","pause","timeupdate","loadedmetadata","durationchange"]) audio.addEventListener(ev, paint);
    audio.addEventListener("pause", () => { if (voice?.audio === audio && audio.paused) { voice = null; onVoice(false); paint(); } });
    audio.addEventListener("ended", () => { audio.currentTime = 0; paint(); });
    range.addEventListener("input", () => {
      const d = audio.duration || c.seconds || 0;
      if (d && audio.readyState >= 1) audio.currentTime = Number(range.value) / 1000 * d;
      paint();
    });
    const row = h("div","rec-row");
    const track = h("div","rec-track"); track.append(range, times);
    row.append(btn, track);
    card.append(head, row);
    if (subBox) card.append(subBox);
    return card;
  }

  // ── 사진 ──
  // ── 레이더 (유정 폰: 커뮤니티 앱) ──
  const RD_ICON = {
    feed:'<svg viewBox="0 0 24 24" class="ln"><path d="M4 5h16M4 12h16M4 19h10"/></svg>',
    dm:'<svg viewBox="0 0 24 24" class="ln"><path d="M4 5.5h16v10H9l-5 4z"/></svg>',
    me:'<svg viewBox="0 0 24 24" class="ln"><circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20c.9-4 3.9-6.2 7.5-6.2s6.6 2.2 7.5 6.2"/></svg>',
    bell:'<svg viewBox="0 0 24 24" class="ln"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/></svg>',
    cmt:'<svg viewBox="0 0 24 24" class="ln"><path d="M4 5.5h16v10H9l-5 4z"/></svg>',
    lock:'<svg viewBox="0 0 24 24" class="ln"><rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/></svg>',
    pen:'<svg viewBox="0 0 24 24" class="ln"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>'
  };
  function rdText(node, text) {
    // **굵게** 표시만 살려서 넣습니다.
    String(text).split(/(\*\*[^*]+\*\*)/).forEach(part => {
      if (/^\*\*[^*]+\*\*$/.test(part)) node.append(t("b","",part.slice(2, -2)));
      else if (part) node.append(document.createTextNode(part));
    });
    return node;
  }
  function rdAvatar(r, nick, size) {
    const el = h("span","rd-av" + (size ? " " + size : ""));
    const src = r.avatars?.[nick];
    if (src) { el.style.backgroundImage = "url(" + JSON.stringify(new URL(src, document.baseURI).href) + ")"; el.classList.add("img"); }
    else { const hue = hashHue(nick || "익명"); el.style.background = "hsl(" + hue + " 22% 86%)"; el.style.color = "hsl(" + hue + " 30% 32%)"; el.textContent = (nick || "익").replace(/[^가-힣A-Za-z0-9]/g, "")[0] || "익"; }
    return el;
  }
  function buildRadar(win) {
    const r = conf.radar || {posts:[], dms:[], myPosts:[], me:{}};
    win.classList.add("app-radar");
    const root = h("div","vw rd-root");
    root.dataset.bar = "dark";
    const body = h("div","rd-body");
    const tabs = h("nav","rd-tabs");
    const tabDefs = [["feed","커뮤니티"],["dm","대화"],["me","내 정보"]];
    const tabBtns = {};
    for (const [key, label] of tabDefs) {
      const b = h("button","rd-tab", RD_ICON[key]);
      b.append(t("span","",label));
      b.addEventListener("click", () => { if (win.stack.length === 1) { sfx("tap"); show(key); } });
      tabBtns[key] = b; tabs.append(b);
    }
    const show = key => {
      body.replaceChildren(key === "dm" ? rdDmTab(win, r) : key === "me" ? rdMeTab(win, r) : rdFeedTab(win, r));
      for (const [k, b] of Object.entries(tabBtns)) b.classList.toggle("on", k === key);
    };
    win.radarShow = key => { while (win.stack.length > 1) win.popView(); show(key); };
    root.append(body, tabs);
    win.pushView(root, false);
    show("feed");
  }
  function rdHeader(title, logo) {
    const head = h("div","rd-head");
    if (logo) { const mark = h("span","rd-logo", '<i>L</i>'); mark.append(t("b","",title)); head.append(mark); }
    else head.append(t("h1","",title));
    head.append(h("span","rd-tools", svg("search") + RD_ICON.bell));
    return head;
  }
  function rdPostRow(win, r, post, mine) {
    const row = h("button","rd-post");
    const top = h("div","rd-post-top");
    top.append(t("span","rd-cat",post.cat));
    if (post.private) { const p = h("span","rd-private", RD_ICON.lock); p.append(t("span","","나만 보기")); top.append(p); }
    row.append(top, t("b","rd-title",post.title));
    row.append(rdText(t("p","rd-prev"), (post.body?.[0] || "").replace(/\*\*/g, "")));
    const meta = h("div","rd-meta");
    meta.append(t("span","",post.author), t("i","","·"), t("span","",post.time));
    const c = h("span","rd-cmt", RD_ICON.cmt); c.append(t("span","",String(post.comments?.length || 0)));
    meta.append(c);
    row.append(meta);
    row.addEventListener("click", () => win.pushView(rdDetail(win, r, post), true));
    return row;
  }
  function rdFeedTab(win, r) {
    const wrap = h("div","rd-tab-view");
    wrap.append(rdHeader(r.name || "레이더", true));
    const cats = ["전체", ...new Set((r.posts || []).map(p => p.cat))];
    const chips = h("div","rd-chips");
    const list = h("div","rd-list");
    const fill = cat => {
      list.replaceChildren(...(r.posts || []).filter(p => cat === "전체" || p.cat === cat).map(p => rdPostRow(win, r, p)));
      chips.querySelectorAll("button").forEach(b => b.classList.toggle("on", b.textContent === cat));
    };
    for (const cat of cats) { const b = t("button","",cat); b.addEventListener("click", () => { sfx("tap"); fill(cat); }); chips.append(b); }
    const scroll = h("div","vw-scroll");
    scroll.append(chips, list);
    wrap.append(scroll);
    fill("전체");
    const fab = h("span","rd-fab", RD_ICON.pen);
    wrap.append(fab);
    return wrap;
  }
  function rdNick(win, r, nick, cls) {
    const el = t("b", cls || "", nick);
    if (nick && nick === r.me?.nick) { el.classList.add("rd-link"); el.addEventListener("click", e => { e.stopPropagation(); sfx("tap"); win.radarShow("me"); }); }
    return el;
  }
  function rdDetail(win, r, post) {
    const view = h("div","vw rd-detail");
    view.dataset.bar = "dark";
    const bar = navBar(win, post.cat, {cls:"rd-nav"});
    const scroll = h("div","vw-scroll");
    const art = h("article","rd-article");
    if (post.private) { const pv = h("div","rd-private-banner", RD_ICON.lock); pv.append(t("span","","나만 보기로 전환한 글입니다.")); art.append(pv); }
    art.append(t("h2","",post.title));
    const who = h("div","rd-who");
    const info = h("span","rd-who-info");
    info.append(rdNick(win, r, post.author), t("time","",post.time));
    who.append(rdAvatar(r, post.author), info);
    art.append(who);
    const text = h("div","rd-body-text");
    for (const para of post.body || []) text.append(rdText(t("p"), para));
    art.append(text);
    const cs = post.comments || [];
    const cbox = h("section","rd-comments");
    cbox.append(t("h3","","댓글 " + cs.length));
    for (const c of cs) {
      const nick = c.nick || post.author;
      const row = h("div","rd-c");
      const head = h("div","rd-c-head");
      head.append(rdNick(win, r, nick));
      if (c.op) head.append(t("em","rd-op","글쓴이"));
      const main = h("div","rd-c-main");
      main.append(head, rdText(t("p"), c.text));
      row.append(rdAvatar(r, nick, "sm"), main);
      cbox.append(row);
    }
    scroll.append(art, cbox);
    const input = h("div","rd-input");
    input.append(t("span","","댓글을 입력하세요"), h("i","", svg("send")));
    view.append(bar, scroll, input);
    return view;
  }
  function rdDate(d) {
    const [y, m, day] = d.split(".").map(Number);
    const dt = new Date(y, m - 1, day);
    return {short:m + "월 " + day + "일", long:y + "년 " + m + "월 " + day + "일 " + "일월화수목금토"[dt.getDay()] + "요일"};
  }
  function rdDmTab(win, r) {
    const wrap = h("div","rd-tab-view");
    wrap.append(rdHeader("대화"));
    const scroll = h("div","vw-scroll");
    const list = [...(r.dms || [])].reverse();
    for (const dm of list) {
      const last = dm.messages.at(-1);
      const row = h("button","rd-dm-row");
      const mid = h("span","mid");
      mid.append(t("b","",dm.nick), t("span","prev",last ? last.text : ""));
      row.append(rdAvatar(r, dm.nick, "md"), mid, t("time","",rdDate(dm.date).short));
      row.addEventListener("click", () => win.pushView(rdRoom(win, r, dm), true));
      scroll.append(row);
    }
    wrap.append(scroll);
    return wrap;
  }
  function rdRoom(win, r, dm) {
    const view = h("div","vw rd-room");
    view.dataset.bar = "dark";
    const bar = navBar(win, dm.nick, {cls:"rd-nav"});
    const scroll = h("div","vw-scroll");
    const msgs = h("div","rd-msgs");
    msgs.append(t("div","rd-day",rdDate(dm.date).long));
    dm.messages.forEach((m, n) => {
      const prev = dm.messages[n - 1];
      const row = h("div","rd-msg" + (m.me ? " me" : ""));
      if (!m.me) {
        if (!prev || prev.me) row.append(rdAvatar(r, dm.nick, "sm"));
        else row.append(h("span","rd-av-gap"));
      }
      row.append(t("span","rd-bubble",m.text));
      if (prev && prev.me === m.me) row.classList.add("cont");
      msgs.append(row);
    });
    scroll.append(msgs);
    const input = h("div","rd-input");
    input.append(t("span","","메시지 보내기"), h("i","", svg("send")));
    view.append(bar, scroll, input);
    requestAnimationFrame(() => { scroll.scrollTop = scroll.scrollHeight; });
    return view;
  }
  function rdMeTab(win, r) {
    const wrap = h("div","rd-tab-view");
    const head = h("div","rd-head");
    head.append(t("h1","","내 정보"), h("span","rd-tools", svg("gear")));
    wrap.append(head);
    const scroll = h("div","vw-scroll");
    const card = h("div","rd-profile");
    const me = r.me || {};
    card.append(rdAvatar(r, me.nick, "lg"));
    const info = h("div","rd-profile-info");
    info.append(t("b","",me.nick || ""), t("span","rd-sub",[me.age, me.region].filter(Boolean).join(" · ")), t("p","",me.intro || ""));
    card.append(info);
    const stats = h("div","rd-stats");
    const mine = r.myPosts || [];
    for (const [n, label] of [[mine.length,"작성한 글"],[mine.reduce((s, p) => s + (p.comments || []).filter(c => c.op).length, 0),"남긴 댓글"]]) {
      const s = h("span"); s.append(t("b","",String(n)), t("span","",label)); stats.append(s);
    }
    scroll.append(card, stats, t("h3","rd-sec","작성한 글"));
    const list = h("div","rd-list");
    for (const p of mine) list.append(rdPostRow(win, r, p, true));
    scroll.append(list);
    wrap.append(scroll);
    return wrap;
  }

  // ── 한국어 공부 앱 (정현 폰) ──
  const ST_ICON = {
    learn:'<svg viewBox="0 0 24 24" class="ln"><path d="M3 9.5 12 5l9 4.5-9 4.5z"/><path d="M7 11.5V16c1.4 1.4 3 2 5 2s3.6-.6 5-2v-4.5"/></svg>',
    words:'<svg viewBox="0 0 24 24" class="ln"><path d="M6 4h11a1 1 0 0 1 1 1v15l-6.5-3.5L5 20V5a1 1 0 0 1 1-1z"/></svg>',
    review:'<svg viewBox="0 0 24 24" class="ln"><path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4.5h4.5"/></svg>',
    flame:'<svg viewBox="0 0 24 24"><path d="M12 2.5c.6 3-1.2 4.4-2.6 6.2C8 10.4 7 12 7 14.2A5 5 0 0 0 12 19.5a5 5 0 0 0 5-5.2c0-2.6-1.6-4.4-2.4-5.6-.3 1.4-.9 2.3-1.8 2.8.4-3.5-.3-6.6-.8-9z"/></svg>',
    check:'<svg viewBox="0 0 24 24" class="ln"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    lockS:'<svg viewBox="0 0 24 24" class="ln"><rect x="6" y="11" width="12" height="9" rx="2"/><path d="M9 11V8.5a3 3 0 0 1 6 0V11"/></svg>',
    note:'<svg viewBox="0 0 24 24" class="ln"><path d="M5 19h4L19.5 8.5l-4-4L5 15z"/></svg>',
    speaker:'<svg viewBox="0 0 24 24" class="ln"><path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z"/><path d="M15.5 9.5a3.5 3.5 0 0 1 0 5"/></svg>'
  };
  const SL = {
    en:{learn:"Learn", words:"Words", review:"Review", streak:"day streak", goal:"Daily goal", done:"Done for today", unit:"Unit", lessons:"lessons",
        cont:"Continue", next:"Up next", min:" min", saved:"Saved words", my:"My note", mistakes:"Mistakes I keep making", times:"times", path:"Your path", locked:"Locked"},
    ko:{learn:"학습", words:"단어장", review:"오답 노트", streak:"일 연속 학습", goal:"오늘의 목표", done:"오늘 학습 완료", unit:"유닛", lessons:"과",
        cont:"이어서 하기", next:"다음 학습", min:"분", saved:"저장한 단어", my:"내 메모", mistakes:"자꾸 틀리는 것", times:"번", path:"학습 경로", locked:"잠김"}
  };
  function buildStudy(win) {
    const s = conf.study || {};
    const S = SL[lang] || SL.en;
    win.classList.add("app-study");
    const root = h("div","vw st-root");
    root.dataset.bar = "dark";
    const body = h("div","st-body");
    const tabs = h("nav","st-tabs");
    const btns = {};
    for (const key of ["learn","words","review"]) {
      const b = h("button","st-tab", ST_ICON[key]);
      b.append(t("span","",S[key]));
      b.addEventListener("click", () => { sfx("tap"); show(key); });
      btns[key] = b; tabs.append(b);
    }
    const show = key => {
      body.replaceChildren(key === "words" ? stWords(s, S) : key === "review" ? stReview(s, S) : stLearn(s, S));
      for (const [k, b] of Object.entries(btns)) b.classList.toggle("on", k === key);
    };
    root.append(body, tabs);
    win.pushView(root, false);
    show("learn");
  }
  function stTop(s, S) {
    const top = h("div","st-top");
    const brand = h("span","st-brand", '<i>한</i>');
    brand.append(t("b","",pick(s,"name") || "Hanmadi"));
    const streak = h("span","st-streak", ST_ICON.flame);
    streak.append(t("b","",(s.streak || 0).toLocaleString("en-US")));
    top.append(brand, streak);
    return top;
  }
  function stLearn(s, S) {
    const wrap = h("div","st-view");
    wrap.append(stTop(s, S));
    const scroll = h("div","vw-scroll");
    const hero = h("div","st-hero");
    hero.append(t("b","st-big",(s.streak || 0).toLocaleString("en-US")), t("span","",S.streak));
    const goal = h("div","st-goal");
    goal.append(h("span","st-ring", ST_ICON.check), t("span","",S.goal + " · " + (s.goalMinutes || 15) + S.min + " — " + S.done));
    hero.append(goal);
    const u = s.unit || {};
    const unit = h("div","st-unit");
    unit.append(t("span","st-unit-no",S.unit + " " + (u.no || "")), t("b","st-unit-ko",u.ko || ""), t("span","st-unit-en",pick(u,"title") || ""));
    const bar = h("div","st-progress"); const fillw = h("i"); fillw.style.width = Math.round((u.done || 0) / (u.lessons || 1) * 100) + "%"; bar.append(fillw);
    unit.append(bar, t("span","st-unit-count",(u.done || 0) + " / " + (u.lessons || 0) + " " + S.lessons));
    const nextLine = h("div","st-next"); nextLine.append(t("span","",S.next), t("b","",pick(u,"next") || ""));
    unit.append(nextLine, t("span","st-btn",S.cont));
    const path = h("div","st-path");
    path.append(t("h3","",S.path));
    for (const p of s.path || []) {
      const row = h("div","st-node " + (p.state || "done"));
      row.append(h("span","st-dot", p.state === "locked" ? ST_ICON.lockS : p.state === "current" ? "" : ST_ICON.check));
      const txt = h("span","st-node-txt");
      txt.append(t("b","",S.unit + " " + p.no + " · " + p.ko), t("span","",pick(p,"title") || ""));
      if (p.sub) txt.append(t("em","",p.sub));
      row.append(txt);
      path.append(row);
    }
    scroll.append(hero, unit, path);
    wrap.append(scroll);
    return wrap;
  }
  function stWords(s, S) {
    const wrap = h("div","st-view");
    wrap.append(stTop(s, S));
    const scroll = h("div","vw-scroll");
    scroll.append(t("h2","st-h",S.saved + " · " + (s.words || []).length));
    for (const w of s.words || []) {
      const card = h("div","st-word");
      const head = h("div","st-word-head");
      head.append(t("b","",w.ko), h("span","st-say", ST_ICON.speaker));
      card.append(head, t("span","st-rom",w.rom || ""), t("p","st-mean",pick(w,"mean") || ""));
      const note = pick(w,"note");
      if (note) { const n = h("div","st-note", ST_ICON.note); n.append(t("span","",note)); card.append(n); }
      scroll.append(card);
    }
    wrap.append(scroll);
    return wrap;
  }
  function stReview(s, S) {
    const wrap = h("div","st-view");
    wrap.append(stTop(s, S));
    const scroll = h("div","vw-scroll");
    scroll.append(t("h2","st-h",S.mistakes));
    for (const m of s.mistakes || []) {
      const row = h("div","st-mis");
      const pair = h("div","st-pair");
      pair.append(t("s","st-wrong",m.wrong), t("i","","→"), t("b","st-right",m.right));
      row.append(pair, t("span","st-mis-en",pick(m,"mean") || ""), t("em","st-count","×" + m.count));
      scroll.append(row);
    }
    wrap.append(scroll);
    return wrap;
  }

  function buildPhotos(win) {
    win.classList.add("app-ios","app-photos");
    const photos = conf.photos || [];
    win.photos = photos;
    const view = h("div","vw ios-list photos");
    view.dataset.bar = "dark";
    const scroll = h("div","vw-scroll");
    const head = h("div","ph-head");
    head.append(t("h1","ios-large",L.library), t("span","ios-pill",L.select));
    scroll.append(head);
    const grid = h("div","ph-grid");
    if (!photos.length) grid.append(t("p","ph-empty",L.noPhotos));
    photos.forEach((p, n) => {
      const cell = h("button","ph-cell");
      cell.setAttribute("aria-label", photoTitle(p) || L.photo);
      cell.append(photoFill(p, true));
      cell.addEventListener("click", () => openViewer(win, photos, n, cell));
      grid.append(cell);
    });
    scroll.append(grid, t("p","ph-count",L.photoCount(photos.length)));
    const tabs = h("nav","ios-tabs");
    [["photoLib",L.library],["heart",L.foryou],["albums",L.albums],["search",L.search]].forEach(([icon, label], n) => {
      const tab = h("span","tab" + (n === 0 ? " on" : ""), svg(icon));
      tab.append(t("small","",label));
      tabs.append(tab);
    });
    view.append(scroll, tabs);
    win.pushView(view, false);
    requestAnimationFrame(() => { scroll.scrollTop = scroll.scrollHeight; });
  }
  function photoFill(p, small) {
    const fill = h("span","ph-fill");
    const path = small ? (p.thumb || p.src) : p.src;
    if (path) fill.style.backgroundImage = "url(" + JSON.stringify(new URL(path, document.baseURI).href) + ")";
    else if (p.tone) fill.style.background = "radial-gradient(120% 90% at 30% 20%," + p.tone[0] + ",transparent 70%),linear-gradient(160deg," + p.tone[0] + "," + (p.tone[1] || "#111") + ")";
    return fill;
  }
  function openViewer(win, photos, index, cell) {
    if (cell) sfx("tap");
    const view = h("div","vw ph-viewer");
    view.dataset.bar = "light";
    const bar = navBar(win, "", {cls:"pv-bar"});
    const title = bar.querySelector(".nav-title");
    // 사진 저장(다운로드) 버튼
    const save = h("a","pv-save",'<svg viewBox="0 0 24 24" class="ln"><path d="M12 4v11m-4.5-4.5L12 15l4.5-4.5"/><path d="M5 15v3.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V15"/></svg>');
    save.append(t("span","",lang === "en" ? "Save" : "저장"));
    bar.append(save);
    const stage = h("div","pv-stage");
    let current = index;
    const show = n => {
      current = (n + photos.length) % photos.length;
      const fill = photoFill(photos[current]);
      fill.classList.add("pv-img");
      stage.replaceChildren(fill);
      const p = photos[current];
      title.textContent = photoTitle(p);
      if (view.token) view.token.photo = current;
      const file = p.download || p.src;
      save.hidden = !file;
      if (file) {
        save.href = new URL(file, document.baseURI).href;
        save.setAttribute("download", p.file || file.split("/").pop());
        save.setAttribute("aria-label", (lang === "en" ? "Save " : "저장: ") + photoTitle(p));
      }
      return fill;
    };
    show(index);
    view.append(stage, bar);
    // 좌우로 밀어 넘기기, 화면 누르면 메뉴 숨김
    let startX = null;
    stage.addEventListener("pointerdown", e => { startX = e.clientX; });
    stage.addEventListener("pointerup", e => {
      if (startX === null) return;
      const dx = (e.clientX - startX) / scale;
      startX = null;
      if (Math.abs(dx) < 8) { view.classList.toggle("bare"); return; }
      if (Math.abs(dx) > 40 && photos.length > 1) {
        const dir = dx < 0 ? 1 : -1;
        const fill = show(current + dir);
        play(fill, [{translate:(dir * 60) + "% 0", opacity:.2}], motion.ui);
      }
    });
    win.pushView(view, false, {photo:index});
    if (!cell) return;
    const r = screenRect(cell);
    const img = stage.firstChild;
    play(img, [{transform:"translate(" + (r.x + r.w / 2 - W / 2) + "px," + (r.y + r.h / 2 - H / 2) + "px) scale(" + (r.w / W) + ")"}, {transform:"none"}], motion.zoom);
    play(view, [{backgroundColor:"rgba(0,0,0,0)"},{backgroundColor:"rgba(0,0,0,1)"}], motion.soft);
    view.stepPhoto = dir => { const fill = show(current + dir); play(fill, [{translate:(dir * 60) + "% 0", opacity:.2}], motion.ui); };
  }

  function escapeHTML(s) { return String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]); }

  // ── 열기/닫기 ──
  // 바깥 '뒤로' 버튼: 사진 → 목록 → 앱 첫 화면 → 홈화면 → 폰 내려놓기 순서로 한 단계씩.
  function goBack() {
    if (!screen) return;
    if (state === "app" && openApp) { if (!openApp.win.popView()) closeApp(); return; }
    if (state === "code") { relock(); return; }
    onRequestClose();
  }
  function homeBar() {
    if (state === "app" && openApp) {
      if (openApp.win.stack.length > 1 && openApp.win.stack.at(-1).classList.contains("ph-viewer")) { openApp.win.popView(); return; }
      closeApp();
      return;
    }
    if (state === "code") { relock(); return; }
    const bar = screen.querySelector(".ph-homebar");
    sfx("tap");
    play(bar, [{translate:"0 -6px"}], motion.press);
  }
  function build(id) {
    conf = data[id];
    lang = conf.locale === "en" ? "en" : "ko";
    L = T[lang];
    phoneId = id;
    overlay = h("div","phone-overlay");
    overlay.setAttribute("role","dialog");
    overlay.setAttribute("aria-modal","true");
    overlay.setAttribute("aria-label", conf.owner + (lang === "en" ? "'s phone" : "의 휴대폰"));
    const backdrop = h("div","phone-backdrop");
    const close = h("button","phone-close",'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>');
    close.setAttribute("aria-label", L.close);
    const backBtn = h("button","phone-back",'<svg viewBox="0 0 24 24"><path d="m14.5 5-7 7 7 7"/></svg>');
    backBtn.append(t("span"));
    backBtn.addEventListener("click", goBack);
    device = h("div","phone-device");
    viewport = h("div","phone-viewport");
    screen = h("div","phone-screen");
    viewport.append(screen);
    device.append(viewport, h("i","btn-side a"), h("i","btn-side b"), h("i","btn-side c"), h("i","btn-side d"));
    overlay.append(backdrop, device, backBtn, close);
    if (conf.translatable) {
      // 번역 버튼: 영어 화면 ↔ 한국어 화면
      const langBtn = h("button","phone-lang",'<svg viewBox="0 0 24 24"><path d="M3.5 5.5h9M8 3.5v2m3 0c-.6 4.4-3.3 7.6-7 9.5m2.3-6.3c1 2.3 2.8 4.1 5 5.2"/><path d="m12.5 20.5 4-10 4 10m-6.6-3.4h5.2"/></svg>');
      langBtn.append(t("span"));
      langBtn.addEventListener("click", () => { sfx("tap"); toggleLang(); });
      overlay.append(langBtn);
    }
    backdrop.addEventListener("click", () => onRequestClose());
    close.addEventListener("click", () => onRequestClose());
    frame.append(overlay);
    populate();
    fit();
    resizeObs = new ResizeObserver(fit);
    resizeObs.observe(viewport);
    clockTimer = setInterval(tick, 15000);
    showLock(false);
  }
  // 화면 속 내용 전체를 현재 언어로 다시 그립니다.
  function populate() {
    L = T[lang];
    screen.lang = lang;
    screen.replaceChildren();
    const paint = (node, path) => {
      if (path) { node.style.backgroundImage = "url(" + JSON.stringify(new URL(path, document.baseURI).href) + ")"; return; }
      const [a, b, c] = conf.wallpaperTone || ["#222","#555","#333"];
      node.style.background = "radial-gradient(90% 55% at 85% 12%," + b + ",transparent 70%),radial-gradient(80% 50% at 10% 85%," + c + ",transparent 70%)," + a;
    };
    const lockWall = h("div","ph-wall wall-lock"), homeWall = h("div","ph-wall wall-home");
    paint(lockWall, conf.lockWallpaper || conf.wallpaper);
    paint(homeWall, conf.wallpaper);
    const apps = h("div","ph-apps");
    const homebar = h("button","ph-homebar");
    homebar.setAttribute("aria-label", L.home);
    homebar.addEventListener("click", homeBar);
    // 홈 바를 위로 쓸어 올려도 홈으로 갑니다.
    let barStart = null;
    homebar.addEventListener("pointerdown", e => { barStart = e.clientY; });
    homebar.addEventListener("pointerup", e => { if (barStart !== null && barStart - e.clientY > 14) { e.preventDefault(); homeBar(); homebar.dataset.swiped = "1"; } barStart = null; });
    homebar.addEventListener("click", e => { if (homebar.dataset.swiped) { delete homebar.dataset.swiped; e.stopImmediatePropagation(); } }, true);
    const lock = buildLock();
    screen.append(homeWall, lockWall, buildHome(), lock, buildCode(), apps, buildStatus(), h("div","ph-island"), homebar);
    bindLockGesture(lock);
    lock.querySelector(".lk-hint").addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); unlockFrom(0); } });
    const back = overlay.querySelector(".phone-back");
    back.querySelector("span").textContent = lang === "en" ? "Back" : "뒤로";
    back.setAttribute("aria-label", lang === "en" ? "Back" : "뒤로가기");
    const langBtn = overlay.querySelector(".phone-lang");
    if (langBtn) {
      langBtn.querySelector("span").textContent = lang === "en" ? "번역" : "원문";
      langBtn.setAttribute("aria-label", lang === "en" ? "한국어로 번역해서 보기" : "영어 원문으로 보기");
      langBtn.setAttribute("aria-pressed", String(lang !== (conf.locale === "en" ? "en" : "ko")));
    }
    tick();
  }
  // 지금 보고 있는 화면(잠금/홈/앱·대화방·사진)을 기억했다가 언어를 바꾼 뒤 그대로 되살립니다.
  function snapshot() {
    const top = openApp?.win.stack.at(-1);
    const scroller = top?.querySelector(".vw-scroll");
    return {
      state, app:openApp?.key || "",
      tokens: openApp ? openApp.win.stack.slice(1).map(v => ({...v.token})) : [],
      scroll: scroller && scroller.scrollHeight > scroller.clientHeight ? scroller.scrollTop / (scroller.scrollHeight - scroller.clientHeight) : null
    };
  }
  function restore(snap) {
    openApp = null;
    showLock(false);
    if (snap.state === "lock") return;
    const lock = screen.querySelector(".ph-lock");
    lock.hidden = true;
    if (snap.state === "code") {
      state = "code";
      code = ""; paintDots();
      screen.querySelector(".ph-code").hidden = false;
      setStage("code");
      return;
    }
    state = "home";
    screen.querySelector(".ph-home").hidden = false;
    setStage("home");
    setBar("light");
    if (snap.state !== "app" || !snap.app) return;
    const icon = screen.querySelector('.hm-app[data-app="' + snap.app + '"] .ic');
    const win = launch(snap.app, icon, true);
    if (!win) return;
    for (const token of snap.tokens) {
      if (token.view === "inbox") { win.pushView(instaInbox(win, win.chats), false, token); continue; }
      if (token.view === "igposts") { win.pushView(instaPosts(win, conf.messenger.profile, token.index || 0), false, token); continue; }
      if (token.view === "kprofile") { win.pushView(kakaoProfile(win, conf.messenger.me || {}), false, token); continue; }
      if (token.view === "kphoto") { const me = conf.messenger.me || {}; win.pushView(kakaoPhoto(win, me.avatarFull || me.avatar), false, token); continue; }
      if (token.view === "call" && conf.calls?.[token.index]) { win.pushView(callDetail(win, conf.calls[token.index]), false, token); continue; }
      if (token.chat !== undefined && win.chats?.[token.chat]) {
        const chat = win.chats[token.chat];
        win.pushView(conf.messenger?.type === "instagram" ? instaThread(win, chat) : kakaoRoom(win, chat), false, token);
      } else if (token.thread !== undefined && win.threads?.[token.thread]) {
        win.pushView(iosThread(win, win.threads[token.thread]), false, token);
      } else if (token.photo !== undefined && win.photos) {
        openViewer(win, win.photos, token.photo, null);
      }
    }
    win.stack.slice(0, -1).forEach(v => { v.hidden = true; });
    updateBar();
    if (snap.scroll !== null) requestAnimationFrame(() => requestAnimationFrame(() => {
      const scroller = win.stack.at(-1)?.querySelector(".vw-scroll");
      if (scroller) scroller.scrollTop = snap.scroll * (scroller.scrollHeight - scroller.clientHeight);
    }));
  }
  function toggleLang() {
    if (!screen) return;
    const snap = snapshot();
    stopVoice();
    lang = lang === "en" ? "ko" : "en";
    populate();
    restore(snap);
    play(screen, [{opacity:.25, filter:"blur(3px)"},{opacity:1, filter:"blur(0)"}], {duration:320, easing:"cubic-bezier(.2,.8,.2,1)"});
  }

  function open(id, origin) {
    if (!data[id]) return false;
    if (overlay) teardown();
    lastFocus = document.activeElement;
    build(id);
    const f = frame.getBoundingClientRect(), d = device.getBoundingClientRect();
    if (origin) device.style.transformOrigin = (origin.x - d.left) + "px " + (origin.y - d.top) + "px";
    play(device, [{scale:.08, opacity:0, offset:0},{opacity:1, offset:.25},{scale:1, opacity:1}], motion.zoom);
    play(overlay.querySelector(".phone-backdrop"), [{opacity:0}], motion.soft);
    play(overlay.querySelector(".phone-close"), [{opacity:0, scale:.6}], motion.press, {delay:180, fill:"backwards"});
    play(overlay.querySelector(".phone-back"), [{opacity:0, translate:"-8px 0"}], motion.soft, {delay:200, fill:"backwards"});
    void f;
    overlay.querySelector(".lk-hint").focus({preventScroll:true});
    document.addEventListener("keydown", onKey);
    return true;
  }
  function teardown() {
    stopVoice();
    clearInterval(clockTimer);
    resizeObs?.disconnect();
    document.removeEventListener("keydown", onKey);
    overlay?.remove();
    overlay = device = screen = viewport = null;
    openApp = null;
    state = "closed";
  }
  function close(animate = true) {
    if (!overlay) return;
    if (animate) sfx("lock");
    stopVoice();
    const node = overlay, dev = device;
    clearInterval(clockTimer);
    resizeObs?.disconnect();
    document.removeEventListener("keydown", onKey);
    overlay = device = screen = viewport = null;
    openApp = null;
    state = "closed";
    node.style.pointerEvents = "none";
    if (!animate || reduced.matches) { node.remove(); lastFocus?.focus?.({preventScroll:true}); return; }
    const shrink = play(dev, [{scale:1, opacity:1},{scale:.12, opacity:0}], motion.zoom, {fill:"forwards"});
    play(node.querySelector(".phone-backdrop"), [{opacity:1},{opacity:0}], {duration:260, easing:"ease-out"}, {fill:"forwards"});
    play(node.querySelector(".phone-close"), [{opacity:1},{opacity:0}], {duration:120}, {fill:"forwards"});
    play(node.querySelector(".phone-back"), [{opacity:1},{opacity:0}], {duration:120}, {fill:"forwards"});
    shrink.finished.catch(() => {}).finally(() => node.remove());
    lastFocus?.focus?.({preventScroll:true});
  }
  function onKey(event) {
    if (!screen) return;
    if (state === "code") {
      if (/^[0-9]$/.test(event.key)) { press(event.key); event.preventDefault(); return; }
      if (event.key === "Backspace") { code = code.slice(0, -1); paintDots(); return; }
    }
    if (state === "app" && openApp) {
      const top = openApp.win.stack.at(-1);
      if (top?.stepPhoto && (event.key === "ArrowLeft" || event.key === "ArrowRight")) { top.stepPhoto(event.key === "ArrowRight" ? 1 : -1); return; }
    }
    if (event.key === "Escape") { event.stopPropagation(); goBack(); }
  }
  return {open, close, has: id => Boolean(data[id]), get isOpen() { return Boolean(overlay); }, get current() { return overlay ? phoneId : ""; }};
}
