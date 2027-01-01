import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Home,
  Building2,
  Hotel,
  UtensilsCrossed,
  Clock,
  ShieldCheck,
  Sparkles,
  MessageCircle,
  ClipboardCheck,
  Truck,
  CheckCircle2,
  ChevronDown,
  ArrowRight,
} from "lucide-react";
import "../css/TentangKami.css";
import "../css/TentangKamiResponsive.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const CLIENT_SEGMENTS = [
  {
    icon: Home,
    title: "Rumah Tangga",
    description:
      "Penanganan cepat untuk septic tank penuh, WC buntu, wastafel, dan saluran kamar mandi di area perumahan maupun gang sempit.",
  },
  {
    icon: Building2,
    title: "Villa & Guest House",
    description:
      "Layanan bersih, minim bau, dan tepat waktu agar kenyamanan tamu tetap terjaga tanpa mengganggu operasional properti.",
  },
  {
    icon: Hotel,
    title: "Hotel & Resort",
    description:
      "Mendukung kuras limbah berkapasitas besar serta jadwal perawatan berkala dengan pengerjaan rapi dan sesuai standar kebersihan.",
  },
  {
    icon: UtensilsCrossed,
    title: "Restoran, Kafe & Usaha",
    description:
      "Mengatasi saluran dapur berlemak, penampungan limbah, dan sanitasi area usaha agar tetap higienis dan lancar setiap hari.",
  },
];

const WORKFLOW_STEPS = [
  {
    number: "01.",
    icon: MessageCircle,
    title: "Hubungi via WhatsApp",
    description:
      "Ceritakan keluhan sanitasi Anda, mulai dari sedot septic tank, kuras limbah, hingga saluran mampet, beserta titik lokasi di Bali.",
  },
  {
    number: "02.",
    icon: ClipboardCheck,
    title: "Estimasi Harga Jelas",
    description:
      "Tim memberikan rekomendasi penanganan dan rincian estimasi biaya secara transparan sejak awal sebelum pekerjaan dimulai.",
  },
  {
    number: "03.",
    icon: Truck,
    title: "Armada Meluncur Cepat",
    description:
      "Teknisi berpengalaman segera menuju lokasi dengan truk sedot limbah terawat dan peralatan lengkap sesuai kondisi lapangan.",
  },
  {
    number: "04.",
    icon: CheckCircle2,
    title: "Selesai Bersih & Lancar",
    description:
      "Pekerjaan diselesaikan dengan rapi dan higienis, lalu saluran dicek kembali untuk memastikan aliran berfungsi normal.",
  },
];

const FAQ_ITEMS = [
  {
    question: "Berapa lama proses kuras septic tank atau saluran mampet?",
    answer:
      "Rata-rata pengerjaan membutuhkan waktu sekitar 30 hingga 60 menit, tergantung kapasitas septic tank, tingkat penyumbatan, dan akses lokasi.",
  },
  {
    question: "Apakah armada bisa menjangkau gang sempit atau area villa?",
    answer:
      "Ya, armada kami dilengkapi selang hisap panjang yang dapat disambung sehingga tetap bisa menjangkau lokasi rumah di gang sempit maupun area dalam villa.",
  },
  {
    question: "Apakah Bali Sunaran melayani malam hari atau hari libur?",
    answer:
      "Kami siaga 24 jam penuh setiap hari, termasuk akhir pekan dan hari libur, untuk membantu kondisi darurat sanitasi di berbagai wilayah Bali.",
  },
  {
    question: "Apakah biaya diinformasikan sebelum pengerjaan dimulai?",
    answer:
      "Tentu. Estimasi biaya selalu kami sampaikan di awal sesuai jenis layanan dan kondisi lapangan, sehingga jelas tanpa biaya tersembunyi.",
  },
  {
    question: "Apakah proses sedot limbah membuat area sekitar kotor atau bau?",
    answer:
      "Tim kami bekerja dengan selang tertutup rapat dan peralatan vakum memadai untuk meminimalkan bau serta menjaga area sekitar tetap bersih setelah selesai.",
  },
  {
    question: "Bisakah menjadwalkan kuras limbah berkala untuk villa, hotel, atau resto?",
    answer:
      "Bisa. Kami melayani jadwal perawatan rutin bulanan maupun berkala untuk villa, hotel, restoran, kafe, dan perkantoran di Bali.",
  },
];

function TentangKami() {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  return (
    <div className="about-page">
      <Navbar />

      {/* =========================
          Profil & Standar Operasional
      ========================= */}
      <section className="about-hero">
        <div className="container">
          <div className="about-hero-grid">
            <div className="about-hero-content">
              <span className="about-eyebrow">TENTANG KAMI</span>
              <h1>Solusi Sanitasi &amp; Kuras Limbah Andal di Seluruh Bali</h1>
              <p>
                Bali Sunaran hadir untuk membantu kebutuhan sedot WC, kuras
                septic tank, kuras limbah, hingga perbaikan saluran mampet bagi
                hunian maupun pelaku usaha di Bali. Kami mengutamakan pengerjaan
                yang cepat, bersih, higienis, dan profesional di setiap lokasi.
              </p>
              <p>
                Dengan armada terawat, selang berjangkauan panjang, serta tim
                lapangan berpengalaman lebih dari 10 tahun, kami memastikan
                setiap proses pembuangan limbah ditangani secara aman dan
                bertanggung jawab tanpa merepotkan pelanggan.
              </p>

              <div className="about-highlights">
                <div className="about-highlight-item">
                  <Clock size={18} />
                  <span>Siaga 24 Jam</span>
                </div>
                <div className="about-highlight-item">
                  <ShieldCheck size={18} />
                  <span>Harga Transparan</span>
                </div>
                <div className="about-highlight-item">
                  <Sparkles size={18} />
                  <span>Hasil Bersih &amp; Rapi</span>
                </div>
              </div>

              <div className="about-hero-actions">
                <a
                  href="https://wa.me/6281934362988"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="about-btn-primary"
                >
                  Konsultasi via WhatsApp
                  <ArrowRight size={17} />
                </a>
                <Link to="/layanan" className="about-btn-secondary">
                  Lihat Layanan
                </Link>
              </div>
            </div>

            <div className="about-hero-visual">
              <div className="about-visual-frame">
                <img
                  src="/truk new.webp"
                  alt="Armada truk Bali Sunaran"
                  decoding="async"
                  fetchPriority="high"
                />
                <div className="about-visual-badge">
                  <strong>10+ Tahun Pengalaman</strong>
                  <span>Melayani 30+ Area di Bali</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================
          Segmen Klien
      ========================= */}
      <section className="about-section about-segments">
        <div className="container">
          <div className="about-section-header">
            <span className="about-eyebrow">SEGMEN KLIEN</span>
            <h2>Melayani Hunian hingga Skala Usaha</h2>
            <p>
              Setiap jenis properti memiliki kebutuhan sanitasi yang berbeda.
              Tim kami siap menyesuaikan jadwal, kapasitas armada, dan metode
              kerja sesuai lokasi Anda.
            </p>
          </div>

          <div className="about-segments-grid">
            {CLIENT_SEGMENTS.map((segment) => {
              const Icon = segment.icon;
              return (
                <article className="about-segment-card" key={segment.title}>
                  <div className="about-card-icon" aria-hidden="true">
                    <Icon size={24} />
                  </div>
                  <h3>{segment.title}</h3>
                  <p>{segment.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================
          Alur Kerja
      ========================= */}
      <section className="about-section about-steps">
        <div className="container">
          <div className="about-section-header">
            <span className="about-eyebrow">ALUR KERJA</span>
            <h2>Cara Pesan Praktis dalam 4 Langkah</h2>
            <p>
              Proses pemesanan dibuat sederhana agar masalah saluran mampet atau
              septic tank penuh bisa segera ditangani tanpa menunggu lama.
            </p>
          </div>

          <div className="about-steps-grid">
            {WORKFLOW_STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <article className="about-step-card" key={step.number}>
                  <div className="about-step-top">
                    <span className="about-step-number">{step.number}</span>
                    <div className="about-step-icon" aria-hidden="true">
                      <Icon size={20} />
                    </div>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================
          FAQ Singkat
      ========================= */}
      <section className="about-section about-faq">
        <div className="container">
          <div className="about-faq-layout">
            <div className="about-faq-intro">
              <span className="about-eyebrow">FAQ SINGKAT</span>
              <h2>Pertanyaan yang Sering Ditanyakan</h2>
              <p>
                Masih ada pertanyaan soal estimasi biaya, akses lokasi, atau
                jadwal pengerjaan? Hubungi tim kami langsung untuk informasi
                cepat.
              </p>

              <a
                href="https://wa.me/6281934362988"
                target="_blank"
                rel="noopener noreferrer"
                className="about-faq-cta"
              >
                Tanya Langsung via WhatsApp
                <ArrowRight size={16} />
              </a>
            </div>

            <div className="about-faq-list">
              {FAQ_ITEMS.map((item, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div
                    className={`about-faq-item${isOpen ? " is-open" : ""}`}
                    key={item.question}
                  >
                    <button
                      type="button"
                      className="about-faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setOpenFaqIndex(isOpen ? null : index)
                      }
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        size={20}
                        className="about-faq-chevron"
                        aria-hidden="true"
                      />
                    </button>

                    <div className="about-faq-answer-wrap" aria-hidden={!isOpen}>
                      <div className="about-faq-answer">
                        <p>{item.answer}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default TentangKami;
