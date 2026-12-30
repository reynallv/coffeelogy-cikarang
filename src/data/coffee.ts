export type BrewModeId = "v60" | "espresso" | "coldbrew" | "beans";

export interface BrewMode {
  id: BrewModeId;
  shortName: string;
  name: string;
  tagline: string;
  summary: string;
  accent: string;
  accentSoft: string;
  image: string;
  imageAlt: string;
  specs: { k: string; v: string }[];
  sensoryHeadline: [string, string];
  sensoryLine: string;
  notes: { label: string; desc: string }[];
  hotspots: { id: string; x: number; y: number; title: string; detail: string }[];
  options: { id: string; label: string; subtitle: string; badge: string }[];
  finePrint: string;
}

export const COFFEELOGY_INFO = {
  name: "Coffeelogy Cikarang",
  shortName: "coffeelogy.",
  locationShort: "Ruko Boulevard Jababeka 2, Cikarang Baru",
  address: "Ruko Boulevard Jababeka 2, Jl. Niaga Raya, Cikarang Baru, Bekasi, Jawa Barat",
  hours: "Setiap hari • 08:00 – 22:00 WIB",
  tagline: "Specialty Manual Brew & Espresso Bar di Jababeka 2",
} as const;

export const BREW_MODES: BrewMode[] = [
  {
    id: "v60",
    shortName: "Manual Brew",
    name: "Manual Brew",
    tagline: "Clean clarity. Honest origin.",
    summary:
      "Seduhan pour-over V60 & Kalita menggunakan biji single-origin Nusantara dan internasional pilihan — diseduh presisi sambil berdiskusi santai dengan barista kami.",
    accent: "#1E4BE6",
    accentSoft: "rgba(30, 75, 230, 0.14)",
    image: "/images/coffee-v60.jpg",
    imageAlt: "Specialty pour-over V60 manual brew at Coffeelogy Cikarang",
    specs: [
      { k: "Ratio", v: "1 : 16" },
      { k: "Water Temp", v: "92°C" },
      { k: "Brew Time", v: "2:45 MIN" },
      { k: "Roast", v: "LIGHT-MED" },
    ],
    sensoryHeadline: ["Bright Citrus.", "Floral Finish."],
    sensoryLine: "Aroma bersih tanpa tambahan sirup — murni karakter terroir biji kopi yang disangrai segar.",
    notes: [
      { label: "Single Origin", desc: "Rotasi biji Gayo, Toraja, Flores, hingga Ethiopia & Colombia." },
      { label: "Barista Dialogue", desc: "Bebas konsultasi profil rasa asam, manis, atau earthy sesuai selera." },
      { label: "Precision Pour", desc: "Ditimbang gram demi gram untuk ekstraksi seimbang." },
    ],
    hotspots: [
      { id: "cf-v1", x: 44, y: 38, title: "Controlled Bloom", detail: "Blooming 35 detik melepaskan gas CO2 agar rasa manis keluar maksimal." },
      { id: "cf-v2", x: 60, y: 52, title: "Filtered Mineral Water", detail: "Air terkalibrasi menjaga kejernihan rasa tanpa pahit berlebih." },
      { id: "cf-v3", x: 38, y: 66, title: "Clean Paper Filter", detail: "Menghasilkan body ringan seperti teh dengan aftertaste panjang." },
    ],
    options: [
      { id: "v60-hot", label: "V60 Pour-Over (Hot)", subtitle: "Aroma floral & citrus paling jernih", badge: "Hot" },
      { id: "v60-ice", label: "Japanese Iced Pour-Over", subtitle: "Segar, crisp, cocok untuk siang Cikarang", badge: "Iced" },
      { id: "kalita", label: "Kalita Wave Sweet Cup", subtitle: "Body lebih bulat dan manis seimbang", badge: "Hot" },
    ],
    finePrint: "Tanyakan rotasi single-origin mingguan di slow bar Jababeka 2",
  },
  {
    id: "espresso",
    shortName: "Espresso",
    name: "Espresso Bar",
    tagline: "Velvet crema. Rich balance.",
    summary:
      "House blend pilihan dengan karakter dark chocolate dan caramel — hadir sebagai espresso murni, piccolo, flat white, hingga kopi susu aren yang seimbang.",
    accent: "#D94B1F",
    accentSoft: "rgba(217, 75, 31, 0.14)",
    image: "/images/coffee-espresso.jpg",
    imageAlt: "Velvety specialty latte and espresso bar at Coffeelogy Cikarang",
    specs: [
      { k: "Dose", v: "18.5 G" },
      { k: "Pressure", v: "9 BAR" },
      { k: "Notes", v: "CHOC & NUT" },
      { k: "Milk", v: "FRESH / OAT" },
    ],
    sensoryHeadline: ["Dark Cocoa.", "Silky Microfoam."],
    sensoryLine: "Ekstraksi 9-bar konsisten untuk dorongan fokus pagi maupun teman kerja di Ruko Boulevard Jababeka 2.",
    notes: [
      { label: "House Blend", desc: "Racikan Arabica seimbang dengan body tebal dan manis karamel." },
      { label: "Silky Microfoam", desc: "Susu di-steam halus pada suhu ideal 60°C agar manis alami keluar." },
      { label: "Oat Milk Ready", desc: "Tersedia opsi oat milk untuk tekstur creamy bebas laktosa." },
    ],
    hotspots: [
      { id: "cf-e1", x: 46, y: 38, title: "Golden Crema", detail: "Tanda biji segar dan kalibrasi gilingan yang presisi setiap pagi." },
      { id: "cf-e2", x: 60, y: 54, title: "Velvet Milk Texture", detail: "Microfoam halus tanpa gelembung kasar menyatu sempurna dengan espresso." },
      { id: "cf-e3", x: 36, y: 66, title: "Balanced Sweetness", detail: "Rasa kopi tetap dominan dan tidak tertutup gula berlebih." },
    ],
    options: [
      { id: "esp-magic", label: "Magic / Flat White", subtitle: "Rasio ristretto pekat dengan susu silky", badge: "Hot" },
      { id: "esp-latte", label: "Signature Iced Cafe Latte", subtitle: "Halus, creamy, opsi Fresh atau Oat Milk", badge: "Iced" },
      { id: "esp-aren", label: "Coffeelogy Palm Sugar Latte", subtitle: "Manis gula aren tipis dengan karakter kopi kuat", badge: "Iced" },
    ],
    finePrint: "Tersedia opsi Less Sugar, Extra Shot, dan Oat Milk di bar",
  },
  {
    id: "coldbrew",
    shortName: "Cold Brew",
    name: "Cold & Tonic",
    tagline: "Slow steeped. Crisp energy.",
    summary:
      "Cold brew seduh dingin 16 jam dengan tingkat keasaman rendah, plus espresso tonic citrus yang menyegarkan untuk cuaca hangat Cikarang.",
    accent: "#136647",
    accentSoft: "rgba(19, 102, 71, 0.14)",
    image: "/images/coffee-coldbrew.jpg",
    imageAlt: "Slow-steeped cold brew and citrus coffee refresher",
    specs: [
      { k: "Steep", v: "16 HOURS" },
      { k: "Acidity", v: "LOW & SMOOTH" },
      { k: "Serve", v: "CRYSTAL ICE" },
      { k: "Vibe", v: "CRISP FRESH" },
    ],
    sensoryHeadline: ["Zero Bitter.", "Pure Refresh."],
    sensoryLine: "Ekstraksi dingin lambat menjaga rasa manis cokelat lembut sekaligus ramah di lambung.",
    notes: [
      { label: "16-Hour Steep", desc: "Diseduh dingin dalam batch kecil agar aroma tetap segar." },
      { label: "Citrus Espresso Tonic", desc: "Perpaduan espresso cerah, tonic sparkling, dan kulit jeruk segar." },
      { label: "Gentle on Stomach", desc: "Kadar asam lebih rendah dibanding seduhan panas biasa." },
    ],
    hotspots: [
      { id: "cf-c1", x: 44, y: 40, title: "Slow Cold Extraction", detail: "Menghasilkan profil halus seperti cokelat dingin tanpa rasa sepat." },
      { id: "cf-c2", x: 60, y: 52, title: "Aromatic Citrus Twist", detail: "Minyak esensial kulit jeruk mengangkat kesegaran di tiap tegukan." },
      { id: "cf-c3", x: 38, y: 66, title: "Crystal Clear Ice", detail: "Es padat mencair lambat agar rasa kopi tidak cepat encer." },
    ],
    options: [
      { id: "cb-black", label: "Signature Cold Brew Black", subtitle: "Halus, rendah asam, manis alami", badge: "16h" },
      { id: "cb-tonic", label: "Orange Peel Espresso Tonic", subtitle: "Sparkling citrus & espresso segar", badge: "Sparkling" },
      { id: "cb-white", label: "Cold Brew Oat White", subtitle: "Dingin lembut dengan sentuhan oat", badge: "Creamy" },
    ],
    finePrint: "Diseduh terbatas setiap hari · Tersedia kemasan botol 250ml",
  },
  {
    id: "beans",
    shortName: "Beans & Bar",
    name: "Slow Bar & Beans",
    tagline: "Brew at home. Talk coffee.",
    summary:
      "Bawa pulang biji kopi pilihan untuk seduh di rumah — tersedia gilingan Whole Bean, V60 Filter, maupun Espresso, plus ruang ngopi nyaman di Jababeka 2.",
    accent: "#4E3224",
    accentSoft: "rgba(78, 50, 36, 0.14)",
    image: "/images/coffee-bar.jpg",
    imageAlt: "Specialty coffee slow bar and beans counter at Coffeelogy Cikarang",
    specs: [
      { k: "Pack", v: "200G / 250G" },
      { k: "Grind", v: "CUSTOM" },
      { k: "Location", v: "JABABEKA 2" },
      { k: "Space", v: "WFH FRIENDLY" },
    ],
    sensoryHeadline: ["Fresh Roast.", "Home Ready."],
    sensoryLine: "Ruang diskusi kopi bagi penikmat manual brew dan pekerja kreatif di sekitar Jababeka & Cikarang Baru.",
    notes: [
      { label: "Custom Grind", desc: "Bisa request Whole Bean, Medium (V60), atau Fine (Espresso/Tubruk)." },
      { label: "Brew Recipe Card", desc: "Dilengkapi panduan rasio & suhu agar mudah diseduh ulang di rumah." },
      { label: "Cozy Jababeka Spot", desc: "Berlokasi di Ruko Boulevard Jababeka 2, Jl. Niaga Raya." },
    ],
    hotspots: [
      { id: "cf-b1", x: 42, y: 40, title: "Fresh Roast Date", detail: "Setiap kantong mencantumkan tanggal sangrai agar puncak aroma terjaga." },
      { id: "cf-b2", x: 60, y: 54, title: "One-Way Valve Pouch", detail: "Menjaga kesegaran biji kopi dari oksidasi selama penyimpanan." },
      { id: "cf-b3", x: 38, y: 66, title: "Slow Bar Counter", detail: "Duduk di bar dan ngobrol langsung dengan barista soal seduhan favorit Anda." },
    ],
    options: [
      { id: "bean-whole", label: "Whole Bean (250g)", subtitle: "Untuk Anda yang menggiling sendiri di rumah", badge: "Whole" },
      { id: "bean-filter", label: "Ground — Filter / V60 (250g)", subtitle: "Gilingan medium-coarse siap seduh pour-over", badge: "Filter" },
      { id: "bean-esp", label: "Ground — Espresso / Moka (250g)", subtitle: "Gilingan halus untuk mesin rumah & moka pot", badge: "Fine" },
    ],
    finePrint: "Kunjungi langsung Ruko Boulevard Jababeka 2, Jl. Niaga Raya, Cikarang Baru",
  },
];
