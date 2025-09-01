document.addEventListener("DOMContentLoaded", function () {
  // --- Fungsionalitas Umum ---
  const hamburger = document.getElementById("hamburger-menu");
  const mobileMenu = document.getElementById("mobile-menu");
  const accordions = document.querySelectorAll(".unicef-accordion");

  if (hamburger && mobileMenu) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("is-active");
      mobileMenu.classList.toggle("is-active");
    });
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        hamburger.classList.remove("is-active");
        mobileMenu.classList.remove("is-active");
      });
    });
  }

  // --- Akordion di Halaman Kluster Hak Anak ---
  accordions.forEach((accordion) => {
    const button = accordion.querySelector(".unicef-accordion-button");
    if (button) {
      button.addEventListener("click", () => {
        const isActive = accordion.classList.contains("active");
        document
          .querySelectorAll(".unicef-accordion.active")
          .forEach((item) => {
            if (item !== accordion) {
              item.classList.remove("active");
              item
                .querySelector(".unicef-accordion-button")
                .setAttribute("aria-expanded", "false");
            }
          });

        if (isActive) {
          accordion.classList.remove("active");
          button.setAttribute("aria-expanded", "false");
        } else {
          accordion.classList.add("active");
          button.setAttribute("aria-expanded", "true");
        }
      });
    }
  });

  window.toggleAllAccordions = function () {
    const accordions = document.querySelectorAll(".unicef-accordion");
    const allAreOpen = Array.from(accordions).every((accordion) =>
      accordion.classList.contains("active")
    );

    accordions.forEach((accordion) => {
      const button = accordion.querySelector(".unicef-accordion-button");
      if (allAreOpen) {
        accordion.classList.remove("active");
        button.setAttribute("aria-expanded", "false");
      } else {
        accordion.classList.add("active");
        button.setAttribute("aria-expanded", "true");
      }
    });
  };

  // --- Data RPTRA yang sudah dikonversi dari PHP ke JavaScript ---
  const rptraData = [
    {
      name: "RPTRA Tanjung Elang",
      address:
        "7J36+5R5, Pulau Pramuka, Pulau Panggang, Kepulauan Seribu Utara, Kab. Administrasi Kepulauan Seribu, Daerah Khusus Ibukota Jakarta 14530",
      fasilitas: "Taman bermain, ruang serbaguna, perpustakaan, ruang laktasi.",
      jam: "Data tidak tersedia",
      kontak: "Data tidak tersedia",
      image: "assets/images/tanjung-elang.png",
    },
    {
      name: "RPTRA Amiterdam",
      address:
        "2PC5+44Q, Unnamed Road, Pulau Untung Jawa, Kec. Kepulauan Seribu Sel., Kab. Administrasi Kepulauan Seribu, Daerah Khusus Ibukota Jakarta 14510",
      fasilitas: "Lapangan olahraga, area hijau, gazebo, tempat sampah.",
      jam: "Data tidak tersedia",
      kontak: "Data tidak tersedia",
      image: "assets/images/amiterdam.png",
    },
    {
      name: "RPTRA Kenanga",
      address:
        "Jl. Obira No.26 2, RT.2/RW.5, Cideng, Kecamatan Gambir, Kota Jakarta Pusat, Daerah Khusus Ibukota Jakarta 10150",
      fasilitas: "Ruang bermain, area parkir, kantin.",
      jam: "Buka - Tutup pukul 22.00",
      kontak: "Data tidak tersedia",
      image: "assets/images/kenanga.png",
    },
    {
      name: "RPTRA Pintu Air",
      address:
        "Jl. Krekot II, RT.7/RW.2, Ps. Baru, Kecamatan Sawah Besar, Kota Jakarta Pusat, Daerah Khusus Ibukota Jakarta 10120",
      fasilitas: "Taman bermain, area serbaguna.",
      jam: "Buka - Tutup pukul 19.00",
      kontak: "Data tidak tersedia",
      image: "assets/images/pintu-air.png",
    },
    {
      name: "RPTRA Bandar Kemayoran",
      address:
        "Jl. Kemayoran Timur No.8 No 18, RT.12/RW.7, Kemayoran, Kec. Kemayoran, Kota Jakarta Pusat, Daerah Khusus Ibukota Jakarta 10620",
      fasilitas: "Lapangan olahraga, area hijau.",
      jam: "Buka - Tutup pukul 21.00",
      kontak: "0878-8911-1804",
      image: "assets/images/bandar-kemayoran.png",
    },
    {
      name: "RPTRA Planet Senen",
      address:
        "Ps. Senen Dlm VIII No.6, RT.6/RW.4, Senen, Kec. Senen, Kota Jakarta Pusat, Daerah Khusus Ibukota Jakarta 10410",
      fasilitas: "Ruang bermain, perpustakaan.",
      jam: "Buka - Tutup pukul 17.00",
      kontak: "Data tidak tersedia",
      image: "assets/images/planet-senen.png",
    },
    {
      name: "RPTRA Kampung Benda",
      address:
        "Jl. Cempaka Putih Tengah XV, RT.2/RW.8, Cemp. Putih Tim., Kec. Cemp. Putih, Kota Jakarta Pusat, Daerah Khusus Ibukota Jakarta 10510",
      fasilitas: "Taman, balai pertemuan.",
      jam: "Buka - Tutup pukul 18.00",
      kontak: "0812-8685-9618",
      image: "assets/images/kampung-benda.png",
    },
    {
      name: "RPTRA Penjaringan Indah",
      address:
        "Raya Jl. Bandengan Utara No.80 9, RT.9/RW.16, Penjaringan, Kecamatan Penjaringan, Jakarta Utara, Daerah Khusus Ibukota Jakarta 14440",
      fasilitas: "Taman, lapangan.",
      jam: "Buka - Tutup pukul 19.00",
      kontak: "0812-8242-9620",
      image: "assets/images/penjaringan-indah.png",
    },
    {
      name: "RPTRA Sunter Jaya Berseri",
      address:
        "Jl. Bentengan VI No.1, RT.7/RW.5, Sunter Jaya, Kec. Tj. Priok, Jakarta Utara, Daerah Khusus Ibukota Jakarta 14360",
      fasilitas: "Area bermain anak.",
      jam: "Buka - Tutup pukul 17.30",
      kontak: "0822-2793-9898",
      image: "assets/images/sunter-jaya-berseri.png",
    },
    {
      name: "RPTRA Sindang Raya",
      address:
        "Jl. Sindang No.30, RT.8/RW.9, Koja, Kec. Koja, Jakarta Utara, Daerah Khusus Ibukota Jakarta 14220",
      fasilitas: "Taman.",
      jam: "Buka - Tutup pukul 18.00",
      kontak: "0813-2225-5505",
      image: "assets/images/sindang-raya.png",
    },
    {
      name: "RPTRA Cilincing Berseri",
      address:
        "Jl. Sungai Landak No.36, RT.8/RW.8, Cilincing, Kec. Cilincing, Jakarta Utara, Daerah Khusus Ibukota Jakarta 14120",
      fasilitas: "Pusat kegiatan masyarakat, posyandu, toilet bersih.",
      jam: "Data tidak tersedia",
      kontak: "Data tidak tersedia",
      image: "assets/images/cilincing-berseri.png",
    },
    {
      name: "RPTRA Budi Mulia",
      address:
        "11, RT.11/RW.11, Pademangan Bar., Kec. Pademangan, Jakarta Utara, Daerah Khusus Ibukota Jakarta 14420",
      fasilitas: "Taman.",
      jam: "Buka - Tutup pukul 22.00",
      kontak: "Data tidak tersedia",
      image: "assets/images/budi-mulia.png",
    },
    {
      name: "RPTRA Utama",
      address:
        "Jl. Utama Raya No.47 9, RT.9/RW.4, Cengkareng Bar., Kecamatan Cengkareng, Kota Jakarta Barat, Daerah Khusus Ibukota Jakarta 11730",
      fasilitas: "Taman bermain.",
      jam: "Buka - Tutup pukul 22.00",
      kontak: "0838-7071-2787",
      image: "assets/images/utama.png",
    },
    {
      name: "RPTRA Rambutan",
      address:
        "Jl. Tj. Duren Bar. 2 No.17, RT.6/RW.4, Tj. Duren Utara, Kec. Grogol petamburan, Kota Jakarta Barat, Daerah Khusus Ibukota Jakarta 11470",
      fasilitas: "Area hijau.",
      jam: "Buka - Tutup pukul 18.00",
      kontak: "Data tidak tersedia",
      image: "assets/images/rambutan.png",
    },
    {
      name: "RPTRA Matahari",
      address:
        "RRW9+4X6, Jl. Kebon Jeruk XIII, RT.10/RW.3, Taman Sari, Kec. Taman Sari, Kota Jakarta Barat, Daerah Khusus Ibukota Jakarta 11150",
      fasilitas: "Perpustakaan, taman.",
      jam: "Buka - Tutup pukul 19.30",
      kontak: "0896-0433-7701",
      image: "assets/images/matahari.png",
    },
    {
      name: "RPTRA Kalijodo",
      address:
        "Jl. Pangeran Tubagus Angke No.19, RT.4/RW.5, Angke, Kec. Tambora, Kota Jakarta Barat, Daerah Khusus Ibukota Jakarta 11330",
      fasilitas: "Skatepark, lapangan futsal, jogging track.",
      jam: "Data tidak tersedia",
      kontak: "Data tidak tersedia",
      image: "assets/images/kalijodo.png",
    },
    {
      name: "RPTRA Jeruk Manis",
      address:
        "Blok A, 8, Jl. Perumahan Kb. Jeruk Baru No.29 Blok A3, RT.5/RW.8, Kb. Jeruk, Kec. Kb. Jeruk, Kota Jakarta Barat, Daerah Khusus Ibukota Jakarta 11530",
      fasilitas: "Taman, area bermain.",
      jam: "Buka - Tutup pukul 17.00",
      kontak: "Data tidak tersedia",
      image: "assets/images/jeruk-manis.png",
    },
    {
      name: "RPTRA Teratai",
      address:
        "Jl. Tebet Timur Raya No.010, RT.10/RW.10, Tebet Tim., Kec. Tebet, Kota Jakarta Selatan, Daerah Khusus Ibukota Jakarta 12820",
      fasilitas: "Taman bermain, lapangan futsal.",
      jam: "Buka - Tutup pukul 21.00",
      kontak: "Data tidak tersedia",
      image: "assets/images/teratai.png",
    },
    {
      name: "RPTRA Saharjo",
      address:
        "Jl. Makmur Raya No.6, RT.1/RW.8, Menteng Atas, Kecamatan Setiabudi, Kota Jakarta Selatan, Daerah Khusus Ibukota Jakarta 12960",
      fasilitas: "Ruang edukasi, area refleksi, taman gantung.",
      jam: "Data tidak tersedia",
      kontak: "0838-0816-5752",
      image: "assets/images/saharjo-mentas.png",
    },
    {
      name: "RPTRA Ramah Lingkungan",
      address:
        "Jl. Kapten Tendean Gg. Jati No.11, RT.11/RW.1, Mampang Prpt., Kec. Mampang Prpt., Kota Jakarta Selatan, Daerah Khusus Ibukota Jakarta 12790",
      fasilitas: "Taman, perpustakaan.",
      jam: "Buka - Tutup pukul 22.00",
      kontak: "0838-1283-9611",
      image: "assets/images/ramah-lingkungan.png",
    },
    {
      name: "RPTRA Belimbing",
      address:
        "Jl. Masjid Al-Falah No.5 5, RT.6/RW.2, Ps. Minggu, Kota Jakarta Selatan, Daerah Khusus Ibukota Jakarta 12520",
      fasilitas: "Area bermain.",
      jam: "Buka - Tutup pukul 15.15",
      kontak: "Data tidak tersedia",
      image: "assets/images/belimbing.png",
    },
    {
      name: "RPTRA Dwi Chandra Loka",
      address:
        "4, RT.4/RW.9, North Kebayoran Lama, Kebayoran Lama, Kota Jakarta Selatan, Jakarta 12240",
      fasilitas: "Lapangan olahraga.",
      jam: "Buka - Tutup pukul 17.00",
      kontak: "Data tidak tersedia",
      image: "assets/images/dwi-chandra-loka.png",
    },
    {
      name: "RPTRA Utakara Beriman",
      address:
        "Jalan Jeruk 3, No. 23, Utan Kayu Utara, Matraman, RT.14/RW.6, RT.14/RW.6, Utan Kayu Utara, Kec. Matraman, Kota Jakarta Timur, Daerah Khusus Ibukota Jakarta 13120",
      fasilitas: "Area bermain, ruang serbaguna.",
      jam: "Buka - Tutup pukul 17.30",
      kontak: "Data tidak tersedia",
      image: "assets/images/utakara-beriman.png",
    },
    {
      name: "RPTRA Kayumas",
      address:
        "6, Jl. Kayu Mas Utara 1 No.279, RT.6/RW.9, Pulo Gadung, Kota Jakarta Timur, Jakarta 13260",
      fasilitas: "Taman.",
      jam: "Data tidak tersedia",
      kontak: "Data tidak tersedia",
      image: "assets/images/kayu-mas.png",
    },
    {
      name: "RPTRA Permata Intan",
      address:
        "No.8, kel.bidara cina, Jl. Berlian, RT.8/RW.11, Bidara Cina, Kecamatan Jatinegara, Kota Jakarta Timur, Daerah Khusus Ibukota Jakarta 13330",
      fasilitas: "Area bermain anak.",
      jam: "Buka - Tutup pukul 17.00",
      kontak: "Data tidak tersedia",
      image: "assets/images/permata-intan.png",
    },
    {
      name: "RPTRA Mustika",
      address:
        "Jl. Kerja Bakti No.23, RT.2/RW.10, Kramat Jati, Kec. Kramat Jati, Kota Jakarta Timur, Daerah Khusus Ibukota Jakarta 13510",
      fasilitas: "Taman, lapangan.",
      jam: "Data tidak tersedia",
      kontak: "(021) 8097991",
      image: "assets/images/mustika.png",
    },
    {
      name: "RPTRA Gedong Trikora",
      address:
        "Gang.Hj.Nipah No.3, RT.4/RW.9, Gedong, Kec. Ps. Rebo, Kota Jakarta Timur, Daerah Khusus Ibukota Jakarta 13760",
      fasilitas: "Area bermain.",
      jam: "Buka - Tutup pukul 17.00",
      kontak: "Data tidak tersedia",
      image: "assets/images/gedung-trikora.png",
    },
  ];

  // --- Elemen DOM ---
  const rptraList = document.getElementById("rptraList");
  const searchInput = document.getElementById("searchRptra");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const rptraModal = document.getElementById("rptraModal");
  const modalClose = rptraModal?.querySelector(".modal-close");

  // --- Fungsi Utama untuk Render RPTRA ---
  const renderRptras = (filter = "semua", query = "") => {
    if (!rptraList) return;
    rptraList.innerHTML = "";
    const lowerCaseQuery = query.toLowerCase().trim();

    const filteredData = rptraData.filter((rptra) => {
      const filterMap = {
        jakpus: "Jakarta Pusat",
        jakut: "Jakarta Utara",
        jakbar: "Jakarta Barat",
        jaksel: "Jakarta Selatan",
        jaktim: "Jakarta Timur",
        "kepulauan-seribu": "Kepulauan Seribu",
      };

      const matchesFilter =
        filter === "semua" ||
        rptra.address.toLowerCase().includes(filterMap[filter].toLowerCase());

      const matchesSearch = Object.values(rptra).some(
        (val) =>
          typeof val === "string" && val.toLowerCase().includes(lowerCaseQuery)
      );
      return matchesFilter && matchesSearch;
    });

    if (filteredData.length === 0) {
      rptraList.innerHTML =
        "<p style='text-align:center;grid-column:1/-1;'>Tidak ada RPTRA yang ditemukan.</p>";
    } else {
      filteredData.forEach((rptra) => {
        const card = document.createElement("a");
        card.classList.add("rptra-card");
        card.href = "#";
        card.setAttribute("data-aos", "fade-up");
        card.setAttribute("data-aos-duration", "1000");
        card.innerHTML = `
                    <img src="${rptra.image}" alt="RPTRA ${rptra.name}" class="rptra-image">
                    <div class="rptra-info">
                        <h3>${rptra.name}</h3>
                        <p>${rptra.address}</p>
                    </div>
                `;
        card.addEventListener("click", (e) => {
          e.preventDefault();
          showRptraModal(rptra);
        });
        rptraList.appendChild(card);
      });
    }
  };

  // --- Fungsi untuk menampilkan modal RPTRA ---
  const showRptraModal = (rptra) => {
    if (rptraModal) {
      rptraModal.querySelector("#modalRptraName").textContent = rptra.name;
      rptraModal.querySelector("#modalRptraAddress").textContent =
        rptra.address;
      rptraModal.querySelector("#modalRptraFacilities").textContent =
        rptra.fasilitas;
      rptraModal.querySelector("#modalRptraOperationalHours").textContent =
        rptra.jam;
      rptraModal.querySelector("#modalRptraContact").textContent = rptra.kontak;
      rptraModal.querySelector("#modalRptraImage").src = rptra.image;
      rptraModal.querySelector(
        "#modalRptraImage"
      ).alt = `Foto RPTRA ${rptra.name}`;
      rptraModal.style.display = "flex";
      document.body.style.overflow = "hidden";
    }
  };

  // --- Event Listener ---
  if (filterButtons.length > 0) {
    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        filterButtons.forEach((btn) => btn.classList.remove("active"));
        button.classList.add("active");
        renderRptras(button.dataset.filter, searchInput?.value);
      });
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      const activeFilter =
        document.querySelector(".filter-btn.active")?.dataset.filter || "semua";
      renderRptras(activeFilter, searchInput.value);
    });
  }

  if (modalClose) {
    modalClose.addEventListener("click", () => {
      rptraModal.style.display = "none";
      document.body.style.overflow = "auto";
    });
  }

  // --- Inisialisasi ---
  AOS.init();
  renderRptras();
});
