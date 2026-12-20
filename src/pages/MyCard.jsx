import React, { useState } from "react";
import { Link } from "react-router-dom";
import CardPair, { PrintButton } from "../components/PrintableCards";

const BRAND = "bg-gradient-to-r from-[#2a050b] via-[#6b0f1a] to-[#2a050b] text-amber-300";
const inputCls = "w-full rounded-md border border-stone-300 px-3 py-2.5 focus:border-[#6b0f1a] focus:outline-none focus:ring-2 focus:ring-[#6b0f1a]/30";

const MyCard = () => {
  const [id, setId] = useState({ cardNo: "", mobile: "" });
  const [m, setM] = useState(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  const lookup = async (e) => {
    e.preventDefault();
    setBusy(true); setErr("");
    try {
      const r = await fetch("/api/members/lookup", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(id) });
      const d = await r.json();
      if (!r.ok) return setErr(d.message);
      setM(d);
    } catch { setErr("सर्वर से संपर्क नहीं हो पाया"); }
    finally { setBusy(false); }
  };

  const approved = m && (m.status === "approved" || !m.status);

  return (
    <div className="min-h-screen bg-[#fffaf0] px-4 py-8">
      <div className="mx-auto max-w-3xl overflow-hidden rounded-xl border border-[#b8860b]/60 bg-white shadow-md">
        <h1 className={`${BRAND} px-6 py-4 text-center font-display text-2xl font-bold`}>मेरा पहचान पत्र</h1>

        {!m ? (
          <form onSubmit={lookup} className="mx-auto max-w-md space-y-4 p-6">
            <p className="text-sm text-stone-600">अपना कार्ड देखने और प्रिंट करने के लिए कार्ड नंबर और पंजीकृत मोबाइल नंबर डालें।</p>
            <div>
              <label htmlFor="cardNo" className="mb-1 block text-sm font-bold text-[#6b0f1a]">कार्ड नंबर</label>
              <input id="cardNo" required placeholder="SSSKN-2026-0001" value={id.cardNo} onChange={(e) => setId({ ...id, cardNo: e.target.value })} className={inputCls} />
            </div>
            <div>
              <label htmlFor="mobile" className="mb-1 block text-sm font-bold text-[#6b0f1a]">पंजीकृत मोबाइल नंबर</label>
              <input id="mobile" required type="tel" inputMode="numeric" maxLength={10} value={id.mobile} onChange={(e) => setId({ ...id, mobile: e.target.value })} className={inputCls} />
            </div>
            {err && <p role="alert" className="rounded-md bg-red-50 px-3 py-2 text-sm font-bold text-red-700">{err}</p>}
            <button disabled={busy} className={`${BRAND} w-full rounded-md py-3 font-bold disabled:opacity-60`}>{busy ? "जाँच हो रही है…" : "मेरा कार्ड दिखाएँ"}</button>
            <Link to="/update?forgot=1" className="block rounded-md border-2 border-[#6b0f1a] py-2.5 text-center font-bold text-[#6b0f1a] hover:bg-amber-50">कार्ड नंबर भूल गए? यहाँ पता करें</Link>
          </form>
        ) : (
          <div className="p-6">
            {!approved && (
              <p role="status" className="mb-4 rounded-md bg-amber-50 px-3 py-2 text-sm font-bold text-amber-800">
                {m.status === "rejected" ? "आपका आवेदन स्वीकृत नहीं हुआ। कृपया न्यास से संपर्क करें।" : "आपका आवेदन अभी जाँच में है। स्वीकृत होने के बाद आप कार्ड प्रिंट कर सकेंगे।"}
              </p>
            )}
            {/* स्क्रीन पर बड़ा पूर्वावलोकन */}
            <div className="flex justify-center overflow-x-auto" style={{ zoom: 1.4 }}>
              <CardPair m={m} />
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <PrintButton m={m} disabled={!approved} className={`${BRAND} rounded-md px-6 py-3 font-bold disabled:opacity-50`} />
              <button type="button" onClick={() => { setM(null); setErr(""); }} className="rounded-md border border-[#6b0f1a] px-6 py-3 font-bold text-[#6b0f1a] hover:bg-amber-50">दूसरा कार्ड देखें</button>
            </div>
            <p className="mt-4 text-center text-sm text-stone-600">
              प्रिंट विंडो में: कागज़ <b>A4</b>, स्केल <b>100%</b> (Default), और "Background graphics" चालू रखें। कार्ड आगे और पीछे दोनों एक ही पन्ने पर आएँगे; बिंदीदार रेखा पर काट लें।
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyCard;
