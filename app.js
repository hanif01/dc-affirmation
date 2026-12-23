/**
 * Logika routing personal (?to=kode), intro TV CRT menyala,
 * animasi Miss Minutes jalan-jalan random di layar, dan panel preview demo.
 */
(function () {
  "use strict";

  const config = window.CARD_CONFIG || { demoMode: false, event: {}, members: {} };
  const members = config.members || {};
  const memberKeys = Object.keys(members);

  // Elemen DOM utama
  const el = {
    stageCover: document.getElementById("stage-cover"),
    stageCard: document.getElementById("stage-card"),
    stageNotFound: document.getElementById("stage-notfound"),

    // Sampul
    coverBrand: document.getElementById("cover-brand"),
    coverSubtitle: document.getElementById("cover-subtitle"),
    coverMedallion: document.getElementById("cover-medallion"),
    coverPhoto: document.getElementById("cover-photo"),
    coverSealRing: document.getElementById("cover-seal-ring"),
    coverInitials: document.getElementById("cover-initials"),
    coverName: document.getElementById("cover-name"),
    coverBadge: document.getElementById("cover-badge"),
    coverMeta: document.getElementById("cover-meta"),
    btnOpen: document.getElementById("btn-open"),

    // Kartu terbuka
    cardBrand: document.getElementById("card-brand"),
    cardPhoto: document.getElementById("card-photo"),
    cardInitials: document.getElementById("card-initials"),
    cardName: document.getElementById("card-name"),
    cardBadge: document.getElementById("card-badge"),
    cardStrengths: document.getElementById("card-strengths"),
    cardQuote: document.getElementById("card-quote"),

    letterScroll: document.getElementById("letter-scroll"),
    letterDate: document.getElementById("letter-date"),
    letterNickname: document.getElementById("letter-nickname"),
    letterHeadline: document.getElementById("letter-headline"),
    letterBody: document.getElementById("letter-body"),
    letterClosing: document.getElementById("letter-closing"),
    senderName: document.getElementById("sender-name"),
    senderRole: document.getElementById("sender-role"),
    senderGroup: document.getElementById("sender-group"),

    btnClose: document.getElementById("btn-close"),
    btnCopyQuote: document.getElementById("btn-copy-quote"),
    btnPrint: document.getElementById("btn-print"),

    // Fallback
    nfBrand: document.getElementById("nf-brand"),
    nfMeta: document.getElementById("nf-meta"),

    // Demo bar, Audio, Miss Minutes, CRT overlay & Toast
    demoBar: document.getElementById("demo-bar"),
    demoSelect: document.getElementById("demo-select"),
    demoCopyUrl: document.getElementById("demo-copy-url"),
    bgAudio: document.getElementById("bg-audio"),
    btnSound: document.getElementById("btn-sound"),
    soundLabel: document.getElementById("sound-label"),
    crtOverlay: document.getElementById("crt-boot-overlay"),
    missWidget: document.getElementById("miss-minutes-widget"),
    missBtn: document.getElementById("miss-minutes-btn"),
    missBubble: document.getElementById("miss-bubble"),
    toast: document.getElementById("toast"),
  };

  let activeSlug = null;
  let activeMember = null;
  let toastTimer = null;
  let crtTimer = null;
  let missBubbleTimer = null;
  let missRoamTimer = null;
  let missWalkEndTimer = null;
  let missClickPauseTimer = null;
  let missPaused = false;
  let missPos = { x: 0, y: 0 };
  let missLineIndex = 0;

  // State Audio & Lip-Sync Miss Minutes
  let userMuted = false;
  let audioCtx = null;
  let analyser = null;
  let analyserData = null;
  let lipSyncRaf = null;
  let useLiveAnalyser = false;

  function computeInitials(name, fallback) {
    if (fallback && fallback.trim()) return fallback.trim().slice(0, 2).toUpperCase();
    const parts = String(name || "")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    if (parts.length === 0) return "DC";
    if (parts.length === 1) return parts[0][0].toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function showToast(message) {
    if (!el.toast) return;
    el.toast.textContent = message;
    el.toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toast.classList.remove("is-visible");
    }, 2600);
  }

  function getSlugFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const querySlug = params.get("to") || params.get("id");
    if (querySlug) return querySlug.trim().toLowerCase();

    const hashSlug = window.location.hash.replace(/^#\/?/, "").trim().toLowerCase();
    if (hashSlug) return hashSlug;

    return "";
  }

  function setStage(stageName) {
    const stages = {
      cover: el.stageCover,
      card: el.stageCard,
      notfound: el.stageNotFound,
    };

    Object.entries(stages).forEach(([key, node]) => {
      if (!node) return;
      const show = key === stageName;
      node.hidden = !show;
      node.classList.remove("is-entering");
      if (show) {
        // Trigger reflow agar animasi selalu mulus
        void node.offsetWidth;
        node.classList.add("is-entering");
      }
    });

    if (stageName === "card" && el.letterScroll) {
      el.letterScroll.scrollTop = 0;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function populateEventInfo() {
    const ev = config.event || {};
    const brand = ev.brand || "Dale Carnegie Training";
    const subtitle = ev.subtitle || "Personal Affirmation Note";
    const groupName = ev.groupName || "";
    const date = ev.date || "";

    el.coverBrand.textContent = brand;
    if (el.coverSubtitle) el.coverSubtitle.textContent = subtitle;
    el.coverMeta.textContent = groupName;

    el.cardBrand.textContent = brand;
    el.letterDate.textContent = date;
    if (el.letterClosing) {
      el.letterClosing.textContent = ev.closing || "Dengan apresiasi hangat,";
    }
    el.senderName.textContent = ev.senderName || "";
    el.senderRole.textContent = ev.senderRole || "";
    el.senderGroup.textContent = groupName;

    el.nfBrand.textContent = brand;
    el.nfMeta.textContent = groupName;
  }

  function renderMember(slug) {
    const member = members[slug];
    if (!member) {
      activeSlug = null;
      activeMember = null;
      document.title = `Kartu Afirmasi • ${config.event?.brand || "Dale Carnegie"}`;
      setStage("notfound");
      return;
    }

    activeSlug = slug;
    activeMember = member;

    const initials = computeInitials(member.name, member.initials);
    document.title = `Untuk ${member.name} • Kartu Afirmasi`;

    // Isi Sampul (termasuk avatar di halaman pembuka)
    el.coverInitials.textContent = initials;
    if (member.photo && member.photo.trim() && el.coverPhoto) {
      el.coverPhoto.src = member.photo.trim();
      el.coverPhoto.alt = `Avatar ${member.name}`;
      el.coverPhoto.hidden = false;
      if (el.coverSealRing) el.coverSealRing.hidden = true;
      el.coverMedallion?.classList.add("has-photo");
      el.coverPhoto.onerror = () => {
        el.coverPhoto.hidden = true;
        if (el.coverSealRing) el.coverSealRing.hidden = false;
        el.coverMedallion?.classList.remove("has-photo");
      };
    } else {
      if (el.coverPhoto) {
        el.coverPhoto.hidden = true;
        el.coverPhoto.removeAttribute("src");
      }
      if (el.coverSealRing) el.coverSealRing.hidden = false;
      el.coverMedallion?.classList.remove("has-photo");
    }

    el.coverName.textContent = member.name;
    el.coverBadge.textContent = member.badge || "";
    el.coverBadge.hidden = !member.badge;

    // Isi Kartu Terbuka — Panel Kiri
    el.cardInitials.textContent = initials;
    if (member.photo && member.photo.trim()) {
      el.cardPhoto.src = member.photo.trim();
      el.cardPhoto.alt = `Foto ${member.name}`;
      el.cardPhoto.hidden = false;
      el.cardInitials.hidden = true;
      el.cardPhoto.onerror = () => {
        el.cardPhoto.hidden = true;
        el.cardInitials.hidden = false;
      };
    } else {
      el.cardPhoto.hidden = true;
      el.cardPhoto.removeAttribute("src");
      el.cardInitials.hidden = false;
    }

    el.cardName.textContent = member.name;
    el.cardBadge.textContent = member.badge || "";
    el.cardBadge.hidden = !member.badge;

    // Daftar Strengths
    el.cardStrengths.innerHTML = "";
    (member.strengths || []).forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      el.cardStrengths.appendChild(li);
    });
    el.cardStrengths.parentElement.hidden = !(member.strengths && member.strengths.length);

    // Kutipan penutup di panel kiri
    if (member.closingQuote) {
      el.cardQuote.textContent = `“${member.closingQuote}”`;
      el.cardQuote.hidden = false;
    } else {
      el.cardQuote.hidden = true;
    }

    // Isi Surat — Panel Kanan
    el.letterNickname.textContent = member.nickname || member.name;
    el.letterHeadline.textContent = member.headline || "";
    el.letterHeadline.parentElement.hidden = !member.headline;

    el.letterBody.innerHTML = "";
    (member.paragraphs || []).forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      el.letterBody.appendChild(p);
    });

    if (el.letterClosing) {
      el.letterClosing.textContent =
        member.closing || config.event?.closing || "Dengan apresiasi hangat,";
    }

    setStage("cover");
  }

  /* ------------------------------------------------------------------------
     Efek TV CRT Menyala (Initial Boot & Channel Switch)
     ------------------------------------------------------------------------ */
  function triggerCrtEffect(mode) {
    if (!el.crtOverlay) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.crtOverlay.classList.remove("is-booting", "is-switching");
      return;
    }

    clearTimeout(crtTimer);
    el.crtOverlay.classList.remove("is-booting", "is-switching");
    void el.crtOverlay.offsetWidth;

    const className = mode === "boot" ? "is-booting" : "is-switching";
    const duration = mode === "boot" ? 1200 : 560;
    el.crtOverlay.classList.add(className);

    crtTimer = setTimeout(() => {
      el.crtOverlay.classList.remove("is-booting", "is-switching");
    }, duration);
  }

  /* ------------------------------------------------------------------------
     Animasi Miss Minutes Jalan-Jalan Random di Layar
     ------------------------------------------------------------------------ */
  function getMissBounds() {
    const widget = el.missWidget;
    const w = widget ? widget.offsetWidth || 120 : 120;
    const h = widget ? widget.offsetHeight || 136 : 136;
    const padX = 14;
    const padTop = 18;
    const padBottom = document.body.classList.contains("has-demo-bar") ? 88 : 20;

    return {
      minX: padX,
      maxX: Math.max(padX, window.innerWidth - w - padX),
      minY: padTop,
      maxY: Math.max(padTop, window.innerHeight - h - padBottom),
      w,
      h,
    };
  }

  function updateMissBubblePlacement(x, y) {
    if (!el.missWidget) return;
    const bounds = getMissBounds();
    const centerX = x + bounds.w / 2;

    // Jika Miss Minutes di sisi kiri layar, balon mengarah ke kanan; jika di kanan, mengarah ke kiri
    el.missWidget.classList.toggle("bubble-right", centerX < window.innerWidth * 0.5);
    // Jika dekat tepi atas layar, balon muncul di bawah tubuhnya agar tak terpotong
    el.missWidget.classList.toggle("bubble-bottom", y < 96);
  }

  function setMissPosition(x, y, durationMs) {
    if (!el.missWidget) return;
    if (durationMs > 0) {
      el.missWidget.style.transition = `transform ${durationMs}ms cubic-bezier(0.37, 0.08, 0.25, 1)`;
    } else {
      el.missWidget.style.transition = "none";
    }
    el.missWidget.style.transform = `translate3d(${Math.round(x)}px, ${Math.round(y)}px, 0)`;
    missPos = { x, y };
    updateMissBubblePlacement(x, y);
  }

  function pickNextMissTarget() {
    const b = getMissBounds();
    const spanX = Math.max(1, b.maxX - b.minX);
    const spanY = Math.max(1, b.maxY - b.minY);

    // Cari titik tujuan yang cukup jauh dari posisi sekarang supaya terlihat benar-benar berkeliling
    let best = { x: b.minX + Math.random() * spanX, y: b.minY + Math.random() * spanY };
    let bestDist = 0;

    for (let i = 0; i < 6; i++) {
      let tx = b.minX + Math.random() * spanX;
      let ty = b.minY + Math.random() * spanY;

      // Di layar lebar desktop, cenderung memilih area pinggir/sekeliling kartu agar tetap estetik
      if (window.innerWidth >= 960 && Math.random() < 0.68) {
        const edge = Math.floor(Math.random() * 4);
        if (edge === 0) tx = b.minX + Math.random() * Math.min(200, spanX * 0.26);
        else if (edge === 1) tx = b.maxX - Math.random() * Math.min(200, spanX * 0.26);
        else if (edge === 2) ty = b.minY + Math.random() * Math.min(130, spanY * 0.22);
        else ty = b.maxY - Math.random() * Math.min(130, spanY * 0.22);
      }

      const dist = Math.hypot(tx - missPos.x, ty - missPos.y);
      if (dist > bestDist) {
        bestDist = dist;
        best = { x: tx, y: ty };
      }
    }

    return best;
  }

  function scheduleNextMissRoam(delayMs) {
    clearTimeout(missRoamTimer);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    missRoamTimer = setTimeout(() => {
      if (!el.missWidget) return;
      if (missPaused) {
        scheduleNextMissRoam(1200);
        return;
      }

      const target = pickNextMissTarget();
      const dist = Math.hypot(target.x - missPos.x, target.y - missPos.y);
      // Kecepatan jalan santai ~115-150px/detik (durasi 2.2s - 5.2s)
      const durationMs = Math.min(5200, Math.max(2200, Math.round((dist / 130) * 1000)));

      // Arahkan karakter sesuai arah jalan
      el.missWidget.classList.toggle("is-facing-left", target.x < missPos.x);
      el.missWidget.classList.add("is-walking");
      setMissPosition(target.x, target.y, durationMs);

      clearTimeout(missWalkEndTimer);
      missWalkEndTimer = setTimeout(() => {
        el.missWidget?.classList.remove("is-walking");
        // Istirahat melambai sebentar 1.8 - 3.6 detik sebelum jalan lagi
        const restMs = 1800 + Math.random() * 1800;
        scheduleNextMissRoam(restMs);
      }, durationMs);
    }, delayMs);
  }

  function initMissMinutesRoaming() {
    if (!el.missWidget) return;
    const b = getMissBounds();
    const startX = b.maxX - (window.innerWidth >= 960 ? 16 : 4);
    const startY = window.innerWidth >= 960 ? b.maxY - 12 : b.minY + 4;
    setMissPosition(startX, startY, 0);

    el.missBtn?.addEventListener("mouseenter", () => {
      missPaused = true;
    });
    el.missBtn?.addEventListener("mouseleave", () => {
      missPaused = false;
    });

    window.addEventListener("resize", () => {
      const nb = getMissBounds();
      const clampedX = Math.min(nb.maxX, Math.max(nb.minX, missPos.x));
      const clampedY = Math.min(nb.maxY, Math.max(nb.minY, missPos.y));
      setMissPosition(clampedX, clampedY, 300);
    });

    scheduleNextMissRoam(1900);
  }

  /* ------------------------------------------------------------------------
     Setup Demo Bar (hanya aktif jika config.demoMode === true)
     ------------------------------------------------------------------------ */
  function setupDemoBar(initialSlug) {
    const params = new URLSearchParams(window.location.search);
    const hideDemo = params.get("clean") === "1";

    if (!config.demoMode || hideDemo || !el.demoBar) return;

    document.body.classList.add("has-demo-bar");
    el.demoBar.hidden = false;
    el.demoSelect.innerHTML = "";

    memberKeys.forEach((slug) => {
      const opt = document.createElement("option");
      opt.value = slug;
      opt.textContent = `${members[slug].name} (?to=${slug})`;
      el.demoSelect.appendChild(opt);
    });

    const nfOpt = document.createElement("option");
    nfOpt.value = "__notfound__";
    nfOpt.textContent = "Tes halaman link tidak valid";
    el.demoSelect.appendChild(nfOpt);

    el.demoSelect.value = members[initialSlug] ? initialSlug : "__notfound__";

    el.demoSelect.addEventListener("change", () => {
      const selected = el.demoSelect.value;

      try {
        const url = new URL(window.location.href);
        if (selected === "__notfound__") {
          url.searchParams.delete("to");
        } else {
          url.searchParams.set("to", selected);
        }
        window.history.replaceState({}, "", url.toString());
      } catch {
        // Abaikan jika dibuka langsung lewat file:// yang membatasi replaceState
      }

      renderMember(selected);
    });

    el.demoCopyUrl.addEventListener("click", async () => {
      if (!activeSlug) {
        showToast("Pilih salah satu anggota dulu untuk menyalin link QR.");
        return;
      }
      const shareUrl = new URL(window.location.href);
      shareUrl.search = "";
      shareUrl.hash = "";
      shareUrl.searchParams.set("to", activeSlug);

      try {
        await navigator.clipboard.writeText(shareUrl.toString());
        showToast(`Link QR disalin: ?to=${activeSlug}`);
      } catch {
        showToast(shareUrl.toString());
      }
    });
  }

  /* ------------------------------------------------------------------------
     Audio Latar (Autoplay + Mute/Unmute) & Animasi Mulut Miss Minutes
     ------------------------------------------------------------------------ */
  function updateSoundUI(isPlaying) {
    if (el.btnSound) {
      el.btnSound.classList.toggle("is-playing", isPlaying);
      el.btnSound.setAttribute("aria-pressed", String(isPlaying));
    }
    if (el.soundLabel) {
      el.soundLabel.textContent = isPlaying ? "SOUND ON" : "SOUND OFF";
    }
    if (el.missWidget) {
      el.missWidget.classList.toggle("is-talking", isPlaying);
      el.missWidget.classList.toggle("is-talk-fallback", isPlaying && !useLiveAnalyser);
      if (!isPlaying) {
        el.missWidget.style.removeProperty("--talk-open");
      }
    }
  }

  function setupAudioAnalyser() {
    if (analyser || !el.bgAudio) return;
    // Hanya gunakan Web Audio MediaElementSource di http/https agar aman dari pembatasan CORS file://
    const isHttp = window.location.protocol === "http:" || window.location.protocol === "https:";
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!isHttp || !AudioCtx) {
      useLiveAnalyser = false;
      return;
    }

    try {
      audioCtx = new AudioCtx();
      const source = audioCtx.createMediaElementSource(el.bgAudio);
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.65;
      source.connect(analyser);
      analyser.connect(audioCtx.destination);
      analyserData = new Uint8Array(analyser.frequencyBinCount);
      useLiveAnalyser = true;
    } catch {
      useLiveAnalyser = false;
    }
  }

  function stopLipSyncLoop() {
    if (lipSyncRaf) {
      cancelAnimationFrame(lipSyncRaf);
      lipSyncRaf = null;
    }
  }

  function startLipSyncLoop() {
    stopLipSyncLoop();
    if (!useLiveAnalyser || !analyser || !analyserData || !el.missWidget) return;

    function tick() {
      if (!el.bgAudio || el.bgAudio.paused || el.bgAudio.muted) {
        stopLipSyncLoop();
        return;
      }

      analyser.getByteFrequencyData(analyserData);
      // Hitung energi rata-rata frekuensi vokal/musik utama
      let sum = 0;
      const sampleCount = Math.min(48, analyserData.length);
      for (let i = 1; i < sampleCount; i++) {
        sum += analyserData[i];
      }
      const avg = sum / Math.max(1, sampleCount - 1);
      // Petakan ke bukaan mulut (0.28 = hampir menutup, 1.18 = terbuka ekspresif)
      const openness = Math.min(1.18, Math.max(0.28, 0.28 + (avg / 95) * 0.92));
      el.missWidget.style.setProperty("--talk-open", openness.toFixed(3));

      lipSyncRaf = requestAnimationFrame(tick);
    }

    lipSyncRaf = requestAnimationFrame(tick);
  }

  async function playBackgroundSound(fromUserGesture = false) {
    if (!el.bgAudio) return false;
    if (userMuted && !fromUserGesture) return false;

    if (fromUserGesture) {
      setupAudioAnalyser();
      if (audioCtx && audioCtx.state === "suspended") {
        try {
          await audioCtx.resume();
        } catch {
          // Abaikan jika resume gagal
        }
      }
    }

    try {
      el.bgAudio.muted = false;
      el.bgAudio.loop = true;
      await el.bgAudio.play();
      updateSoundUI(true);
      startLipSyncLoop();
      return true;
    } catch {
      updateSoundUI(false);
      return false;
    }
  }

  function muteBackgroundSound() {
    userMuted = true;
    if (el.bgAudio) {
      el.bgAudio.pause();
    }
    stopLipSyncLoop();
    updateSoundUI(false);
  }

  function initAudioController() {
    if (!el.bgAudio) return;

    const soundSrc = config.event?.sound || "sound.mp3";
    if (soundSrc && el.bgAudio.getAttribute("src") !== soundSrc) {
      el.bgAudio.src = soundSrc;
    }
    el.bgAudio.volume = 0.78;
    el.bgAudio.loop = true;

    el.bgAudio.addEventListener("play", () => {
      updateSoundUI(true);
      startLipSyncLoop();
    });
    el.bgAudio.addEventListener("pause", () => {
      stopLipSyncLoop();
      updateSoundUI(false);
    });

    el.btnSound?.addEventListener("click", (e) => {
      e.stopPropagation();
      if (el.bgAudio.paused || el.bgAudio.muted) {
        userMuted = false;
        playBackgroundSound(true);
      } else {
        muteBackgroundSound();
      }
    });

    // Coba autoplay langsung saat masuk halaman
    playBackgroundSound(false).then((started) => {
      if (started) return;

      // Jika browser memblokir autoplay sebelum ada klik/tap, nyalakan otomatis di interaksi pertama
      const unlockOnce = (event) => {
        document.removeEventListener("pointerdown", unlockOnce);
        document.removeEventListener("keydown", unlockOnce);
        // Jika pengguna langsung menekan tombol Sound, biarkan handler klik tombol yang mengatur
        if (el.btnSound && event?.target && el.btnSound.contains(event.target)) {
          return;
        }
        if (!userMuted && el.bgAudio && el.bgAudio.paused) {
          playBackgroundSound(true);
        }
      };

      document.addEventListener("pointerdown", unlockOnce, { passive: true });
      document.addEventListener("keydown", unlockOnce, { passive: true });
    });
  }

  /* ------------------------------------------------------------------------
     Interaksi Maskot Hologram Miss Minutes
     ------------------------------------------------------------------------ */
  function showMissBubble(text, durationMs = 3400) {
    if (!el.missBubble) return;
    el.missBubble.textContent = text;
    el.missBubble.classList.add("is-visible");
    clearTimeout(missBubbleTimer);
    missBubbleTimer = setTimeout(() => {
      el.missBubble.classList.remove("is-visible");
    }, durationMs);
  }

  function getMissLines() {
    const who = activeMember?.nickname || activeMember?.name || "kamu";
    return [
      `Hey y'all! Ada pesan spesial buat ${who}!`,
      "For all time. Always! ✦",
      `Timeline ${who} terdeteksi penuh energi positif!`,
      "Klik tombol Press Here untuk buka berkasnya ya!",
    ];
  }

  /* ------------------------------------------------------------------------
     Event Listeners Tombol Interaksi
     ------------------------------------------------------------------------ */
  function bindEvents() {
    el.btnOpen?.addEventListener("click", () => {
      triggerCrtEffect("switch");
      setStage("card");
      const who = activeMember?.nickname || activeMember?.name || "kamu";
      showMissBubble(`Selamat membaca, ${who}! For all time. Always! ✦`, 3200);
    });

    el.btnClose?.addEventListener("click", () => {
      triggerCrtEffect("switch");
      setStage("cover");
    });

    el.missBtn?.addEventListener("click", () => {
      const lines = getMissLines();
      const msg = lines[missLineIndex % lines.length];
      missLineIndex += 1;
      el.missBtn.classList.remove("is-boing");
      void el.missBtn.offsetWidth;
      el.missBtn.classList.add("is-boing");
      showMissBubble(msg, 3600);
      // Beri jeda sejenak supaya pengguna sempat membaca sapaan sebelum Miss Minutes lanjut jalan
      missPaused = true;
      clearTimeout(missClickPauseTimer);
      missClickPauseTimer = setTimeout(() => {
        if (!el.missBtn?.matches(":hover")) {
          missPaused = false;
        }
      }, 2400);
    });

    el.btnCopyQuote?.addEventListener("click", async () => {
      if (!activeMember) return;
      const closingLine = activeMember.closing || config.event?.closing || "";
      const signatureBlock = [
        closingLine,
        `— ${config.event?.senderName || ""} (${config.event?.groupName || ""})`,
      ]
        .filter(Boolean)
        .join("\n");

      const textToCopy = [
        `Untuk ${activeMember.name}`,
        activeMember.headline ? `"${activeMember.headline}"` : "",
        ...(activeMember.paragraphs || []),
        signatureBlock,
      ]
        .filter(Boolean)
        .join("\n\n");

      try {
        await navigator.clipboard.writeText(textToCopy);
        showToast("Pesan afirmasi berhasil disalin!");
      } catch {
        showToast("Gagal menyalin otomatis. Kamu bisa blok teks secara manual.");
      }
    });

    el.btnPrint?.addEventListener("click", () => {
      window.print();
    });
  }

  /* ------------------------------------------------------------------------
     Inisialisasi
     ------------------------------------------------------------------------ */
  function init() {
    populateEventInfo();
    bindEvents();

    let slug = getSlugFromUrl();

    // Jika URL tidak memiliki ?to= dan demoMode aktif, tampilkan contoh pertama
    if (!slug && config.demoMode && memberKeys.length > 0) {
      slug = memberKeys[0];
    }

    renderMember(slug);
    setupDemoBar(slug);
    triggerCrtEffect("boot");
    initMissMinutesRoaming();
    initAudioController();

    // Sapaan singkat awal dari Miss Minutes setelah TV CRT selesai menyala
    setTimeout(() => {
      const who = activeMember?.nickname || activeMember?.name;
      if (who) {
        showMissBubble(`Hey y'all! Ada pesan spesial buat ${who}!`, 3800);
      }
    }, 1350);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
