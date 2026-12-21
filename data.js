/**
 * =========================================================================
 * DATA UCAPAN AFIRMASI — DALE CARNEGIE
 * =========================================================================
 * 1 repository GitHub Pages ini otomatis melayani halaman personal yang
 * berbeda untuk setiap anggota lewat kode unik di URL (?to=kode-unik).
 *
 * Nanti kamu tinggal ganti teks Lorem Ipsum di bawah dengan ucapan aslimu.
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
  demoMode: true,

  /** Informasi umum acara & pengirim */
  event: {
    brand: "Dale Carnegie Training",
    subtitle: "Personal Affirmation Note",
    groupName: "Kelompok Kita • Dale Carnegie",
    date: "Desember 2026",
    senderName: "Mahendra",
    senderRole: "Rekan Satu Kelompokmu",
    closing: "Salam hangat anti-kaku penuh energi baik,",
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
      photo: "", // Opsional: isi "assets/sukma.jpg" jika ingin pakai foto
      badge: "Sang Pencair Suasana",
      headline:
        "Begitu suasana sedikit mulai tegang, satu celetukan fresh darimu langsung bikin satu ruangan kembali cair dan hangat.",
      paragraphs: [
        "Selama sesi pelatihan Dale Carnegie ini, hal hebat yang paling terasa darimu adalah betapa mudahnya kamu mencairkan suasana. Setiap kali situasi mulai sedikit tegang atau terlalu serius, selalu ada saja celetukan lucumu dengan candaan yang fresh—datang di momen yang pas dan nggak pernah terasa dipaksakan.",
        "Mungkin terlihat sederhana, tapi dampak kemampuanmu itu besar banget buat kami semua. Candaan segarmu bikin suasana belajar langsung lebih santai, pikiran lebih terbuka, dan teman-teman pun merasa lebih nyaman untuk berani berbicara dan berekspresi.",
        "Terima kasih ya, Sukma, sudah membawa keceriaan dan kehangatan di setiap pertemuan kita. Terus pertahankan bakat alamimu yang seru dan menyenangkan ini—di lingkungan mana pun kamu berada nanti, kehadiranmu pasti selalu jadi penyegar yang bikin semua orang betah!"
      ],
      strengths: [
        "Mudah Mencairkan Suasana",
        "Candaan Selalu Fresh",
        "Spontan & Hangat"
      ],
      closingQuote:
        "Satu celetukan lucu yang fresh di momen yang pas adalah cara paling elegan untuk mencairkan suasana yang tegang.",
      closing:
        "Salam anti-tegang dari penonton setia celetukan fresh-mu,"
    },

    "mia-3p9r": {
      name: "Mia",
      nickname: "Mia",
      initials: "M",
      photo: "", // Opsional: isi "assets/mia.jpg"
      badge: "Lorem Trait Mia",
      headline:
        "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo.",
      paragraphs: [
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam. Sed nisi. Nulla quis sem at nibh elementum imperdiet.",
        "Duis sagittis ipsum. Praesent mauris. Fusce nec tellus sed augue semper porta. Mauris massa. Vestibulum lacinia arcu eget nulla.",
        "Curabitur sodales ligula in libero. Sed dignissim lacinia nunc. Teruslah bertumbuh dan membawa dampak positif di mana pun kamu berada!"
      ],
      strengths: [
        "Warm Empathy",
        "Thoughtful Leader",
        "Steady Presence"
      ],
      closingQuote:
        "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip."
    },

    "audrey-7x2n": {
      name: "Audrey",
      nickname: "Audrey",
      initials: "A",
      photo: "", // Opsional: isi "assets/audrey.jpg"
      badge: "Lorem Trait Audrey",
      headline:
        "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla.",
      paragraphs: [
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam nec ante. Sed lacinia, urna non tincidunt mattis, tortor neque adipiscing diam, a cursus ipsum ante quis turpis.",
        "Nulla facilisi. Ut fringilla. Suspendisse potenti. Nunc feugiat mi a tellus consequat imperdiet. Vestibulum sapien. Proin quam.",
        "Sed lectus. Integer euismod lacus luctus magna. Semoga semangat dan langkahmu ke depan selalu penuh keberanian!"
      ],
      strengths: [
        "Creative Spark",
        "Team Motivator",
        "Genuine Kindness"
      ],
      closingQuote:
        "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt."
    },

    "jojo-5v6w": {
      name: "Jojo",
      nickname: "Jojo",
      initials: "J",
      photo: "", // Opsional: isi "assets/jojo.jpg"
      badge: "Lorem Trait Jojo",
      headline:
        "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.",
      paragraphs: [
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.",
        "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.",
        "Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet. Terima kasih atas semua energi baik yang kamu bagikan ke kelompok kita!"
      ],
      strengths: [
        "Great Communicator",
        "Problem Solver",
        "Uplifting Spirit"
      ],
      closingQuote:
        "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit."
    },

    "sinta-9t3q": {
      name: "Sinta",
      nickname: "Sinta",
      initials: "S",
      photo: "", // Opsional: isi "assets/sinta.jpg"
      badge: "Lorem Trait Sinta",
      headline:
        "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum.",
      paragraphs: [
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti.",
        "Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat.",
        "Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet. Terus bersinar dengan ketulusan dan ketenanganmu!"
      ],
      strengths: [
        "Sincere Care",
        "Calm Confidence",
        "Inspiring Focus"
      ],
      closingQuote:
        "Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit."
    },

    "reza-4d8j": {
      name: "Reza",
      nickname: "Reza",
      initials: "R",
      photo: "", // Opsional: isi "assets/reza.jpg"
      badge: "Lorem Trait Reza",
      headline:
        "Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur.",
      paragraphs: [
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum.",
        "Ut aut reiciendis voluptatibus maiores alias consequatur aut perferendis doloribus asperiores repellat. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        "Mauris blandit aliquet elit, eget tincidunt nibh pulvinar a. Semoga semua target dan impian besar yang kamu bangun segera tercapai!"
      ],
      strengths: [
        "Bold Initiative",
        "Supportive Teammate",
        "Growth Mindset"
      ],
      closingQuote:
        "Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil."
    }
  }
};
