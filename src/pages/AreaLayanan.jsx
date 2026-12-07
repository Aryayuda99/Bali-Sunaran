import { useState } from "react";
import { MapPin, CheckCircle2, ArrowRight } from "lucide-react";
import "../css/AreaLayanan.css";
import "../css/AreaLayananResponsive.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BaliMap from "../components/BaliMap";

const SERVICE_AREAS = [
  {
    id: "denpasar",
    name: "Denpasar",
    districts: [
      "Denpasar Barat",
      "Denpasar Timur",
      "Denpasar Utara",
      "Denpasar Selatan",
    ],
  },
  {
    id: "badung",
    name: "Badung",
    districts: [
      "Kuta",
      "Kuta Utara",
      "Kuta Selatan",
      "Mengwi",
      "Abiansemal",
      "Petang",
    ],
  },
  {
    id: "tabanan",
    name: "Tabanan",
    districts: [
      "Tabanan",
      "Kediri",
      "Kerambitan",
      "Selemadeg",
      "Baturiti",
      "Penebel",
      "Marga",
    ],
  },
  {
    id: "gianyar",
    name: "Gianyar",
    districts: [
      "Gianyar",
      "Blahbatuh",
      "Sukawati",
      "Tampaksiring",
      "Ubud",
      "Tegallalang",
      "Payangan",
    ],
  },
  {
    id: "klungkung",
    name: "Klungkung",
    districts: [
      "Klungkung",
      "Banjarangkan",
      "Dawan",
    ],
  },
  {
    id: "karangasem",
    name: "Karangasem",
    districts: [
      "Candidasa",
      "Padangbai",
    ],
  },
];

function AreaLayanan() {
  const [selectedAreaId, setSelectedAreaId] = useState("denpasar");

  const activeArea =
    SERVICE_AREAS.find((area) => area.id === selectedAreaId) || SERVICE_AREAS[0];

  const whatsappUrl = `https://wa.me/6281934362988?text=${encodeURIComponent(
    `Halo Bali Sunaran, saya ingin menanyakan ketersediaan layanan di area ${activeArea.name}.`
  )}`;

  return (
    <>
      <Navbar />

      <main className="area-layanan">
        <div className="area-container">
          <div className="area-layout">
            <div className="area-info">
              <header className="area-header">
                <h2>Area Layanan Kami</h2>
                <h1>Bali Sunaran</h1>
                <p className="area-deskripsi">
                  Lihat jangkauan layanan kami yang siap membantu kebutuhan
                  kuras limbah dan sedot WC untuk rumah, villa, restoran, hotel,
                  dan tempat usaha Anda di Bali.
                </p>
              </header>

              <div className="area-selector">
                <span className="area-label">PILIH AREA</span>

                <div className="area-pills" role="tablist" aria-label="Pilih Area Layanan">
                  {SERVICE_AREAS.map((area) => {
                    const isActive = area.id === activeArea.id;
                    return (
                      <button
                        key={area.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        className={`area-pill ${isActive ? "is-active" : ""}`}
                        onClick={() => setSelectedAreaId(area.id)}
                      >
                        {area.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="area-detail-card" role="tabpanel">
                <div className="area-detail-header">
                  <div className="area-detail-identity">
                    <div className="area-icon-badge" aria-hidden="true">
                      <MapPin size={22} />
                    </div>

                    <div>
                      <span className="area-detail-label">AREA TERPILIH</span>
                      <h3>{activeArea.name}</h3>
                    </div>
                  </div>

                  <span className="area-count-badge">
                    {activeArea.districts.length} Area
                  </span>
                </div>

                <div className="area-detail-divider" />

                <ul
                  className={`area-district-list ${
                    activeArea.districts.length > 4 ? "is-two-col" : ""
                  }`}
                >
                  {activeArea.districts.map((district) => (
                    <li key={district}>
                      <CheckCircle2 size={16} className="district-icon" aria-hidden="true" />
                      <span>{district}</span>
                    </li>
                  ))}
                </ul>

                <div className="area-detail-footer">
                  <span className="area-not-found">Tidak menemukan area Anda?</span>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="area-cta-link"
                  >
                    <span>Tanyakan ketersediaan</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="area-map-panel">
              <BaliMap
                selectedArea={activeArea.id}
                onSelectArea={setSelectedAreaId}
              />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default AreaLayanan;
