import { Link, NavLink, useLocation } from "react-router-dom";
import gsap from "gsap";
import { useEffect, useRef, useState } from "react";
import StaggeredMenu from "./StaggeredMenu";

function Nav() {
  const navRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);


  /* ---------- DESKTOP NAV ITEMS (UNCHANGED) ---------- */
  const desktopNavItems = [
    { label: "Home", link: "/" },
    { label: "Events", link: "/events" },
    { label: "Archives", link: "/archives" },
    {
      label: "Members",
      dropdown: [
        { label: "Core Team", link: "/core" },
        { label: "Developers", link: "/devs" },
      ],
    },
  ];

  /* ---------- MOBILE MENU (EXACT ORDER YOU ASKED) ---------- */
  const mobileMenuItems = [
    { label: "Home", link: "/" },
    { label: "Events", link: "/events" },
    { label: "Archives", link: "/archives" },
    { label: "Core Team", link: "/core" },
    { label: "Developers", link: "/devs" },
  ];

  /* ---------- Mobile detection ---------- */
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  /* ---------- GSAP hover ---------- */
  useEffect(() => {
    if (isMobile) return undefined;

    const listeners = [];
    gsap.utils.toArray(".nav-link").forEach((link) => {
      const label = link.querySelector(".en-label");
      if (!label) return;

      const enter = () => gsap.to(label, { y: -4, scale: 0.92, duration: 0.2 });
      const leave = () => gsap.to(label, { y: 0, scale: 1, duration: 0.2 });
      link.addEventListener("mouseenter", enter);
      link.addEventListener("mouseleave", leave);
      listeners.push({ link, enter, leave });
    });

    return () => {
      listeners.forEach(({ link, enter, leave }) => {
        link.removeEventListener("mouseenter", enter);
        link.removeEventListener("mouseleave", leave);
      });
    };
  }, [isMobile]);

  /* ================= MOBILE ================= */
  if (isMobile) {
    return (
      <StaggeredMenu
        position="right"
        isFixed
        logoUrl="/images/favicon.png"   /* ✅ logo only on phone */
        items={mobileMenuItems}         /* ✅ correct mobile menu */
        headerRight={
          null
        }
      />
    );
  }

  /* ================= DESKTOP ================= */
  return (
    <nav ref={navRef} className="hidden md:block fixed top-3 left-1/2 -translate-x-1/2 z-50">
  <div
    className="
      flex items-center justify-between gap-6
      px-6 md:px-10 lg:px-16 py-2
      w-[95vw] max-w-[1200px]
      rounded-full
      bg-gradient-to-b from-[#1a1a1a]/80 to-[#0b0b0b]/80
      border border-white/10 backdrop-blur-lg
      text-white/90 text-[0.95rem]
      max-[1000px]:text-[0.87rem] 
      max-[940px]:text-[0.78rem]
    "
  >
        <div className="flex items-center gap-8 whitespace-nowrap max-[940px]:gap-6 max-[870px]:gap-4">
          {desktopNavItems.map((item) => (
            <DropdownNavItem key={item.label} item={item} />
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Link to="/events" className="rounded-full border border-white/20 bg-white/5 px-4 py-1.5 hover:bg-white/10 transition">Explore</Link>
        </div>
      </div>
    </nav>
  );
}

/* ---------- Dropdown Item ---------- */
function DropdownNavItem({ item }) {
  const hasDropdown = !!item.dropdown;
  const [open, setOpen] = useState(false);
  const closeTimer = useRef(null);

  return (
    <div
      className="relative"
      onMouseEnter={() => {
        clearTimeout(closeTimer.current);
        setOpen(true);
      }}
      onMouseLeave={() => {
        closeTimer.current = setTimeout(() => setOpen(false), 220);
      }}
    >
      <NavLink
        to={item.link || item.dropdown?.[0]?.link}
        className="nav-link px-3 py-1.5 rounded-full
                   transition-all duration-300
                   bg-white/5
                   hover:bg-white/10
                   hover:shadow-[0_0_18px_rgba(255,0,64,0.55)]"
      >
        <span className="en-label">
          {item.label}
          {hasDropdown && " ▾"}
        </span>
      </NavLink>

      {hasDropdown && (
        <div
          className={`absolute left-1/2 -translate-x-1/2 mt-2
                      rounded-xl bg-black/85 border border-white/10
                      backdrop-blur-xl transition
                      ${
                        open
                          ? "opacity-100 pointer-events-auto"
                          : "opacity-0 pointer-events-none"
                      }`}
        >
          {item.dropdown.map((d) => (
            <NavLink
              key={d.label}
              to={d.link}
              className="block px-4 py-3 hover:bg-white/10 rounded-xl"
            >
              {d.label}
            </NavLink>
          ))}
        </div>
      )}
    </div>
  );
}

export default Nav;
