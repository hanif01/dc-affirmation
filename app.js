/**
 * Logika routing personal (?to=kode), animasi buka amplop,
 * partikel konfeti ringan, dan panel preview demo.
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

    // Demo bar, Miss Minutes & Toast
    demoBar: document.getElementById("demo-bar"),
    demoSelect: document.getElementById("demo-select"),
    demoCopyUrl: document.getElementById("demo-copy-url"),
    missWidget: document.getElementById("miss-minutes-widget"),
    missBtn: document.getElementById("miss-minutes-btn"),
    missBubble: document.getElementById("miss-bubble"),
    toast: document.getElementById("toast"),
    confettiCanvas: document.getElementById("confetti-canvas"),
  };

  let activeSlug = null;
  let activeMember = null;
  let toastTimer = null;
  let missBubbleTimer = null;
  let missLineIndex = 0;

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
    el.coverSubtitle.textContent = subtitle;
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
     Partikel Konfeti Emas Ringan saat Kartu Dibuka
     ------------------------------------------------------------------------ */
  function launchConfetti() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = el.confettiCanvas;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const colors = ["#ff8a1f", "#ffb347", "#ff621f", "#ffe0a3", "#f6ebd4", "#d94e28"];
    const count = width < 640 ? 54 : 86;
    const shapes = ["rect", "circle", "star"];
    const particles = Array.from({ length: count }, () => {
      const angle = (Math.random() * Math.PI * 0.85) + Math.PI * 1.075;
      const speed = 4 + Math.random() * 7.2;
      return {
        x: width * (0.18 + Math.random() * 0.64),
        y: height * 0.44,
        vx: Math.cos(angle) * speed * (Math.random() > 0.5 ? 1 : -1),
        vy: -Math.abs(Math.sin(angle) * speed) - 1.8,
        size: 5 + Math.random() * 6,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.24,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1,
        shape: shapes[Math.floor(Math.random() * shapes.length)],
      };
    });

    const startTime = performance.now();
    const duration = 2400;

    function drawSparkle(c, r) {
      c.beginPath();
      for (let i = 0; i < 8; i++) {
        const rad = i % 2 === 0 ? r : r * 0.34;
        const a = (i * Math.PI) / 4;
        const px = Math.cos(a) * rad;
        const py = Math.sin(a) * rad;
        if (i === 0) c.moveTo(px, py);
        else c.lineTo(px, py);
      }
      c.closePath();
      c.fill();
    }

    function tick(now) {
      const elapsed = now - startTime;
      ctx.clearRect(0, 0, width, height);

      let alive = false;
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.16; // gravitasi halus
        p.vx *= 0.99;
        p.rotation += p.vRot;

        if (elapsed > duration * 0.55) {
          p.alpha = Math.max(0, 1 - (elapsed - duration * 0.55) / (duration * 0.45));
        }

        if (p.alpha > 0.02 && p.y < height + 30) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;
          if (p.shape === "rect") {
            ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.56);
          } else if (p.shape === "star") {
            drawSparkle(ctx, p.size * 0.72);
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, p.size / 2.4, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
      }

      if (alive && elapsed < duration + 200) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    }

    requestAnimationFrame(tick);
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
      "Klik tombol oranye untuk buka berkasnya ya!",
    ];
  }

  /* ------------------------------------------------------------------------
     Event Listeners Tombol Interaksi
     ------------------------------------------------------------------------ */
  function bindEvents() {
    el.btnOpen?.addEventListener("click", () => {
      setStage("card");
      launchConfetti();
      const who = activeMember?.nickname || activeMember?.name || "kamu";
      showMissBubble(`Selamat membaca, ${who}! For all time. Always! ✦`, 3200);
    });

    el.btnClose?.addEventListener("click", () => {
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

    // Sapaan singkat awal dari Miss Minutes setelah halaman siap
    setTimeout(() => {
      const who = activeMember?.nickname || activeMember?.name;
      if (who) {
        showMissBubble(`Hey y'all! Ada pesan spesial buat ${who}!`, 3800);
      }
    }, 900);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
