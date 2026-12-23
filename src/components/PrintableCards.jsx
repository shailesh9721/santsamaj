import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import cardFront from "../assets/card-front.png";
import cardBack from "../assets/card-back.png";

const fmt = (d) => (d ? new Date(d).toLocaleDateString("hi-IN") : "");
const rules = [
  "यह पहचान पत्र केवल न्यास के अधिकृत सदस्य की पहचान हेतु जारी किया गया है।",
  "कार्ड का दुरुपयोग अथवा न्यास के नाम पर अनधिकृत कार्य करना प्रतिबंधित है।",
  "सभी सदस्यों को साधु-संतों, गुरुजनों एवं समर्थकों के प्रति सम्मान और सद्भावना बनाए रखनी होगी।",
  "नियमों के उल्लंघन पर उचित जाँच के बाद पहचान पत्र निरस्त किया जा सकता है।",
];

// image के pixel (1536 x 1024) को % में बदलता है
const px = (x, y, w, h) => ({
  position: "absolute",
  left: `${(x / 1536) * 100}%`,
  top: `${(y / 1024) * 100}%`,
  width: `${(w / 1536) * 100}%`,
  height: `${(h / 1024) * 100}%`,
});

// एक लाइन वाली value; लंबा text हो तो font छोटा
const Value = ({ v, lineY, w, max }) => (
  <div
    className="overflow-hidden whitespace-nowrap font-bold"
    style={{
      ...px(748, lineY - 50, w, 52),
      fontSize: String(v || "").length > max ? "6.5pt" : "8pt",
      lineHeight: "3.55mm",
    }}
  >
    {v}
  </div>
);

const box = "relative h-[70mm] w-[105mm] overflow-hidden bg-[#fffaf0] text-[#2b1a12]";
const boxStyle = {
  breakInside: "avoid",
  WebkitPrintColorAdjust: "exact",
  printColorAdjust: "exact",
};
const Bg = ({ src }) => <img src={src} alt="" className="absolute inset-0 h-full w-full" />;

// कार्ड का असली आकार: 105mm x 70mm (आगे और पीछे)
export default function CardPair({ m }) {
  return (
    <div className="flex flex-col items-center gap-[8mm]">
      {/* आगे */}
      <div className={box} style={boxStyle}>
        <Bg src={cardFront} />
        {m.photo && (
          <img src={m.photo} alt={m.name} crossOrigin="anonymous" className="object-cover" style={px(126, 455, 246, 346)} />
        )}
        <Value v={m.name} lineY={447} w={662} max={38} />
        <Value v={m.guruName} lineY={513} w={662} max={38} />
        {/* पता: दो लाइन */}
        <div
          className="overflow-hidden break-words font-bold"
          style={{
            ...px(748, 529, 662, 112),
            fontSize: String(m.address || "").length > 70 ? "6.5pt" : "8pt",
            lineHeight: "3.83mm",
          }}
        >
          {m.address}
        </div>
        <Value v={m.mobile} lineY={692} w={662} max={38} />
        <Value v={m.sampraday} lineY={755} w={574} max={33} />
        <Value v={m.akhada} lineY={816} w={437} max={25} />
      </div>

      {/* पीछे */}
      <div className={box} style={boxStyle}>
        <Bg src={cardBack} />
        <div className="flex flex-col" style={px(120, 446, 1296, 372)}>
          <h4 className="text-center font-display text-[8pt] font-bold leading-tight text-[#6b0f1a]">नियम एवं शर्तें</h4>
          <ol className="flex-1 list-decimal pl-4 pr-1 text-[5.8pt] font-medium leading-[1.3]">
            {rules.map((r) => <li key={r}>{r}</li>)}
          </ol>
          <div className="flex items-end justify-between gap-2 text-[6pt] font-bold leading-tight">
            <span>कार्ड नं. {m.cardNo}</span>
            <span>जारी तिथि: {fmt(m.issueDate)}</span>
            <span className="border-t border-[#6b0f1a] px-2 pt-0.5">ट्रस्ट अधिकारी के हस्ताक्षर</span>
          </div>
        </div>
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