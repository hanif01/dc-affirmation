/**
 * =========================================================================
 * DATA UCAPAN AFIRMASI — DALE CARNEGIE
 * =========================================================================
 * 1 repository GitHub Pages ini otomatis melayani halaman personal yang
 * berbeda untuk setiap anggota lewat kode unik di URL (?to=kode-unik).
 *
 * Sebelum QR Code dibagikan, ubah `demoMode: true` menjadi `demoMode: false`
 * agar panel preview di bawah layar hilang.
 * =========================================================================
 */

window.CARD_CONFIG = {
  /**
   * Set `true` saat masih tahap drafting/testing agar muncul panel
   * pemilih demo di bagian bawah layar.
   * Ubah ke `false` sebelum QR Code dibagikan ke anggota kelompok!
   */
  demoMode: false,

  /** Informasi umum acara & pengirim */
  event: {
    brand: "Dale Carnegie Training",
    subtitle: "",
    groupName: "Kelompok Kita • Dale Carnegie",
    date: "Desember 2026",
    senderName: "Mahendra",
    senderRole: "Rekan Satu Kelompokmu",
    closing: "Salam hangat anti-kaku penuh energi baik,",
    sound: "sound.mp3",
  },

  /**
   * Daftar 6 anggota kelompok (masing-masing punya kode URL unik).
   * Contoh URL: https://<username>.github.io/<nama-repo>/?to=sukma-8k4m
   */
  members: {
    "sukma-8k4m": {
      name: "Sukma",
      nickname: "Sukma",
      initials: "S",
      photo: "assets/sukma.jpg",
      badge: "Pencair Suasana",
      headline:
        "Satu celetukan fresh darimu pas suasana mulai tegang selalu ampuh bikin ruangan kembali cair.",
      paragraphs: [
        "Hal yang paling terasa darimu selama sesi Dale Carnegie ini adalah betapa mudahnya kamu mencairkan suasana. Setiap kali kelas mulai terasa sedikit tegang, ada saja celetukan lucumu dengan candaan yang fresh dan pas timing-nya.",
        "Hal simpel seperti itu ternyata ngebantu banget—suasana belajar jadi lebih santai dan teman-teman ikut lebih nyaman buat ngobrol maupun tampil. Terima kasih ya sudah bawa energi santai itu di kelompok kita!"
      ],
      strengths: [
        "Mudah Mencairkan Suasana",
        "Candaan Fresh",
        "Timing Pas"
      ],
      closingQuote:
        "Suasana tegang paling cepat cair lewat satu celetukan yang pas.",
      closing:
        "Salam anti-tegang dari penonton setia celetukan fresh-mu,"
    },

    "mia-3p9r": {
      name: "Mia",
      nickname: "Mia",
      initials: "M",
      photo: "assets/mia.jpg",
      badge: "Tegas & Berimbang",
      headline:
        "Berani bersikap tegas sambil tetap menjaga keseimbangan antara rekan kerja dan kepentingan organisasi.",
      paragraphs: [
        "Hal hebat darimu adalah sikap tegasmu. Sebagai HR, peran itu jelas nggak ringan karena kamu harus terus menyeimbangkan antara menjaga hubungan baik dengan rekan kerja sekaligus memastikan kepentingan organisasi tetap berjalan.",
        "Ketegasan yang dibarengi objektivitas seperti itu bikin keputusan jadi lebih jelas dan adil untuk semua pihak. Salut sama caramu berdiri di tengah dengan kepala dingin!"
      ],
      strengths: [
        "Tegas",
        "Objektif & Adil",
        "Menjaga Keseimbangan"
      ],
      closingQuote:
        "Ketegasan yang berimbang menjaga kepercayaan rekan kerja sekaligus arah organisasi.",
      closing:
        "Salam tertib dari karyawan yang berusaha hadir tepat waktu sebelum dipanggil HR,"
    },

    "audrey-7x2n": {
      name: "Audrey",
      nickname: "Audrey",
      initials: "A",
      photo: "assets/audrey.jpg",
      badge: "People Management",
      headline:
        "Mengatur jadwal live untuk tim yang tidak sedikit butuh ketelitian dan koordinasi yang matang.",
      paragraphs: [
        "Hal hebat darimu adalah kemampuan people management-mu. Kelihatan nyata dari caramu mengelola jadwal live tim dengan jumlah orang yang nggak sedikit—semua tetap bisa terkoordinasi dengan rapi.",
        "Menyelaraskan jadwal banyak orang dengan kebutuhan yang beda-beda itu butuh kesabaran dan komunikasi yang jernih. Kamu bisa pegang peran itu dengan baik, keren banget!"
      ],
      strengths: [
        "People Management",
        "Koordinasi Tim",
        "Komunikasi Rapi"
      ],
      closingQuote:
        "Mengatur banyak orang supaya berjalan searah adalah seni koordinasi yang tidak sederhana.",
      closing:
        "Salam kompak dari orang yang atur jadwal tidur sendiri saja masih sering meleset,"
    },

    "jojo-5v6w": {
      name: "Jojo",
      nickname: "Jojo",
      initials: "J",
      photo: "assets/jojo.jpg",
      badge: "Pekerja Keras",
      headline:
        "Komitmenmu terlihat nyata—bahkan saat harus lembur berminggu-minggu tanpa hari libur.",
      paragraphs: [
        "Hal yang paling menonjol darimu adalah etos kerjamu sebagai pekerja keras. Buktinya jelas: kamu tetap berkomitmen menjalani lembur berminggu-minggu tanpa hari libur demi menyelesaikan tanggung jawabmu.",
        "Dedikasi dan daya tahan seperti itu nggak gampang dijaga. Salut sama totalitasmu, Jo—tapi jangan lupa tetap selipkan waktu istirahat juga ya biar tenaganya awet terus!"
      ],
      strengths: [
        "Pekerja Keras",
        "Dedikasi Tinggi",
        "Tanggung Jawab"
      ],
      closingQuote:
        "Totalitas paling jujur terlihat saat tetap berdiri menyelesaikan tugas di hari-hari terberat.",
      closing:
        "Salam hormat dari sesama pejuang deadline (tolong sesekali libur ya, Jo!),"
    },

    "sinta-9t3q": {
      name: "Sinta",
      nickname: "Sinta",
      initials: "S",
      photo: "assets/sinta.jpg?v=2",
      badge: "Fokus Satu Tujuan",
      headline:
        "Menuntaskan kuliah di tengah padatnya pekerjaan membuktikan seberapa kuat fokusmu pada tujuan.",
      paragraphs: [
        "Hal hebat darimu adalah kemampuanmu untuk tetap fokus pada satu tujuan. Terbukti banget dari perjalananmu menyelesaikan kuliah sampai tuntas, padahal di saat yang sama jadwal pekerjaan juga lagi padat-padatnya.",
        "Membagi tenaga dan pikiran antara kerja dan kuliah itu jelas bukan hal mudah, tapi kamu tetap jalan terus sampai selesai. Konsistensimu ini patut banget diacungi jempol!"
      ],
      strengths: [
        "Fokus Satu Tujuan",
        "Konsisten",
        "Tangguh Bagi Waktu"
      ],
      closingQuote:
        "Jadwal padat boleh datang, tapi tujuan yang jelas tetap bisa sampai garis finis.",
      closing:
        "Salam salut dari rekan yang lihat tugas numpuk sedikit saja sudah pengen rebahan,"
    },

    "reza-4d8j": {
      name: "Reza",
      nickname: "Bu Reza",
      initials: "R",
      photo: "assets/reza.jpg",
      badge: "Tenang di Bawah Tekanan",
      headline:
        "Diminta maju mendadak di depan kelas pun, kamu tetap bisa tampil dengan tenang dan terkendali.",
      paragraphs: [
        "Hal hebat yang paling kelihatan darimu di kelas adalah ketenanganmu saat berada di bawah tekanan. Kelihatan jelas waktu kamu diminta jadi contoh dadakan di depan kelas—bukannya panik, kamu malah tetap santai dan bisa langsung mengalir.",
        "Nggak semua orang bisa langsung siap di momen serba mendadak seperti itu. Ketenanganmu itu bikin situasi yang harusnya bikin deg-degan jadi terasa jauh lebih terkendali. Keren banget!"
      ],
      strengths: [
        "Tenang di Bawah Tekanan",
        "Sigap Saat Dadakan",
        "Pembawaan Kalem"
      ],
      closingQuote:
        "Ketenangan adalah cara paling elegan menghadapi momen yang datang tanpa aba-aba.",
      closing:
        "Salam santai dari tim yang kalau ditunjuk dadakan langsung pura-pura cari pulpen,"
    }
  }
};
