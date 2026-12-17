import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import WhatsAppFloat from "./components/WhatsAppFloat";
import Beranda from "./pages/Beranda";

const Layanan = lazy(() => import("./pages/Layanan"));
const AreaLayanan = lazy(() => import("./pages/AreaLayanan"));
const TentangKami = lazy(() => import("./pages/TentangKami"));
const HubungiKami = lazy(() => import("./pages/HubungiKami"));

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Beranda />} />
          <Route path="/beranda" element={<Beranda />} />
          <Route path="/layanan" element={<Layanan />} />
          <Route path="/arealayanan" element={<AreaLayanan />} />
          <Route path="/tentangkami" element={<TentangKami />} />
          <Route path="/hubungikami" element={<HubungiKami />} />
        </Routes>
      </Suspense>

      <WhatsAppFloat />
    </BrowserRouter>
  );
}


export default App;
