const TOTAL_SEC = 40;
let timers = [];
let typeTimer = null;
let tickInterval = null;

let currentLine = {
  code: "L10",
  eta: "5 د",
  crowd: "متوسط",
  arriveClock: "08:26",
};

function $(id) {
  return document.getElementById(id);
}

function clearAll() {
  timers.forEach((t) => clearTimeout(t));
  timers = [];
  clearInterval(typeTimer);
  clearInterval(tickInterval);
}

function typeText(el, text, speed = 35) {
  if (!el) return;
  clearInterval(typeTimer);
  el.textContent = "";
  const chars = Array.from(text);
  let i = 0;
  typeTimer = setInterval(() => {
    el.textContent += chars[i] || "";
    i += 1;
    if (i >= chars.length) clearInterval(typeTimer);
  }, speed);
}

function setSpeaker(who) {
  const tag = $("speaker-tag");
  const bubble = $("bubble");
  const friend = $("friend");

  if (who === "friend") {
    if (tag) tag.textContent = "صاحبه";
    bubble?.classList.add("friend-mode");
    friend?.classList.add("speaking");
  } else {
    if (tag) tag.textContent = "مروان";
    bubble?.classList.remove("friend-mode");
    friend?.classList.remove("speaking");
  }
}

function applyLineUI() {
  if ($("line-pill")) $("line-pill").textContent = `TOUBISSI • ${currentLine.code}`;
  if ($("phone-line")) $("phone-line").textContent = `TOUBISSI • ${currentLine.code}`;
  if ($("bus-line-text")) $("bus-line-text").textContent = `TOUBISSI ${currentLine.code}`;
  if ($("eta")) $("eta").textContent = `باقي ${currentLine.eta}`;
  if ($("crowd")) $("crowd").textContent = `الازدحام: ${currentLine.crowd}`;
}

function runScene() {
  clearAll();
  applyLineUI();

  const scene = $("scene");
  const bus = $("bus");
  const dashes = $("dashes");
  const alertBanner = $("alert-banner");
  const bubble = $("bubble");
  const character = $("character");
  const mouth = $("mouth-path");
  const phone = $("phone");
  const eta = $("eta");
  const crowd = $("crowd");
  const etaBar = $("eta-bar");
  const clock = $("clock");
  const timerEl = $("timer");
  const label = $("step-label");
  const progress = $("progress");
  const endCard = $("end-card");

  scene?.classList.remove("shake");
  bus?.classList.remove("arrive", "moving");
  dashes?.classList.remove("run");
  alertBanner?.classList.remove("show");
  character?.classList.remove("hop", "check-phone");
  phone?.classList.remove("show");
  endCard?.classList.remove("show");
  mouth?.setAttribute("d", "M98 92 Q109 84 120 92");
  setSpeaker("marouan");

  if (clock) clock.textContent = "08:15";
  if (timerEl) timerEl.textContent = `00 / ${TOTAL_SEC}s`;
  if (etaBar) etaBar.style.width = "15%";
  if (progress) progress.style.width = "0%";

  const startTime = Date.now();
  tickInterval = setInterval(() => {
    const elapsed = Math.floor((Date.now() - startTime) / 1000);
    const shown = Math.min(elapsed, TOTAL_SEC);
    if (timerEl) timerEl.textContent = `${String(shown).padStart(2, "0")} / ${TOTAL_SEC}s`;
    if (progress) progress.style.width = `${(shown / TOTAL_SEC) * 100}%`;
    if (elapsed >= TOTAL_SEC) clearInterval(tickInterval);
  }, 250);

  // 0s - 6s
  typeText(bubble, "أوووف… هادي نص ساعة وأنا كنتسنى!");
  if (label) label.textContent = "00–06ث: الانتظار";

  // 6s - 13s
  timers.push(setTimeout(() => {
    if (clock) clock.textContent = "08:22";
    typeText(bubble, "غادي نتعطل على الخدمة… فين غابر هاد الطوبيس؟");
    if (label) label.textContent = "06–13ث: القلق";
  }, 6000));

  // 13s - 20s
  timers.push(setTimeout(() => {
    if (clock) clock.textContent = "08:23";
    setSpeaker("friend");
    typeText(bubble, "مالك معصّب؟ حل TOUBISSI وشوف الخط ديالك.");
    if (label) label.textContent = "13–20ث: نصيحة صاحبه";
  }, 13000));

  // 20s - 27s
  timers.push(setTimeout(() => {
    setSpeaker("marouan");
    character?.classList.add("check-phone");
    phone?.classList.add("show");
    if (eta) eta.textContent = `باقي ${currentLine.eta}`;
    if (crowd) crowd.textContent = `الازدحام: ${currentLine.crowd}`;
    if (etaBar) etaBar.style.width = "55%";
    typeText(bubble, `آرا نشوف! الخط ${currentLine.code} ${currentLine.crowd} وباقي ليه ${currentLine.eta}.`);
    if (label) label.textContent = "20–27ث: فتح TOUBISSI";
  }, 20000));

  // 27s - 34s
  timers.push(setTimeout(() => {
    if (clock) clock.textContent = currentLine.arriveClock;
    setSpeaker("friend");
    if (eta) eta.textContent = "وصل دابا!";
    if (etaBar) etaBar.style.width = "100%";
    mouth?.setAttribute("d", "M96 86 Q109 100 122 86");
    character?.classList.add("hop");
    alertBanner?.classList.add("show");
    scene?.classList.add("shake");
    bus?.classList.add("arrive", "moving");
    dashes?.classList.add("run");
    typeText(bubble, `يلاه وجد راسك، ها هو الطوبيس ${currentLine.code} وصل.`);
    if (label) label.textContent = "27–34ث: وصول الطوبيس";
    timers.push(setTimeout(() => {
      bus?.classList.remove("moving");
      dashes?.classList.remove("run");
      scene?.classList.remove("shake");
    }, 3800));
  }, 27000));

  // 34s - 40s
  timers.push(setTimeout(() => {
    alertBanner?.classList.remove("show");
    endCard?.classList.add("show");
    if (label) label.textContent = "34–40ث: الختام";
  }, 34000));
}

window.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".line-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".line-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentLine = {
        code: btn.dataset.line || "L10",
        eta: btn.dataset.eta || "5 د",
        crowd: btn.dataset.crowd || "متوسط",
        arriveClock: btn.dataset.arriveClock || "08:26",
      };
      runScene();
    });
  });

  runScene();
  $("replay")?.addEventListener("click", runScene);
  $("hide-ui")?.addEventListener("click", () => {
    $("controls")?.classList.add("hidden");
  });
});
