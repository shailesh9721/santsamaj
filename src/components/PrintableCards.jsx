import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";

const BAR = "bg-gradient-to-r from-[#2a050b] via-[#6b0f1a] to-[#2a050b] text-amber-300";
const fmt = (d) => (d ? new Date(d).toLocaleDateString("hi-IN") : "");
const rules = [
  "यह पहचान पत्र केवल न्यास के अधिकृत सदस्य की पहचान हेतु जारी किया गया है।",
  "कार्ड का दुरुपयोग अथवा न्यास के नाम पर अनधिकृत कार्य करना प्रतिबंधित है।",
  "सभी सदस्यों को साधु-संतों, गुरुजनों एवं समर्थकों के प्रति सम्मान और सद्भावना बनाए रखनी होगी।",
  "नियमों के उल्लंघन पर उचित जाँच के बाद पहचान पत्र निरस्त किया जा सकता है।",
];

const Head = () => (
  <div className={`${BAR} px-2 py-1 text-center`}>
    {/* <p className="text-[6pt] leading-tight text-amber-100">॥ श्री श्री 1008 ॥</p> */}
    <h3 className="font-display text-[10pt] font-bold leading-tight">श्री साधु संत समाज कल्याण न्यास</h3>
    <p className="text-[6pt] leading-tight">सम्पूर्ण भारत</p>
  </div>
);

const Row = ({ k, v }) => (
  <div className="flex gap-1 border-b border-[#b8860b]/50 py-[0.6mm] text-[7.5pt] leading-tight">
    <span className="w-[17mm] shrink-0 font-bold text-[#6b0f1a]">{k}</span>
    <span className="min-w-0 flex-1 break-words">: {v || "—"}</span>
  </div>
);

// कार्ड का असली आकार: 105mm x 70mm (आगे और पीछे)
export default function CardPair({ m }) {
  const box = "flex h-[70mm] w-[105mm] flex-col overflow-hidden border border-dashed border-stone-500 bg-[#fffaf0] text-[#2b1a12]";
  return (
    <div className="flex flex-col items-center gap-[8mm]">
      {/* आगे */}
      <div className={box} style={{ breakInside: "avoid" }}>
        <Head />
        <div className="flex flex-1 gap-2 p-2">
          {m.photo
            ? <img src={m.photo} alt={m.name} crossOrigin="anonymous" className="h-[30mm] w-[24mm] shrink-0 border border-[#b8860b] object-cover" />
            : <div className="h-[30mm] w-[24mm] shrink-0 border border-dashed border-[#b8860b]" />}
          <div className="min-w-0 flex-1">
            <Row k="नाम" v={m.name} />
            <Row k="गुरु का नाम" v={m.guruName} />
            <Row k="पता" v={m.address} />
            <Row k="मोबाइल" v={m.mobile} />
            <Row k="सम्प्रदाय" v={m.sampraday} />
            <Row k="अखाड़ा" v={m.akhada} />
          </div>
        </div>
        <p className={`${BAR} py-[0.8mm] text-center text-[6.5pt]`}>कार्ड नं. {m.cardNo} • जारी: {fmt(m.issueDate)}</p>
      </div>

      {/* पीछे */}
      <div className={box} style={{ breakInside: "avoid" }}>
        <Head />
        <h4 className="pt-1 text-center font-display text-[9pt] font-bold text-[#6b0f1a]">नियम एवं शर्तें</h4>
        <ol className="flex-1 list-decimal space-y-[0.5mm] px-6 py-1 text-[6.5pt] leading-snug">
          {rules.map((r) => <li key={r}>{r}</li>)}
        </ol>
        <div className="flex items-end justify-between px-3 pb-1 text-[6.5pt]">
          <span>जारी तिथि: {fmt(m.issueDate)}</span>
          <span className="border-t border-[#6b0f1a] px-2 pt-0.5">ट्रस्ट अधिकारी के हस्ताक्षर</span>
        </div>
        <p className={`${BAR} py-[0.8mm] text-center font-display text-[7.5pt]`}>॥ जय श्री राम ॥</p>
      </div>
    </div>
  );
}

// प्रिंट बटन: दबाने पर सिर्फ कार्ड (आगे + पीछे) प्रिंट होता है, पूरा पेज नहीं
export function PrintButton({ m, className = "", disabled = false }) {
  const [node, setNode] = useState(null);
  useEffect(() => {
    let el = document.getElementById("print-root");
    if (!el) { el = document.createElement("div"); el.id = "print-root"; document.body.appendChild(el); }
    setNode(el);
  }, []);
  return (
    <>
      <button type="button" disabled={disabled} onClick={() => window.print()} className={className}>
        🖨 कार्ड प्रिंट करें (आगे + पीछे)
      </button>
      {node && createPortal(<CardPair m={m} />, node)}
    </>
  );
}