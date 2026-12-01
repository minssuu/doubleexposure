// Each timestamp selects one complete line in the original MP3.
// 현재 줄은 영역 위쪽(첫 줄은 맨 위, 이후엔 위에서 약 18% 지점)에 고정되고,
// 줄이 바뀔 때 각 줄이 조금씩 늦게 따라 올라오는 애플 뮤직식 물결 모션을 씁니다.
function createLyricsView(area, audio, reducedMotion, motion, requestPlay) {
  let rows = [];
  let cues = [];
  let active = null;
  let visible = false;
  let cueTimer = 0;
  let returnTimer = 0;
  let pointerDown = false;
  let browsing = false;
  let fadeFrame = 0;

  const anchorRatio = .18;

  function rowIndex(row) { return row ? rows.indexOf(row) : -1; }

  function updateFade() {
    fadeFrame = 0;
    // 맨 위에 있을 때는 첫 줄이 흐려지지 않도록 위쪽 페이드를 없앱니다.
    const amount = Math.min(1, area.scrollTop / 48);
    area.style.setProperty("--fade-top", (amount * 13).toFixed(2) + "%");
  }
  area.addEventListener("scroll", () => { if (!fadeFrame) fadeFrame = requestAnimationFrame(updateFade); }, {passive:true});

  function paintDistances() {
    const index = rowIndex(active?.row);
    rows.forEach((row, n) => {
      const distance = index < 0 ? Math.min(4, n + 1) : Math.min(4, Math.abs(n - index));
      row.dataset.d = String(distance);
    });
  }

  function currentShift(row) {
    const value = getComputedStyle(row).translate;
    if (!value || value === "none") return 0;
    const parts = value.split(" ");
    return parseFloat(parts[1] || 0) || 0;
  }

  function settleRows() {
    for (const row of rows) for (const anim of row.getAnimations()) anim.cancel();
  }

  function targetFor(row) {
    if (!row) return 0;
    const desired = row.offsetTop - area.clientHeight * anchorRatio;
    return Math.max(0, Math.min(desired, area.scrollHeight - area.clientHeight));
  }

  function moveTo(row, instant) {
    if (!row || pointerDown || browsing) return;
    const start = area.scrollTop;
    const end = targetFor(row);
    const delta = end - start;
    if (Math.abs(delta) < 1) return;
    if (instant || reducedMotion.matches || Math.abs(delta) > area.clientHeight * 1.6) {
      settleRows();
      area.scrollTop = end;
      return;
    }
    // 스크롤은 즉시 옮기고, 각 줄을 원래 자리에서 출발시켜 시차를 두고 제자리로 데려옵니다.
    const focusIndex = rowIndex(row);
    const shifts = rows.map(currentShift);
    settleRows();
    area.scrollTop = end;
    const top = end - area.clientHeight * .4, bottom = end + area.clientHeight * 1.4;
    rows.forEach((line, n) => {
      const y = line.offsetTop;
      if (y < top || y > bottom) return;
      const lag = Math.max(0, Math.min(9, n - focusIndex + 1));
      line.animate(
        [{translate:"0 " + (delta + shifts[n]).toFixed(1) + "px"}, {translate:"0 0"}],
        {duration:motion.lyric.duration, easing:motion.lyric.easing, delay:lag * 42, fill:"backwards"}
      );
    });
  }

  function sync(instant = false) {
    clearTimeout(cueTimer);
    if (!visible || document.hidden) return;
    const time = audio.currentTime || 0;
    const nextIndex = cues.findIndex(cue => cue.time > time);
    const current = nextIndex < 0 ? cues.at(-1) : cues[nextIndex - 1];
    if (current !== active || instant) {
      active?.row.classList.remove("active");
      active = current;
      active?.row.classList.add("active");
      paintDistances();
      moveTo(active?.row || rows[0], instant || !active);
    }
    // timeupdate also corrects the timer after buffering or a playback-rate change.
    if (nextIndex >= 0 && !audio.paused && !audio.ended && audio.playbackRate > 0) {
      const ms = (cues[nextIndex].time - time) * 1000 / audio.playbackRate;
      cueTimer = setTimeout(sync, Math.max(30, ms + 8));
    }
  }

  function setTrack(lines, animate = false) {
    clearTimeout(cueTimer);
    active = null;
    cues = [];
    rows = [];
    const fragment = document.createDocumentFragment();
    for (const line of lines) {
      const row = document.createElement("p");
      row.textContent = line.text;
      if (line.parallel) row.className = "parallel";
      if (Number.isFinite(line.time)) { cues.push({time:line.time, row}); row.dataset.time = String(line.time); row.classList.add("seekable"); }
      rows.push(row);
      fragment.append(row);
    }
    area.replaceChildren(fragment);
    area.scrollTop = 0;
    updateFade();
    paintDistances();
    sync(true);
    if (animate && visible && !reducedMotion.matches) {
      rows.slice(0, 9).forEach((row, n) => row.animate(
        // 끝 키프레임을 비워 두면 줄마다 다른 투명도(거리별)로 자연스럽게 이어집니다.
        [{opacity:0, translate:"0 22px", offset:0}],
        {duration:motion.soft.duration, easing:motion.soft.easing, delay:60 + n * 45, fill:"backwards"}
      ));
    }
  }

  function show(value) {
    visible = value;
    pointerDown = false;
    setBrowsing(false);
    sync(true);
  }

  function setBrowsing(value) {
    browsing = value;
    area.classList.toggle("browsing", value);
  }
  function manualScroll() {
    settleRows();
    setBrowsing(true);
    clearTimeout(returnTimer);
    if (!pointerDown) scheduleReturn();
  }
  function scheduleReturn() {
    clearTimeout(returnTimer);
    // 손을 뗀 뒤 잠시 기다렸다가 현재 줄로 부드럽게 돌아옵니다.
    returnTimer = setTimeout(() => {
      setBrowsing(false);
      moveTo(active?.row || rows[0], false);
    }, 2600);
  }
  // 가사 줄을 누르면 그 줄로 재생 위치를 옮깁니다(유튜브 뮤직처럼). 손가락으로 끌어 스크롤한 경우는 제외.
  let downAt = null;
  area.addEventListener("pointerdown", event => { downAt = {x:event.clientX, y:event.clientY, scroll:area.scrollTop}; });
  area.addEventListener("click", event => {
    const row = event.target.closest("p[data-time]");
    if (!row || !downAt) return;
    const moved = Math.abs(event.clientX - downAt.x) + Math.abs(event.clientY - downAt.y) + Math.abs(area.scrollTop - downAt.scroll);
    downAt = null;
    if (moved > 10) return;
    clearTimeout(returnTimer);
    setBrowsing(false);
    audio.currentTime = Math.max(0, parseFloat(row.dataset.time) + .02);
    row.animate([{scale:.97}, {scale:1}], {duration:280, easing:"cubic-bezier(.2,.8,.2,1)"});
    if (audio.paused) requestPlay?.();
    sync(true);
  });
  area.addEventListener("pointerdown", () => { pointerDown = true; manualScroll(); });
  const release = () => {
    if (!pointerDown) return;
    pointerDown = false;
    scheduleReturn();
  };
  document.addEventListener("pointerup", release);
  document.addEventListener("pointercancel", release);
  area.addEventListener("wheel", manualScroll, {passive:true});
  area.addEventListener("touchmove", manualScroll, {passive:true});
  area.addEventListener("keydown", event => {
    if (["ArrowDown","ArrowUp","PageDown","PageUp","Home","End"," "].includes(event.key)) manualScroll();
  });
  audio.addEventListener("seeked", () => { clearTimeout(returnTimer); setBrowsing(false); sync(true); });
  for (const event of ["timeupdate","playing","pause","ended","ratechange"]) {
    audio.addEventListener(event, () => sync());
  }
  document.addEventListener("visibilitychange", () => sync(true));
  new ResizeObserver(() => { if (!browsing) sync(true); }).observe(area);
  return {setTrack, show};
}
