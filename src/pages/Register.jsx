import React, { useState } from "react";
import CardFront from "../components/CardFront";
import CardBack from "../components/CardBack";

const BRAND = "bg-gradient-to-r from-[#2a050b] via-[#6b0f1a] to-[#2a050b] text-amber-300";
const today = () => new Date().toISOString().slice(0, 10);
const empty = () => ({ name: "", guruName: "", address: "", mobile: "", sampraday: "", akhada: "", issueDate: today(), photo: "", cardNo: "" });

const fields = [
  { name: "name", label: "नाम", type: "text", required: true },
  { name: "guruName", label: "गुरु का नाम", type: "text", required: true },
  { name: "address", label: "पता", type: "text", required: true },
  { name: "mobile", label: "मोबाइल नम्बर", type: "tel", required: true, extra: { maxLength: 10, inputMode: "numeric", pattern: "[6-9][0-9]{9}", title: "10 अंकों का सही मोबाइल नंबर" } },
  { name: "sampraday", label: "सम्प्रदाय", type: "text" },
  { name: "akhada", label: "अखाड़ा", type: "text" },
  { name: "issueDate", label: "जारी करने की तिथि", type: "date", required: true },
];

const inputCls = "w-full rounded-md border border-stone-300 px-3 py-2.5 focus:border-[#6b0f1a] focus:outline-none focus:ring-2 focus:ring-[#6b0f1a]/30 disabled:bg-stone-100";

const Register = () => {
  const [formData, setFormData] = useState(empty());
  const [photoFile, setPhotoFile] = useState(null);
  const [showBack, setShowBack] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);
  const [saved, setSaved] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handlePhoto = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    if (f.size > 5 * 1024 * 1024) { e.target.value = ""; return setMsg({ err: "फोटो 5MB से छोटी चुनें" }); }
    setMsg(null);
    setPhotoFile(f);
    setFormData({ ...formData, photo: URL.createObjectURL(f) }); // कार्ड में तुरंत दिखे
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!photoFile) return setMsg({ err: "पासपोर्ट साइज फोटो लगाएँ" });
    setBusy(true);
    setMsg(null);
    try {
      const fd = new FormData();
      ["name", "guruName", "address", "mobile", "sampraday", "akhada", "issueDate"].forEach((k) => fd.append(k, formData[k]));
      fd.append("photo", photoFile);
      const r = await fetch("/api/members", { method: "POST", body: fd });
      const d = await r.json();
      if (!r.ok) return setMsg({ err: d.message || "कुछ गड़बड़ हुई, दोबारा कोशिश करें" });
      // सर्वर से मिला कार्ड नंबर और फोटो कार्ड में भरें
      setFormData({ ...formData, cardNo: d.cardNo, photo: d.photo || formData.photo, issueDate: d.issueDate.slice(0, 10) });
      setSaved(true);
      setShowBack(false);
      setMsg({ ok: `पंजीकरण सफल! कार्ड नंबर: ${d.cardNo}` });
    } catch {
      setMsg({ err: "सर्वर से संपर्क नहीं हो पाया। इंटरनेट या सर्वर जाँचें।" });
    } finally {
      setBusy(false);
    }
  };

  const reset = () => { setFormData(empty()); setPhotoFile(null); setSaved(false); setMsg(null); setShowBack(false); };

  const tab = (active) =>
    `flex-1 py-2 text-sm font-bold transition ${active ? BRAND : "bg-white text-[#6b0f1a] hover:bg-amber-50"}`;

  return (
    <div className="min-h-screen bg-[#fffaf0] px-4 py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row">
        {/* बायाँ: फॉर्म */}
        <section className="w-full overflow-hidden rounded-xl border border-[#b8860b]/60 bg-white shadow-md md:w-1/2">
          <h1 className={`${BRAND} px-6 py-4 text-center font-display text-2xl font-bold`}>सदस्य पंजीकरण</h1>

          <form onSubmit={handleSubmit} className="p-6">
            <fieldset disabled={saved || busy} className="space-y-4">
              {fields.map((f) => (
                <div key={f.name}>
                  <label htmlFor={f.name} className="mb-1 block text-sm font-bold text-[#6b0f1a]">
                    {f.label}{f.required && <span className="text-red-700"> *</span>}
                  </label>
                  <input id={f.name} type={f.type} name={f.name} value={formData[f.name]} onChange={handleChange}
                    required={f.required} {...f.extra} className={inputCls} />
                </div>
              ))}

              <div>
                <label htmlFor="photo" className="mb-1 block text-sm font-bold text-[#6b0f1a]">
                  पासपोर्ट साइज फोटो <span className="text-red-700">*</span>
                </label>
                <input id="photo" type="file" accept="image/*" onChange={handlePhoto}
                  className="w-full text-sm file:mr-3 file:rounded file:border-0 file:bg-[#6b0f1a] file:px-4 file:py-2 file:font-bold file:text-amber-300" />
              </div>
            </fieldset>

            {msg && (
              <p role="status" className={`mt-4 rounded-md px-3 py-2 text-sm font-bold ${msg.ok ? "bg-green-50 text-green-800" : "bg-red-50 text-red-700"}`}>
                {msg.ok || msg.err}
              </p>
            )}

            {!saved ? (
              <button type="submit" disabled={busy}
                className={`${BRAND} mt-5 w-full rounded-md py-3 text-lg font-bold shadow transition hover:brightness-125 disabled:opacity-60`}>
                {busy ? "सहेजा जा रहा है…" : "सहेजें और कार्ड जनरेट करें"}
              </button>
            ) : (
              <div className="mt-5 flex gap-3">
                <button type="button" onClick={() => window.print()} className={`${BRAND} flex-1 rounded-md py-3 font-bold`}>कार्ड प्रिंट करें</button>
                <button type="button" onClick={reset} className="flex-1 rounded-md border border-[#6b0f1a] py-3 font-bold text-[#6b0f1a] hover:bg-amber-50">नया पंजीकरण</button>
              </div>
            )}
          </form>
        </section>

        {/* दायाँ: लाइव प्रीव्यू */}
        <section className="w-full md:sticky md:top-24 md:w-1/2 md:self-start">
          <div className="mb-4 flex overflow-hidden rounded-md border border-[#6b0f1a]">
            <button type="button" onClick={() => setShowBack(false)} className={tab(!showBack)} aria-pressed={!showBack}>आगे का भाग</button>
            <button type="button" onClick={() => setShowBack(true)} className={tab(showBack)} aria-pressed={showBack}>पीछे का भाग</button>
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