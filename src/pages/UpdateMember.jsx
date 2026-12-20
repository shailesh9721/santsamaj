import React, { useState } from "react";
import { Link } from "react-router-dom";

const BRAND = "bg-gradient-to-r from-[#2a050b] via-[#6b0f1a] to-[#2a050b] text-amber-300";
const inputCls = "w-full rounded-md border border-stone-300 px-3 py-2.5 focus:border-[#6b0f1a] focus:outline-none focus:ring-2 focus:ring-[#6b0f1a]/30";
const editable = [["name", "नाम"], ["guruName", "गुरु का नाम"], ["address", "पता"], ["sampraday", "सम्प्रदाय"], ["akhada", "अखाड़ा"]];
const statusInfo = {
  pending: ["आपका आवेदन अभी जाँच में है। स्वीकृत होने पर आप सदस्य सूची में दिखेंगे।", "bg-amber-50 text-amber-800"],
  rejected: ["आपका आवेदन स्वीकृत नहीं हुआ। कृपया न्यास से संपर्क करें।", "bg-red-50 text-red-700"],
};

// ध्यान दें: Field और Msg कंपोनेंट के बाहर बनाए गए हैं।
// अंदर बनाने पर हर अक्षर दबाने पर वे नए सिरे से बनते हैं और कर्सर हट जाता है।
const Field = ({ htmlFor, label, ...p }) => (
  <div>
    <label htmlFor={htmlFor} className="mb-1 block text-sm font-bold text-[#6b0f1a]">{label}</label>
    <input id={htmlFor} className={inputCls} {...p} />
  </div>
);

const Msg = ({ msg }) => msg && (
  <p role="status" className={`mt-4 rounded-md px-3 py-2 text-sm font-bold ${msg.ok ? "bg-green-50 text-green-800" : "bg-red-50 text-red-700"}`}>{msg.ok || msg.err}</p>
);

const UpdateMember = () => {
  const [step, setStep] = useState(1);
  const [id, setId] = useState({ cardNo: "", mobile: "" });
  const [form, setForm] = useState({});
  const [photoFile, setPhotoFile] = useState(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);
  // कार्ड नंबर भूल गए
  const [forgot, setForgot] = useState(new URLSearchParams(window.location.search).get("forgot") === "1");
  const [fg, setFg] = useState({ mobile: "", name: "" });

  const post = (url, body) => fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });

  const findCard = async (e) => {
    e.preventDefault();
    setBusy(true); setMsg(null);
    try {
      const r = await post("/api/members/forgot-card", fg);
      const d = await r.json();
      if (!r.ok) return setMsg({ err: d.message });
      setId({ cardNo: d.cardNo, mobile: fg.mobile.trim() });
      setForgot(false);
      setMsg({ ok: `आपका कार्ड नंबर: ${d.cardNo} (इसे कहीं लिख लें)। नीचे आगे बढ़ें दबाएँ।` });
    } catch { setMsg({ err: "सर्वर से संपर्क नहीं हो पाया" }); }
    finally { setBusy(false); }
  };

  const lookup = async (e) => {
    e.preventDefault();
    setBusy(true); setMsg(null);
    try {
      const r = await post("/api/members/lookup", id);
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

  return (
    <div className="min-h-screen bg-[#fffaf0] px-4 py-8">
      <div className="mx-auto max-w-lg overflow-hidden rounded-xl border border-[#b8860b]/60 bg-white shadow-md">
        <h1 className={`${BRAND} px-6 py-4 text-center font-display text-2xl font-bold`}>अपनी जानकारी बदलें</h1>

        {step === 1 ? (
          <div className="p-6">
            <form onSubmit={lookup} className="space-y-4">
              <p className="text-sm text-stone-600">अपनी पहचान के लिए पहचान पत्र का नंबर और पंजीकृत मोबाइल नंबर डालें।</p>
              <Field htmlFor="cardNo" label="कार्ड नंबर" required placeholder="SSSKN-2026-0001" value={id.cardNo} onChange={(e) => setId({ ...id, cardNo: e.target.value })} />
              <Field htmlFor="mobile" label="पंजीकृत मोबाइल नंबर" required type="tel" inputMode="numeric" maxLength={10} value={id.mobile} onChange={(e) => setId({ ...id, mobile: e.target.value })} />
              <button disabled={busy} className={`${BRAND} w-full rounded-md py-3 font-bold disabled:opacity-60`}>{busy && !forgot ? "जाँच हो रही है…" : "आगे बढ़ें"}</button>
            </form>

            <button type="button" onClick={() => { setForgot(!forgot); setMsg(null); }} aria-expanded={forgot}
              className="mt-4 w-full rounded-md border-2 border-[#6b0f1a] py-2.5 font-bold text-[#6b0f1a] hover:bg-amber-50">कार्ड नंबर भूल गए? यहाँ पता करें</button>

            {forgot && (
              <form onSubmit={findCard} className="mt-3 space-y-3 rounded-lg border border-[#b8860b]/50 bg-[#fffaf0] p-4">
                <p className="text-sm text-stone-600">पंजीकरण के समय का मोबाइल नंबर और अपना पूरा नाम डालें।</p>
                <Field htmlFor="fgMobile" label="मोबाइल नंबर" required type="tel" inputMode="numeric" maxLength={10} value={fg.mobile} onChange={(e) => setFg({ ...fg, mobile: e.target.value })} />
                <Field htmlFor="fgName" label="पूरा नाम (जैसा पंजीकरण में था)" required value={fg.name} onChange={(e) => setFg({ ...fg, name: e.target.value })} />
                <button disabled={busy} className={`${BRAND} w-full rounded-md py-2.5 font-bold disabled:opacity-60`}>{busy ? "खोज रहे हैं…" : "मेरा कार्ड नंबर बताएँ"}</button>
              </form>
            )}
            <Msg msg={msg} />
          </div>
        ) : (
          <form onSubmit={save} className="space-y-4 p-6">
            {statusInfo[form.status] && <p role="status" className={`rounded-md px-3 py-2 text-sm font-bold ${statusInfo[form.status][1]}`}>{statusInfo[form.status][0]}</p>}
            <div className="flex items-center gap-4">
              {form.photo && <img src={form.photo} alt={form.name} className="h-24 w-20 rounded border-2 border-[#b8860b] object-cover" />}
              <p className="text-sm text-stone-600">कार्ड नंबर: <b className="text-[#6b0f1a]">{form.cardNo}</b><br />मोबाइल नंबर और कार्ड नंबर नहीं बदले जा सकते।</p>
            </div>
            {editable.map(([k, label]) => (
              <Field key={k} htmlFor={k} label={label} required={["name", "guruName", "address"].includes(k)} value={form[k] || ""} onChange={(e) => setForm({ ...form, [k]: e.target.value })} />
            ))}
            <div>
              <label htmlFor="photo" className="mb-1 block text-sm font-bold text-[#6b0f1a]">नई फोटो (वैकल्पिक)</label>
              <input id="photo" type="file" accept="image/*" onChange={(e) => setPhotoFile(e.target.files[0])}
                className="w-full text-sm file:mr-3 file:rounded file:border-0 file:bg-[#6b0f1a] file:px-4 file:py-2 file:font-bold file:text-amber-300" />
            </div>
            <button disabled={busy} className={`${BRAND} w-full rounded-md py-3 font-bold disabled:opacity-60`}>{busy ? "सहेजा जा रहा है…" : "बदलाव सहेजें"}</button>
            <Msg msg={msg} />
          </form>
        )}
        <p className="border-t border-stone-200 py-3 text-center text-sm"><Link to="/members" className="text-[#6b0f1a] underline">← सदस्य सूची पर लौटें</Link></p>
      </div>
    </div>
  );
};

export default UpdateMember;