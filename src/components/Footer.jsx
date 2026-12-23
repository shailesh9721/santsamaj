import React from "react";
import { Link } from "react-router-dom";
import santsamaj from "../assets/santsamaj.png";

const links = [
  ["/", "मुख्य पृष्ठ"],
  ["/about", "हमारे बारे में"],
  ["/members", "सदस्य सूची"],
];

export default function Footer() {
  return (
    <footer className="border-t-4 border-[#b8860b] bg-gradient-to-r from-[#2a050b] via-[#6b0f1a] to-[#2a050b] text-amber-100">
      <div className="mx-auto grid max-w-5xl gap-8 px-4 py-10 md:grid-cols-[2fr_1fr_2fr]">
        <div className="flex items-start gap-3">
          <img src={santsamaj} alt="न्यास का लोगो" className="h-16 w-16 shrink-0 rounded-full" />
          <div>
            <p className="font-display text-lg font-bold text-amber-300">श्री साधु संत समाज कल्याण न्यास</p>
            <p className="text-sm">सम्पूर्ण भारत</p>
          </div>
        </div>
        <nav aria-label="फुटर">
          <h2 className="mb-2 font-bold text-amber-300">त्वरित लिंक</h2>
          <ul className="space-y-1 text-sm">
            {links.map(([to, label]) => (
              <li key={to}><Link to={to} className="hover:text-amber-300 hover:underline">{label}</Link></li>
            ))}
          </ul>
        </nav>
        <p className="text-sm leading-relaxed">सेवा, समर्पण, सद्भावना और समाज कल्याण के लिए प्रतिबद्ध।</p>
      </div>
      <p className="border-t border-amber-300/30 px-4 py-3 text-center text-xs">
        © {new Date().getFullYear()} श्री साधु संत समाज कल्याण न्यास। सर्वाधिकार सुरक्षित। ॥ जय श्री राम ॥
      </p>
    </footer>
  );
}