import React, { useState, useEffect, useCallback } from "react";
import { Link, useParams } from "react-router-dom";
import { PrintButton } from "../components/PrintableCards";
const BRAND =
  "bg-gradient-to-r from-[#2a050b] via-[#6b0f1a] to-[#2a050b] text-amber-300";
const statusLabel = {
  pending: ["लंबित", "bg-amber-100 text-amber-800"],
  approved: ["स्वीकृत", "bg-green-100 text-green-800"],
  rejected: ["अस्वीकृत", "bg-red-100 text-red-800"],
};
const fmt = (d) => (d ? new Date(d).toLocaleDateString("hi-IN") : "—");
const rules = [
  "यह पहचान पत्र केवल न्यास के अधिकृत सदस्य की पहचान हेतु जारी किया गया है।",
  "कार्ड का दुरुपयोग अथवा न्यास के नाम पर अनधिकृत कार्य करना प्रतिबंधित है।",
  "सभी सदस्यों को साधु-संतों, गुरुजनों एवं समर्थकों के प्रति सम्मान और सद्भावना बनाए रखनी होगी।",
  "नियमों के उल्लंघन पर उचित जाँच के बाद पहचान पत्र निरस्त किया जा सकता है।",
];

const CardHead = () => (
  <div className={`${BRAND} px-4 py-3 text-center`}>
    <p className="text-xs text-amber-100/80">॥ श्री श्री 1008 ॥</p>
    <h2 className="font-display text-xl font-bold leading-tight">
      श्री साधु संत समाज कल्याण न्यास
    </h2>
    <p className="mt-1 inline-block rounded-full border border-amber-300 px-3 text-xs">
      सम्पूर्ण भारत
    </p>
  </div>
);

const Row = ({ k, v }) => (
  <div className="flex gap-2 border-b border-[#b8860b]/40 py-1.5 text-sm">
    <dt className="w-24 shrink-0 font-bold text-[#6b0f1a]">{k}</dt>
    <dd className="flex-1 break-words">: {v || "—"}</dd>
  </div>
);

const MemberDetail = () => {
  const { id } = useParams();
  const [m, setM] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const token = sessionStorage.getItem("t");
  const admin = !!token;

  const load = useCallback(async () => {
    try {
      const r = await fetch(`/api/members/${id}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.message);
      setM(d);
    } catch (e) {
      setError(e.message || "जानकारी नहीं मिल पाई");
    } finally {
      setLoading(false);
    }
  }, [id, token]);
  useEffect(() => {
    load();
  }, [load]);

  const setStatus = async (status) => {
    await fetch(`/api/members/${id}/status`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    });
    load();
  };

  return (
    <div className="min-h-screen bg-[#fffaf0] px-4 py-8">
      <div className="mx-auto max-w-4xl">
        <Link
          to={admin ? "/admin" : "/members"}
          className="text-sm font-bold text-[#6b0f1a] underline"
        >
          ← {admin ? "एडमिन पैनल" : "सदस्य सूची"} पर लौटें
        </Link>

        {loading ? (
          <p role="status" className="py-20 text-center text-[#6b0f1a]">
            लोड हो रहा है…
          </p>
        ) : error ? (
          <p role="alert" className="py-20 text-center font-bold text-red-700">
            {error}
          </p>
        ) : (
          <>
            {admin && (
              <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl border border-[#b8860b]/60 bg-white p-4 shadow-sm">
                <span className="font-bold text-[#6b0f1a]">स्थिति:</span>
                <span
                  className={`rounded-full px-3 py-1 text-sm font-bold ${statusLabel[m.status || "approved"][1]}`}
                >
                  {statusLabel[m.status || "approved"][0]}
                </span>
                <span className="flex-1" />
                {m.status !== "approved" && m.status && (
                  <button
                    type="button"
                    onClick={() => setStatus("approved")}
                    className="rounded-md bg-green-800 px-4 py-2 text-sm font-bold text-white"
                  >
                    स्वीकृत करें
                  </button>
                )}
                {m.status !== "rejected" && (
                  <button
                    type="button"
                    onClick={() => setStatus("rejected")}
                    className="rounded-md bg-red-700 px-4 py-2 text-sm font-bold text-white"
                  >
                    अस्वीकृत करें
                  </button>
                )}

                {/* ↓ यहाँ जोड़ें */}
                <PrintButton
                  m={m}
                  className="rounded-md bg-[#6b0f1a] px-4 py-2 text-sm font-bold text-amber-300"
                />
              </div>
            )}

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {/* आगे का भाग */}
              <article
                aria-label="पहचान पत्र - आगे"
                className="overflow-hidden rounded-xl border-2 border-[#b8860b] bg-[#fffaf0] shadow-lg"
              >
                <CardHead />
                <div className="flex gap-4 p-4">
                  {m.photo ? (
                    <img
                      src={m.photo}
                      alt={m.name}
                      className="h-44 w-32 shrink-0 rounded border-2 border-[#b8860b] object-cover"
                    />
                  ) : (
                    <div className="flex h-44 w-32 shrink-0 items-center justify-center rounded border-2 border-dashed border-[#b8860b] text-center text-xs text-stone-500">
                      फोटो नहीं
                    </div>
                  )}
                  <dl className="min-w-0 flex-1">
                    <Row k="नाम" v={m.name} />
                    <Row k="गुरु का नाम" v={m.guruName} />
                    {admin && <Row k="पता" v={m.address} />}
                    <Row k="मोबाइल" v={m.mobile} />
                    <Row k="सम्प्रदाय" v={m.sampraday} />
                    <Row k="अखाड़ा" v={m.akhada} />
                  </dl>
                </div>
                <p className={`${BRAND} py-1.5 text-center text-xs`}>
                  कार्ड नं. {m.cardNo} • जारी: {fmt(m.issueDate)}
                </p>
              </article>

              {/* पीछे का भाग */}
              <article
                aria-label="पहचान पत्र - पीछे"
                className="overflow-hidden rounded-xl border-2 border-[#b8860b] bg-[#fffaf0] shadow-lg"
              >
                <CardHead />
                <h3 className="pt-3 text-center font-display text-lg font-bold text-[#6b0f1a]">
                  नियम एवं शर्तें
                </h3>
                <ol className="list-decimal space-y-1 px-8 py-3 text-sm">
                  {rules.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ol>
                <div className="flex items-end justify-between px-4 pb-3 text-xs">
                  <span>जारी तिथि: {fmt(m.issueDate)}</span>
                  <span className="border-t border-[#6b0f1a] pt-1">
                    ट्रस्ट अधिकारी के हस्ताक्षर
                  </span>
                </div>
                <p className={`${BRAND} py-1.5 text-center font-display`}>
                  ॥ जय श्री राम ॥
                </p>
              </article>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default MemberDetail;
