import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import santsamaj from '../assets/santsamaj.png';

const navLinks = [
  { name: "मुख्य पृष्ठ", path: "/", icon: "🏛️" },
  { name: "सदस्य पंजीकरण", path: "/register", icon: "📝" },
  { name: "सदस्य सूची", path: "/members", icon: "👥" },
  { name: "गैलरी", path: "/gallery", icon: "🖼️" }
];

const garland = {
  height: 14,
  backgroundImage:
    "radial-gradient(circle at 7px 7px, #fde047 0 2px, #f59e0b 3px 4px, #ea580c 5px 6px, transparent 7px)",
  backgroundSize: "14px 14px",
  backgroundRepeat: "repeat-x",
};

const Navbar = () => {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 shadow-lg shadow-black/30">
      <nav className="bg-gradient-to-r from-[#2a050b] via-[#6b0f1a] to-[#2a050b] text-amber-300">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          {/* लोगो / नाम */}
          <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
            {/* logo.png को public फोल्डर में रखें */}
            <img
              src={santsamaj}
              alt="श्री साधु संत समाज कल्याण न्यास का लोगो"
              className="h-14 w-14 shrink-0 rounded-full object-contain border-2 border-amber-400 md:h-16 md:w-16"
            />
            <span className="leading-tight">
              {/* <span className="block text-xs text-amber-100/80">॥ श्री श्री 1008 ॥</span> */}
              <span className="block font-display text-lg font-bold md:text-xl">श्री साधु संत समाज कल्याण न्यास</span>
            </span>
          </Link>

          {/* डेस्कटॉप मेनू */}
          <ul className="hidden items-center gap-2 md:flex">
            {navLinks.map((l) => {
              const active = pathname === l.path;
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
                    <span aria-hidden="true">{l.icon}</span>
                    {l.name}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* मोबाइल बटन */}
          <button
            type="button"
            className="rounded-md border border-amber-300 px-3 py-2 text-xl md:hidden"
            aria-label="मेनू खोलें"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? "✕" : "☰"}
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
                  className={`flex items-center gap-3 rounded-lg px-4 py-3 text-lg ${
                    pathname === l.path ? "bg-amber-400 font-bold text-[#3d070e]" : "text-amber-200 hover:bg-amber-300/15"
                  }`}
                >
                  <span aria-hidden="true">{l.icon}</span>
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </nav>
      {/* गेंदे की माला */}
      {/* <div aria-hidden="true" style={garland} className="bg-[#2a050b]" /> */}
    </header>
  );
};

export default Navbar;