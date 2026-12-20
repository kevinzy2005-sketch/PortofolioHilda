/* ============================================================
   KONFIGURASI UTAMA PORTOFOLIO HILDA YULIANTI, S.Pd
   ============================================================ */
const KONFIGURASI_PORTOFOLIO = {
  fotoProfil: "assets/foto-profil.jpg",
  cvPdf: "assets/CV-Hilda-Yulianti.pdf",
  jurnalSinta2: "https://journal.stkipsingkawang.ac.id/index.php/JETL/article/view/5920",
  jurnalSinta2Pdf: "https://journal.stkipsingkawang.ac.id/index.php/JETL/article/view/5920/pdf",
  jurnalSinta2Doi: "https://doi.org/10.26737/jetl.v9i2.5920",
  prosidingAcie: "https://www.atlantis-press.com/proceedings/acie-23/125996556?fbclid=PARlRTSAWUHA9leHRuA2FlbQIxMQBwZG9mAmZkaWQWUUdUoQdaSo4l38GvwYcxWPXWXX3FBnNydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABp8IC84DGudD3GXexOcRw1uMv5rhAcPlaBIDJFFxFtDBqn3GnfJDUpEdWsImD_aem_cPNbsDI55huyBT6Kye7Z1w",
  linkedin: "",     // Biarkan kosong jika belum ingin menampilkan baris LinkedIn
  formEndpoint: ""  // Opsional: URL Formspree / Web3Forms
};

/* ============================================================
   DATA DETAIL STUDI KASUS & PROYEK (UNTUK MODAL POP-UP)
   ============================================================ */
const DETAIL_PROYEK = {
  sinta2: {
    kategori: "Publikasi Ilmiah • SINTA 2",
    tahun: "September 2024",
    judul: "Marketing Communication Strategy 5.0 Public Relations In Increasing The Number Of Students",
    subjudul: "JETL (Journal of Education, Teaching, and Learning) • Vol. 9 No. 2, hlm. 103–110",
    lingkup: "Artikel ilmiah karya Hilda Yulianti & Rofiq Hidayat (UIN Kiai Haji Achmad Siddiq Jember) yang terbit pada JETL (penerbit STKIP Singkawang, p-ISSN 2477-5924, e-ISSN 2477-8478, DOI: 10.26737/jetl.v9i2.5920). Penelitian dilakukan di MIN 3 Jember.",
    proses: [
      "Mengkaji strategi komunikasi pemasaran 5.0 oleh public relations dengan empat komponen bauran pemasaran (product, price, place, promotion).",
      "Mengumpulkan data melalui wawancara semi-terstruktur, observasi langsung, dan studi dokumentasi di MIN 3 Jember.",
      "Menyusun naskah mengikuti standar penulisan jurnal nasional terakreditasi SINTA 2 hingga terbit."
    ],
    hasil: "Terbit pada jurnal nasional terakreditasi SINTA 2 dan mencerminkan ketelitian pengolahan data, penulisan akademik, serta pemahaman tata kelola komunikasi lembaga.",
    linkKey: "jurnalSinta2",
    linkLabel: "Baca Artikel Jurnal",
    secondaryLinkKey: "jurnalSinta2Pdf",
    secondaryLinkLabel: "Unduh PDF"
  },
  acie2023: {
    kategori: "Konferensi Ilmiah",
    tahun: "6–7 Sep 2023",
    judul: "Presenter — The 2nd Annual Conference of Islamic Education (ACIE)",
    subjudul: "Faculty of Tarbiyah and Teacher Training UIN KHAS Jember • No. B.836/Un.22/3/PP.00.9/09/2023",
    lingkup: "Mempresentasikan makalah berjudul \"The Role Of Education In The Digitalization Of The Home Industry As A Solution To Unemployment In The Era Of Society 5.0\".",
    proses: [
      "Menyusun makalah dan ringkasan bahan presentasi terstruktur.",
      "Mempresentasikan pokok gagasan di forum akademik dan mengikuti sesi tanya jawab.",
      "Mendokumentasikan masukan diskusi untuk pengembangan tulisan selanjutnya."
    ],
    hasil: "Memperkuat komunikasi formal, manajemen waktu presentasi, dan kepercayaan diri dalam menyampaikan gagasan di hadapan berbagai pihak.",
    linkKey: "prosidingAcie",
    linkLabel: "Buka Prosiding (Atlantis Press)"
  },
  lkti2023: {
    kategori: "Karya Tulis Ilmiah",
    tahun: "2023",
    judul: "Dua Karya Peraih Juara 1 LKTI 2023",
    subjudul: "Intelektual Education Management (25 Agu 2023) & Pekan Raya Bakat Minat DEMA FTIK (Nov 2023)",
    lingkup: "Dua kompetisi karya tulis ilmiah terverifikasi: No. 006/HMPS-MPI/UIN-KHAS-J/12-006/08/2023 (HMPS MPI FTIK) dan No. 078.PRBM.DEMA-FTIK UIN KHAS-J.I.12.003.A-1.11.2023 (DEMA FTIK, tema society 5.0).",
    proses: [
      "Mengidentifikasi masalah dan menyusun kerangka pemecahan berbasis rujukan yang relevan.",
      "Menyusun struktur karya tulis, ringkasan data, dan tata letak dokumen yang rapi.",
      "Melakukan penyuntingan akhir untuk memastikan kejelasan bahasa dan konsistensi format."
    ],
    hasil: "Meraih predikat Juara 1 pada dua ajang kompetisi karya tulis ilmiah sepanjang 2023."
  },
  adminAkademik: {
    kategori: "Administrasi Akademik",
    tahun: "2021 – 2024",
    judul: "Tata Kelola Administrasi Mahasiswa & KRS (Asisten Dosen)",
    subjudul: "UIN Kiai Haji Achmad Siddiq Jember",
    lingkup: "Mendukung kebutuhan administrasi akademik mahasiswa dalam satu kelompok Dosen Pembimbing Akademik (DPA).",
    proses: [
      "Mengoordinasikan informasi dan kelengkapan administrasi mahasiswa dalam kelompok DPA.",
      "Membantu penanganan dokumen Kartu Rencana Studi (KRS).",
      "Memberikan arahan proses pengisian KRS agar sesuai jadwal dan ketentuan akademik."
    ],
    hasil: "Membantu alur administrasi kelompok DPA berjalan tertib dan terkomunikasi dengan jelas."
  },
  lpjMasyarakat: {
    kategori: "Pelaporan & LPJ",
    tahun: "2025 – Sekarang",
    judul: "Dokumentasi Kegiatan & Laporan Pertanggungjawaban (LPJ)",
    subjudul: "Kelompok Masyarakat, Kelurahan Triwung Kidul",
    lingkup: "Bertanggung jawab sebagai Sekretaris Kelompok Masyarakat dalam pencatatan agenda serta pelaporan pasca-kegiatan.",
    proses: [
      "Mencatat jalannya kegiatan kelompok secara runtut dan akurat.",
      "Mendukung ketua dalam pengelolaan administrasi dan kebutuhan surat/dokumen.",
      "Menyusun laporan pertanggungjawaban (LPJ) setelah kegiatan selesai dilaksanakan."
    ],
    hasil: "Menghasilkan arsip kegiatan dan laporan pertanggungjawaban yang rapi sebagai bentuk akuntabilitas kelompok."
  },
  adminToko: {
    kategori: "Administrasi Operasional",
    tahun: "2025 – 2026",
    judul: "Pencatatan Transaksi & Kontrol Arus Stok Barang",
    subjudul: "Admin Toko & Layanan Pelanggan",
    lingkup: "Menangani pencatatan harian operasional toko, pemeriksaan persediaan barang, pelayanan pelanggan, serta pengelolaan media sosial.",
    proses: [
      "Mencatat transaksi penjualan maupun pembelian secara berkala.",
      "Memeriksa kesesuaian stok barang masuk dan keluar.",
      "Melayani pertanyaan pelanggan serta membantu administrasi dan publikasi media sosial toko."
    ],
    hasil: "Menjaga kerapian catatan transaksi dan arus persediaan sekaligus mendukung layanan pelanggan yang responsif."
  },
  desainLiterasi: {
    kategori: "Desain & Media",
    tahun: "2023 – 2025",
    judul: "Desain Grafis & Koordinasi Program Literasi",
    subjudul: "Juara I Lomba Desain Grafis (17 Sep 2023) & UKPK UIN KHAS Jember",
    lingkup: "Prestasi Juara I Lomba Desain Grafis (No. 014/LOMBADESAINGRAFIS/HMPS-MPI/UIN-KHAS-J/12-001/09/2023) serta koordinasi divisi media dan kepenulisan organisasi.",
    proses: [
      "Menghasilkan karya komunikasi visual hingga meraih Juara I Lomba Desain Grafis.",
      "Mengoordinasikan kegiatan kepenulisan artikel ilmiah dan pengembangan anggota di UKPK.",
      "Berkontribusi dalam program literasi dan memandu acara sebagai moderator."
    ],
    hasil: "Menjadi nilai tambah dalam penyusunan dokumen, materi presentasi, dan komunikasi publik yang rapi secara visual."
  }
};

/* ============================================================
   INISIALISASI DOM
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  initAssetsAndLinks();
  initNavbar();
  initScrollReveal();
  initExperienceFilter();
  initAwardsFilter();
  initProjectModal();
  initCertLightbox();
  initCopyButtons();
  initContactForm();
  initBackToTop();
});

/* ============================================================
   1. SINKRONISASI ASET, LINK & BARIS KONTAK OPSIONAL
   ============================================================ */
function initAssetsAndLinks() {
  const photoEl = document.getElementById("profilePhoto");
  if (photoEl && KONFIGURASI_PORTOFOLIO.fotoProfil) {
    photoEl.src = KONFIGURASI_PORTOFOLIO.fotoProfil;
  }

  const linkedinRow = document.querySelector('[data-contact-row="linkedin"]');
  if (linkedinRow) {
    linkedinRow.hidden = !KONFIGURASI_PORTOFOLIO.linkedin || KONFIGURASI_PORTOFOLIO.linkedin.trim() === "";
  }

  document.querySelectorAll("[data-config-link]").forEach((el) => {
    const key = el.dataset.configLink;
    const url = (KONFIGURASI_PORTOFOLIO[key] || "").trim();

    if (url !== "") {
      el.setAttribute("href", url);
      if (key === "cvPdf") {
        el.setAttribute("download", "CV-Hilda-Yulianti.pdf");
      }
      if (key === "linkedin") {
        el.textContent = url.replace(/^https?:\/\/(www\.)?/, "");
      }
    } else {
      el.setAttribute("href", "#");
      el.removeAttribute("target");
      el.addEventListener("click", (e) => {
        e.preventDefault();
        showToast("Tautan belum tersedia.");
      });
    }
  });
}

/* ============================================================
   2. NAVIGASI STICKY, MOBILE MENU & ACTIVE LINK SPY
   ============================================================ */
function initNavbar() {
  const header = document.getElementById("siteHeader");
  const toggle = document.getElementById("navToggle");
  const menu = document.getElementById("navMenu");
  const links = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    if (header) header.classList.toggle("scrolled", window.scrollY > 20);
  }, { passive: true });

  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      const isOpen = menu.classList.toggle("open");
      toggle.classList.toggle("open", isOpen);
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    links.forEach((link) => {
      link.addEventListener("click", () => {
        menu.classList.remove("open");
        toggle.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("click", (e) => {
      if (!menu.contains(e.target) && !toggle.contains(e.target) && menu.classList.contains("open")) {
        menu.classList.remove("open");
        toggle.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Penanda menu aktif berbasis halaman (multi-halaman)
  const currentPage =
    document.body.dataset.page ||
    window.location.pathname.split("/").pop() ||
    "index.html";

  links.forEach((link) => {
    const href = link.getAttribute("href");
    const isActive = href === currentPage || (currentPage === "" && href === "index.html");
    link.classList.toggle("active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

/* ============================================================
   3. SCROLL REVEAL HALUS
   ============================================================ */
function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("visible"));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );
  elements.forEach((el) => revealObserver.observe(el));
}

/* ============================================================
   4. FILTER PENGALAMAN
   ============================================================ */
function initExperienceFilter() {
  const buttons = document.querySelectorAll("[data-exp-filter]");
  const items = document.querySelectorAll("#experienceTimeline .timeline-item");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.expFilter;

      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });

      items.forEach((item) => {
        const match = filter === "semua" || item.dataset.category === filter;
        item.classList.toggle("hidden", !match);
        if (match) item.classList.add("visible");
      });
    });
  });
}

/* ============================================================
   5. FILTER SERTIFIKAT & PRESTASI
   ============================================================ */
function initAwardsFilter() {
  const buttons = document.querySelectorAll("[data-award-filter]");
  const cards = document.querySelectorAll("#awardsGrid .award-card");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.awardFilter;

      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });

      cards.forEach((card) => {
        const match = filter === "semua" || card.dataset.awardCat === filter;
        card.classList.toggle("hidden", !match);
        if (match) card.classList.add("visible");
      });
    });
  });
}

/* ============================================================
   6. MODAL DETAIL PROYEK
   ============================================================ */
function initProjectModal() {
  const overlay = document.getElementById("projectModal");
  const closeBtn = document.getElementById("modalClose");
  if (!overlay || !closeBtn) return;

  const modalCat = document.getElementById("modalCategory");
  const modalYear = document.getElementById("modalYear");
  const modalTitle = document.getElementById("modalTitle");
  const modalSubtitle = document.getElementById("modalSubtitle");
  const modalScope = document.getElementById("modalScope");
  const modalProcess = document.getElementById("modalProcess");
  const modalOutcome = document.getElementById("modalOutcome");
  const modalFooter = document.getElementById("modalFooter");

  let lastFocused = null;

  function openModal(id) {
    const data = DETAIL_PROYEK[id];
    if (!data) return;

    lastFocused = document.activeElement;
    modalCat.textContent = data.kategori;
    modalYear.textContent = data.tahun;
    modalTitle.textContent = data.judul;
    modalSubtitle.textContent = data.subjudul;
    modalScope.textContent = data.lingkup;
    modalOutcome.textContent = data.hasil;

    modalProcess.innerHTML = "";
    data.proses.forEach((step) => {
      const li = document.createElement("li");
      li.textContent = step;
      modalProcess.appendChild(li);
    });

    modalFooter.innerHTML = "";
    if (data.linkKey && KONFIGURASI_PORTOFOLIO[data.linkKey]) {
      const primary = document.createElement("a");
      primary.className = "btn btn-primary";
      primary.href = KONFIGURASI_PORTOFOLIO[data.linkKey];
      primary.target = "_blank";
      primary.rel = "noopener noreferrer";
      primary.textContent = data.linkLabel || "Buka Tautan";
      modalFooter.appendChild(primary);
    }

    if (data.secondaryLinkKey && KONFIGURASI_PORTOFOLIO[data.secondaryLinkKey]) {
      const secondary = document.createElement("a");
      secondary.className = "btn btn-outline";
      secondary.href = KONFIGURASI_PORTOFOLIO[data.secondaryLinkKey];
      secondary.target = "_blank";
      secondary.rel = "noopener noreferrer";
      secondary.textContent = data.secondaryLinkLabel || "Lihat PDF";
      modalFooter.appendChild(secondary);
    }

    const doneBtn = document.createElement("button");
    doneBtn.type = "button";
    doneBtn.className = "btn btn-outline";
    doneBtn.textContent = "Tutup";
    doneBtn.addEventListener("click", closeModal);
    modalFooter.appendChild(doneBtn);

    overlay.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function closeModal() {
    overlay.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  document.querySelectorAll(".project-detail-btn").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.projectId));
  });

  closeBtn.addEventListener("click", closeModal);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !overlay.hidden) closeModal();
  });
}

/* ============================================================
   7. LIGHTBOX PRATINJAU SERTIFIKAT PENUH
   ============================================================ */
function initCertLightbox() {
  const overlay = document.getElementById("certLightbox");
  const closeBtn = document.getElementById("certLightboxClose");
  const imgEl = document.getElementById("certLightboxImg");
  const titleEl = document.getElementById("certLightboxTitle");
  const metaEl = document.getElementById("certLightboxMeta");
  if (!overlay || !closeBtn || !imgEl) return;

  let lastFocused = null;

  function openLightbox(btn) {
    const src = btn.dataset.certSrc;
    if (!src) return;
    lastFocused = btn;
    imgEl.src = src;
    imgEl.alt = btn.dataset.certTitle || "Pratinjau sertifikat";
    if (titleEl) titleEl.textContent = btn.dataset.certTitle || "";
    if (metaEl) metaEl.textContent = btn.dataset.certMeta || "";
    overlay.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function closeLightbox() {
    overlay.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  document.querySelectorAll(".cert-preview-btn").forEach((btn) => {
    btn.addEventListener("click", () => openLightbox(btn));
  });

  closeBtn.addEventListener("click", closeLightbox);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !overlay.hidden) closeLightbox();
  });
}

/* ============================================================
   8. TOMBOL SALIN KONTAK
   ============================================================ */
function initCopyButtons() {
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.dataset.copy || "";
      try {
        await navigator.clipboard.writeText(text);
        showToast(`Disalin: ${text}`);
      } catch {
        const temp = document.createElement("textarea");
        temp.value = text;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        temp.remove();
        showToast(`Disalin: ${text}`);
      }
    });
  });
}

/* ============================================================
   9. VALIDASI & PENGIRIMAN FORMULIR KONTAK
   ============================================================ */
function initContactForm() {
  const form = document.getElementById("contactForm");
  const statusEl = document.getElementById("formStatus");
  const submitBtn = document.getElementById("submitBtn");
  if (!form) return;

  const fields = {
    name: { input: document.getElementById("senderName"), err: document.getElementById("errName") },
    email: { input: document.getElementById("senderEmail"), err: document.getElementById("errEmail") },
    topic: { input: document.getElementById("senderTopic"), err: document.getElementById("errTopic") },
    message: { input: document.getElementById("senderMessage"), err: document.getElementById("errMessage") }
  };

  function clearErrors() {
    Object.values(fields).forEach((f) => { f.err.textContent = ""; });
    statusEl.className = "form-status";
    statusEl.textContent = "";
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    clearErrors();

    let valid = true;
    const nama = fields.name.input.value.trim();
    const email = fields.email.input.value.trim();
    const keperluan = fields.topic.input.value.trim();
    const pesan = fields.message.input.value.trim();

    if (nama.length < 2) {
      fields.name.err.textContent = "Mohon isi nama lengkap minimal 2 karakter.";
      valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      fields.email.err.textContent = "Mohon masukkan alamat email yang valid.";
      valid = false;
    }
    if (!keperluan) {
      fields.topic.err.textContent = "Mohon pilih keperluan Anda.";
      valid = false;
    }
    if (pesan.length < 10) {
      fields.message.err.textContent = "Mohon tuliskan pesan minimal 10 karakter.";
      valid = false;
    }
    if (!valid) return;

    const endpoint = KONFIGURASI_PORTOFOLIO.formEndpoint.trim();
    if (endpoint) {
      submitBtn.disabled = true;
      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify({ nama, email, keperluan, pesan })
        });
        if (!response.ok) throw new Error("Gagal mengirim pesan");
        statusEl.className = "form-status success";
        statusEl.textContent = "Terima kasih! Pesan Anda berhasil terkirim.";
        form.reset();
      } catch {
        statusEl.className = "form-status error";
        statusEl.textContent = "Pesan gagal terkirim. Silakan hubungi langsung melalui email atau WhatsApp.";
      } finally {
        submitBtn.disabled = false;
      }
      return;
    }

    const subject = encodeURIComponent(`[Portofolio] ${keperluan} — ${nama}`);
    const body = encodeURIComponent(`Halo Hilda,\n\nNama: ${nama}\nEmail: ${email}\nKeperluan: ${keperluan}\n\nPesan:\n${pesan}`);
    statusEl.className = "form-status success";
    statusEl.innerHTML =
      `Data formulir valid (mode pratinjau). Untuk mengirim langsung ke email sekarang, ` +
      `<a href="mailto:hildayulianti73@gmail.com?subject=${subject}&body=${body}" style="text-decoration:underline;font-weight:600;">klik di sini untuk membuka aplikasi email</a> ` +
      `atau hubungkan Formspree pada <code>formEndpoint</code> di <code>script.js</code>.`;
    form.reset();
  });
}

/* ============================================================
   10. BACK TO TOP & TOAST
   ============================================================ */
function initBackToTop() {
  const btn = document.getElementById("backToTop");
  if (!btn) return;
  window.addEventListener("scroll", () => {
    btn.classList.toggle("show", window.scrollY > 420);
  }, { passive: true });
  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3600);
}
