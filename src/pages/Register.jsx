import React, { useState } from "react";
import CardFront from "../components/CardFront";
import CardBack from "../components/CardBack";

// वही रंग जो नेवबार में है
const BRAND = "bg-gradient-to-r from-[#2a050b] via-[#6b0f1a] to-[#2a050b] text-amber-300";

const fields = [
  { name: "name", label: "नाम", type: "text" },
  { name: "guruName", label: "गुरु का नाम", type: "text" },
  { name: "address", label: "पता", type: "text" },
  { name: "mobile", label: "मोबाइल नम्बर", type: "tel", extra: { maxLength: 10, inputMode: "numeric" } },
  { name: "sampraday", label: "सम्प्रदाय", type: "text" },
  { name: "akhada", label: "अखाड़ा", type: "text" },
  { name: "issueDate", label: "जारी करने की तिथि", type: "date" },
];

const Register = () => {
  const [formData, setFormData] = useState({
    name: "", guruName: "", address: "", mobile: "", sampraday: "", akhada: "", issueDate: "",
  });
  const [showBack, setShowBack] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    setShowBack(false); // कार्ड का आगे का भाग दिखाएँ
  };

  const tab = (active) =>
    `flex-1 py-2 text-sm font-bold transition ${active ? BRAND : "bg-white text-[#6b0f1a] hover:bg-amber-50"}`;

  return (
    <div className="min-h-screen bg-[#fffaf0] px-4 py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row">
        {/* बायाँ: फॉर्म */}
        <section className="w-full overflow-hidden rounded-xl border border-[#b8860b]/60 bg-white shadow-md md:w-1/2">
          <h1 className={`${BRAND} px-6 py-4 text-center font-display text-2xl font-bold`}>सदस्य पंजीकरण</h1>

          <form onSubmit={handleSubmit} className="space-y-4 p-6">
            {fields.map((f) => (
              <div key={f.name}>
                <label htmlFor={f.name} className="mb-1 block text-sm font-bold text-[#6b0f1a]">{f.label}</label>
                <input
                  id={f.name}
                  type={f.type}
                  name={f.name}
                  value={formData[f.name]}
                  onChange={handleChange}
                  {...f.extra}
                  className="w-full rounded-md border border-stone-300 px-3 py-2.5 focus:border-[#6b0f1a] focus:outline-none focus:ring-2 focus:ring-[#6b0f1a]/30"
                />
              </div>
            ))}

            <button
              type="submit"
              className={`${BRAND} w-full rounded-md py-3 text-lg font-bold shadow transition hover:brightness-125`}
            >
              कार्ड जनरेट करें
            </button>
          </form>
        </section>

        {/* दायाँ: लाइव प्रीव्यू */}
        <section className="w-full md:sticky md:top-24 md:w-1/2 md:self-start">
          <div className="mb-4 flex overflow-hidden rounded-md border border-[#6b0f1a]">
            <button type="button" onClick={() => setShowBack(false)} className={tab(!showBack)} aria-pressed={!showBack}>
              आगे का भाग
            </button>
            <button type="button" onClick={() => setShowBack(true)} className={tab(showBack)} aria-pressed={showBack}>
              पीछे का भाग
            </button>
          </div>
          <div className="flex justify-center">
            {showBack ? <CardBack data={formData} /> : <CardFront data={formData} />}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Register;