// CanteenQ — Interaksi 1:1 Sesuai Prototype Figma (Desktop & Mobile-First)

document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initVideoSlots();
  initHomeCarousel();
  initFeaturedMenus();
  initHomeMenuFinder();
  initMenuStanPage();
  initContactForms();
});

function initFeaturedMenus() {
  const grid = document.getElementById("featuredMenuGrid");
  if (!grid || typeof STALLS === "undefined") return;

  const picks = [
    { stall: STALLS[0], item: STALLS[0].makanan[0] },
    { stall: STALLS[1], item: STALLS[1].makanan[0] },
    { stall: STALLS[4], item: STALLS[4].makanan[0] },
    { stall: STALLS[11], item: STALLS[11].makanan[4] }
  ];

  grid.innerHTML = picks.map(({ stall, item }) => `
    <a class="featured-menu-card" href="menu-stan.html?stan=${stall.slug}" aria-label="Lihat ${item.name} di ${stall.name}">
      <div class="featured-menu-image-wrap">
        <img src="${item.img}" alt="${item.name}" loading="lazy" />
        <span class="featured-menu-arrow" aria-hidden="true">↗</span>
      </div>
      <div class="featured-menu-copy">
        <span class="featured-menu-stall">${stall.name}</span>
        <h3>${item.name}</h3>
        <span class="featured-menu-price">${item.price}</span>
      </div>
    </a>
  `).join("");
}

function initHomeMenuFinder() {
  const input = document.getElementById("homeMenuSearch");
  const results = document.getElementById("homeSearchResults");
  const status = document.getElementById("homeSearchStatus");
  if (!input || !results || !status || typeof STALLS === "undefined") return;

  const allItems = STALLS.flatMap((stall) => [
    ...stall.makanan.map((item) => ({ ...item, stall, category: stall.slug === "dwp" ? "Minuman" : "Makanan" })),
    ...stall.minuman.map((item) => ({ ...item, stall, category: "Minuman" }))
  ]);
  const startingPicks = [
    { stall: STALLS[0], item: STALLS[0].makanan[0], category: "Makanan" },
    { stall: STALLS[1], item: STALLS[1].makanan[0], category: "Makanan" },
    { stall: STALLS[4], item: STALLS[4].makanan[0], category: "Makanan" },
    { stall: STALLS[11], item: STALLS[11].makanan[4], category: "Minuman" }
  ];

  function render(items, query) {
    const visibleItems = items.slice(0, 4);
    results.innerHTML = visibleItems.map(({ item, stall, category }) => `
      <a class="home-search-result" href="menu-stan.html?stan=${stall.slug}">
        <span class="home-search-result-icon" aria-hidden="true">${category === "Minuman" ? "◌" : "✳"}</span>
        <span class="home-search-result-copy"><strong>${item.name}</strong><small>${stall.name} · ${category}</small></span>
        <span class="home-search-result-price">${item.price}</span>
      </a>
    `).join("");

    if (!query) status.textContent = "Beberapa pilihan untuk memulai · data contoh";
    else if (!items.length) status.textContent = `Belum ada menu yang cocok dengan “${input.value.trim()}”. Coba kata lain.`;
    else status.textContent = `${items.length} hasil ditemukan${items.length > 4 ? ` · menampilkan 4 pertama` : ""}`;
  }

  input.addEventListener("input", () => {
    const query = input.value.trim().toLocaleLowerCase("id-ID");
    if (!query) return render(startingPicks, "");
    const matches = allItems.filter(({ item, stall, category }) =>
      `${item.name} ${stall.name} ${item.price} ${category}`.toLocaleLowerCase("id-ID").includes(query)
    );
    render(matches, query);
  });

  render(startingPicks, "");
}

/* 1. Navbar mobile toggle & Dropdown Panduan Kantin */
function initNavbar() {
  const toggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  const dropdown = document.getElementById("panduanDropdown");
  const dropdownBtn = document.getElementById("panduanBtn");

  if (toggle && navLinks) {
    toggle.setAttribute("aria-expanded", "false");
    toggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Tutup menu" : "Buka menu");
      toggle.textContent = isOpen ? "✕" : "☰";
    });

    // Tutup menu mobile saat link navigasi diklik
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Buka menu");
        toggle.textContent = "☰";
      });
    });
  }

  if (dropdown && dropdownBtn) {
    dropdownBtn.setAttribute("aria-expanded", "false");
    dropdownBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const isOpen = dropdown.classList.toggle("open");
      dropdownBtn.setAttribute("aria-expanded", String(isOpen));
    });
    document.addEventListener("click", (e) => {
      if (!dropdown.contains(e.target)) {
        dropdown.classList.remove("open");
        dropdownBtn.setAttribute("aria-expanded", "false");
      }
    });
  }
}

/* 2. Universal Video Slot (Support MP4/WebM lokal & link YouTube via VIDEO_CONFIG) */
function extractYouTubeId(url) {
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
  );
  return match ? match[1] : null;
}

function initVideoSlots() {
  const slots = document.querySelectorAll("[data-video-slot]");
  if (!slots.length || typeof VIDEO_CONFIG === "undefined") return;

  slots.forEach((slot) => {
    const key = slot.getAttribute("data-video-slot");
    const cfg = VIDEO_CONFIG[key];
    const notice = slot.closest(".video-notice");
    if (!cfg || !cfg.src || !cfg.src.trim()) {
      if (notice) notice.classList.add("is-empty");
      return;
    }
    if (notice) notice.classList.remove("is-empty");

    const src = cfg.src.trim();
    const fallbackHtml = slot.innerHTML;
    const ytId = extractYouTubeId(src);

    if (ytId) {
      slot.innerHTML = `
        <div class="video-player-wrap">
          <iframe
            class="video-embed-frame"
            src="https://www.youtube.com/embed/${ytId}?rel=0"
            title="${cfg.title || "Video CanteenQ"}"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          ></iframe>
        </div>
      `;
      return;
    }

    const wrap = document.createElement("div");
    wrap.className = "video-player-wrap";

    const video = document.createElement("video");
    video.className = "video-player-el";
    video.controls = true;
    video.playsInline = true;
    video.preload = "metadata";
    if (cfg.poster) video.poster = cfg.poster;
    video.setAttribute("aria-label", cfg.title || "Video CanteenQ");

    const source = document.createElement("source");
    source.src = src;
    source.type = src.toLowerCase().endsWith(".webm") ? "video/webm" : "video/mp4";
    video.appendChild(source);

    // Jika file lokal belum diletakkan, kembalikan placeholder dengan aman
    source.addEventListener("error", () => {
      slot.innerHTML = fallbackHtml;
    });

    wrap.appendChild(video);
    slot.innerHTML = "";
    slot.appendChild(wrap);
  });
}

/* Helper swipe sentuh untuk mobile */
function attachSwipe(el, onLeft, onRight) {
  if (!el) return;
  let startX = 0;
  let startY = 0;
  el.addEventListener("touchstart", (e) => {
    startX = e.changedTouches[0].clientX;
    startY = e.changedTouches[0].clientY;
  }, { passive: true });
  el.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - startX;
    const dy = e.changedTouches[0].clientY - startY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) onLeft();
      else onRight();
    }
  }, { passive: true });
}

/* 3. Karusel 12 Stan di Halaman Home (Kantin 1-11 -> Kantin DWP Polije) */
function initHomeCarousel() {
  const photoImg = document.getElementById("homeCarouselImg");
  if (!photoImg || typeof STALLS === "undefined") return;

  const slideLink = document.getElementById("homeCarouselLink");
  const badgeEl = document.getElementById("homeCarouselBadge");
  const prevBtn = document.getElementById("homeCarouselPrev");
  const nextBtn = document.getElementById("homeCarouselNext");
  const dotsWrap = document.getElementById("homeCarouselDots");
  const pauseBtn = document.getElementById("homeCarouselPause");
  const stageBox = photoImg.closest(".stall-photo-box");

  let currentIndex = 0;

  dotsWrap.innerHTML = "";
  STALLS.forEach((stall, idx) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "carousel-dot";
    dot.setAttribute("aria-label", `Pilih ${stall.name}`);
    dot.addEventListener("click", () => {
      currentIndex = idx;
      renderSlide();
      resetTimer();
    });
    dotsWrap.appendChild(dot);
  });

  function renderSlide() {
    const stall = STALLS[currentIndex];
    photoImg.src = stall.photo;
    photoImg.alt = `Foto ${stall.name}`;
    badgeEl.textContent = stall.name;
    slideLink.href = `menu-stan.html?stan=${stall.slug}`;

    dotsWrap.querySelectorAll(".carousel-dot").forEach((d, idx) => {
      d.classList.toggle("active", idx === currentIndex);
    });
  }

  function goPrev() {
    currentIndex = (currentIndex - 1 + STALLS.length) % STALLS.length;
    renderSlide();
    resetTimer();
  }

  function goNext() {
    currentIndex = (currentIndex + 1) % STALLS.length;
    renderSlide();
    resetTimer();
  }

  prevBtn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    goPrev();
  });

  nextBtn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    goNext();
  });

  attachSwipe(stageBox, goNext, goPrev);

  let paused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let timer = null;

  function startTimer() {
    clearInterval(timer);
    if (paused) return;
    timer = setInterval(() => {
      currentIndex = (currentIndex + 1) % STALLS.length;
      renderSlide();
    }, 6000);
  }

  if (pauseBtn) {
    pauseBtn.setAttribute("aria-pressed", String(paused));
    pauseBtn.textContent = paused ? "Putar foto" : "Jeda foto";
    pauseBtn.addEventListener("click", () => {
      paused = !paused;
      pauseBtn.setAttribute("aria-pressed", String(paused));
      pauseBtn.textContent = paused ? "Putar foto" : "Jeda foto";
      startTimer();
    });
  }

  function resetTimer() {
    startTimer();
  }

  startTimer();
  renderSlide();
}

/* 4. Halaman Menu & Stan (1:1 Layout + Touch Swipe Mobile) */
function initMenuStanPage() {
  const photoImg = document.getElementById("stanDetailImg");
  if (!photoImg || typeof STALLS === "undefined") return;

  const params = new URLSearchParams(window.location.search);
  const slug = params.get("stan") || "k1";
  let currentIndex = STALLS.findIndex((s) => s.slug === slug);
  if (currentIndex === -1) currentIndex = 0;

  const badgeEl = document.getElementById("stanDetailBadge");
  const prevBtn = document.getElementById("stanDetailPrev");
  const nextBtn = document.getElementById("stanDetailNext");
  const dotsWrap = document.getElementById("stanDetailDots");
  const stageBox = photoImg.closest(".stall-photo-box");
  const subEl = document.getElementById("stanSubtitle");
  const descEl = document.getElementById("stanDesc");
  const hoursEl = document.getElementById("stanHours");
  const noteEl = document.getElementById("stanNote");
  const foodGrid = document.getElementById("makananGrid");
  const drinkGrid = document.getElementById("minumanGrid");
  const foodLabel = document.getElementById("makananGroupTitle");
  const drinkLabel = document.getElementById("minumanGroupTitle");
  const stallSelect = document.getElementById("stallSelect");
  const menuSearch = document.getElementById("menuSearch");
  const menuSearchStatus = document.getElementById("menuSearchStatus");
  const foodGroup = document.getElementById("menuFoodGroup");
  const drinkGroup = document.getElementById("menuDrinkGroup");

  function filterMenu() {
    const query = menuSearch ? menuSearch.value.trim().toLocaleLowerCase("id-ID") : "";
    const cards = [...document.querySelectorAll("#makananGrid .menu-photo-card, #minumanGrid .menu-photo-card")];
    let visibleCount = 0;
    cards.forEach((card) => {
      const match = card.textContent.toLocaleLowerCase("id-ID").includes(query);
      card.hidden = !match;
      if (match) visibleCount += 1;
    });
    if (foodGroup) foodGroup.hidden = ![...foodGrid.children].some((card) => !card.hidden);
    if (drinkGroup) drinkGroup.hidden = ![...drinkGrid.children].some((card) => !card.hidden);
    if (menuSearchStatus) {
      if (!cards.length) menuSearchStatus.textContent = "Menu stan ini belum tersedia.";
      else if (!visibleCount) menuSearchStatus.textContent = `Tidak ada menu yang cocok dengan “${menuSearch.value.trim()}”.`;
      else menuSearchStatus.textContent = query ? `Menampilkan ${visibleCount} dari ${cards.length} menu.` : `${cards.length} pilihan menu di stan ini.`;
    }
  }

  if (menuSearch) menuSearch.addEventListener("input", filterMenu);

  if (stallSelect) {
    STALLS.forEach((stall) => {
      const option = document.createElement("option");
      option.value = stall.slug;
      option.textContent = stall.name;
      stallSelect.appendChild(option);
    });
    stallSelect.addEventListener("change", () => {
      const selectedIndex = STALLS.findIndex((stall) => stall.slug === stallSelect.value);
      if (selectedIndex >= 0) renderStall(selectedIndex);
    });
  }

  dotsWrap.innerHTML = "";
  STALLS.forEach((stall, idx) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "carousel-dot";
    dot.setAttribute("aria-label", `Lihat ${stall.name}`);
    dot.addEventListener("click", () => renderStall(idx));
    dotsWrap.appendChild(dot);
  });

  function renderCards(items, stallName, category) {
    return items
      .map(
        (m) => `
        <article class="menu-photo-card">
          <img src="${m.img}" alt="${m.name}" class="menu-photo-thumb" loading="lazy" />
          <div class="menu-photo-body">
            <h4>${m.name}</h4>
            <p class="menu-photo-meta">${stallName} · ${category}</p>
            <p class="menu-photo-price">${m.price}</p>
          </div>
        </article>
      `
      )
      .join("");
  }

  function renderStall(idx) {
    currentIndex = idx;
    const stall = STALLS[idx];
    if (stallSelect) stallSelect.value = stall.slug;
    document.title = `Menu ${stall.name} - CanteenQ`;
    window.history.replaceState({}, "", `${window.location.pathname}?stan=${stall.slug}`);

    photoImg.src = stall.photo;
    photoImg.alt = `Foto ${stall.name}`;
    badgeEl.textContent = stall.name;
    subEl.textContent = stall.subtitle;
    descEl.textContent = stall.description;
    noteEl.textContent = stall.note;

    hoursEl.innerHTML = stall.hours
      .map((h) => `<li class="hours-row"><span>${h.day}</span><span>${h.time}</span></li>`)
      .join("");

    const isDwp = stall.slug === "dwp";
    foodLabel.textContent = isDwp ? "Minuman & Jus" : "Makanan";
    drinkLabel.textContent = isDwp ? "Minuman Lainnya" : "Minuman";

    foodGrid.innerHTML = renderCards(stall.makanan, stall.name, isDwp ? "Minuman" : "Makanan");
    drinkGrid.innerHTML = renderCards(stall.minuman, stall.name, "Minuman");
    if (menuSearch) menuSearch.value = "";
    filterMenu();

    dotsWrap.querySelectorAll(".carousel-dot").forEach((d, i) => {
      d.classList.toggle("active", i === idx);
    });
  }

  const goPrev = () => renderStall((currentIndex - 1 + STALLS.length) % STALLS.length);
  const goNext = () => renderStall((currentIndex + 1) % STALLS.length);

  prevBtn.addEventListener("click", goPrev);
  nextBtn.addEventListener("click", goNext);
  attachSwipe(stageBox, goNext, goPrev);

  renderStall(currentIndex);
}

/* 5. Validasi Ketat & Spesifik Per-Kolom untuk Form Kontak (Home & Kontak & Bantuan) */
function validateContactField(name, rawValue) {
  const val = rawValue.trim();

  if (name === "nama") {
    if (!val) return "Nama wajib diisi.";
    if (!/^[A-Za-z\s'.]+$/.test(val)) {
      return "Nama tidak boleh mengandung angka atau karakter khusus selain koma atas (') dan titik (.).";
    }
    if ((val.match(/[A-Za-z]/g) || []).length < 2) {
      return "Masukkan nama yang valid (minimal 2 huruf).";
    }
    return "";
  }

  if (name === "email") {
    if (!val) return "Email wajib diisi.";
    if (!/^[A-Za-z0-9._%+-]+@(gmail\.com|student\.polije\.ac\.id|polije\.ac\.id)$/i.test(val)) {
      return "Email hanya menerima domain @gmail.com, @student.polije.ac.id, atau @polije.ac.id.";
    }
    return "";
  }

  if (name === "hp") {
    if (!val) return "No HP wajib diisi.";
    if (!/^\d+$/.test(val)) {
      return "No HP hanya boleh berisi angka tanpa spasi atau simbol.";
    }
    if (!val.startsWith("08")) {
      return "No HP harus diawali dengan format 08 (contoh: 087861448372).";
    }
    if (val.length < 10 || val.length > 13) {
      return "No HP harus terdiri dari 10 hingga 13 digit (diawali 08).";
    }
    return "";
  }

  if (name === "subject") {
    if (!val) return "Subject wajib diisi.";
    if (val.length < 3) return "Subject minimal 3 karakter.";
    return "";
  }

  if (name === "pesan") {
    if (!val) return "Pesan Anda wajib diisi.";
    if (val.length < 5) return "Pesan terlalu singkat (minimal 5 karakter).";
    return "";
  }

  return "";
}

function initContactForms() {
  const forms = document.querySelectorAll(".js-contact-form");
  const fieldDefs = [
    { name: "nama", label: "Nama" },
    { name: "email", label: "Email" },
    { name: "hp", label: "No HP" },
    { name: "subject", label: "Subject" },
    { name: "pesan", label: "Pesan Anda" }
  ];

  forms.forEach((form) => {
    const errBox = form.parentElement.querySelector(".js-form-error");
    const okBox = form.parentElement.querySelector(".js-form-success");

    // Pastikan setiap kolom punya elemen pesan error inline sendiri + inputmode numeric utk No HP
    const errorEls = {};
    fieldDefs.forEach(({ name }) => {
      const input = form.elements[name];
      if (!input) return;
      if (name === "hp") input.setAttribute("inputmode", "numeric");

      let errEl = input.parentElement.querySelector(".field-error");
      if (!errEl) {
        errEl = document.createElement("span");
        errEl.className = "field-error";
        errEl.setAttribute("role", "alert");
        input.insertAdjacentElement("afterend", errEl);
      }
      errorEls[name] = errEl;

      // Hapus / perbarui pesan error secara real-time saat user mengetik
      input.addEventListener("input", () => {
        if (!input.classList.contains("is-invalid")) return;
        const msg = validateContactField(name, input.value);
        if (!msg) {
          input.classList.remove("is-invalid");
          input.removeAttribute("aria-invalid");
          errEl.textContent = "";
          errEl.classList.remove("show");
        } else {
          errEl.textContent = msg;
        }
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      errBox.classList.remove("show");
      okBox.classList.remove("show");

      const invalidFields = [];
      let firstInvalidInput = null;

      fieldDefs.forEach(({ name, label }) => {
        const input = form.elements[name];
        const errEl = errorEls[name];
        if (!input || !errEl) return;

        const msg = validateContactField(name, input.value);
        if (msg) {
          input.classList.add("is-invalid");
          input.setAttribute("aria-invalid", "true");
          errEl.textContent = msg;
          errEl.classList.add("show");
          invalidFields.push(label);
          if (!firstInvalidInput) firstInvalidInput = input;
        } else {
          input.classList.remove("is-invalid");
          input.removeAttribute("aria-invalid");
          errEl.textContent = "";
          errEl.classList.remove("show");
        }
      });

      if (invalidFields.length > 0) {
        errBox.textContent = `Periksa kembali pengisian pada kolom: ${invalidFields.join(", ")}.`;
        errBox.classList.add("show");
        if (firstInvalidInput) firstInvalidInput.focus();
        return;
      }

      okBox.textContent =
        "Pesan simulasi berhasil dikirim! Terima kasih telah menghubungi CanteenQ (halaman ini merupakan simulasi).";
      okBox.classList.add("show");
      form.reset();
    });
  });
}
