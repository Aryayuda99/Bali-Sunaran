import "./Navbar.css";
import "../css/NavbarResponsive.css";
import logo from "../assets/bali_sunaran_logo_transparent.webp";
import { NavLink, Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { Moon, Sun } from "lucide-react";

const THEME_STORAGE_KEY = "bali-sunaran-theme";

const NAV_ITEMS = [
  { to: "/beranda", label: "Beranda" },
  { to: "/layanan", label: "Layanan" },
  { to: "/arealayanan", label: "Area Layanan" },
  { to: "/tentangkami", label: "Tentang Kami" },
];

function getInitialTheme() {
  if (typeof document !== "undefined" && document.documentElement.dataset.theme) {
    return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
  }
  try {
    return localStorage.getItem(THEME_STORAGE_KEY) === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

function Navbar({ transparent = true }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState(getInitialTheme);
  const navLinksRef = useRef(null);
  const [hoverPill, setHoverPill] = useState({
    left: 0,
    top: 0,
    width: 0,
    height: 0,
    visible: false,
    gliding: false,
  });

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const moveHoverPill = (targetEl) => {
    const listEl = navLinksRef.current;
    if (!listEl || !targetEl || window.innerWidth <= 768) return;

    const listRect = listEl.getBoundingClientRect();
    const itemRect = targetEl.getBoundingClientRect();

    setHoverPill((prev) => ({
      left: itemRect.left - listRect.left,
      top: itemRect.top - listRect.top,
      width: itemRect.width,
      height: itemRect.height,
      visible: true,
      gliding: prev.visible,
    }));
  };

  const hideHoverPill = () => {
    setHoverPill((prev) => ({ ...prev, visible: false }));
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navClassName = [
    "navbar",
    transparent && !scrolled ? "transparent" : "",
    scrolled ? "scrolled" : "",
    menuOpen ? "menu-open" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const isDark = theme === "dark";

  return (
    <nav className={navClassName}>
      <img
        className="logo"
        src={logo}
        alt="Logo Bali Sunaran"
        width={320}
        height={213}
        decoding="async"
        fetchPriority="high"
      />

      <ul
        ref={navLinksRef}
        className={`nav-links${menuOpen ? " open" : ""}`}
        onMouseLeave={hideHoverPill}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) {
            hideHoverPill();
          }
        }}
      >
        <li
          className={`nav-glass-pill${hoverPill.visible ? " is-visible" : ""}${hoverPill.gliding ? " is-gliding" : ""}`}
          aria-hidden="true"
          style={{
            width: `${hoverPill.width}px`,
            height: `${hoverPill.height}px`,
            transform: `translate3d(${hoverPill.left}px, ${hoverPill.top}px, 0) scale(${hoverPill.visible ? 1 : 0.94})`,
          }}
        />

        {NAV_ITEMS.map((item) => (
          <li key={item.to}>
            <NavLink
              to={item.to}
              onClick={closeMenu}
              onMouseEnter={(e) => moveHoverPill(e.currentTarget)}
              onFocus={(e) => moveHoverPill(e.currentTarget)}
            >
              {item.label}
            </NavLink>
          </li>
        ))}

        <li className="mobile-contact">
          <NavLink to="/hubungikami" onClick={closeMenu}>
            Hubungi Kami
          </NavLink>
        </li>
      </ul>

      <div className="navbar-actions">
        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={isDark ? "Aktifkan light mode" : "Aktifkan dark mode"}
          title={isDark ? "Light Mode" : "Dark Mode"}
        >
          {isDark ? <Sun size={19} /> : <Moon size={19} />}
        </button>

        <Link to="/hubungikami" className="nav-cta-link" onClick={closeMenu}>
          <button type="button" className="nav-cta-btn">
            Hubungi Kami
          </button>
        </Link>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
