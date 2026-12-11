import React, { useState } from "react";
import { Link } from "react-router-dom";

const BRAND = "bg-gradient-to-r from-[#2a050b] via-[#6b0f1a] to-[#2a050b] text-amber-300";
const inputCls = "w-full rounded-md border border-stone-300 px-3 py-2.5 focus:border-[#6b0f1a] focus:outline-none focus:ring-2 focus:ring-[#6b0f1a]/30";
const editable = [
  ["name", "नाम"], ["guruName", "गुरु का नाम"], ["address", "पता"], ["sampraday", "सम्प्रदाय"], ["akhada", "अखाड़ा"],
];

const UpdateMember = () => {
  const [step, setStep] = useState(1);
  const [id, setId] = useState({ cardNo: "", mobile: "" });
  const [form, setForm] = useState({});
  const [photoFile, setPhotoFile] = useState(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);

  const lookup = async (e) => {
    e.preventDefault();
    setBusy(true); setMsg(null);
    try {
      const r = await fetch("/api/members/lookup", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(id) });
      const d = await r.json();
      if (!r.ok) return setMsg({ err: d.message });
      setForm(d); setStep(2);
    } catch { setMsg({ err: "सर्वर से संपर्क नहीं हो पाया" }); }
    finally { setBusy(false); }
  };

  const save = async (e) => {
    e.preventDefault();
    setBusy(true); setMsg(null);
    try {
      const fd = new FormData();
      fd.append("mobile", id.mobile.trim());
      editable.forEach(([k]) => fd.append(k, form[k] || ""));
      if (photoFile) fd.append("photo", photoFile);
      const r = await fetch(`/api/members/by-card/${encodeURIComponent(id.cardNo.trim())}`, { method: "PUT", body: fd });
      const d = await r.json();
      if (!r.ok) return setMsg({ err: d.message });
      setForm(d); setPhotoFile(null); setMsg({ ok: "जानकारी सफलतापूर्वक बदल दी गई" });
    } catch { setMsg({ err: "सर्वर से संपर्क नहीं हो पाया" }); }
    finally { setBusy(false); }
  };

  const Msg = () => msg && (
    <p role="status" className={`mt-4 rounded-md px-3 py-2 text-sm font-bold ${msg.ok ? "bg-green-50 text-green-800" : "bg-red-50 text-red-700"}`}>{msg.ok || msg.err}</p>
  );

  return (
    <div className="min-h-screen bg-[#fffaf0] px-4 py-8">
      <div className="mx-auto max-w-lg overflow-hidden rounded-xl border border-[#b8860b]/60 bg-white shadow-md">
        <h1 className={`${BRAND} px-6 py-4 text-center font-display text-2xl font-bold`}>अपनी जानकारी बदलें</h1>

        {step === 1 ? (
          <form onSubmit={lookup} className="space-y-4 p-6">
            <p className="text-sm text-stone-600">अपनी पहचान के लिए पहचान पत्र का नंबर और पंजीकृत मोबाइल नंबर डालें।</p>
            <div>
              <label htmlFor="cardNo" className="mb-1 block text-sm font-bold text-[#6b0f1a]">कार्ड नंबर</label>
              <input id="cardNo" required placeholder="SSSKN-2026-0001" value={id.cardNo} onChange={(e) => setId({ ...id, cardNo: e.target.value })} className={inputCls} />
            </div>
            <div>
              <label htmlFor="mobile" className="mb-1 block text-sm font-bold text-[#6b0f1a]">पंजीकृत मोबाइल नंबर</label>
              <input id="mobile" required type="tel" inputMode="numeric" maxLength={10} value={id.mobile} onChange={(e) => setId({ ...id, mobile: e.target.value })} className={inputCls} />
            </div>
            <button disabled={busy} className={`${BRAND} w-full rounded-md py-3 font-bold disabled:opacity-60`}>{busy ? "जाँच हो रही है…" : "आगे बढ़ें"}</button>
            <Msg />
          </form>
        ) : (
          <form onSubmit={save} className="space-y-4 p-6">
            <div className="flex items-center gap-4">
              {form.photo && <img src={form.photo} alt={form.name} className="h-24 w-20 rounded border-2 border-[#b8860b] object-cover" />}
              <p className="text-sm text-stone-600">कार्ड नंबर: <b className="text-[#6b0f1a]">{form.cardNo}</b><br />मोबाइल नंबर और कार्ड नंबर नहीं बदले जा सकते।</p>
            </div>
            {editable.map(([k, label]) => (
              <div key={k}>
                <label htmlFor={k} className="mb-1 block text-sm font-bold text-[#6b0f1a]">{label}</label>
                <input id={k} value={form[k] || ""} required={["name", "guruName", "address"].includes(k)} onChange={(e) => setForm({ ...form, [k]: e.target.value })} className={inputCls} />
              </div>
            ))}
            <div>
              <label htmlFor="photo" className="mb-1 block text-sm font-bold text-[#6b0f1a]">नई फोटो (वैकल्पिक)</label>
              <input id="photo" type="file" accept="image/*" onChange={(e) => setPhotoFile(e.target.files[0])}
                className="w-full text-sm file:mr-3 file:rounded file:border-0 file:bg-[#6b0f1a] file:px-4 file:py-2 file:font-bold file:text-amber-300" />
            </div>
            <button disabled={busy} className={`${BRAND} w-full rounded-md py-3 font-bold disabled:opacity-60`}>{busy ? "सहेजा जा रहा है…" : "बदलाव सहेजें"}</button>
            <Msg />
          </form>
        )}
        <p className="border-t border-stone-200 py-3 text-center text-sm"><Link to="/members" className="text-[#6b0f1a] underline">← सदस्य सूची पर लौटें</Link></p>
      </div>
    </div>
  );
};

export default UpdateMember;