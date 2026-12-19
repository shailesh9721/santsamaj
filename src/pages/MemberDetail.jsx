import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";

const BRAND = "bg-gradient-to-r from-[#2a050b] via-[#6b0f1a] to-[#2a050b] text-amber-300";
const statusLabel = { pending: ["लंबित", "bg-amber-100 text-amber-800"], approved: ["स्वीकृत", "bg-green-100 text-green-800"], rejected: ["अस्वीकृत", "bg-red-100 text-red-800"] };
const fmt = (d) => (d ? new Date(d).toLocaleDateString("hi-IN") : "—");

const MemberDetail = () => {
  const { id } = useParams();
  const [m, setM] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const token = sessionStorage.getItem("t");
  const admin = !!token;

  useEffect(() => {
    (async () => {
      try {
        const r = await fetch(`/api/members/${id}`, { headers: token ? { Authorization: `Bearer ${token}` } : {} });
        const d = await r.json();
        if (!r.ok) throw new Error(d.message);
        setM(d);
      } catch (e) { setError(e.message || "जानकारी नहीं मिल पाई"); }
      finally { setLoading(false); }
    })();
  }, [id, token]);

  const rows = m && [
    ["गुरु का नाम", m.guruName],
    ["सम्प्रदाय", m.sampraday || "—"],
    ["अखाड़ा", m.akhada || "—"],
    ["मोबाइल नम्बर", m.mobile],
    ...(admin ? [["पता", m.address]] : []),
    ["कार्ड नंबर", m.cardNo],
    ["जारी तिथि", fmt(m.issueDate)],
  ];

  return (
    <div className="min-h-screen bg-[#fffaf0] px-4 py-8">
      <div className="mx-auto max-w-2xl overflow-hidden rounded-xl border border-[#b8860b]/60 bg-white shadow-md">
        <h1 className={`${BRAND} px-6 py-4 text-center font-display text-2xl font-bold`}>सदस्य विवरण</h1>

        {loading ? <p role="status" className="py-14 text-center text-[#6b0f1a]">लोड हो रहा है…</p>
        : error ? <p role="alert" className="py-14 text-center font-bold text-red-700">{error}</p>
        : (
          <div className="p-6">
            <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-start">
              {m.photo
                ? <img src={m.photo} alt={m.name} className="h-48 w-36 rounded border-2 border-[#b8860b] object-cover" />
                : <div className="flex h-48 w-36 items-center justify-center rounded border-2 border-dashed border-[#b8860b] text-sm text-stone-500">फोटो नहीं</div>}
              <div className="flex-1 text-center sm:text-left">
                <h2 className="font-display text-3xl font-bold text-[#6b0f1a]">{m.name}</h2>
                {admin && m.status && (
                  <span className={`mt-2 inline-block rounded-full px-3 py-1 text-sm font-bold ${statusLabel[m.status][1]}`}>{statusLabel[m.status][0]}</span>
                )}
              </div>
            </div>
            <dl className="mt-6 divide-y divide-stone-200 border-y border-stone-200">
              {rows.map(([k, v]) => (
                <div key={k} className="flex gap-4 py-3">
                  <dt className="w-36 shrink-0 font-bold text-[#6b0f1a]">{k}</dt>
                  <dd className="flex-1 break-words">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
        <p className="border-t border-stone-200 py-3 text-center text-sm">
          <Link to={admin ? "/admin" : "/members"} className="text-[#6b0f1a] underline">← {admin ? "एडमिन पैनल" : "सदस्य सूची"} पर लौटें</Link>
        </p>
      </div>
    </div>
  );
};

export default MemberDetail;