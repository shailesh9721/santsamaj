import React, { useState } from "react";
import { PrintButton } from "./PrintableCards";

const BRAND = "bg-gradient-to-r from-[#2a050b] via-[#6b0f1a] to-[#2a050b] text-amber-300";

// सदस्य के पेज पर: मोबाइल नंबर से पहचान करने के बाद ही पूरा कार्ड प्रिंट होता है
export default function OwnerPrint({ cardNo }) {
  const [mobile, setMobile] = useState("");
  const [full, setFull] = useState(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  const verify = async (e) => {
    e.preventDefault();
    setBusy(true); setErr("");
    try {
      const r = await fetch("/api/members/lookup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cardNo, mobile: mobile.trim() }),
      });
      const d = await r.json();
      if (!r.ok) return setErr("यह मोबाइल नंबर इस कार्ड से मेल नहीं खाता");
      if (d.status && d.status !== "approved") return setErr("यह कार्ड अभी स्वीकृत नहीं हुआ है");
      setFull(d);
    } catch { setErr("सर्वर से संपर्क नहीं हो पाया"); }
    finally { setBusy(false); }
  };

  return (
    <section className="mt-8 overflow-hidden rounded-xl border border-[#b8860b]/60 bg-white shadow-sm">
      <h2 className={`${BRAND} px-5 py-3 font-display text-lg font-bold`}>अपना कार्ड प्रिंट करें</h2>
      <div className="p-5">
        {!full ? (
          <form onSubmit={verify} className="flex max-w-md flex-col gap-3">
            <p className="text-sm text-stone-600">यह आपका कार्ड है? अपना पंजीकृत मोबाइल नंबर डालें, फिर कार्ड (आगे और पीछे) प्रिंट कर सकेंगे।</p>
            <label htmlFor="ownerMobile" className="text-sm font-bold text-[#6b0f1a]">पंजीकृत मोबाइल नंबर</label>
            <input id="ownerMobile" required type="tel" inputMode="numeric" maxLength={10} value={mobile} onChange={(e) => setMobile(e.target.value)}
              className="w-full rounded-md border border-stone-300 px-3 py-2.5 focus:border-[#6b0f1a] focus:outline-none focus:ring-2 focus:ring-[#6b0f1a]/30" />
            {err && <p role="alert" className="rounded-md bg-red-50 px-3 py-2 text-sm font-bold text-red-700">{err}</p>}
            <button disabled={busy} className={`${BRAND} rounded-md py-3 font-bold disabled:opacity-60`}>{busy ? "जाँच हो रही है…" : "जाँचें"}</button>
          </form>
        ) : (
          <div className="flex flex-col items-start gap-3">
            <p role="status" className="rounded-md bg-green-50 px-3 py-2 text-sm font-bold text-green-800">पहचान सफल। अब आप अपना पूरा कार्ड प्रिंट कर सकते हैं।</p>
            <PrintButton m={full} className={`${BRAND} rounded-md px-6 py-3 font-bold`} />
            <p className="text-sm text-stone-600">प्रिंट विंडो में कागज़ <b>A4</b> और स्केल <b>100%</b> रखें। आगे-पीछे दोनों एक ही पन्ने पर आएँगे; बिंदीदार रेखा पर काट लें।</p>
          </div>
        )}
      </div>
    </section>
  );
}