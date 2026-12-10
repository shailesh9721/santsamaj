import React from "react";
import { Link } from "react-router-dom";

const values = [
  { t: "सेवा", d: "साधु-संतों और समाज की निरंतर, निःस्वार्थ सेवा।", icon: "🪔", band: "from-orange-500 to-amber-400", ring: "ring-orange-400", text: "text-orange-700" },
  { t: "समर्पण", d: "धर्म, परंपरा और गुरुजनों के प्रति पूर्ण समर्पण।", icon: "🙏", band: "from-rose-700 to-red-500", ring: "ring-rose-400", text: "text-rose-800" },
  { t: "कल्याण", d: "सद्भावना के साथ समाज के कल्याण के कार्य।", icon: "🌳", band: "from-emerald-700 to-lime-500", ring: "ring-emerald-400", text: "text-emerald-800" },
];

const steps = [
  ["आवेदन", "फॉर्म भरें और पासपोर्ट साइज फोटो लगाएँ।", "bg-orange-400"],
  ["जाँच", "न्यास के अधिकारी विवरण की जाँच करते हैं।", "bg-amber-300"],
  ["पहचान पत्र", "स्वीकृति के बाद कार्ड नंबर के साथ पहचान पत्र जारी होता है।", "bg-lime-400"],
];

const garland = {
  height: 28,
  backgroundImage:
    "radial-gradient(circle at 14px 14px, #fde047 0 4px, #f59e0b 5px 8px, #ea580c 9px 12px, transparent 13px)",
  backgroundSize: "28px 28px",
  backgroundRepeat: "repeat-x",
};

const Home = () => (
  <div className="bg-gradient-to-b from-amber-50 via-orange-50 to-amber-100">
    {/* ---------- HERO : सूर्योदय ---------- */}
    <section className="relative overflow-hidden bg-gradient-to-b from-[#2a050b] via-[#7a1020] via-45% to-orange-500 text-center text-amber-50">
      {/* सूर्य की चमक */}
      <div
        aria-hidden="true"
        className="absolute -bottom-40 left-1/2 h-[560px] w-[560px] -translate-x-1/2 rounded-full"
        style={{ background: "radial-gradient(circle, #fef08a 0%, #fbbf24 30%, rgba(249,115,22,.5) 55%, transparent 70%)" }}
      />
      {/* घूमती किरणें */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[450px] left-1/2 h-[1000px] w-[1000px] -translate-x-1/2 motion-safe:animate-[spin_120s_linear_infinite]"
        style={{
          background: "repeating-conic-gradient(from 0deg, rgba(254,240,138,.28) 0 5deg, transparent 5deg 10deg)",
          WebkitMaskImage: "radial-gradient(circle, #000 0%, transparent 62%)",
          maskImage: "radial-gradient(circle, #000 0%, transparent 62%)",
        }}
      />
      <span aria-hidden="true" className="absolute right-6 top-4 font-display text-5xl text-amber-300">ॐ</span>
      <span aria-hidden="true" className="absolute left-6 top-4 font-display text-5xl text-amber-300">🚩</span>

      <div className="relative mx-auto max-w-4xl px-4 pb-44 pt-16 md:pt-24">
        <p className="font-display text-xl text-amber-300">॥ जय श्री राम ॥</p>
        {/* <p className="mt-1 text-sm text-amber-100/80">॥ श्री श्री 1008 ॥</p> */}

        <h1 className="mt-4 bg-gradient-to-b from-yellow-100 via-amber-300 to-orange-400 bg-clip-text font-display text-5xl font-bold leading-[1.15] text-transparent drop-shadow-[0_4px_10px_rgba(0,0,0,.45)] md:text-7xl">
          श्री साधु संत समाज
          <br />
          कल्याण न्यास
        </h1>

        <p className="mx-auto mt-5 inline-block rounded-full border-2 border-amber-300 bg-black/25 px-6 py-1 font-display text-lg text-amber-100">
          सम्पूर्ण भारत
        </p>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-amber-50">
          सेवा, समर्पण, सद्भावना और समाज कल्याण के लिए प्रतिबद्ध। सदस्य बनें और अपना अधिकृत पहचान पत्र पाएँ।
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Link to="/register" className="rounded-lg bg-gradient-to-b from-yellow-300 to-amber-500 px-8 py-3.5 text-lg font-bold text-[#3d070e] shadow-lg shadow-black/40 transition hover:brightness-110">
            नया सदस्य जोड़ें
          </Link>
          <Link to="/members" className="rounded-lg border-2 border-amber-300 bg-black/20 px-8 py-3.5 text-lg font-bold text-amber-200 transition hover:bg-amber-300/20">
            सदस्य सूची देखें
          </Link>
        </div>
      </div>

      {/* मंदिर की छाया-आकृति */}
      <svg aria-hidden="true" viewBox="0 0 1200 120" preserveAspectRatio="none" className="absolute bottom-0 left-0 h-24 w-full fill-[#2a050b] md:h-32">
        <path d="M0 120V100H180L200 75L220 100H300L325 62L350 100H430L470 55L510 30L550 12L600 0L650 12L690 30L730 55L770 100H850L875 62L900 100H980L1000 75L1020 100H1200V120Z" />
      </svg>
    </section>

    {/* गेंदे की माला */}
    <div aria-hidden="true" style={garland} className="bg-[#2a050b]" />

    {/* ---------- मूल्य ---------- */}
    <section className="mx-auto grid max-w-5xl gap-6 px-4 py-14 md:grid-cols-3">
      {values.map((v) => (
        <div key={v.t} className="overflow-hidden rounded-2xl border border-amber-300 bg-white shadow-lg">
          <div className={`h-3 bg-gradient-to-r ${v.band}`} />
          <div className="p-7 text-center">
            <div className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br ${v.band} text-3xl ring-4 ${v.ring}/50`}>
              <span aria-hidden="true">{v.icon}</span>
            </div>
            <h2 className={`mt-4 font-display text-2xl font-bold ${v.text}`}>{v.t}</h2>
            <p className="mt-2 leading-relaxed text-stone-700">{v.d}</p>
          </div>
        </div>
      ))}
    </section>

    {/* ---------- सदस्यता प्रक्रिया ---------- */}
    <section className="bg-gradient-to-br from-[#3d070e] via-[#6b0f1a] to-[#8a1c1c] py-14 text-amber-50">
      <div className="mx-auto max-w-5xl px-4">
        <h2 className="text-center font-display text-3xl font-bold text-amber-300">सदस्यता कैसे मिलती है</h2>
        <ol className="mt-12 grid gap-10 md:grid-cols-3">
          {steps.map(([t, d, c], i) => (
            <li key={t} className="relative rounded-xl border border-amber-300/50 bg-black/25 p-6 text-center">
              <span className={`absolute -top-5 left-1/2 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full ${c} font-display text-xl font-bold text-[#3d070e] ring-4 ring-[#6b0f1a]`}>
                {i + 1}
              </span>
              <h3 className="mt-3 font-display text-xl font-bold text-amber-300">{t}</h3>
              <p className="mt-2 leading-relaxed text-amber-50/90">{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
    <div aria-hidden="true" style={garland} className="bg-[#6b0f1a]" />

    {/* ---------- अंतिम आह्वान ---------- */}
    <section className="mx-auto max-w-3xl px-4 py-14 text-center">
      <div className="rounded-3xl border-4 border-double border-amber-500 bg-gradient-to-br from-orange-400 via-amber-300 to-yellow-200 p-10 shadow-2xl shadow-orange-300/50">
        <h2 className="font-display text-3xl font-bold text-[#3d070e]">न्यास परिवार से जुड़ें</h2>
        <p className="mt-3 text-lg text-[#4a1a10]">आज ही आवेदन करें और सेवा के इस पवित्र कार्य का हिस्सा बनें।</p>
        <Link to="/register" className="mt-6 inline-block rounded-lg bg-[#5c0e17] px-8 py-3.5 text-lg font-bold text-amber-300 shadow-lg transition hover:bg-[#3d070e]">
          अभी आवेदन करें
        </Link>
        <p className="mt-6 font-display text-xl text-[#5c0e17]">॥ जय श्री राम ॥</p>
      </div>
    </section>
  </div>
);

export default Home;