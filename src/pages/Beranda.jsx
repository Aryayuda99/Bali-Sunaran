import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../css/Beranda.css";
import "../css/BerandaResponsive.css";
import "../css/LandingPage.css";
import "../css/LandingPageResponsive.css";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import gambar1 from "../assets/kuras-limbah-card.webp";
import gambar2 from "../assets/kuras-septic-tank-card.webp";
import gambar3 from "../assets/atasi-saluran-mampet-card.webp";
import gambar4 from "../assets/atasi-kloset-buntu-card.webp";
import gambar5 from "../assets/atasi-wastafel-tersumbat-card.webp";

import foto1 from "../assets/testimoni1.webp";
import foto2 from "../assets/testimoni2.webp";
import foto3 from "../assets/testimoni3.webp";
import foto4 from "../assets/testimoni4.webp";

import om from "../assets/om kd su new.webp";

const STATS_DATA = [
  { target: 999, suffix: "+", label: "KLIEN PUAS" },
  { target: 30, suffix: "+", label: "AREA LAYANAN" },
  { target: 10, suffix: "+", label: "TAHUN PENGALAMAN" },
  { target: 24, suffix: "", label: "JAM LAYANAN" },
];

const WHY_US_ITEMS = [
  {
    number: "01.",
    title: "Berpengalaman",
    description:
      "Berpengalaman lebih dari 10 tahun menangani kebutuhan kuras limbah untuk rumah, villa, hotel, restoran, hingga tempat usaha di Bali.",
    image: "/peralatan memadai2.webp",
    alt: "Teknisi Bali Sunaran berpengalaman menangani kuras septic tank",
  },
  {
    number: "02.",
    title: "Peralatan Memadai",
    description:
      "Menggunakan truk sedot limbah dan alat kerja yang memadai. Proses kuras limbah lebih cepat dan hasilnya bersih.",
    image: "/peralatan memadai.webp",
    alt: "Armada truk sedot limbah dan selang hisap modern Bali Sunaran",
  },
  {
    number: "03.",
    title: "Respon Cepat",
    description:
      "Tim siaga 24 jam penuh dengan respon cepat ke berbagai wilayah di Bali agar masalah sanitasi segera teratasi.",
    image: "/respon cepat.webp",
    alt: "Armada Bali Sunaran siap meluncur cepat 24 jam di Bali",
  },
  {
    number: "04.",
    title: "Harga Jelas Sebelum Kerja",
    description:
      "Estimasi biaya disampaikan transparan sejak awal sebelum pengerjaan dimulai, tanpa biaya tersembunyi.",
    image: "/harga jelas sebelum kerja.webp",
    alt: "Transparansi estimasi biaya jasa kuras limbah sebelum pengerjaan",
  },
];

const STATS_DURATION_MS = 3600;

function easeOutExpo(t) {
  return t >= 1 ? 1 : 1 - Math.pow(2, -9 * t);
}


function Beranda() {
  const statsRef = useRef(null);
  const [hasAnimatedStats, setHasAnimatedStats] = useState(false);
  const [statCounts, setStatCounts] = useState(() => STATS_DATA.map(() => 0));
  const [activeWhyIndex, setActiveWhyIndex] = useState(null);

  useEffect(() => {
    const section = statsRef.current;
    if (!section || hasAnimatedStats) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasAnimatedStats(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [hasAnimatedStats]);

  useEffect(() => {
    if (!hasAnimatedStats) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    let startTime = null;

    const tick = (timestamp) => {
      if (prefersReducedMotion) {
        setStatCounts(STATS_DATA.map((item) => item.target));
        return;
      }

      if (startTime === null) {
        startTime = timestamp;
      }

      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / STATS_DURATION_MS, 1);
      const eased = easeOutExpo(progress);

      setStatCounts(
        STATS_DATA.map((item) =>
          progress >= 1 ? item.target : Math.floor(item.target * eased)
        )
      );

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [hasAnimatedStats]);

  const scrollKeWhyUs = () => {
    const element = document.getElementById("why-us");

    window.scrollTo({
      top: element.offsetTop - 80,
      behavior: "smooth",
    });
  };

  return (
    <div className="beranda-page">
      <Navbar transparent />

      <section className="hero">
        <div className="container">
          <div className="hero-card">
            <div className="hero-kiri">
              <span className="hero-eyebrow">
                JASA SEDOT WC &amp; KURAS LIMBAH DI BALI
              </span>
              <h1>
                BALI
                <br />
                SUNARAN
              </h1>

              <p>
                Setiap saluran yang lancar adalah bagian dari kenyamanan setiap
                hari. Kami hadir untuk memberikan solusi yang cepat dan tepat.
              </p>

              <div className="btn">
                <button className="btn-eksplorasi" onClick={scrollKeWhyUs}>
                  Eksplorasi
                </button>

                <Link to="/hubungikami">
                  <button className="btn-hubungi">Hubungi Kami</button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

{/* ===============================================================================
                              Mengapa Harus Kami & Statistik
================================================================================== */}

      <section className="why-us" id="why-us" ref={statsRef}>
        <div className="container">
          <div className="why-header">
            <div className="why-intro">
              <h1>MENGAPA HARUS KAMI?</h1>
              <p>
                Lingkungan yang bersih adalah kunci kenyamanan hunian dan
                kelancaran usaha. Bersama kami, urusan kuras limbah di berbagai
                area Bali kini jauh lebih praktis, higienis, dan tanpa repot.
              </p>
            </div>

            <div className="why-stats-grid">
              {STATS_DATA.map((stat, index) => (
                <div className="why-stat-item" key={stat.label}>
                  <h2>
                    {statCounts[index]}
                    {stat.suffix}
                  </h2>
                  <p>{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div
            className="why-showcase"
            onMouseLeave={() => setActiveWhyIndex(null)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) {
                setActiveWhyIndex(null);
              }
            }}
          >
            {WHY_US_ITEMS.map((item, index) => {
              const isActive = index === activeWhyIndex;

              return (
                <div
                  key={item.number}
                  className={`why-card${isActive ? " active" : ""}`}
                  onMouseEnter={() => setActiveWhyIndex(index)}
                  onClick={() => {
                    if (!window.matchMedia("(hover: hover)").matches) {
                      setActiveWhyIndex((prev) =>
                        prev === index ? null : index
                      );
                    } else {
                      setActiveWhyIndex(index);
                    }
                  }}
                  onFocus={() => setActiveWhyIndex(index)}
                  role="button"
                  tabIndex={0}
                  aria-expanded={isActive}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveWhyIndex((prev) =>
                        prev === index ? null : index
                      );
                    }
                  }}
                >
                  <span className="why-card-number" aria-hidden="true">
                    {item.number}
                  </span>

                  <div className="why-card-media-wrap" aria-hidden={!isActive}>
                    <div className="why-card-placeholder">
                      <img
                        src={item.image}
                        alt={item.alt}
                        decoding="async"
                      />
                    </div>
                  </div>

                  <div className="why-card-body">
                    <h3 className="why-card-title">{item.title}</h3>
                    <div className="why-card-desc-wrap" aria-hidden={!isActive}>
                      <p className="why-card-desc">{item.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

{/* ===============================================================================
                              Layanan Kami
================================================================================== */}

      <section className="layanan">
        <div className="container">
          <h1>Layanan Kami</h1>

          <div className="layanan-grid">
            <Link to="/layanan" className="layanan-link">
              <div className="layanan-card">
                <img src={gambar1} alt="Kuras Limbah" width={420} height={560} loading="lazy" decoding="async" />
                <h3>Kuras Limbah</h3>
              </div>
            </Link>

            <Link to="/layanan" className="layanan-link">
              <div className="layanan-card">
                <img src={gambar2} alt="Kuras Septic Tank" width={420} height={560} loading="lazy" decoding="async" />
                <h3>Kuras Septic Tank</h3>
              </div>
            </Link>

            <Link to="/layanan" className="layanan-link">
              <div className="layanan-card">
                <img src={gambar3} alt="Saluran Mampet" width={420} height={560} loading="lazy" decoding="async" />
                <h3>Mengatasi Saluran Mampet</h3>
              </div>
            </Link>

            <Link to="/layanan" className="layanan-link">
              <div className="layanan-card">
                <img src={gambar4} alt="WC Buntu" width={420} height={560} loading="lazy" decoding="async" />
                <h3>Mengatasi Closet / WC Buntu</h3>
              </div>
            </Link>

            <Link to="/layanan" className="layanan-link">
              <div className="layanan-card">
                <img src={gambar5} alt="Wastafel Tersumbat" width={420} height={560} loading="lazy" decoding="async" />
                <h3>Mengatasi Wastafel Tersumbat</h3>
              </div>
            </Link>
          </div>
        </div>
      </section>

{/* ===============================================================================
                              Testimoni
================================================================================== */}

      <section className="testimoni">
  <div className="container">

    <h1>Testimoni Pelanggan</h1>

    <div className="testimoni-grid">

      <div className="testimoni-card">
        <img src={foto1} alt="Komang" width={200} height={200} loading="lazy" decoding="async" />

        <h3>Komang's</h3>
        <span>Denpasar Barat</span>

        <p>
          "Awalnya WC di rumah buntu dan cukup mengganggu.
          Setelah menghubungi layanan ini, teknisinya datang
          cepat dan masalah langsung teratasi."
        </p>

        <div className="quote">❝</div>
      </div>

      <div className="testimoni-card">
        <img src={foto2} alt="pramudya" width={200} height={200} loading="lazy" decoding="async" />

        <h3>Pramudya</h3>
        <span>Klungkung</span>

        <p>
          "Sudah beberapa kali menggunakan jasa kuras septic
          tank di sini. Pelayanannya selalu profesional dan
          hasilnya memuaskan."
        </p>

        <div className="quote">❝</div>
      </div>

      <div className="testimoni-card">
        <img src={foto3} alt="Putu Emud" width={200} height={200} loading="lazy" decoding="async" />

        <h3>Hason</h3>
        <span>Denpasar Timur</span>

        <p>
          "Layanannya cepat dan hasilnya memuaskan."
        </p>

        <div className="quote">❝</div>
      </div>

      <div className="testimoni-card">
        <img src={foto4} alt="Hason" width={200} height={200} loading="lazy" decoding="async" />

        <h3>Tujack</h3>
        <span>Dalung</span>

        <p>
          "Responnya dan pelayanannya cepat, septic tank saya penuh. saya call malem hari, malem itu juga dateng. mantep pokoknya."
        </p>

        <div className="quote">❝</div>
      </div>

    </div>

    <div className="slider-dot">
      <span></span>
      <span className="active"></span>
      <span></span>
      <span></span>
      <span></span>
    </div>

  </div>
</section>

{/* ===============================================================================
                              Tentang Kami
================================================================================== */}

<section className="tentang-kami">
  <div className="container">

    <h1>Tentang Kami</h1>

    <div className="tentang-content">

      <div className="tentang-foto">
        <img src={om} alt="Made Sutawan" width={700} height={933} loading="lazy" decoding="async" />

        <h3>Made Sutawan</h3>
        <span>Founder Bali Sunaran</span>
      </div>

      <div className="tentang-teks">
        <p>
          Bali Sunaran adalah penyedia jasa kuras limbah dan sedot WC yang 
          melayani berbagai wilayah di Bali. Kami membantu kebutuhan rumah, 
          villa, hotel, restoran, kantor, dan berbagai jenis usaha dengan 
          pelayanan yang cepat, bersih, dan profesional.
        </p>

        <p>
          Didukung oleh tim berpengalaman serta peralatan yang memadai, 
          kami siap menangani kuras septic tank, kuras limbah, saluran mampet, 
          dan berbagai kebutuhan sanitasi lainnya. Kepuasan pelanggan menjadi 
          prioritas utama dalam setiap pekerjaan yang kami lakukan.
        </p>

      </div>

    </div>

  </div>
</section>

      <Footer />
    </div>
  );
}

export default Beranda;
