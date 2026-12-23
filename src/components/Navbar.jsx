import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import santsamaj from "../assets/santsamaj.png";

// साफ़ और एक जैसे आइकन (इमोजी की जगह)
const paths = {
  home: <><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V21h14V9.5" /><path d="M9.5 21v-6h5v6" /></>,
  register: <><path d="M15 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="8.5" cy="7" r="4" /><path d="M20 8v6M23 11h-6" /></>,
  members: <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
  gallery: <><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><path d="m21 15-5-5L5 21" /></>,
  menu: <><path d="M3 6h18M3 12h18M3 18h18" /></>,
  close: <><path d="M18 6 6 18M6 6l12 12" /></>,
};

const Icon = ({ name, className = "h-5 w-5" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    className={className} aria-hidden="true" focusable="false">
    {paths[name]}
  </svg>
);

const navLinks = [
  { name: "मुख्य पृष्ठ", path: "/", icon: "home" },
  { name: "सदस्य पंजीकरण", path: "/register", icon: "register" },
  { name: "सदस्य सूची", path: "/members", icon: "members" },
  { name: "गैलरी", path: "/gallery", icon: "gallery" },
];

const Navbar = () => {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  // /members/123 जैसे पेज पर भी "सदस्य सूची" चालू दिखे
  const isActive = (path) => (path === "/" ? pathname === "/" : pathname === path || pathname.startsWith(path + "/"));

  return (
    <header className="sticky top-0 z-50 shadow-lg shadow-black/30">
      <nav className="bg-gradient-to-r from-[#2a050b] via-[#6b0f1a] to-[#2a050b] text-amber-300">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2">
          {/* लोगो / नाम */}
          <Link to="/" className="flex items-center gap-3 rounded-full" onClick={() => setOpen(false)}>
            <img
              src={santsamaj}
              alt="श्री साधु संत समाज कल्याण न्यास का लोगो"
              className="h-12 w-auto shrink-0 drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)] md:h-14 rounded-full"
            />
            <span className="block font-display text-lg font-bold leading-tight md:text-xl">श्री साधु संत समाज कल्याण न्यास</span>
          </Link>

          {/* डेस्कटॉप मेनू */}
          <ul className="hidden items-center gap-1 md:flex">
            {navLinks.map((l) => {
              const active = isActive(l.path);
              return (
                <li key={l.path}>
                  <Link
                    to={l.path}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center gap-2 rounded-full px-4 py-2 font-medium transition ${
                      active
                        ? "bg-gradient-to-b from-yellow-300 to-amber-500 font-bold text-[#3d070e] shadow"
                        : "text-amber-200 hover:bg-amber-300/15"
                    }`}
                  >
                    <Icon name={l.icon} />
                    {l.name}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* मोबाइल बटन */}
          <button
            type="button"
            className="rounded-md border border-amber-300 p-2 md:hidden"
            aria-label={open ? "मेनू बंद करें" : "मेनू खोलें"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? "close" : "menu"} className="h-6 w-6" />
          </button>
        </div>

        {/* मोबाइल मेनू */}
        {open && (
          <ul className="space-y-1 border-t border-amber-300/30 px-4 pb-4 pt-2 md:hidden">
            {navLinks.map((l) => (
              <li key={l.path}>
                <Link
                  to={l.path}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(l.path) ? "page" : undefined}
                  className={`flex items-center gap-3 rounded-lg px-4 py-3 text-lg ${
                    isActive(l.path) ? "bg-amber-400 font-bold text-[#3d070e]" : "text-amber-200 hover:bg-amber-300/15"
                  }`}
                >
                  <Icon name={l.icon} className="h-6 w-6" />
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  );
};

export default Navbar;