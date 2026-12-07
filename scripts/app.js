(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const {scenes, logo, entry, entryVideo, world, worldVideo, worldPoster, playlistCovers = {}, tmiCovers = {}} = window.STORY;
  const tracks = window.MUSIC_TRACKS;
  const lists = {jen:"JEN’S PLAYLIST", yujeong:"강유정의 플레이리스트"};
  const novels = window.NOVELS || {};
  /* ── 방문자 이름: 입장할 때 꼭 적어야 하고, 이 브라우저에만 저장됩니다. 소설의 {이름} 자리에 들어갑니다. ── */
  const NAME_KEY = "double-exposure:name";
  const cleanName = value => String(value || "").replace(/[<>{}\[\]\\\/"`]/g, "").replace(/\s+/g, " ").trim().slice(0, 10);
  let viewerName = "";
  try { viewerName = cleanName(localStorage.getItem(NAME_KEY)); } catch {}
  // 이름 끝 글자에 받침이 있으면 '지민이가'처럼 '이'를 붙여 조사가 자연스럽게 이어지게 합니다.
  function hasFinal(name) {
    const last = name.at(-1) || "";
    const code = last.charCodeAt(0);
    if (code >= 0xAC00 && code <= 0xD7A3) return (code - 0xAC00) % 28 !== 0;
    return /[bcdfghjklmnpqrstvwxz]$/i.test(last);
  }
  const nameInText = () => viewerName ? viewerName + (hasFinal(viewerName) ? "이" : "") : "애기";
  // 부르는 말 '{이름}야'는 받침이 있으면 '지민아', 없으면 '민지야'
  const personalize = text => String(text)
    .replace(/\{이름만\}/g, () => viewerName || "○○")
    .replace(/\{이름\}야/g, () => viewerName ? viewerName + (hasFinal(viewerName) ? "아" : "야") : "애기야")
    .replace(/\{이름\}/g, nameInText());
  const tmi = window.TMI || {};
  const atlasImage = "./assets/img/atlas.webp";
  const titles = {entry:"", home:"", world:"과거 스토리 & 인물 정보", atlas:"세계관", room:scenes.room.title, case:scenes.case.title,
    "novel-jen":novels.jen?.title || "", "novel-yujeong":novels.yujeong?.title || "", "tmi-jen":tmi.jen?.title || "이정현", "tmi-yujeong":tmi.yujeong?.title || "강유정"};
  // 화면마다 '뒤로'의 기준이 되는 상위 화면
  const parents = {home:"entry", world:"home", atlas:"home", room:"home", case:"home", "novel-jen":"world", "novel-yujeong":"world", "tmi-jen":"world", "tmi-yujeong":"world"};
  const readerPages = {"novel-jen":novels.jen, "novel-yujeong":novels.yujeong};
  const profilePages = {"tmi-jen":tmi.jen, "tmi-yujeong":tmi.yujeong};
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const audio = $("audio");
  const surface = $("surface");
  const DEFAULT_VOLUME = .25;
  const FADE_IN_SECONDS = 2.8;
  const SHUTTER_VOLUME = .22;
  const PAGE_VOLUME = .13;

  /* ── 소리 엔진 ─────────────────────────────────────────────
     음악은 Web Audio의 게인 노드를 거쳐 나갑니다. 아이폰 사파리는 audio.volume을
     무시하기 때문에, 이렇게 해야 기본 볼륨 25%와 페이드인이 휴대폰에서도 적용됩니다. */
  let volume = DEFAULT_VOLUME;
  let muted = false;
  const level = () => muted ? 0 : volume;
  const sound = (() => {
    const AC = window.AudioContext || window.webkitAudioContext;
    const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    const usable = Boolean(AC) && location.protocol !== "file:";
    let ctx = null, gain = null, fadeFrame = 0;
    // 셔터 소리는 미리 해독해 두어 누르는 순간 지연 없이 나게 합니다.
    const effects = {};
    const loadEffect = (name, path) => {
      if (OAC) fetch(path).then(r => r.ok ? r.arrayBuffer() : Promise.reject())
        .then(bytes => new OAC(1, 1, 44100).decodeAudioData(bytes)).then(buffer => {effects[name] = buffer;}).catch(() => {});
    };
    loadEffect("shutter","./assets/audio/shutter.wav");
    loadEffect("page","./assets/audio/page.wav");
    // 효과음 목록: 이름 → [파일, 음량, 재생 속도를 살짝 흔들지 여부]
    const SFX = {
      key:["key",.32,true], tap:["tap",.26,true], swipe:["swipe",.2,true], unlock:["unlock",.3,false],
      wrong:["wrong",.36,false], lock:["lock",.3,false], leather:["leather",.24,true],
      chime:["chime",.34,false], jet:["jet",.42,false]
    };
    for (const [name, [file]] of Object.entries(SFX)) loadEffect(name, "./assets/audio/sfx/" + file + ".wav");
    function init() {
      if (ctx || !usable) return;
      try {
        ctx = new AC();
        gain = ctx.createGain();
        gain.gain.value = level();
        ctx.createMediaElementSource(audio).connect(gain);
        gain.connect(ctx.destination);
        audio.volume = 1;
      } catch { ctx = null; gain = null; }
    }
    function wake() {
      init();
      if (ctx && ctx.state !== "running") ctx.resume().catch(() => {});
    }
    function apply() {
      cancelAnimationFrame(fadeFrame);
      if (gain) {
        const now = ctx.currentTime;
        gain.gain.cancelScheduledValues(now);
        gain.gain.setValueAtTime(gain.gain.value, now);
        gain.gain.setTargetAtTime(level(), now, .015);
      } else audio.volume = level();
    }
    function silence() {
      cancelAnimationFrame(fadeFrame);
      if (gain) { gain.gain.cancelScheduledValues(ctx.currentTime); gain.gain.setValueAtTime(0, ctx.currentTime); }
      else audio.volume = 0;
    }
    function fadeIn(seconds) {
      const target = level();
      const curve = new Float32Array(64).map((_, n) => target * Math.pow(Math.sin(Math.PI / 2 * n / 63), 2));
      if (gain) {
        const now = ctx.currentTime;
        gain.gain.cancelScheduledValues(now);
        gain.gain.setValueAtTime(0, now);
        gain.gain.setValueCurveAtTime(curve, now + .01, seconds);
        return;
      }
      const start = performance.now();
      const step = () => {
        const t = Math.min(1, (performance.now() - start) / (seconds * 1000));
        audio.volume = target * Math.pow(Math.sin(Math.PI / 2 * t), 2);
        if (t < 1) fadeFrame = requestAnimationFrame(step);
      };
      fadeFrame = requestAnimationFrame(step);
    }
    function effect(name, path, gainValue) {
      if (ctx && effects[name]) {
        const source = ctx.createBufferSource();
        const g = ctx.createGain();
        g.gain.value = gainValue;
        source.buffer = effects[name];
        source.playbackRate.value = name === "page" || SFX[name]?.[2] ? .94 + Math.random() * .12 : 1;
        source.connect(g);
        g.connect(ctx.destination);
        source.start();
        return;
      }
      const fallback = new Audio(path);
      fallback.volume = gainValue;
      fallback.play().catch(() => {});
    }
    const click = () => effect("shutter","./assets/audio/shutter.wav",SHUTTER_VOLUME);
    const page = () => { wake(); effect("page","./assets/audio/page.wav",PAGE_VOLUME); };
    // 버튼·핸드폰·소품 효과음. 소리를 끈 상태(음소거)면 효과음도 내지 않습니다.
    const fx = name => {
      const spec = SFX[name];
      if (!spec || muted) return;
      wake();
      effect(name, "./assets/audio/sfx/" + spec[0] + ".wav", spec[1]);
    };
    return {wake, apply, silence, fadeIn, click, page, fx};
  })();

  /* ── 모션: 아이폰식 스프링 ───────────────────────────────────────────
     감쇠 스프링 곡선을 미리 계산해 CSS linear()로 넘깁니다. linear()를 못 쓰는
     브라우저에서는 iOS 시트 곡선에 가까운 cubic-bezier로 대체합니다. */
  const linearOK = window.CSS?.supports?.("transition-timing-function","linear(0, 1)");
  function springFn(response, damping) {
    const w = 2 * Math.PI / response;
    if (damping >= 1) return t => 1 - Math.exp(-w * t) * (1 + w * t);
    const wd = w * Math.sqrt(1 - damping * damping);
    return t => 1 - Math.exp(-damping * w * t) * (Math.cos(wd * t) + (damping * w / wd) * Math.sin(wd * t));
  }
  function spring(response, damping, fallback = "cubic-bezier(.32,.72,0,1)") {
    const fn = springFn(response, damping);
    let settle = 0;
    for (let t = 0; t < 3; t += .002) if (Math.abs(1 - fn(t)) > .0015) settle = t;
    settle = Math.max(.12, settle + .004);
    const points = [];
    for (let n = 0; n <= 56; n++) points.push(n === 56 ? 1 : +fn(settle * n / 56).toFixed(4));
    return {
      duration: Math.round(settle * 1000),
      easing: linearOK ? "linear(" + points.join(",") + ")" : fallback,
      at: t => t >= 1 ? 1 : fn(settle * t)
    };
  }
  const motion = {
    ui:    spring(.46, .9),                      // 시트, 화면 밀기
    zoom:  spring(.52, .88),                     // 카드 → 장면 확대
    soft:  spring(.6, 1, "cubic-bezier(.25,.8,.25,1)"), // 페이드·등장
    lyric: spring(.72, .8),                      // 가사 물결
    press: spring(.32, .58, "cubic-bezier(.34,1.56,.64,1)"), // 눌림 후 튕김
    iris:  spring(.62, .93)                      // 조리개 열림
  };
  const rootStyle = document.documentElement.style;
  for (const [name, value] of Object.entries(motion)) {
    rootStyle.setProperty("--" + name, value.easing);
    rootStyle.setProperty("--" + name + "-dur", value.duration + "ms");
  }
  function play(node, frames, curve = motion.soft, extra = {}) {
    if (!node || reduced.matches) return null;
    // 키프레임을 하나만 주면 브라우저는 그것을 '끝' 상태로 읽습니다. 여기서는 언제나 '시작' 상태로 씁니다.
    if (frames.length === 1 && frames[0].offset === undefined) frames = [{...frames[0], offset:0}];
    return node.animate(frames, {duration:curve.duration, easing:curve.easing, ...extra});
  }

  let selected = tracks.find(track => track.id === "lim-kim");
  let page = "";
  let panel = "";
  let list = "";
  let homeScroll = 0;
  let lastCard = "";
  let firstEntry = true;
  let busy = false;
  const lyricView = createLyricsView($("lyric-area"),audio,reduced,motion,() => playAudio());
  // 인물 핸드폰 (content/phones.js에 내용이 있는 소품만 열립니다)
  // 폰에서 통화 녹음을 듣는 동안에는 배경음악을 멈췄다가, 녹음이 끝나면 이어서 틉니다.
  let musicBeforeVoice = false;
  const phone = createPhone({frame:$("frame"), motion, play, reduced, onRequestClose:() => back(), sfx:name => sound.fx(name),
    onVoice:on => {
      if (on) { musicBeforeVoice = musicBeforeVoice || (!audio.paused && !audio.ended); if (!audio.paused) audio.pause(); }
      else { const resume = musicBeforeVoice; musicBeforeVoice = false; if (resume && audio.paused) playAudio(); }
    }});
  let phoneOrigin = null;
  // 소품 크게 보기 (일기장·앨범은 책장 넘기기)
  const viewer = createViewer({frame:$("frame"), motion, play, reduced, onPage:() => sound.page(), onOpen:item => item.sound && sound.fx(item.sound), onRequestClose:() => back()});
  let viewerOrigin = null;
  // 세계관 지도 페이지 (scripts/atlas.js)
  const atlas = createAtlas({el, icon, play, motion, reduced, sfx:name => sound.fx(name), host:$("shell"), image:atlasImage});
  const findItem = (scene, id) => scenes[scene]?.items.find(entry => entry.id === id && entry.pages?.length);
  let playRequest = 0;
  let pendingFrame = 0;
  const historyKey = "double-exposure-v1";

  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function icon(name) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("aria-hidden","true");
    const use = document.createElementNS(ns, "use");
    use.setAttribute("href","#i-" + name);
    svg.append(use);
    return svg;
  }
  function eq() {
    const node = el("span","eq");
    node.setAttribute("aria-hidden","true");
    node.append(el("i"),el("i"),el("i"));
    return node;
  }
  function clock(seconds) {
    const value = Math.floor(Math.max(0,seconds || 0));
    return Math.floor(value / 60) + ":" + String(value % 60).padStart(2,"0");
  }
  const focus = node => node?.focus({preventScroll:true});
  const cssImage = path => "url(" + JSON.stringify(new URL(path, document.baseURI).href) + ")";
  document.documentElement.style.setProperty("--entry",cssImage(entry));
  document.querySelectorAll(".work-logo").forEach(img => {img.src = logo;});
  const entryClip = document.querySelector("#entry .entry-photo");
  entryClip.muted = entryClip.defaultMuted = true;
  entryClip.poster = new URL(entry, document.baseURI).href;
  entryClip.src = entryVideo;
  function runEntryClip(on) {
    if (on) entryClip.play().catch(() => {});
    else entryClip.pause();
  }

  function makeCard(id, title, photo, action) {
    const button = el("button","card " + id);
    button.dataset.page = id;
    button.style.setProperty("--photo",cssImage(photo));
    button.append(el("strong","",title));
    button.append(action ? el("small","",action + " →") : icon("arrow"));
    return button;
  }
  function makeSnow() {
    const field = el("div","snowfield");
    field.setAttribute("aria-hidden","true");
    for (let n = 0; n < 42; n++) {
      const flake = el("i");
      const style = flake.style;
      style.setProperty("--x", ((n * 37) % 118 - 14) + "%");
      style.setProperty("--y", ((n * 53) % 125 - 23) + "%");
      style.setProperty("--flake", (.4 + (n % 5) * .16) + "cqw");
      style.setProperty("--alpha", .25 + (n % 4) * .1);
      style.setProperty("--wind", (4 + n % 9) + "cqw");
      style.setProperty("--duration", (5 + (n % 7) * .7) + "s");
      style.setProperty("--delay", -(n * 1.63) + "s");
      field.append(flake);
    }
    return field;
  }
  // 카드를 누르는 순간 장면 사진이 비어 보이지 않도록 메인에 들어오면 미리 받아 둡니다.
  let warmed = false;
  function warmScenes() {
    if (warmed) return;
    warmed = true;
    for (const scene of Object.values(scenes)) {
      const img = new Image();
      img.src = scene.image;
      img.decode?.().catch(() => {});
    }
  }
  function makeHome() {
    warmScenes();
    const home = el("div","home");
    const notice = el("p","notice","이 페이지에는 인물의 비밀과 과거 이야기가 담겨 있습니다. ");
    notice.append(el("span","","스포일러를 피하고 싶다면 채팅 후에 둘러봐 주세요."));
    const gallery = el("nav","gallery");
    gallery.setAttribute("aria-label","공간 둘러보기");
    // 맨 위 줄: 왼쪽 과거 스토리 & 인물 정보, 오른쪽 세계관 지도
    const pair = el("div","card-pair");
    const story = makeCard("world","",world);
    story.querySelector("strong").replaceChildren("과거 스토리", el("br"), "& 인물 정보");
    pair.append(story, makeCard("atlas",titles.atlas,atlasImage));
    gallery.append(pair);
    for (const [id, scene] of Object.entries(scenes)) gallery.append(makeCard(id,scene.cardTitle,scene.card,scene.action));
    home.append(notice,gallery,makeSnow());
    return home;
  }
  function makeScene(id) {
    const data = scenes[id];
    const area = el("div","scene-page " + id);
    area.style.setProperty("--scene-art",cssImage(data.image));
    const figure = el("figure","scene");
    figure.style.setProperty("--ratio",data.width / data.height);
    const image = el("img");
    Object.assign(image, {src:data.image, alt:data.description, width:data.width, height:data.height});
    figure.append(image);
    for (const item of data.items) {
      const pin = el("button","pin");
      pin.dataset.item = item.id;
      pin.style.left = item.x + "%";
      pin.style.top = item.y + "%";
      pin.append(el("span","",item.name));
      figure.append(pin);
    }
    area.append(figure);
    return area;
  }

  // 소리 없이 무한 반복되는 배경 영상 (세계관·인물 페이지 상단)
  function loopVideo(src, poster) {
    const clip = el("video");
    Object.assign(clip, {muted:true, defaultMuted:true, loop:true, autoplay:true, playsInline:true, preload:"auto"});
    clip.setAttribute("muted",""); clip.setAttribute("playsinline",""); clip.setAttribute("aria-hidden","true");
    clip.disablePictureInPicture = true;
    if (poster) clip.poster = new URL(poster, document.baseURI).href;
    clip.src = src;
    requestAnimationFrame(() => clip.play().catch(() => {}));
    return clip;
  }

  /* ── 세계관 페이지 ── */
  function makeWorld() {
    const wrap = el("div","world-page");
    const hero = el("div","world-hero");
    if (worldVideo) hero.append(loopVideo(worldVideo, worldPoster));
    else hero.style.setProperty("--photo",cssImage(world));
    wrap.append(hero, el("p","world-kicker","STORY"));
    // 소설 버튼 두 개: 위는 정현의 이야기(겨울 보육원), 아래는 유정의 이야기(봄 보육원)
    const novelCard = (id, data) => {
      const card = el("button","novel-card");
      card.dataset.page = id;
      card.style.setProperty("--photo",cssImage(data.card || world));
      if (data.cardPosition) card.style.setProperty("--photo-y",data.cardPosition);
      const meta = el("span");
      meta.append(icon("arrow"));
      const label = el("div","novel-label");
      label.append(el("strong","",data.title));
      if (data.subtitle) label.append(el("small","",data.subtitle));
      card.append(label, meta);
      return card;
    };
    const stories = el("div","novel-list");
    if (novels.jen) stories.append(novelCard("novel-jen", novels.jen));
    if (novels.yujeong) stories.append(novelCard("novel-yujeong", novels.yujeong));
    const row = el("nav","tmi-row");
    row.setAttribute("aria-label","인물 소개");
    // 버튼 그림은 새 이미지를 받으면 photo 자리에 경로를 넣으면 됩니다.
    const tmiButton = (id, label, photo) => {
      const button = el("button","tmi-btn" + (photo ? " has-photo" : ""));
      button.dataset.page = id;
      if (photo) button.style.setProperty("--photo",cssImage(photo));
      button.append(el("strong","",label));
      return button;
    };
    row.append(tmiButton("tmi-jen", "이정현", tmiCovers.jen), tmiButton("tmi-yujeong", "강유정", tmiCovers.yujeong));
    wrap.append(stories, row);
    return wrap;
  }
  // 1 → 첫 번째, 2 → 두 번째 …
  function ordinal(n) {
    const words = ["", "첫", "두", "세", "네", "다섯", "여섯", "일곱", "여덟", "아홉", "열", "열한", "열두", "열세", "열네", "열다섯"];
    return (words[n] || n) + " 번째";
  }
  /* ── 인물 상세 페이지: 상단 배경 영상 + 기본 정보 + 펼쳐 보는 TMI ── */
  function makeProfile(id) {
    const data = profilePages[id] || {};
    const wrap = el("div","world-page profile-page");
    const hero = el("div","world-hero profile-hero");
    if (data.video) hero.append(loopVideo(data.video, data.poster));
    else if (data.poster) hero.style.setProperty("--photo",cssImage(data.poster));
    const name = el("div","profile-name");
    name.append(el("small","","PROFILE"), el("h1","",data.title || titles[id]));
    hero.append(name);
    wrap.append(hero);
    const rows = data.profile || [];
    if (rows.length) {
      const facts = el("dl","profile-facts");
      for (const [label, value, note] of rows) {
        const row = el("div");
        const dd = el("dd");
        const values = Array.isArray(value) ? value : [value];
        if (values.length > 1 || note) row.className = "multi";
        for (const v of values) dd.append(el("span","fv",personalize(v)));
        if (note) dd.append(el("small","fn",note));
        row.append(el("dt","",label), dd);
        facts.append(row);
      }
      wrap.append(facts);
    }
    const notes = data.tmi || [];
    wrap.append(el("p","world-kicker","사소한 정보"));
    const list = el("div","tmi-list");
    if (!notes.length) list.append(el("p","tmi-empty","아직 준비 중이에요."));
    notes.forEach((text, n) => {
      const item = el("div","tmi-item");
      const head = el("button","tmi-head");
      const bodyId = id + "-tmi-" + (n + 1);
      head.setAttribute("aria-expanded","false");
      head.setAttribute("aria-controls",bodyId);
      head.append(el("span","tmi-no",String(n + 1).padStart(2,"0")), el("strong","",ordinal(n + 1)), icon("down"));
      const panelBox = el("div","tmi-body");
      panelBox.id = bodyId;
      const inner = el("div");
      inner.append(el("p","",text));
      panelBox.append(inner);
      head.addEventListener("click", () => {
        const open = !item.classList.contains("open");
        item.classList.toggle("open", open);
        head.setAttribute("aria-expanded", String(open));
        if (open) play(inner, [{opacity:0, translate:"0 -6px"}], motion.soft);
      });
      item.append(head, panelBox);
      list.append(item);
    });
    wrap.append(list);
    return wrap;
  }

  /* ── 소설 읽기 페이지 (작은 글씨 고정) ── */
  function makeReader(id) {
    const data = readerPages[id] || {title:"", paragraphs:[]};
    const reader = el("article","reader");
    const progress = el("div","reader-progress");
    progress.setAttribute("aria-hidden","true");
    progress.append(el("i"));
    const head = el("header","reader-head");
    head.append(el("h1","",data.title), el("span","orn","· · ·"));
    const body = el("div","reader-body");
    const paragraphs = data.paragraphs || [];
    if (!paragraphs.length) body.append(el("p","empty","아직 준비 중이에요."));
    for (const text of paragraphs) {
      const isBreak = /^\s*\*(\s*\*)*\s*$/.test(text);
      body.append(el("p", isBreak ? "break" : "", isBreak ? "* * *" : personalize(text)));
    }
    // 소설 끝의 편지: 편지지 모양으로
    if (data.letter?.paragraphs?.length) {
      const letter = el("div","letter");
      const paper = el("div","letter-paper");
      for (const text of data.letter.paragraphs) paper.append(el("p","",personalize(text)));
      if (data.letter.sign) paper.append(el("p","letter-sign",data.letter.sign));
      letter.append(paper);
      body.append(letter);
    }
    reader.append(progress, head, body);
    revealOnScroll(reader);
    return reader;
  }
  // 소설 문단이 화면에 들어올 때 살짝 떠오르며 나타납니다.
  let revealer = null;
  function revealOnScroll(root) {
    revealer?.disconnect();
    const items = root.querySelectorAll(".reader-body > p, .letter");
    if (reduced.matches || !("IntersectionObserver" in window)) return;
    items.forEach(node => node.classList.add("veil"));
    revealer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("shown");
        revealer.unobserve(entry.target);
      }
    }, {root:surface, rootMargin:"0px 0px -6% 0px", threshold:.05});
    items.forEach(node => revealer.observe(node));
  }
  surface.addEventListener("scroll",() => {
    // 배경 영상 위로 글이 올라오면 상단 로고 뒤를 어둡게 깔아 겹쳐 보이지 않게 합니다.
    document.body.classList.toggle("mast-solid", surface.scrollTop > surface.clientWidth * (page === "atlas" ? .1 : .45));
    const bar = surface.querySelector(".reader-progress i");
    if (!bar) return;
    const max = surface.scrollHeight - surface.clientHeight;
    bar.style.transform = "scaleX(" + (max > 0 ? Math.min(1, surface.scrollTop / max) : 0).toFixed(4) + ")";
  }, {passive:true});

  function routeFromHash() {
    const [path, panelPart, listPart] = location.hash.slice(1).split("/").map(part => decodeURIComponent(part || ""));
    let dest = path === "novel" ? "novel-jen" : Object.hasOwn(titles,path) ? path : "entry";
    // 이름을 적지 않았으면 어떤 주소로 들어와도 입장 화면부터
    if (!viewerName) dest = "entry";
    const isPlayer = dest !== "entry" && panelPart === "music";
    const isPhone = panelPart === "phone" && Object.hasOwn(scenes,dest) && phone.has(dest + "-phone");
    const isView = panelPart === "view" && Boolean(findItem(dest, listPart));
    return {page:dest, panel:isPlayer ? "music" : isPhone ? "phone" : isView ? "view" : "",
      list:isPlayer && Object.hasOwn(lists,listPart) ? listPart : "", item:isView ? listPart : ""};
  }
  function hashFor(state) {
    return "#" + [state.page,state.panel,state.list || state.item].filter(Boolean).join("/");
  }
  function commit(dest, panelName = "", listName = "", itemName = "") {
    const state = {page:dest, panel:panelName, list:listName, item:itemName};
    if (hashFor(state) === location.hash) return;
    history.pushState({key:historyKey,depth:(history.state?.depth || 0)+1},"",hashFor(state));
    render(state);
  }
  function back() {
    if (busy) return;
    if (history.state?.key === historyKey && history.state.depth > 0) { history.back(); return; }
    const parent = list ? {page,panel:"music",list:""} : panel ? {page,panel:"",list:""} : {page:parents[page] || "entry",panel:"",list:""};
    history.replaceState({key:historyKey,depth:0},"",hashFor(parent));
    render(parent);
  }
  function closePlayer() {
    if (!panel) return;
    const steps = list ? 2 : 1;
    if (history.state?.key === historyKey && history.state.depth >= steps) { history.go(-steps); return; }
    const state = {page,panel:"",list:""};
    history.replaceState({key:historyKey,depth:0},"",hashFor(state));
    render(state);
  }

  /* ── 화면 전환: 카드가 그대로 커지며 장면이 열리고, 뒤로 가면 카드로 접힙니다. ── */
  function relativeRect(node) {
    const r = node.getBoundingClientRect(), s = surface.getBoundingClientRect();
    return {top:r.top - s.top, right:s.right - r.right, bottom:s.bottom - r.bottom, left:r.left - s.left,
      radius:parseFloat(getComputedStyle(node).borderTopLeftRadius) || 0};
  }
  const inset = r => "inset(" + [r.top,r.right,r.bottom,r.left].map(v => v.toFixed(1) + "px").join(" ") + " round " + r.radius.toFixed(1) + "px)";
  const FULL = "inset(0px 0px 0px 0px round 0px)";
  function makeLayer(kind, node, scroll = 0) {
    const layer = el("div","outgoing " + kind);
    layer.setAttribute("aria-hidden","true");
    layer.inert = true;
    layer.append(node);
    surface.parentNode.insertBefore(layer, kind === "under" ? surface : surface.nextSibling);
    layer.scrollTop = scroll;
    return layer;
  }
  function holdBusy(animation) {
    if (!animation) return;
    busy = true;
    animation.finished.catch(() => {}).finally(() => { busy = false; });
  }
  function zoomOpen(sceneNode, from, homeNode) {
    const under = makeLayer("under", homeNode, homeScroll);
    const done = () => under.remove();
    if (reduced.matches) { done(); return; }
    const opening = play(sceneNode,[{clipPath:inset(from)},{clipPath:FULL}],motion.zoom);
    play(sceneNode.querySelector(".scene"),[{scale:1.14},{scale:1}],motion.zoom);
    play(homeNode,[{opacity:1,scale:1,filter:"brightness(1)"},{opacity:.25,scale:.93,filter:"brightness(.55)"}],motion.zoom,{fill:"forwards"});
    sceneNode.querySelectorAll(".pin").forEach((pin, n) =>
      play(pin,[{opacity:0,translate:"0 12px"}],motion.soft,{delay:260 + n * 70,fill:"backwards"}));
    holdBusy(opening);
    opening.finished.catch(() => {}).finally(done);
  }
  function zoomClose(sceneNode, homeNode) {
    const over = makeLayer("over", sceneNode);
    const done = () => over.remove();
    const card = homeNode.querySelector('[data-page="' + lastCard + '"]');
    if (reduced.matches || !card) { done(); play(homeNode,[{opacity:0}],motion.soft); return; }
    const to = relativeRect(card);
    const closing = play(sceneNode,[{clipPath:FULL},{clipPath:inset(to)}],motion.zoom,{fill:"forwards"});
    play(sceneNode.querySelector(".scene"),[{scale:1},{scale:1.12}],motion.zoom,{fill:"forwards"});
    play(over,[{opacity:1},{opacity:0}],{duration:240,easing:"ease-in"},{delay:motion.zoom.duration * .32,fill:"forwards"});
    play(homeNode,[{opacity:.25,scale:.93,filter:"brightness(.55)"},{opacity:1,scale:1,filter:"brightness(1)"}],motion.zoom);
    holdBusy(closing);
    closing.finished.catch(() => {}).finally(done);
  }
  function fadeIn(node) {
    play(node,[{opacity:0,translate:"0 14px",scale:.985}],motion.soft);
  }

  function render(state) {
    const oldPage = page, oldPanel = panel, oldList = list;
    if (page === "home" && state.page !== page) homeScroll = surface.scrollTop;
    page = state.page; panel = state.panel; list = state.list || "";
    const item = state.item || "";
    if (oldPage !== page) {
      const entrance = page === "entry";
      const opening = oldPage === "home" && Object.hasOwn(scenes,page) && !panel;
      const closing = page === "home" && Object.hasOwn(scenes,oldPage);
      let origin = null, previous = surface.firstElementChild;
      if (opening) {
        const card = surface.querySelector('[data-page="' + page + '"]');
        if (card) origin = relativeRect(card);
      }
      document.body.dataset.page = page;
      document.body.classList.remove("mast-solid");
      $("entry").hidden = !entrance;
      runEntryClip(entrance);
      $("shell").hidden = entrance;
      // 읽기 화면에서는 로고 아래 작은 제목을 띄우지 않습니다.
      $("place").textContent = readerPages[page] ? "" : profilePages[page] ? "인물 소개" : titles[page];
      document.title = titles[page] ? titles[page] + " · 이중노출" : "이중노출";
      const next = page === "home" ? makeHome() : Object.hasOwn(scenes,page) ? makeScene(page)
        : page === "world" ? makeWorld() : page === "atlas" ? atlas.makePage() : profilePages[page] ? makeProfile(page) : readerPages[page] ? makeReader(page) : null;
      previous?.destroy?.();
      surface.replaceChildren(...(next ? [next] : []));
      // 소설 화면: 그 소설의 배경 그림을 아주 어둡게 뒤에 깝니다.
      const bg = readerPages[page]?.background;
      if (bg) surface.style.setProperty("--reader-bg", cssImage(bg)); else surface.style.removeProperty("--reader-bg");
      surface.scrollTop = page === "home" ? homeScroll : 0;
      if (oldPage) {
        if (origin && previous && next) zoomOpen(next, origin, previous);
        else if (closing && previous && next) zoomClose(previous, next);
        else if (entrance) play($("entry"),[{opacity:0,scale:1.04}],motion.soft);
        else if (oldPage !== "entry") fadeIn(next || surface);
        if (oldPage !== "entry" && !entrance) play($("place"),[{opacity:0,translate:"0 4px"}],motion.soft);
        if (entrance) focus(!viewerName && matchMedia("(pointer:fine)").matches ? $("viewer-name") : $("enter"));
        else if (page === "home" && oldPage !== "entry") focus(surface.querySelector('[data-page="' + lastCard + '"]') || surface);
        else focus(surface);
      }
    }
    // 핸드폰
    const phoneWanted = panel === "phone";
    if (phoneWanted && phone.current !== page + "-phone") phone.open(page + "-phone", phoneOrigin);
    if (!phoneWanted && phone.isOpen) phone.close(oldPage === page);
    phoneOrigin = null;
    // 소품 크게 보기
    const viewWanted = panel === "view" ? item : "";
    if (viewWanted && viewer.current !== viewWanted) viewer.open(findItem(page, viewWanted), viewerOrigin);
    if (!viewWanted && viewer.isOpen) viewer.close();
    viewerOrigin = null;
    $("shell").inert = phoneWanted || Boolean(viewWanted);
    const opened = panel === "music";
    const wasOpen = oldPanel === "music";
    $("shell").classList.toggle("music-open",opened);
    surface.inert = opened;
    const player = $("player");
    player.inert = !opened;
    player.classList.toggle("open",opened);
    const animateSwitch = opened && wasOpen && Boolean(oldList) !== Boolean(list);
    showView(Boolean(list), animateSwitch);
    const label = opened ? "뮤직 플레이어 접기" : "뮤직 플레이어 열기";
    for (const id of ["expand","track-info"]) {
      $(id).setAttribute("aria-label",label);
      $(id).setAttribute("aria-expanded",String(opened));
    }
    for (const button of player.querySelectorAll("[data-list]")) {
      button.setAttribute("aria-current",String(button.dataset.list === list));
    }
    if (list) {
      renderListHeader();
      renderList(oldList !== list);
      focus($("list-title"));
    } else if (oldList && opened) {
      focus(player.querySelector('[data-list="' + oldList + '"]'));
    } else if (!opened && wasOpen) focus($("expand"));
    else if (opened && !wasOpen) focus($("now-title"));
    if (opened && !wasOpen) {
      const view = list ? $("list-view") : $("now-view");
      [...view.children].forEach((child, n) =>
        play(child,[{opacity:0,translate:"0 26px"}],motion.soft,{delay:70 + n * 55,fill:"backwards"}));
    }
    player.setAttribute("aria-hidden",String(!opened));
    lyricView.show(opened && !list);
    if (opened && !list) updateTime();
  }

  /* ── 가사 ↔ 플레이리스트: iOS 내비게이션처럼 옆으로 밀어 넣기 ── */
  let viewAnimations = [];
  function showView(toList, animate) {
    const nowView = $("now-view"), listView = $("list-view");
    viewAnimations.forEach(a => a.cancel());
    viewAnimations = [];
    if (!animate || reduced.matches) {
      nowView.hidden = toList;
      listView.hidden = !toList;
      return;
    }
    nowView.hidden = listView.hidden = false;
    const behind = [{translate:"0 0",opacity:1,filter:"brightness(1)"},{translate:"-28% 0",opacity:.35,filter:"brightness(.6)"}];
    const front = [{translate:"100% 0"},{translate:"0 0"}];
    const a = toList ? play(listView,front,motion.ui) : play(listView,[...front].reverse(),motion.ui,{fill:"forwards"});
    const b = toList ? play(nowView,behind,motion.ui,{fill:"forwards"}) : play(nowView,[...behind].reverse(),motion.ui);
    viewAnimations = [a,b];
    a.finished.then(() => {
      nowView.hidden = toList;
      listView.hidden = !toList;
      viewAnimations.forEach(x => x.cancel());
      viewAnimations = [];
    }).catch(() => {});
  }

  /* ── 조리개 셔터 ──────────────────────────────────────────────
     일곱 장의 날이 화면 바깥에서 회전하며 조여 들어와 완전히 닫힌 뒤,
     메인 화면으로 바뀐 상태에서 다시 열립니다. */
  const BLADES = 7;
  const ns = "http://www.w3.org/2000/svg";
  const irisParts = [];
  (function buildIris() {
    const defs = $("iris-defs"), blades = $("iris-blades"), edges = $("iris-edges");
    for (let n = 0; n < BLADES; n++) {
      const grad = document.createElementNS(ns,"linearGradient");
      grad.id = "blade-" + n;
      grad.setAttribute("gradientUnits","userSpaceOnUse");
      const light = 24 + (n % 3) * 3.5;
      [[0,"hsl(203 14% " + (light + 14) + "%)"],[.035,"hsl(204 13% " + light + "%)"],[.45,"hsl(206 15% 12%)"],[1,"hsl(210 18% 6%)"]].forEach(([offset,color]) => {
        const stop = document.createElementNS(ns,"stop");
        stop.setAttribute("offset",offset);
        stop.setAttribute("stop-color",color);
        grad.append(stop);
      });
      defs.append(grad);
      const blade = document.createElementNS(ns,"path");
      blade.setAttribute("fill","url(#blade-" + n + ")");
      blades.append(blade);
      const shade = document.createElementNS(ns,"path");
      shade.setAttribute("class","iris-shade");
      const edge = document.createElementNS(ns,"path");
      edge.setAttribute("class","iris-edge");
      edges.append(shade,edge);
      irisParts.push({grad,blade,edge,shade});
    }
  })();
  function drawIris(openness, spin) {
    const frame = $("frame");
    const W = frame.clientWidth, H = frame.clientHeight;
    const iris = $("iris");
    iris.setAttribute("viewBox",(-W/2) + " " + (-H/2) + " " + W + " " + H);
    const reach = Math.hypot(W,H);
    const radius = (reach / 2 + 8) * Math.max(0,openness);
    const far = reach * 1.6;
    const half = Math.PI / BLADES;
    const vertex = n => {
      const angle = spin + n * 2 * half + half, dist = radius / Math.cos(half);
      return [dist * Math.cos(angle), dist * Math.sin(angle)];
    };
    const along = n => {const a = spin + n * 2 * half; return [-Math.sin(a), Math.cos(a)];};
    const f = v => v[0].toFixed(1) + "," + v[1].toFixed(1);
    for (let n = 0; n < BLADES; n++) {
      const prev = vertex(n - 1), here = vertex(n);
      const dPrev = along(n - 1), dHere = along(n);
      const outA = [prev[0] + far * dPrev[0], prev[1] + far * dPrev[1]];
      const outB = [here[0] + far * dHere[0], here[1] + far * dHere[1]];
      const part = irisParts[n];
      part.blade.setAttribute("d","M" + f(prev) + "L" + f(outA) + "L" + f(outB) + "Z");
      part.edge.setAttribute("d","M" + f(prev) + "L" + f(outB));
      part.shade.setAttribute("d","M" + f(prev) + "L" + f(outA));
      const a = spin + n * 2 * half, ux = Math.cos(a), uy = Math.sin(a);
      part.grad.setAttribute("x1",(radius * ux).toFixed(1));
      part.grad.setAttribute("y1",(radius * uy).toFixed(1));
      part.grad.setAttribute("x2",((radius + W * .7) * ux).toFixed(1));
      part.grad.setAttribute("y2",((radius + W * .7) * uy).toFixed(1));
    }
  }
  const easeInOut = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const entryForm = $("entry-form"), nameInput = $("viewer-name");
  nameInput.value = viewerName;
  const syncReady = () => entryForm.classList.toggle("ready", Boolean(cleanName(nameInput.value)));
  syncReady();
  const noteDefault = $("name-note").textContent;
  nameInput.addEventListener("input", () => { entryForm.classList.remove("need"); $("name-note").textContent = noteDefault; syncReady(); });
  entryForm.addEventListener("submit", event => { event.preventDefault(); enter(); });
  // 성까지 적은 것 같으면(김민수, 남궁민수처럼) 성을 빼 달라고 안내합니다.
  // 진짜 세 글자 이름일 수도 있으니, 같은 이름으로 한 번 더 누르면 그대로 들어갑니다.
  const SURNAMES = "김이박최정강조윤장임한오서신권황안송전홍유고문양손배백허남심노하곽성차주우구민류나진지엄채원천방공현함변염여추도소석선설마길연위표명기반라왕금옥육인맹제모탁국어은편용예경봉사부가복태목형계피두감음빈동온호범좌팽승간상시갈단견당";
  const COMPOUND = ["남궁","황보","제갈","선우","독고","사공","서문","동방"];
  let surnameWarned = "";
  const looksFullName = name => /^[가-힣]+$/.test(name) &&
    ((name.length === 3 && SURNAMES.includes(name[0])) || (name.length === 4 && COMPOUND.includes(name.slice(0, 2))));
  function enter() {
    if (busy) return;
    const typed = cleanName(nameInput.value);
    if (typed && looksFullName(typed) && surnameWarned !== typed) {
      surnameWarned = typed;
      const given = COMPOUND.includes(typed.slice(0, 2)) && typed.length === 4 ? typed.slice(2) : typed.slice(1);
      entryForm.classList.add("need");
      $("name-note").textContent = "성은 빼고 이름만 적어 주세요 (" + typed + " → " + given + ")";
      nameInput.focus();
      nameInput.animate([{translate:"0 0"},{translate:"-10px 0"},{translate:"8px 0"},{translate:"-5px 0"},{translate:"3px 0"},{translate:"0 0"}], {duration:420, easing:"ease-out"});
      return;
    }
    if (!typed) {
      // 이름 없이 들어갈 수 없음: 칸을 흔들고 다시 적게 함
      entryForm.classList.add("need");
      $("name-note").textContent = "이름을 적어야 촬영을 시작할 수 있어요";
      nameInput.focus();
      nameInput.animate([{translate:"0 0"},{translate:"-10px 0"},{translate:"8px 0"},{translate:"-5px 0"},{translate:"3px 0"},{translate:"0 0"}], {duration:420, easing:"ease-out"});
      navigator.vibrate?.(30);
      return;
    }
    viewerName = typed;
    nameInput.value = typed;
    try { localStorage.setItem(NAME_KEY, typed); } catch {}
    nameInput.blur();
    sound.wake();
    sound.click();
    const fadeMusic = firstEntry;
    if (firstEntry) {firstEntry = false; sound.silence(); playAudio();}
    if (reduced.matches) { if (fadeMusic) sound.fadeIn(FADE_IN_SECONDS); commit("home"); return; }
    busy = true;
    const iris = $("iris");
    const CLOSE = 460, HOLD = 120, OPEN = Math.max(760, motion.iris.duration);
    const TWIST = .95, BASE = -.35;
    const start = performance.now();
    let changed = false;
    iris.toggleAttribute("hidden",false);
    drawIris(1, BASE + TWIST);
    play($("entry").querySelector(".entry-photo"),[{scale:1},{scale:1.07}],{duration:CLOSE + 80,easing:"cubic-bezier(.5,0,.75,0)"},{fill:"forwards"});
    play($("entry-form"),[{scale:1,opacity:1},{scale:.94,opacity:.7}],{duration:CLOSE,easing:"cubic-bezier(.4,0,.2,1)"},{fill:"forwards"});
    function frame() {
      const elapsed = performance.now() - start;
      let open;
      if (elapsed < CLOSE) open = 1 - easeInOut(elapsed / CLOSE);
      else if (elapsed < CLOSE + HOLD) open = 0;
      else open = motion.iris.at((elapsed - CLOSE - HOLD) / OPEN);
      drawIris(open, BASE + TWIST * open);
      if (elapsed >= CLOSE && !changed) {
        changed = true;
        // 찰칵 하고 화면이 바뀌는 순간부터 음악이 서서히 올라옵니다.
        if (fadeMusic) sound.fadeIn(FADE_IN_SECONDS);
        commit("home");
        const home = surface.firstElementChild;
        play(home,[{scale:1.08,filter:"brightness(.6)"},{scale:1,filter:"brightness(1)"}],
          {duration:OPEN + HOLD,easing:"cubic-bezier(.2,.8,.2,1)"},{delay:0});
      }
      if (elapsed < CLOSE + HOLD + OPEN) pendingFrame = requestAnimationFrame(frame);
      else {
        iris.toggleAttribute("hidden",true);
        busy = false;
        $("entry").querySelector(".entry-photo").getAnimations().forEach(a => a.cancel());
        $("entry-form").getAnimations().forEach(a => a.cancel());
      }
    }
    pendingFrame = requestAnimationFrame(frame);
  }
  $("back").addEventListener("click",back);
  window.addEventListener("popstate",() => {
    cancelAnimationFrame(pendingFrame);
    $("iris").toggleAttribute("hidden",true);
    $("entry").querySelector(".entry-photo").getAnimations().forEach(a => a.cancel());
    $("entry-form").getAnimations().forEach(a => a.cancel());
    busy = false;
    render(routeFromHash());
  });
  surface.addEventListener("click",event => {
    const pin = event.target.closest("[data-item]");
    if (pin) {
      play(pin,[{scale:.82}],motion.press);
      window.dispatchEvent(new CustomEvent("story:item-select",{detail:{scene:page,id:pin.dataset.item}}));
      if (busy) return;
      const r = pin.getBoundingClientRect();
      const point = {x:r.left + r.width / 2, y:r.top + r.height / 2};
      if (pin.dataset.item === page + "-phone" && phone.has(pin.dataset.item)) {
        phoneOrigin = point;
        commit(page,"phone");
      } else if (findItem(page, pin.dataset.item)) {
        viewerOrigin = point;
        commit(page,"view","",pin.dataset.item);
      }
      return;
    }
    const card = event.target.closest("button[data-page]");
    if (!card || busy) return;
    // 카드 효과음: 소설은 책장 소리, 인물 카드(유정의 방·정현의 캐리어·이정현·강유정)는 소리 없음
    const quiet = ["room","case","tmi-jen","tmi-yujeong"].includes(card.dataset.page);
    // 소설은 바로 열지 않고 스포일러 안내창부터
    if (readerPages[card.dataset.page]) { spoilerGate(card.dataset.page, card); return; }
    if (!quiet) sound.fx("tap");
    if (Object.hasOwn(scenes,card.dataset.page) || card.dataset.page === "world" || card.dataset.page === "atlas") lastCard = card.dataset.page;
    commit(card.dataset.page);
  });
  /* ── 소설 입장 전 스포일러 안내창 ── */
  function spoilerGate(dest, from) {
    if ($("shell").querySelector(".gate")) return;
    sound.fx("chime");
    const layer = el("div","gate");
    const box = el("div","gate-box");
    box.setAttribute("role","alertdialog");
    box.setAttribute("aria-modal","true");
    box.setAttribute("aria-labelledby","gate-text");
    const mark = el("div","gate-mark");
    mark.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 4.5 21.5 20h-19z"/><path d="M12 10v4.6"/><circle cx="12" cy="17.2" r=".55" fill="currentColor"/></svg>';
    const text = el("p","gate-text","인물의 과거 이야기를 열람할 수 있습니다. 채팅 내 비밀 설정들도 내포하고 있으니 스포일러에 주의하세요.");
    text.id = "gate-text";
    const note = el("p","gate-note","제작자는 채팅에서 서사를 먼저 경험하신 후, 상세 스토리를 읽으시길 권장드립니다.");
    const row = el("div","gate-actions");
    const cancel = el("button","gate-cancel","돌아가기");
    const enter = el("button","gate-enter","입장하기");
    row.append(cancel, enter);
    box.append(mark, text, note, row);
    layer.append(box);
    $("shell").append(layer);
    surface.inert = true;
    play(layer,[{opacity:0}],motion.soft);
    play(box,[{opacity:0, scale:.92, translate:"0 10px"}],motion.press);
    focus(cancel);
    const close = go => {
      document.removeEventListener("keydown", onKey);
      surface.inert = false;
      const done = () => { layer.remove(); if (go) { sound.page(); commit(dest); } else focus(from); };
      const anim = play(layer,[{opacity:1},{opacity:0}],{duration:200, easing:"ease"},{fill:"forwards"});
      if (anim) anim.finished.then(done, done); else done();
    };
    const onKey = e => { if (e.key === "Escape") { e.preventDefault(); close(false); } };
    document.addEventListener("keydown", onKey);
    cancel.addEventListener("click", () => { sound.fx("tap"); close(false); });
    enter.addEventListener("click", () => close(true));
    layer.addEventListener("click", e => { if (e.target === layer) close(false); });
  }
  // 바깥 틀이 밀려 올라가면 바로 되돌립니다(overflow:clip을 못 쓰는 브라우저 대비).
  for (const node of [$("frame"), $("shell")]) node.addEventListener("scroll",() => { if (node.scrollTop || node.scrollLeft) node.scrollTop = node.scrollLeft = 0; });
  window.addEventListener("scroll",() => { if (scrollY || scrollX) scrollTo(0,0); });
  // 상단 로고를 누르면 메인으로
  $("logo-home").addEventListener("click",() => {
    if (busy || page === "home") { if (page === "home") surface.scrollTo({top:0, behavior:reduced.matches ? "auto" : "smooth"}); return; }
    commit("home");
  });

  /* ── 플레이리스트 ───────────────────────────────────────────── */
  const groupTracks = key => tracks.filter(track => track.group === key);
  function listMeta(key) {
    const items = groupTracks(key);
    const minutes = Math.round(items.reduce((sum, t) => sum + t.duration, 0) / 60);
    return items.length + "곡 · " + minutes + "분";
  }
  (function buildTiles() {
    const nav = $("playlist-tiles");
    for (const [key, name] of Object.entries(lists)) {
      const tile = el("button","pl-tile art-" + key + (playlistCovers[key] ? " has-cover" : ""));
      if (playlistCovers[key]) tile.style.setProperty("--cover",cssImage(playlistCovers[key]));
      tile.dataset.list = key;
      tile.setAttribute("aria-controls","list-view");
      const top = el("span","pl-kicker");
      top.append(eq(), el("span","","PLAYLIST"));
      const copy = el("span","pl-copy");
      copy.append(el("strong","",name), el("span","pl-count",listMeta(key)));
      const go = el("span","pl-go");
      go.append(icon("chev"));
      tile.append(el("span","pl-glow"), top, copy, go);
      nav.append(tile);
    }
  })();
  function renderListHeader() {
    const cover = $("list-cover");
    cover.className = "pl-art art-" + list + (playlistCovers[list] ? " has-cover" : "");
    if (playlistCovers[list]) cover.style.setProperty("--cover",cssImage(playlistCovers[list]));
    $("list-view").dataset.accent = list;
    if (!cover.firstChild) cover.append(el("span","pl-cover-name"), el("span","pl-glow"));
    cover.firstChild.textContent = lists[list];
    $("list-title").textContent = lists[list];
    $("list-sub").textContent = listMeta(list);
  }
  function renderList(animate = false) {
    const rows = groupTracks(list).map((track, n) => {
      const active = track.id === selected.id;
      const row = el("button","track");
      row.dataset.track = track.id;
      row.setAttribute("aria-current",active ? "true":"false");
      const lead = el("span","lead");
      lead.append(active ? eq() : el("span","num",String(n + 1)));
      const name = el("span","name");
      name.append(el("strong","",track.title),el("span","artist",track.artist));
      row.append(lead,name,el("time","",clock(track.duration)));
      return row;
    });
    $("track-list").replaceChildren(...rows);
    if (animate) rows.forEach((row, n) => play(row,[{opacity:0,translate:"0 16px"}],motion.soft,{delay:120 + n * 50,fill:"backwards"}));
  }

  /* ── 재생기 ─────────────────────────────────────────────── */
  // lyricsFile이 있는 곡은 텍스트 파일에서 가사를 읽어 lyricTimes와 순서대로 짝짓습니다.
  const lyricCache = {};
  function loadLyrics(track, animate) {
    if (!track.lyricsFile) { lyricView.setTrack(track.lyrics, animate); return; }
    if (lyricCache[track.id]) { lyricView.setTrack(lyricCache[track.id], animate); return; }
    lyricView.setTrack([], false);
    // 윈도우에서 확장자가 숨겨져 '.txt.txt'로 저장된 파일도 찾아 읽습니다.
    const tryFetch = urls => urls.length
      ? fetch(urls[0]).then(r => r.ok ? r.arrayBuffer() : Promise.reject()).catch(() => tryFetch(urls.slice(1)))
      : Promise.reject();
    const decode = buffer => {
      try { return new TextDecoder("utf-8", {fatal:true}).decode(buffer); }
      catch { return new TextDecoder("euc-kr").decode(buffer); }   // 메모장 'ANSI' 저장 대비
    };
    // index.html을 직접 열면(file://) 브라우저가 txt 읽기를 막으므로, 같은 이름의 .js 사본을 대신 불러옵니다.
    const fromScript = () => new Promise((resolve, reject) => {
      const key = track.lyricsFile.split("/").pop().replace(/\.txt$/,"");
      if (window.LYRICS_TEXT?.[key]) { resolve(window.LYRICS_TEXT[key]); return; }
      const tag = document.createElement("script");
      tag.src = track.lyricsFile.replace(/\.txt$/,".js");
      tag.onload = () => window.LYRICS_TEXT?.[key] ? resolve(window.LYRICS_TEXT[key]) : reject();
      tag.onerror = reject;
      document.head.append(tag);
    });
    tryFetch([track.lyricsFile, track.lyricsFile + ".txt"])
      .then(decode, () => fromScript())
      .then(text => text.replace(/^\uFEFF/,"").replace(/\r/g,"").split("\n").map(line => line.trim()).filter(Boolean))
      .then(rows => rows.length ? rows.map((line, n) => ({text:line, time:track.lyricTimes?.[n]})) : Promise.reject())
      .catch(() => [{text:"가사 준비 중"}])
      .then(lines => {
        lyricCache[track.id] = lines;
        if (selected === track) lyricView.setTrack(lines, animate);
      });
  }
  function setMetadata(track, animate = false) {
    selected = track;
    audio.src = track.src;
    $("mini-title").textContent = $("now-title").textContent = track.title;
    $("mini-artist").textContent = $("now-artist").textContent = track.artist;
    loadLyrics(track, animate);
    $("player").dataset.group = track.group;
    for (const tile of document.querySelectorAll(".pl-tile")) tile.classList.toggle("playing-from", tile.dataset.list === track.group);
    if (animate) {
      play($("track-info"),[{opacity:0,translate:"0 40%"}],motion.soft);
      play(document.querySelector(".now-copy"),[{opacity:0,translate:"0 14px"}],motion.soft);
    }
    updateTime();
    updatePlayback();
  }
  let progressFrame = 0;
  function paintProgress() {
    const duration = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : selected.duration;
    const ratio = Math.min(1, (audio.currentTime || 0) / duration);
    $("dock-bar").style.transform = "scaleX(" + ratio.toFixed(4) + ")";
    if (panel && !seeking) {
      $("seek").value = audio.currentTime || 0;
      $("seek").style.setProperty("--filled",(ratio * 100).toFixed(2) + "%");
    }
  }
  function progressLoop() {
    paintProgress();
    progressFrame = !audio.paused && !audio.ended ? requestAnimationFrame(progressLoop) : 0;
  }
  let seeking = false;
  function updateTime() {
    const duration = Number.isFinite(audio.duration) ? audio.duration : selected.duration;
    const time = audio.currentTime || 0;
    $("seek").max = duration;
    $("seek").setAttribute("aria-valuetext",clock(time) + " / " + clock(duration));
    $("length").textContent = clock(duration);
    $("elapsed").textContent = clock(time);
    paintProgress();
  }
  let wasPlaying = null;
  function updatePlayback() {
    const playing = !audio.paused && !audio.ended && !audio.error;
    $("play").setAttribute("aria-label",playing ? "일시정지":"재생");
    $("play").querySelector("use").setAttribute("href",playing ? "#i-pause":"#i-play");
    $("shell").classList.toggle("is-playing",playing);
    if (wasPlaying !== null && wasPlaying !== playing) play($("play").querySelector("svg"),[{scale:.4,opacity:.2}],motion.press);
    wasPlaying = playing;
    if (playing && !progressFrame) progressFrame = requestAnimationFrame(progressLoop);
  }
  async function playAudio() {
    sound.wake();
    const request = ++playRequest;
    try {await audio.play();}
    catch (error) {
      if (request === playRequest && error.name !== "AbortError") $("status").textContent = "재생 버튼을 눌러 음악을 다시 시작해 주세요.";
    }
    updatePlayback();
  }
  function playNext() {
    const queue = groupTracks(selected.group);
    setMetadata(queue[(queue.indexOf(selected) + 1) % queue.length], true);
    if (list) renderList();
    playAudio();
  }
  $("play").addEventListener("click",() => audio.paused || audio.ended ? playAudio() : audio.pause());
  $("next").addEventListener("click",playNext);
  // 한 곡이 끝나면 같은 플레이리스트의 다음 곡으로 넘어갑니다(마지막 곡 다음은 첫 곡).
  audio.addEventListener("ended",playNext);
  function togglePanel() {if (panel) closePlayer(); else if (!busy) commit(page,"music");}
  $("track-info").addEventListener("click",togglePanel);
  $("expand").addEventListener("click",togglePanel);
  $("list-play").addEventListener("click",() => {
    const first = groupTracks(list)[0];
    setMetadata(first, true);
    playAudio();
    back();
  });
  $("player").addEventListener("click",event => {
    const listButton = event.target.closest("[data-list]");
    if (listButton) {
      const target = listButton.dataset.list;
      if (target === list) return;
      if (!list) commit(page,"music",target);
      else {
        const state = {page,panel:"music",list:target};
        history.replaceState(history.state,"",hashFor(state));
        render(state);
      }
      return;
    }
    const row = event.target.closest("[data-track]");
    if (!row) return;
    const track = tracks.find(item => item.id === row.dataset.track);
    if (track !== selected) setMetadata(track, true);
    playAudio();
    back();
  });
  $("seek").addEventListener("pointerdown",() => {seeking = true;});
  document.addEventListener("pointerup",() => {seeking = false;});
  $("seek").addEventListener("input",event => {
    if (audio.readyState >= 1) {
      audio.currentTime = Number(event.target.value);
      $("seek").style.setProperty("--filled",(100 * audio.currentTime / $("seek").max).toFixed(2) + "%");
      updateTime();
    }
  });
  function updateVolume() {
    const silent = level() === 0;
    $("volume").value = level();
    $("volume").style.setProperty("--filled", (level() * 100) + "%");
    $("mute").querySelector("use").setAttribute("href", silent ? "#i-muted":"#i-volume");
    $("mute").setAttribute("aria-label",silent ? "소리 켜기":"음소거");
  }
  $("volume").addEventListener("input",event => {
    sound.wake();
    volume = Number(event.target.value);
    muted = volume === 0;
    sound.apply();
    updateVolume();
  });
  $("mute").addEventListener("click",() => {
    sound.wake();
    if (!volume) {volume = DEFAULT_VOLUME; muted = false;}
    else muted = !muted;
    sound.apply();
    updateVolume();
  });
  for (const event of ["play","pause","ended","playing","error"]) audio.addEventListener(event,updatePlayback);
  for (const event of ["timeupdate","loadedmetadata","seeking","durationchange"]) audio.addEventListener(event,updateTime);
  audio.addEventListener("play",() => sound.wake());
  document.addEventListener("keydown",event => {
    if (event.key !== "Escape" || !panel || panel === "phone" || panel === "view") return;
    if (list) back(); else closePlayer();
  });

  audio.volume = DEFAULT_VOLUME;
  updateVolume();
  runEntryClip(true);
  setMetadata(selected);
  const initial = routeFromHash();
  if (history.state?.key !== historyKey) {
    // Seed a direct link's parent pages so both browser and on-screen Back follow the same route.
    const path = [];
    for (let at = initial.page; at; at = parents[at]) path.unshift(at);
    if (initial.panel) path.push(initial.page+"/"+initial.panel);
    if (initial.list) path.push(initial.page+"/music/"+initial.list);
    if (initial.item) path.push(initial.page+"/view/"+initial.item);
    path.forEach((value,depth) => history[depth ? "pushState":"replaceState"]({key:historyKey,depth},"","#"+value));
  }
  render(initial);
})();
