import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../css/Beranda.css";
import "../css/BerandaResponsive.css";
import "../css/LandingPage.css";
import "../css/LandingPageResponsive.css";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import clickSound from "../assets/Suara klik.mp3";

import truk from "../assets/truk new.webp";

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
import berpengalaman from "../assets/om kd su berpengalaman.webp";
import peralatan from "../assets/om kd su peralatan.webp";
import respon from "../assets/om kd su respon.webp";
import harga from "../assets/om kd su harga.webp";

const STATS_DATA = [
  { target: 999, digits: 3, suffix: "+", label: "Pelanggan Dilayani" },
  { target: 10, digits: 2, suffix: "+", label: "Tahun Pengalaman" },
  { target: 30, digits: 2, suffix: "+", label: "Area Layanan di Bali" },
  { target: 24, digits: 2, suffix: "", label: "Jam Layanan" },
];

const STATS_DURATION_MS = 2000;

function easeOutQuart(t) {
  return 1 - Math.pow(1 - t, 4);
}


function Beranda() {
  const statsRef = useRef(null);
  const [hasAnimatedStats, setHasAnimatedStats] = useState(false);
  const [statCounts, setStatCounts] = useState(() => STATS_DATA.map(() => 0));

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
      const eased = easeOutQuart(progress);

      setStatCounts(
        STATS_DATA.map((item) => Math.round(item.target * eased))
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

  const playClickSound = () => {
  const audio = new Audio(clickSound);
  audio.volume = 0.4;
  audio.play();
};

  return (
    <>
      <Navbar/>

      <section className="hero">
        <div className="hero-kiri">
          <h1>BALI SUNARAN.</h1>

          <p>Setiap saluran yang lancar adalah bagian dari kenyamanan 
          sehari-hari. Kami hadir untuk memberikan 
          solusi yang cepat dan tepat.
          </p>

          <div className="btn">
            <button className="btn-eksplorasi" onClick={scrollKeWhyUs}>
              Eksplorasi
            </button>

            <Link to="/hubungikami">
            <button className="btn-hubungi"
            onClick={playClickSound}>
              Hubungi Kami
            </button>
            </Link>
            </div>
        </div>

        <div className="hero-kanan">
        <img
          src={truk}
          alt="Armada truk Bali Sunaran"
          width={485}
          height={440}
          decoding="async"
          fetchPriority="high"
        />
        </div>


        
      </section>

{/* =========================
   Stats informasi
========================= */}

      <section className="stats" id="why-us" ref={statsRef}>
        <div className="container">
          {STATS_DATA.map((stat, index) => (
            <div className="kartu-informasi" key={stat.label}>
              <h2>
                {String(statCounts[index]).padStart(stat.digits, "0")}
                {stat.suffix}
              </h2>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

{/* ===============================================================================
                              Mengapa Harus Bali Sunaran
================================================================================== */}

      <section className="why-us">
        <div className="container">
          <h1>Mengapa Harus Bali Sunaran?</h1>

          <p>
            Kami berkomitmen memberikan pelayanan terbaik dengan kerja cepat,
            hasil bersih, dan harga jelas.
          </p>

          <p>
            Tim kami siap membantu kebutuhan kuras limbah Anda di seluruh Bali.
          </p>

          <div className="why-grid">
            <div className="why-card">
              <img
                src={berpengalaman}
                alt="berpengalaman"
                className="why-icon"
                width={240}
                height={360}
                loading="lazy"
                decoding="async"
              />

              <h3>Berpengalaman</h3>

              <p>
                Tim kami telah berpengalaman menangani berbagai jenis pekerjaan
                kuras limbah secara aman dan profesional.
              </p>
            </div>

            <div className="why-card">
              <img
                src={peralatan}
                alt="peralatan"
                className="why-icon"
                width={240}
                height={360}
                loading="lazy"
                decoding="async"
              />

              <h3>Peralatan Memadai</h3>

              <p>
                Menggunakan armada dan peralatan modern sehingga proses
                pekerjaan menjadi lebih cepat dan bersih.
              </p>
            </div>

            <div className="why-card">
              <img
                src={respon}
                alt="respon"
                className="why-icon"
                width={240}
                height={360}
                loading="lazy"
                decoding="async"
              />

              <h3>Respon Cepat</h3>

              <p>
                Tim siap merespon panggilan dengan cepat dan datang ke lokasi
                sesuai kebutuhan pelanggan.
              </p>
            </div>

            <div className="why-card">
              <img
                src={harga}
                alt="harga"
                className="why-icon"
                width={240}
                height={360}
                loading="lazy"
                decoding="async"
              />

              <h3>Harga Jelas</h3>

              <p>
                Harga diinformasikan sebelum pekerjaan dimulai sehingga tidak
                ada biaya tersembunyi.
              </p>
            </div>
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
    </>
  );
}

export default Beranda;
