/**
 * Data model for EDTI (EdTech Direction & Insight)
 * Sourced directly from the research proposal:
 * Kelompok 4 Litbang Teknologi Pendidikan FIP UPI
 * Pembimbing: Ridha Hidayani, M.Pd. | Prodi Teknologi Pendidikan, FIP Universitas Pendidikan Indonesia
 */

export interface ProfileInfo {
  id: string;
  code: string;
  number: string;
  name: string;
  tagline: string;
  legalBasis: string;
  description: string;
  color: {
    bg: string;
    border: string;
    accent: string;
    text: string;
    pillBg: string;
  };
  competencies: {
    name: string;
    description: string;
  }[];
  concreteSkills: string[];
  careerRoles: {
    title: string;
    code: string;
    scope: string;
  }[];
  sampleProjects: string[];
  recommendedCourses: {
    code: string;
    name: string;
    category: 'Wajib Prodi' | 'Keahlian Teknologi' | 'Manajemen & Evaluasi' | 'Pengayaan / MBKM';
    relevance: string;
  }[];
  mbkmPathways: string[];
}

export const GRADUATE_PROFILES: ProfileInfo[] = [
  {
    id: "praktisi",
    code: "TP-PRAK-01",
    number: "P1",
    name: "Praktisi Teknologi Pendidikan",
    tagline: "Perancang Solusi Belajar Digital & Media Pembelajaran Interaktif",
    legalBasis: "PermenPANRB No. 3 Tahun 2021 (Jabatan Fungsional Pengembang Teknologi Pembelajaran)",
    description:
      "Berfokus pada penciptaan, penggunaan, dan pengelolaan proses serta sumber belajar berbasis teknologi. Praktisi TP merancang sistem pembelajaran, mengoperasikan authoring tools, memproduksi bahan ajar interaktif, dan mengevaluasi efektivitas media belajar.",
    color: {
      bg: "bg-[#F0F5FA]",
      border: "border-[#BFD3E6]",
      accent: "#3B719F",
      text: "text-[#285376]",
      pillBg: "bg-[#E2EDF7]",
    },
    competencies: [
      { name: "Analisis Kebutuhan Pembelajaran", description: "Mengidentifikasi masalah instruksional dan kebutuhan belajar spesifik pengguna." },
      { name: "Perancangan Teknologi Pembelajaran", description: "Merancang strategi, alur instruksional (ADDIE/Dick & Carey), dan storyboard media." },
      { name: "Pengembangan Media & Bahan Ajar", description: "Mengembangkan modul digital, video edukatif, microlearning, dan interaktif multimedia." },
      { name: "Penerapan Model Pembelajaran", description: "Mengimplementasikan blended learning, flipped classroom, dan integrasi LMS." },
      { name: "Difusi & Diseminasi", description: "Menyebarluaskan hasil inovasi teknologi pembelajaran ke lingkungan organisasi." },
      { name: "Pengendalian & Evaluasi", description: "Mengevaluasi kegunaan dan efektivitas produk teknologi pembelajaran (Kirkpatrick 1-4)." },
    ],
    concreteSkills: [
      "Penyusunan Storyboard & Desain Pembelajaran",
      "Pengembangan Media Interaktif (Articulate, Canva, Figma)",
      "Pengelolaan Platform LMS (Moodle, Canvas, Google Classroom)",
      "Instruksional Desain Berbasis Prinsip Mayer & Gagné",
      "Evaluasi & Usability Testing Media Pembelajaran",
    ],
    careerRoles: [
      { title: "Instructional Designer", code: "TP-PRAK-01A", scope: "Merancang silabus dan pengalaman belajar digital di institusi/korporasi" },
      { title: "Learning Content Developer", code: "TP-PRAK-01B", scope: "Memproduksi aset video, audio, dan modul interaktif edukasi" },
      { title: "Media Pengembang Pembelajaran (PTP)", code: "TP-PRAK-01C", scope: "Jabatan fungsional aparatur sipil/lembaga diklat pemerintah" },
      { title: "LMS & Educational Platform Administrator", code: "TP-PRAK-01D", scope: "Mengelola arsitektur dan sistem manajemen pembelajaran kampus/perusahaan" },
    ],
    sampleProjects: [
      "Pengembangan Modul Interaktif Berbasis SCORM untuk Pelatihan Guru",
      "Perancangan Gamified Microlearning Course untuk Platform Korporat",
    ],
    recommendedCourses: [
      {
        code: "TP100",
        name: "Pengantar Teknologi Pendidikan",
        category: "Wajib Prodi",
        relevance: "Fondasi kawasan TP & pemecahan masalah belajar berbasis teknologi",
      },
      {
        code: "TP102",
        name: "Media Pembelajaran",
        category: "Wajib Prodi",
        relevance: "Pemilihan, perancangan, dan pemanfaatan media ajar efektif",
      },
      {
        code: "TP106 / TP209",
        name: "Media Grafis & Media Video",
        category: "Keahlian Teknologi",
        relevance: "Produksi aset visual, grafis edukatif, dan video pembelajaran",
      },
      {
        code: "TP210",
        name: "Pembelajaran Digital Multimedia",
        category: "Keahlian Teknologi",
        relevance: "Integrasi multimedia interaktif untuk pengalaman belajar digital",
      },
      {
        code: "TP302",
        name: "E-Learning",
        category: "Keahlian Teknologi",
        relevance: "Perancangan model e-learning dan implementasi Learning Management System",
      },
      {
        code: "TP208",
        name: "Pengembangan Bahan Ajar",
        category: "Wajib Prodi",
        relevance: "Penyusunan bahan ajar cetak maupun digital terstruktur sesuai kebutuhan belajar",
      },
      {
        code: "TP107 / TP202",
        name: "Fotografi & Media Audio-Radio",
        category: "Keahlian Teknologi",
        relevance: "Produksi konten fotografi edukatif dan media pembelajaran berbasis audio/podcast",
      },
      {
        code: "TP305",
        name: "Media 3D dan Animasi",
        category: "Pengayaan / MBKM",
        relevance: "Pengembangan konten animasi dan simulasi visual tingkat lanjut",
      },
      {
        code: "MKP-TP",
        name: "Pengembangan Laboratorium TP & Belajar Jarak Jauh",
        category: "Pengayaan / MBKM",
        relevance: "Pengelolaan Learning Enrichment Center, lab media, dan sistem belajar jarak jauh",
      },
    ],
    mbkmPathways: [
      "Magang / Praktik Kerja Industri sebagai Instructional / Learning Designer",
      "Proyek Independen Pengembangan Produk Media & Kursus Digital",
    ],
  },
  {
    id: "pengajar",
    code: "TP-AJAR-02",
    number: "P2",
    name: "Calon Pengajar",
    tagline: "Pendidik Inovatif, Guru TIK & Fasilitator Pembelajaran Digital",
    legalBasis: "UU No. 14 Tahun 2005 (Guru & Dosen) & Permendiknas No. 16 Tahun 2007",
    description:
      "Mengintegrasikan 4 kompetensi utama pendidik (pedagogik, profesional, sosial, kepribadian) dengan pemanfaatan teknologi mutakhir untuk memfasilitasi pembelajaran aktif, inspiratif, dan bermakna di kelas formal maupun nonformal.",
    color: {
      bg: "bg-[#FFF9EE]",
      border: "border-[#F8DCAB]",
      accent: "#C97A14",
      text: "text-[#975605]",
      pillBg: "bg-[#FEF1D8]",
    },
    competencies: [
      { name: "Kompetensi Pedagogik", description: "Memahami karakteristik gaya belajar peserta didik dan merancang pembelajaran yang berpusat pada siswa." },
      { name: "Kompetensi Profesional", description: "Menguasai materi bidang studi TIK/Informatika serta perkembangan teknologi digital edukasi." },
      { name: "Kompetensi Sosial", description: "Berkomunikasi inklusif dan berinteraksi secara empatik dengan siswa, rekan, dan orang tua." },
      { name: "Kompetensi Kepribadian", description: "Menunjukkan etika akademik, integritas, dan keteladanan sebagai fasilitator belajar." },
    ],
    concreteSkills: [
      "Penyusunan Modul Ajar Kurikulum Merdeka & RPP",
      "Penerapan Pembelajaran Diferensiasi Berbantuan AI/TIK",
      "Pengelolaan Kelas Interaktif & Asesmen Formatif Digital (Kahoot, Quizizz, Mentimeter)",
      "Fasilitasi Bootcamp / Webinar Pembelajaran Digital",
      "Penguasaan Literasi Digital Siswa",
    ],
    careerRoles: [
      { title: "Guru TIK / Informatika", code: "TP-AJAR-02A", scope: "Pendidik pada jenjang sekolah menengah (SMP/SMA/SMK)" },
      { title: "Digital Trainer & Bootcamp Facilitator", code: "TP-AJAR-02B", scope: "Instruktur pelatihan kompetensi digital di lembaga kursus dan korporat" },
      { title: "Dosen / Asisten Pengajar Perguruan Tinggi", code: "TP-AJAR-02C", scope: "Tenaga pendidik akademik di lingkungan pendidikan tinggi" },
      { title: "Online Course Instructor", code: "TP-AJAR-02D", scope: "Pengajar mandiri di platform MOOC dan platform edukasi terbuka" },
    ],
    sampleProjects: [
      "Penyusunan Modul Ajar Berdiferensiasi Berbantu Google Workspace for Education",
      "Program Pelatihan Literasi Kecerdasan Buatan untuk Siswa Sekolah Menengah",
    ],
    recommendedCourses: [
      {
        code: "TP105",
        name: "Teori Belajar dan Pembelajaran",
        category: "Wajib Prodi",
        relevance: "Memahami karakteristik peserta didik dan psikologi belajar",
      },
      {
        code: "TP101",
        name: "Strategi Pembelajaran",
        category: "Wajib Prodi",
        relevance: "Pemilihan metode, model, dan strategi mengajar yang adaptif",
      },
      {
        code: "TP206",
        name: "Perencanaan Pembelajaran",
        category: "Wajib Prodi",
        relevance: "Menyusun perangkat ajar (RPP/Modul Ajar) dan alur belajar",
      },
      {
        code: "TP200",
        name: "Evaluasi Pembelajaran",
        category: "Wajib Prodi",
        relevance: "Merancang asesmen formatif, sumatif, dan instrumen pengukuran hasil belajar",
      },
      {
        code: "TP309",
        name: "Microteaching",
        category: "Wajib Prodi",
        relevance: "Praktik keterampilan dasar mengajar & pengelolaan kelas terbimbing",
      },
      {
        code: "TP104",
        name: "Teori Komunikasi",
        category: "Wajib Prodi",
        relevance: "Komunikasi pedagogis dan fasilitasi interaksi kelas yang efektif",
      },
      {
        code: "TP208",
        name: "Pengembangan Bahan Ajar",
        category: "Wajib Prodi",
        relevance: "Merancang modul ajar dan lembar kerja peserta didik siap pakai di kelas",
      },
      {
        code: "MKP-TP",
        name: "Model-model Pembelajaran Inovatif",
        category: "Pengayaan / MBKM",
        relevance: "Penerapan model pembelajaran aktif, kolaboratif, & sistem belajar jarak jauh",
      },
    ],
    mbkmPathways: [
      "Asistensi Mengajar di Satuan Pendidikan (Guru TIK / Informatika)",
      "Program Pengalaman Lapangan & Fasilitator Literasi Digital Sekolah",
    ],
  },
  {
    id: "peneliti",
    code: "TP-TELITI-03",
    number: "P3",
    name: "Asisten Peneliti / Analis TP",
    tagline: "Eksplorasi Data Edukasi, Litbang & Evaluasi Kinerja Belajar",
    legalBasis: "Standar Nasional Pendidikan Tinggi (SN-Dikti / Permendikbudristek No. 53/2023)",
    description:
      "Menjalankan investigasi ilmiah, riset pengembangan (R&D), serta analisis data proses dan hasil pembelajaran. Berperan mengidentifikasi kesenjangan belajar, merancang instrumen evaluasi terukur, dan menyajikan rekomendasi berbasis bukti (evidence-based).",
    color: {
      bg: "bg-[#EEF8F3]",
      border: "border-[#B8E2CD]",
      accent: "#227B55",
      text: "text-[#18593D]",
      pillBg: "bg-[#D9F3E5]",
    },
    competencies: [
      { name: "Identifikasi Masalah & Studi Literatur", description: "Memetakan kesenjangan teoritis dan praktis di bidang teknologi pembelajaran." },
      { name: "Perencanaan & Metodologi Riset", description: "Merancang desain R&D (Model 4D, ADDIE, Borg & Gall), kuantitatif, atau kualitatif." },
      { name: "Pengembangan Instrumen & Data Collection", description: "Menyusun angket valid, lembar observasi, protokol wawancara, dan rubrik validasi." },
      { name: "Pengolahan & Analisis Data", description: "Menganalisis data statistik deskriptif/inferensial (SPSS/Excel) serta validitas Aiken." },
      { name: "Penyusunan Laporan & Publikasi", description: "Menyusun manuskrip ilmiah, policy brief, dan laporan evaluasi program terstruktur." },
    ],
    concreteSkills: [
      "Metodologi Penelitian Pengembangan (R&D) Model 4D / ADDIE",
      "Uji Validitas Instrumen (Koefisien Aiken V & Cronbach Alpha)",
      "Analisis Data Pendidikan Kuantitatif & Kualitatif",
      "Penyusunan Executive Summary & Naskah Publikasi Jurnal",
      "Usability Metrics Testing (System Usability Scale / SUS)",
    ],
    careerRoles: [
      { title: "Educational Researcher / Litbang", code: "TP-TELITI-03A", scope: "Peneliti di balai riset pendidikan (BRIN/Kemendikbudristek/LSM)" },
      { title: "Learning Analytics Specialist", code: "TP-TELITI-03B", scope: "Analis jejak belajar (telemetri) siswa di platform edtech" },
      { title: "Educational Program Evaluator", code: "TP-TELITI-03C", scope: "Pengevaluasi dampak program intervensi pembelajaran institusional" },
      { title: "Academic Research Assistant", code: "TP-TELITI-03D", scope: "Asisten riset dosen dan konsultan penelitian akademik" },
    ],
    sampleProjects: [
      "Studi Efektivitas Asesmen Mandiri terhadap Pengambilan Keputusan Karier Mahasiswa",
      "Analisis Pola Interaksi dan Retensi Siswa pada Ekosistem Pembelajaran Jarak Jauh",
    ],
    recommendedCourses: [
      {
        code: "TP308",
        name: "Metode Penelitian",
        category: "Wajib Prodi",
        relevance: "Pendekatan kuantitatif, kualitatif, dan R&D dalam riset TP",
      },
      {
        code: "TP303",
        name: "Evaluasi Program",
        category: "Manajemen & Evaluasi",
        relevance: "Menilai efektivitas, validitas, dan dampak intervensi program pembelajaran",
      },
      {
        code: "TP200",
        name: "Evaluasi Pembelajaran",
        category: "Wajib Prodi",
        relevance: "Uji validitas, reliabilitas, dan analisis butir instrumen asesmen",
      },
      {
        code: "TP100",
        name: "Pengantar Teknologi Pendidikan",
        category: "Wajib Prodi",
        relevance: "Landasan teoretis dan identifikasi kesenjangan kawasan penelitian TP",
      },
      {
        code: "TP207",
        name: "Manajemen Pusat Sumber Belajar",
        category: "Manajemen & Evaluasi",
        relevance: "Audit sumber belajar dan kajian pemanfaatan teknologi institusional",
      },
      {
        code: "MKP-TP",
        name: "Etika Profesi Teknologi Pendidikan",
        category: "Pengayaan / MBKM",
        relevance: "Prinsip integritas ilmiah, etika penelitian pendidikan, dan kode etik profesi TP",
      },
      {
        code: "MKP-TP",
        name: "Pengembangan Laboratorium & Manajemen TP",
        category: "Manajemen & Evaluasi",
        relevance: "Kajian tata kelola pusat pengayaan belajar (LEC) dan manajemen sistem TP",
      },
    ],
    mbkmPathways: [
      "Penelitian / Riset Kolaboratif bersama Dosen & Lembaga Kajian Pendidikan",
      "Studi Independen Bidang Learning Analytics & Evaluasi Pendidikan",
    ],
  },
  {
    id: "entrepreneur",
    code: "TP-ENTRE-04",
    number: "P4",
    name: "Edutechnopreneurship",
    tagline: "Inovator Startup Edukasi & Solusi Produk Belajar Komersial",
    legalBasis: "Profil Lulusan APS-TPI & Perpres No. 38 Tahun 2026 (Kewirausahaan Nasional)",
    description:
      "Mengembangkan produk atau jasa teknologi pendidikan yang kreatif, inovatif, dan berdaya saing pasar. Mengombinasikan kapabilitas pedagogis dengan kecakapan bisnis digital untuk menjawab tantangan edukasi di dunia nyata.",
    color: {
      bg: "bg-[#FFF4EE]",
      border: "border-[#F9D0BD]",
      accent: "#C2531F",
      text: "text-[#8F370D]",
      pillBg: "bg-[#FFE7DB]",
    },
    competencies: [
      { name: "Identifikasi Peluang Pasar", description: "Menganalisis celah pasar, pain points siswa/guru, dan tren industri edtech." },
      { name: "Inovasi & Pengembangan Produk", description: "Membuat purwarupa (MVP) aplikasi, modul interaktif, atau kit belajar digital." },
      { name: "Perencanaan Model Bisnis", description: "Menyusun Business Model Canvas (BMC), value proposition, dan struktur pendapatan." },
      { name: "Pengelolaan & Keberlanjutan", description: "Mengatur alokasi sumber daya tim, manajemen operasional, dan cash flow." },
      { name: "Pemasaran & Akses Pasar", description: "Merancang strategi inbound marketing digital, content creation, dan edukasi pasar." },
    ],
    concreteSkills: [
      "Perancangan Business Model Canvas (BMC) & Value Proposition Canvas",
      "Rapid Prototyping Produk Digital Pendidikan",
      "Pitching Ide Bisnis & Penyusunan Pitch Deck",
      "Digital Marketing & Community Building untuk Produk Pendidikan",
      "Analisis Pasar & Validasi Customer Discovery",
    ],
    careerRoles: [
      { title: "EdTech Startup Founder / Co-Founder", code: "TP-ENTRE-04A", scope: "Mendirikan dan memimpin rintisan produk teknologi pendidikan" },
      { title: "Education Product Manager (PM)", code: "TP-ENTRE-04B", scope: "Memimpin roadmap fitur dan kebutuhan pengguna produk aplikasi belajar" },
      { title: "Digital Learning Consultant", code: "TP-ENTRE-04C", scope: "Penyedia jasa konsultansi transformasi digital sekolah/perusahaan" },
      { title: "Creative Education Studio Owner", code: "TP-ENTRE-04D", scope: "Pemilik agensi produksi media dan game pembelajaran kustom" },
    ],
    sampleProjects: [
      "Inkubasi Startup Platform Micro-mentoring Karier Mahasiswa Berbasis Web",
      "Peluncuran Agensi Produksi Animasi Edukasi Sains untuk Sekolah Dasar",
    ],
    recommendedCourses: [
      {
        code: "TP301",
        name: "Desain Program Pendidikan dan Pelatihan",
        category: "Manajemen & Evaluasi",
        relevance: "Merancang layanan pelatihan dan solusi belajar bernilai komersial",
      },
      {
        code: "TP302",
        name: "E-Learning",
        category: "Keahlian Teknologi",
        relevance: "Mengembangkan platform kursus daring dan produk edtech skalabel",
      },
      {
        code: "TP210",
        name: "Pembelajaran Digital Multimedia",
        category: "Keahlian Teknologi",
        relevance: "Prototipe cepat (MVP) produk konten & aplikasi belajar interaktif",
      },
      {
        code: "TP207",
        name: "Manajemen Pusat Sumber Belajar",
        category: "Manajemen & Evaluasi",
        relevance: "Pengelolaan operasional, sumber daya, dan studio layanan edukasi",
      },
      {
        code: "TP104",
        name: "Teori Komunikasi",
        category: "Wajib Prodi",
        relevance: "Strategi komunikasi produk, pitching bisnis, dan edukasi pasar",
      },
      {
        code: "MKP-TP",
        name: "Kewirausahaan Teknologi Pendidikan",
        category: "Pengayaan / MBKM",
        relevance: "Perancangan model bisnis startup edtech, validasi pasar, dan inovasi layanan belajar",
      },
      {
        code: "MKP-TP",
        name: "Manajemen Teknologi Pendidikan & Etika Profesi",
        category: "Manajemen & Evaluasi",
        relevance: "Tata kelola organisasi edtech, manajemen tim kreatif, dan etika bisnis pendidikan",
      },
    ],
    mbkmPathways: [
      "Kegiatan Wirausaha (Inkubasi Bisnis & Startup Teknologi Pendidikan)",
      "Proyek Independen Pengembangan Produk Digital EdTech",
    ],
  },
  {
    id: "kurikulum",
    code: "TP-KURI-05",
    number: "P5",
    name: "Pengembang Kurikulum",
    tagline: "Arsitek Sistem Kurikulum & Kebijakan Pembelajaran Berkelanjutan",
    legalBasis: "PermenPANRB No. 45 Tahun 2021 (Jabatan Fungsional Pengembang Kurikulum)",
    description:
      "Merancang kerangka kurikulum, menyelaraskan capaian pembelajaran lulusan (CPL/OBE), merumuskan panduan pembelajaran, serta mengevaluasi implementasi kurikulum di tingkat satuan pendidikan, kedinasan, maupun pelatihan korporat.",
    color: {
      bg: "bg-[#F5F2FC]",
      border: "border-[#D6CBF3]",
      accent: "#6C42B5",
      text: "text-[#4D278E]",
      pillBg: "bg-[#EAE2F9]",
    },
    competencies: [
      { name: "Advokasi Kebijakan Pendidikan", description: "Memahami regulasi standar nasional (SN-Dikti, Kurikulum Merdeka) dan penerapannya." },
      { name: "Perencanaan Kurikulum", description: "Menganalisis kebutuhan stakeholder, tuntutan industri, dan perumusan profil kompetensi." },
      { name: "Pengembangan Komponen Kurikulum", description: "Menyusun struktur kurikulum, silabus, panduan guru, dan matriks asesmen." },
      { name: "Pengembangan Metodologi", description: "Merumuskan pendekatan pembelajaran modern seperti project-based learning & OBE." },
      { name: "Evaluasi Kurikulum", description: "Mengevaluasi keselarasan kurikulum implementatif terhadap target capaian capaian." },
    ],
    concreteSkills: [
      "Penyusunan Outcome-Based Education (OBE) & Pemetaan CPL-CPMK",
      "Perancangan Struktur & Silabus Pelatihan / Mata Kuliah",
      "Penyelarasan Kurikulum Satuan Pendidikan dengan Standar Nasional",
      "Audit & Review Kurikulum Berkala (Curriculum Alignment Audit)",
      "Penyusunan Panduan Implementasi Kurikulum Institusional",
    ],
    careerRoles: [
      { title: "Curriculum Specialist / Developer", code: "TP-KURI-05A", scope: "Pengembang kurikulum di institusi pendidikan atau dinas pendidikan" },
      { title: "Corporate Learning Strategist", code: "TP-KURI-05B", scope: "Merancang kurikulum jenjang karier (academy curriculum) di korporasi" },
      { title: "Instructional Systems Specialist", code: "TP-KURI-05C", scope: "Ahli penjaminan mutu dan keselarasan capaian sistem pendidikan" },
      { title: "Educational Policy Analyst", code: "TP-KURI-05D", scope: "Analis penyusunan pedoman kurikulum di kementerian/lembaga terkait" },
    ],
    sampleProjects: [
      "Penyusunan Kurikulum Pelatihan Vokasional Berbasis OBE untuk Industri Kreatif",
      "Penyelarasan Kurikulum Merdeka Berorientasi Penguatan Profil Pelajar Pancasila",
    ],
    recommendedCourses: [
      {
        code: "TP201",
        name: "Pengembangan Kurikulum",
        category: "Wajib Prodi",
        relevance: "Konsep, prinsip, model, dan prosedur penyusunan kurikulum pendidikan",
      },
      {
        code: "TP206",
        name: "Perencanaan Pembelajaran",
        category: "Wajib Prodi",
        relevance: "Penurunan capaian pembelajaran (CPL/CPMK) menjadi silabus & RPS",
      },
      {
        code: "TP301",
        name: "Desain Program Pendidikan dan Pelatihan",
        category: "Manajemen & Evaluasi",
        relevance: "Perancangan kurikulum diklat & akademi pelatihan organisasi",
      },
      {
        code: "TP303",
        name: "Evaluasi Program",
        category: "Manajemen & Evaluasi",
        relevance: "Audit keselarasan serta evaluasi implementasi kurikulum berjalan",
      },
      {
        code: "TP101",
        name: "Strategi Pembelajaran",
        category: "Wajib Prodi",
        relevance: "Penyelarasan metodologi pembelajaran aktif dalam struktur kurikulum",
      },
      {
        code: "MKP-TP",
        name: "Model-model Pengembangan Kurikulum",
        category: "Pengayaan / MBKM",
        relevance: "Pendalaman model desain kurikulum, kurikulum berbasis kompetensi, & OBE",
      },
      {
        code: "TP208",
        name: "Pengembangan Bahan Ajar",
        category: "Wajib Prodi",
        relevance: "Penerjemahan struktur kurikulum menjadi perangkat dan bahan ajar operasional",
      },
    ],
    mbkmPathways: [
      "Magang Pengembang Kurikulum di Dinas Pendidikan / Corporate Academy",
      "Pertukaran Mahasiswa Merdeka (Eksplorasi Mata Kuliah Lintas Prodi/PT)",
    ],
  },
];

export interface AssessmentQuestion {
  id: number;
  profileId: string;
  dimension: "Pemahaman" | "Minat" | "Persepsi kompetensi" | "Kesiapan";
  text: string;
  subtext: string;
}

export const ASSESSMENT_INSTRUCTION = {
  prompt: "Sejauh mana setiap pernyataan berikut menggambarkan keadaan diri Anda saat ini?",
  guide:
    "Pilih satu jawaban pada skala 1 sampai 5 (1: Sangat tidak sesuai, 2: Tidak sesuai, 3: Cukup sesuai, 4: Sesuai, 5: Sangat sesuai).",
};

export const ASSESSMENT_QUESTIONS: AssessmentQuestion[] = [
  // =========================================================================
  // PROFIL 1 – PRAKTISI TEKNOLOGI PENDIDIKAN (1 - 12)
  // =========================================================================
  {
    id: 1,
    profileId: "praktisi",
    dimension: "Pemahaman",
    text: "Saya memahami pentingnya menganalisis kebutuhan belajar sebelum mengembangkan solusi teknologi pembelajaran.",
    subtext: "Mengukur pemahaman tahap analisis kebutuhan dalam perancangan solusi teknologi pembelajaran.",
  },
  {
    id: 2,
    profileId: "praktisi",
    dimension: "Pemahaman",
    text: "Saya memahami cara merancang tujuan, strategi, dan media pembelajaran sesuai kebutuhan peserta didik.",
    subtext: "Mengukur pemahaman keselarasan desain instruksional dengan karakteristik peserta didik.",
  },
  {
    id: 3,
    profileId: "praktisi",
    dimension: "Pemahaman",
    text: "Saya memahami proses pengembangan, penerapan, dan evaluasi produk teknologi pembelajaran.",
    subtext: "Mengukur pemahaman siklus pengembangan dan evaluasi produk pembelajaran berbasis teknologi.",
  },
  {
    id: 4,
    profileId: "praktisi",
    dimension: "Minat",
    text: "Saya tertarik menganalisis permasalahan dan kebutuhan belajar.",
    subtext: "Mengukur ketertarikan dalam mengkaji kendala belajar dan kebutuhan intervensi pembelajaran.",
  },
  {
    id: 5,
    profileId: "praktisi",
    dimension: "Minat",
    text: "Saya tertarik merancang pengalaman belajar seperti modul, pelatihan, atau kursus digital.",
    subtext: "Mengukur minat terhadap perancangan desain pengalaman belajar digital.",
  },
  {
    id: 6,
    profileId: "praktisi",
    dimension: "Minat",
    text: "Saya tertarik mengembangkan media, konten, atau teknologi untuk mendukung pembelajaran.",
    subtext: "Mengukur antusiasme dalam memproduksi media dan sumber belajar berbasis teknologi.",
  },
  {
    id: 7,
    profileId: "praktisi",
    dimension: "Persepsi kompetensi",
    text: "Saya yakin mampu mengidentifikasi kebutuhan belajar dan merumuskan rekomendasi solusi pembelajaran.",
    subtext: "Mengukur keyakinan diri dalam melakukan analisis kebutuhan dan perumusan solusi.",
  },
  {
    id: 8,
    profileId: "praktisi",
    dimension: "Persepsi kompetensi",
    text: "Saya yakin mampu mengembangkan media atau konten pembelajaran digital berdasarkan tujuan pembelajaran.",
    subtext: "Mengukur keyakinan kecakapan produksi media dan konten pembelajaran digital.",
  },
  {
    id: 9,
    profileId: "praktisi",
    dimension: "Persepsi kompetensi",
    text: "Saya yakin mampu menerapkan dan mengevaluasi penggunaan teknologi dalam suatu kegiatan pembelajaran.",
    subtext: "Mengukur keyakinan diri dalam implementasi dan evaluasi pemanfaatan teknologi belajar.",
  },
  {
    id: 10,
    profileId: "praktisi",
    dimension: "Kesiapan",
    text: "Saya telah mencari informasi mengenai tugas, kompetensi, dan pilihan pekerjaan dalam bidang Teknologi Pendidikan.",
    subtext: "Mengukur inisiatif eksplorasi karier dan profil kerja Praktisi Teknologi Pendidikan.",
  },
  {
    id: 11,
    profileId: "praktisi",
    dimension: "Kesiapan",
    text: "Saya memiliki pengalaman atau portofolio pengembangan media, konten, atau produk pembelajaran.",
    subtext: "Mengukur rekam jejak karya nyata dalam pengembangan media atau produk pembelajaran.",
  },
  {
    id: 12,
    profileId: "praktisi",
    dimension: "Kesiapan",
    text: "Saya memiliki rencana untuk mengembangkan keterampilan serta menunjukkan hasil karya di bidang Teknologi Pendidikan.",
    subtext: "Mengukur kesiapan rencana pengembangan diri dan portofolio profesional.",
  },

  // =========================================================================
  // PROFIL 2 – CALON PENGAJAR (13 - 24)
  // =========================================================================
  {
    id: 13,
    profileId: "pengajar",
    dimension: "Pemahaman",
    text: "Saya memahami karakteristik dan kebutuhan peserta didik sebagai dasar dalam merancang pembelajaran.",
    subtext: "Mengukur pemahaman landasan pedagogik dan diferensiasi karakteristik peserta didik.",
  },
  {
    id: 14,
    profileId: "pengajar",
    dimension: "Pemahaman",
    text: "Saya memahami hubungan antara tujuan pembelajaran, kegiatan mengajar, dan asesmen.",
    subtext: "Mengukur pemahaman keselarasan komponen perangkat ajar dan evaluasi belajar.",
  },
  {
    id: 15,
    profileId: "pengajar",
    dimension: "Pemahaman",
    text: "Saya memahami cara mengintegrasikan teknologi, pedagogi, dan materi pembelajaran, termasuk dalam pembelajaran TIK/Informatika.",
    subtext: "Mengukur pemahaman kerangka TPACK dan penerapannya termasuk di bidang TIK/Informatika.",
  },
  {
    id: 16,
    profileId: "pengajar",
    dimension: "Minat",
    text: "Saya tertarik menjelaskan konsep atau materi agar dapat dipahami oleh peserta didik.",
    subtext: "Mengukur ketertarikan komunikatif dalam menyampaikan dan memahamkan materi ajar.",
  },
  {
    id: 17,
    profileId: "pengajar",
    dimension: "Minat",
    text: "Saya tertarik membimbing peserta didik dalam menggunakan teknologi untuk mendukung kegiatan belajar.",
    subtext: "Mengukur minat mendampingi peserta didik memanfaatkan teknologi pendidikan secara efektif.",
  },
  {
    id: 18,
    profileId: "pengajar",
    dimension: "Minat",
    text: "Saya tertarik merencanakan dan memfasilitasi kegiatan pembelajaran bagi individu atau kelompok.",
    subtext: "Mengukur antusiasme dalam perencanaan dan fasilitasi interaksi pembelajaran.",
  },
  {
    id: 19,
    profileId: "pengajar",
    dimension: "Persepsi kompetensi",
    text: "Saya yakin mampu menyusun rencana pembelajaran yang memuat tujuan, kegiatan, dan asesmen yang selaras.",
    subtext: "Mengukur keyakinan diri dalam merancang modul ajar/RPP yang terstruktur.",
  },
  {
    id: 20,
    profileId: "pengajar",
    dimension: "Persepsi kompetensi",
    text: "Saya yakin mampu menyampaikan materi dan memfasilitasi interaksi peserta didik dalam kegiatan belajar.",
    subtext: "Mengukur keyakinan keterampilan mengajar dan pengelolaan interaksi kelas.",
  },
  {
    id: 21,
    profileId: "pengajar",
    dimension: "Persepsi kompetensi",
    text: "Saya yakin mampu memanfaatkan teknologi digital untuk mendukung pembelajaran dan literasi digital peserta didik.",
    subtext: "Mengukur keyakinan dalam mengintegrasikan teknologi digital dan literasi digital saat mengajar.",
  },
  {
    id: 22,
    profileId: "pengajar",
    dimension: "Kesiapan",
    text: "Saya telah mencari informasi mengenai kualifikasi, sertifikasi, atau jalur profesi yang diperlukan untuk menjadi pendidik, termasuk pada bidang TIK/Informatika.",
    subtext: "Mengukur kesiapan informasi mengenai standar profesi dan sertifikasi pendidik.",
  },
  {
    id: 23,
    profileId: "pengajar",
    dimension: "Kesiapan",
    text: "Saya pernah melakukan praktik mengajar atau memfasilitasi kegiatan belajar, seperti microteaching, tutor sebaya, atau asisten pengajar.",
    subtext: "Mengukur pengalaman langsung dalam praktik pengajaran atau fasilitasi belajar.",
  },
  {
    id: 24,
    profileId: "pengajar",
    dimension: "Kesiapan",
    text: "Saya memiliki rencana untuk mengembangkan pengalaman, portofolio, dan kualifikasi profesional sebagai calon pendidik.",
    subtext: "Mengukur komitmen perencanaan karier dan penguatan portofolio sebagai calon pengajar.",
  },

  // =========================================================================
  // PROFIL 3 – ASISTEN PENELITI / ANALIS TEKNOLOGI PENDIDIKAN (25 - 36)
  // =========================================================================
  {
    id: 25,
    profileId: "peneliti",
    dimension: "Pemahaman",
    text: "Saya memahami perbedaan pendekatan penelitian kuantitatif, kualitatif, dan pengembangan serta tujuan penggunaannya.",
    subtext: "Mengukur pemahaman metodologi riset pendidikan dan penelitian pengembangan (R&D).",
  },
  {
    id: 26,
    profileId: "peneliti",
    dimension: "Pemahaman",
    text: "Saya memahami tahapan penelitian mulai dari identifikasi masalah hingga penyusunan laporan.",
    subtext: "Mengukur pemahaman sistematika alur penelitian ilmiah secara menyeluruh.",
  },
  {
    id: 27,
    profileId: "peneliti",
    dimension: "Pemahaman",
    text: "Saya memahami pentingnya menjaga validitas, reliabilitas, etika, dan integritas dalam penelitian.",
    subtext: "Mengukur pemahaman kaidah ketepatan instrumen serta etika akademik riset.",
  },
  {
    id: 28,
    profileId: "peneliti",
    dimension: "Minat",
    text: "Saya tertarik mengidentifikasi permasalahan pembelajaran melalui pendekatan ilmiah.",
    subtext: "Mengukur minat terhadap penyelidikan ilmiah atas fenomena dan masalah belajar.",
  },
  {
    id: 29,
    profileId: "peneliti",
    dimension: "Minat",
    text: "Saya tertarik membaca dan menelaah jurnal atau publikasi ilmiah.",
    subtext: "Mengukur ketertarikan dalam telaah literatur dan kajian riset mutakhir.",
  },
  {
    id: 30,
    profileId: "peneliti",
    dimension: "Minat",
    text: "Saya tertarik mengolah serta menginterpretasikan data untuk menghasilkan temuan penelitian.",
    subtext: "Mengukur minat pada analisis data dan penarikan kesimpulan berbasis bukti.",
  },
  {
    id: 31,
    profileId: "peneliti",
    dimension: "Persepsi kompetensi",
    text: "Saya yakin mampu merumuskan masalah penelitian berdasarkan permasalahan dalam bidang pendidikan.",
    subtext: "Mengukur keyakinan diri dalam memformulasikan rumusan masalah penelitian.",
  },
  {
    id: 32,
    profileId: "peneliti",
    dimension: "Persepsi kompetensi",
    text: "Saya yakin mampu menentukan teknik pengumpulan data yang sesuai dengan tujuan penelitian.",
    subtext: "Mengukur keyakinan dalam pemilihan instrumen dan teknik pengumpulan data.",
  },
  {
    id: 33,
    profileId: "peneliti",
    dimension: "Persepsi kompetensi",
    text: "Saya yakin mampu menganalisis dan menginterpretasikan data penelitian menggunakan teknik atau perangkat yang sesuai.",
    subtext: "Mengukur keyakinan kecakapan analisis data kuantitatif maupun kualitatif.",
  },
  {
    id: 34,
    profileId: "peneliti",
    dimension: "Kesiapan",
    text: "Saya telah mencari informasi mengenai pekerjaan asisten peneliti, peneliti, atau analis data pendidikan.",
    subtext: "Mengukur kesiapan wawasan profesi dan prospek karier bidang riset pendidikan.",
  },
  {
    id: 35,
    profileId: "peneliti",
    dimension: "Kesiapan",
    text: "Saya pernah terlibat dalam kegiatan penelitian atau menghasilkan karya ilmiah yang dapat saya tunjukkan.",
    subtext: "Mengukur keterlibatan nyata dalam riset atau penulisan karya tulis ilmiah.",
  },
  {
    id: 36,
    profileId: "peneliti",
    dimension: "Kesiapan",
    text: "Saya memiliki rencana untuk mengembangkan kemampuan metodologi penelitian dan analisis data.",
    subtext: "Mengukur rencana penguatan kompetensi riset dan analitik secara berkelanjutan.",
  },

  // =========================================================================
  // PROFIL 4 – EDUTECHNOPRENEURSHIP (37 - 48)
  // =========================================================================
  {
    id: 37,
    profileId: "entrepreneur",
    dimension: "Pemahaman",
    text: "Saya memahami cara mengidentifikasi permasalahan pendidikan yang dapat dikembangkan menjadi peluang produk atau layanan.",
    subtext: "Mengukur pemahaman kepekaan terhadap masalah edukasi sebagai peluang inovasi edtech.",
  },
  {
    id: 38,
    profileId: "entrepreneur",
    dimension: "Pemahaman",
    text: "Saya memahami komponen dasar model bisnis, seperti target pengguna, nilai produk, biaya, dan sumber pendapatan.",
    subtext: "Mengukur pemahaman struktur dasar model bisnis (value proposition, segmentasi, dan revenue).",
  },
  {
    id: 39,
    profileId: "entrepreneur",
    dimension: "Pemahaman",
    text: "Saya memahami pentingnya melakukan validasi ide produk kepada calon pengguna sebelum mengembangkannya lebih lanjut.",
    subtext: "Mengukur pemahaman proses product discovery dan validasi pasar pada bisnis edtech.",
  },
  {
    id: 40,
    profileId: "entrepreneur",
    dimension: "Minat",
    text: "Saya tertarik menemukan permasalahan pendidikan yang dapat dijadikan peluang usaha.",
    subtext: "Mengukur ketertarikan kewirausahaan dalam mengubah tantangan edukasi menjadi solusi bisnis.",
  },
  {
    id: 41,
    profileId: "entrepreneur",
    dimension: "Minat",
    text: "Saya tertarik mengembangkan produk atau layanan berbasis teknologi pendidikan.",
    subtext: "Mengukur minat penciptaan inovasi produk atau layanan edtech yang bernilai guna.",
  },
  {
    id: 42,
    profileId: "entrepreneur",
    dimension: "Minat",
    text: "Saya tertarik mempresentasikan dan memperkenalkan produk edtech kepada calon pengguna.",
    subtext: "Mengukur minat dalam komunikasi produk, pitching, dan pemasaran kepada pengguna.",
  },
  {
    id: 43,
    profileId: "entrepreneur",
    dimension: "Persepsi kompetensi",
    text: "Saya yakin mampu mengidentifikasi kebutuhan pengguna dan merumuskan nilai yang ditawarkan oleh produk edtech.",
    subtext: "Mengukur keyakinan dalam menyusun value proposition yang relevan bagi pengguna.",
  },
  {
    id: 44,
    profileId: "entrepreneur",
    dimension: "Persepsi kompetensi",
    text: "Saya yakin mampu membuat prototipe sederhana produk teknologi pendidikan.",
    subtext: "Mengukur keyakinan kemampuan mewujudkan ide menjadi MVP atau prototipe awal.",
  },
  {
    id: 45,
    profileId: "entrepreneur",
    dimension: "Persepsi kompetensi",
    text: "Saya yakin mampu melakukan uji coba produk dan menggunakan masukan pengguna untuk memperbaikinya.",
    subtext: "Mengukur keyakinan melakukan iterasi produk berbasis umpan balik pengguna.",
  },
  {
    id: 46,
    profileId: "entrepreneur",
    dimension: "Kesiapan",
    text: "Saya telah mencari informasi mengenai kebutuhan pengguna dan peluang pasar dalam bidang teknologi pendidikan.",
    subtext: "Mengukur keaktifan riset pasar dan pemetaan peluang usaha di ekosistem edtech.",
  },
  {
    id: 47,
    profileId: "entrepreneur",
    dimension: "Kesiapan",
    text: "Saya pernah mengikuti proyek kewirausahaan, kompetisi bisnis, inkubasi, atau pengembangan produk.",
    subtext: "Mengukur pengalaman praktis dalam kegiatan kewirausahaan atau inkubasi produk.",
  },
  {
    id: 48,
    profileId: "entrepreneur",
    dimension: "Kesiapan",
    text: "Saya memiliki gagasan produk edtech beserta rencana awal untuk mengembangkan dan mengujinya.",
    subtext: "Mengukur kesiapan konkret konsep usaha dan langkah awal eksekusi produk edtech.",
  },

  // =========================================================================
  // PROFIL 5 – PENGEMBANG KURIKULUM (49 - 60)
  // =========================================================================
  {
    id: 49,
    profileId: "kurikulum",
    dimension: "Pemahaman",
    text: "Saya memahami komponen kurikulum, seperti capaian pembelajaran, materi, kegiatan pembelajaran, dan asesmen.",
    subtext: "Mengukur pemahaman unsur-unsur fundamental penyusunan dokumen kurikulum.",
  },
  {
    id: 50,
    profileId: "kurikulum",
    dimension: "Pemahaman",
    text: "Saya memahami pentingnya mempertimbangkan kebutuhan pendidikan dan kebijakan yang berlaku dalam pengembangan kurikulum.",
    subtext: "Mengukur pemahaman kesesuaian kurikulum dengan regulasi dan kebutuhan institusi.",
  },
  {
    id: 51,
    profileId: "kurikulum",
    dimension: "Pemahaman",
    text: "Saya memahami prinsip keselarasan antara capaian pembelajaran, kegiatan belajar, dan asesmen (constructive alignment).",
    subtext: "Mengukur pemahaman prinsip keselarasan konstruktif dalam desain kurikulum.",
  },
  {
    id: 52,
    profileId: "kurikulum",
    dimension: "Minat",
    text: "Saya tertarik menganalisis kebutuhan peserta didik atau lembaga pendidikan sebagai dasar pengembangan kurikulum.",
    subtext: "Mengukur minat terhadap studi kebutuhan kurikuler di lembaga pendidikan atau pelatihan.",
  },
  {
    id: 53,
    profileId: "kurikulum",
    dimension: "Minat",
    text: "Saya tertarik menyusun struktur, urutan materi, dan pengalaman belajar dalam suatu program pendidikan.",
    subtext: "Mengukur minat dalam merancang arsitektur program dan pemetaan sekuens belajar.",
  },
  {
    id: 54,
    profileId: "kurikulum",
    dimension: "Minat",
    text: "Saya tertarik mengevaluasi kurikulum dan mengidentifikasi bagian yang perlu diperbaiki.",
    subtext: "Mengukur ketertarikan terhadap peninjauan mutu dan pemutakhiran kurikulum.",
  },
  {
    id: 55,
    profileId: "kurikulum",
    dimension: "Persepsi kompetensi",
    text: "Saya yakin mampu menganalisis kebutuhan peserta didik atau lembaga pendidikan sebagai dasar perencanaan kurikulum.",
    subtext: "Mengukur keyakinan melakukan analisis kebutuhan sebagai pijakan perancangan kurikulum.",
  },
  {
    id: 56,
    profileId: "kurikulum",
    dimension: "Persepsi kompetensi",
    text: "Saya yakin mampu merumuskan capaian pembelajaran dan menyusun komponen kurikulum secara sistematis.",
    subtext: "Mengukur keyakinan dalam merumuskan CPL dan menyusun struktur kurikulum.",
  },
  {
    id: 57,
    profileId: "kurikulum",
    dimension: "Persepsi kompetensi",
    text: "Saya yakin mampu mengevaluasi implementasi kurikulum dan ketercapaian tujuan pembelajaran.",
    subtext: "Mengukur keyakinan mengevaluasi efektivitas penerapan kurikulum.",
  },
  {
    id: 58,
    profileId: "kurikulum",
    dimension: "Kesiapan",
    text: "Saya telah mencari informasi mengenai tugas, tanggung jawab, dan kompetensi pengembang kurikulum.",
    subtext: "Mengukur eksplorasi peran profesional di bidang pengembangan kurikulum.",
  },
  {
    id: 59,
    profileId: "kurikulum",
    dimension: "Kesiapan",
    text: "Saya pernah terlibat dalam penyusunan atau penelaahan silabus, modul ajar, RPS, atau dokumen kurikulum lainnya.",
    subtext: "Mengukur pengalaman langsung dalam penyusunan atau peninjauan dokumen kurikulum.",
  },
  {
    id: 60,
    profileId: "kurikulum",
    dimension: "Kesiapan",
    text: "Saya memiliki rencana untuk mengembangkan kemampuan dan membangun portofolio di bidang pengembangan kurikulum.",
    subtext: "Mengukur kesiapan rencana pengembangan kompetensi dan portofolio kurikuler.",
  },
];

// Research dataset from 201 UPI respondents
export const RESEARCH_FINDINGS = {
  totalRespondents: 201,
  cohorts: [
    { year: "2023", count: 54, percentage: 26.9 },
    { year: "2024", count: 46, percentage: 22.9 },
    { year: "2025", count: 50, percentage: 24.9 },
    { year: "2026", count: 51, percentage: 25.3 },
  ],
  generalUnderstandingVsCareerGap: [
    {
      metric: "Memahami ruang lingkup TP (Konsep & Praktik)",
      score: 3.62,
      max: 4.0,
      percentage: 90.5,
      type: "high",
      note: "Pemahaman bidang studi tergolong sangat baik",
    },
    {
      metric: "Memahami materi yang harus dikuasai lulusan",
      score: 3.13,
      max: 4.0,
      percentage: 78.3,
      type: "good",
      note: "Menguasai teori dasar keilmuan",
    },
    {
      metric: "Memiliki gambaran arah karier setelah lulus",
      score: 2.78,
      max: 4.0,
      percentage: 69.5,
      type: "gap",
      note: "⚠️ Kesenjangan: Mahasiswa masih bingung menentukan karier",
    },
    {
      metric: "Keyakinan pengambilan keputusan karier",
      score: 2.84,
      max: 4.0,
      percentage: 71.0,
      type: "gap",
      note: "Tingkat keyakinan berada di kategori sedang",
    },
    {
      metric: "Mengetahui minat & kekuatan diri untuk karier",
      score: 2.88,
      max: 4.0,
      percentage: 72.0,
      type: "gap",
      note: "Belum semua mengenali potensi spesifiknya",
    },
    {
      metric: "Kebingungan akibat luasnya pilihan karier TP",
      score: 3.23,
      max: 4.0,
      percentage: 80.8,
      type: "alert",
      note: "Pilihan yang luas menimbulkan 'analysis paralysis'",
    },
  ],
  mediaNeedsData: [
    {
      metric: "Tampilan media yang menarik dan mudah dipahami",
      score: 3.68,
      max: 4.0,
      percentage: 92.0,
      rank: 1,
    },
    {
      metric: "Kemudahan akses media melalui ponsel atau web",
      score: 3.59,
      max: 4.0,
      percentage: 89.8,
      rank: 2,
    },
    {
      metric: "Hasil asesmen langsung tampil + umpan balik/rekomendasi",
      score: 3.51,
      max: 4.0,
      percentage: 87.8,
      rank: 3,
    },
    {
      metric: "Media membantu memilih arah profil lulusan",
      score: 3.50,
      max: 4.0,
      percentage: 87.5,
      rank: 4,
    },
    {
      metric: "Kebutuhan alat penilaian kesiapan diri",
      score: 3.49,
      max: 4.0,
      percentage: 87.3,
      rank: 5,
    },
  ],
};

// System Usability Scale (SUS) Questions from Table 2.6
export const SUS_QUESTIONS = [
  { id: 1, text: "Saya berpikir akan sering menggunakan website EDTI ini.", positive: true },
  { id: 2, text: "Saya merasa website ini terlalu rumit untuk digunakan.", positive: false },
  { id: 3, text: "Saya merasa website ini mudah digunakan.", positive: true },
  { id: 4, text: "Saya membutuhkan bantuan orang teknis untuk dapat menggunakan website ini.", positive: false },
  { id: 5, text: "Saya merasa fitur-fitur pada website ini terintegrasi dengan baik.", positive: true },
  { id: 6, text: "Saya merasa ada terlalu banyak ketidakkonsistenan pada website ini.", positive: false },
  { id: 7, text: "Saya membayangkan sebagian besar orang akan cepat belajar menggunakan website ini.", positive: true },
  { id: 8, text: "Saya merasa website ini sangat membingungkan untuk digunakan.", positive: false },
  { id: 9, text: "Saya merasa sangat percaya diri menggunakan website ini.", positive: true },
  { id: 10, text: "Saya perlu belajar banyak hal terlebih dahulu sebelum dapat menggunakan website ini.", positive: false },
];

export const RESEARCH_TEAM = {
  groupName: "Kelompok 4 Litbang TP UPI",
  supervisor: "Ridha Hidayani, M.Pd.",
  institution: "Program Studi Teknologi Pendidikan, FIP Universitas Pendidikan Indonesia, Bandung (2026)",
  members: [
    { name: "Tim Peneliti 1", nim: "2310xxx", role: "Pengembang Instrumen & Analis Konten" },
    { name: "Tim Peneliti 2", nim: "2300xxx", role: "UI/UX Designer & Pengembang Media" },
    { name: "Tim Peneliti 3", nim: "2300xxx", role: "Pengembang Konten & Pengkaji Kurikulum" },
    { name: "Tim Peneliti 4", nim: "2300xxx", role: "Evaluator Asesmen & Manajemen Data" },
  ],
};

// Helper to generate preset answers across all 60 questions (12 per profile)
const buildPresetAnswers = (
  scoresByProfile: [number[], number[], number[], number[], number[]]
): Record<number, number> => {
  const map: Record<number, number> = {};
  scoresByProfile.forEach((profileScores, pIdx) => {
    const startId = pIdx * 12 + 1;
    profileScores.forEach((val, offset) => {
      map[startId + offset] = val;
    });
  });
  return map;
};

// Preset sample profiles for testing (60 items total)
export const PRESET_PROFILES = [
  {
    name: "Mahasiswa A: Minat Kuat Instructional Designer (Praktisi)",
    badge: "Praktisi & Multimedia",
    answers: buildPresetAnswers([
      [5, 5, 5, 5, 5, 5, 4, 5, 4, 5, 4, 5], // P1 Praktisi
      [3, 4, 3, 3, 3, 3, 3, 3, 3, 2, 2, 3], // P2 Pengajar
      [3, 3, 4, 3, 3, 3, 3, 3, 3, 2, 2, 3], // P3 Peneliti
      [4, 3, 4, 4, 4, 4, 3, 4, 3, 3, 3, 4], // P4 Edutechnopreneur
      [3, 3, 4, 3, 3, 3, 3, 3, 3, 2, 2, 3], // P5 Kurikulum
    ]),
  },
  {
    name: "Mahasiswa B: Minat Startup EdTech (Entrepreneur)",
    badge: "Edutechnopreneur",
    answers: buildPresetAnswers([
      [4, 4, 4, 4, 4, 4, 3, 4, 3, 3, 3, 4], // P1 Praktisi
      [3, 3, 3, 3, 3, 3, 3, 3, 3, 2, 2, 2], // P2 Pengajar
      [3, 3, 3, 4, 3, 3, 3, 3, 3, 3, 2, 3], // P3 Peneliti
      [5, 5, 5, 5, 5, 5, 5, 4, 5, 5, 4, 5], // P4 Edutechnopreneur
      [3, 3, 3, 3, 3, 3, 3, 3, 3, 2, 2, 3], // P5 Kurikulum
    ]),
  },
  {
    name: "Mahasiswa C: Calon Peneliti & Kurikulum",
    badge: "Riset & Analisis",
    answers: buildPresetAnswers([
      [3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 2, 3], // P1 Praktisi
      [4, 4, 3, 4, 3, 4, 3, 3, 3, 3, 3, 3], // P2 Pengajar
      [5, 5, 5, 5, 5, 5, 5, 5, 4, 5, 4, 5], // P3 Peneliti
      [2, 2, 3, 2, 3, 2, 2, 2, 2, 2, 2, 2], // P4 Edutechnopreneur
      [5, 5, 5, 5, 5, 5, 4, 5, 4, 4, 4, 5], // P5 Kurikulum
    ]),
  },
];
