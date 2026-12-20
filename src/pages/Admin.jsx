import React, { useState, useEffect, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";

const BRAND = "bg-gradient-to-r from-[#2a050b] via-[#6b0f1a] to-[#2a050b] text-amber-300";
const tabs = [["pending", "लंबित"], ["approved", "स्वीकृत"], ["rejected", "अस्वीकृत"]];
const inputCls = "w-full rounded-md border border-stone-300 px-3 py-2.5 focus:border-[#6b0f1a] focus:outline-none focus:ring-2 focus:ring-[#6b0f1a]/30";

const Admin = () => {
  const navigate = useNavigate();
  const [token, setToken] = useState(sessionStorage.getItem("t"));
  const [pw, setPw] = useState("");
  const [loginErr, setLoginErr] = useState("");
  const [tab, setTab] = useState("pending");
  const [list, setList] = useState([]);
  const [stats, setStats] = useState({ pending: 0, approved: 0, rejected: 0 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const logout = useCallback(() => { sessionStorage.removeItem("t"); setToken(null); }, []);
  const headers = { "Content-Type": "application/json", Authorization: `Bearer ${token}` };

  const load = useCallback(async () => {
    if (!token) return;
    setLoading(true); setError("");
    try {
      const h = { Authorization: `Bearer ${token}` };
      const [r1, r2] = await Promise.all([fetch(`/api/members?status=${tab}`, { headers: h }), fetch("/api/members/stats", { headers: h })]);
      if (r1.status === 401 || r2.status === 401) return logout();
      setList(await r1.json()); setStats(await r2.json());
    } catch { setError("डेटा नहीं मिल पाया। दोबारा कोशिश करें।"); }
    finally { setLoading(false); }
  }, [token, tab, logout]);
  useEffect(() => { load(); }, [load]);

  const login = async (e) => {
    e.preventDefault(); setLoginErr("");
    const r = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password: pw }) });
    const d = await r.json();
    if (r.ok) { sessionStorage.setItem("t", d.token); setToken(d.token); setPw(""); } else setLoginErr(d.message);
  };

  const setStatus = async (id, status) => {
    const r = await fetch(`/api/members/${id}/status`, { method: "PATCH", headers, body: JSON.stringify({ status }) });
    if (r.status === 401) return logout();
    load();
  };
  const remove = async (m) => {
    if (!window.confirm(`"${m.name}" को हमेशा के लिए हटाना चाहते हैं?`)) return;
    const r = await fetch(`/api/members/${m._id}`, { method: "DELETE", headers });
    if (r.status === 401) return logout();
    load();
  };

  if (!token) return (
    <div className="min-h-screen bg-[#fffaf0] px-4 py-12">
      <form onSubmit={login} className="mx-auto max-w-sm overflow-hidden rounded-xl border border-[#b8860b]/60 bg-white shadow-md">
        <h1 className={`${BRAND} px-6 py-4 text-center font-display text-2xl font-bold`}>एडमिन लॉगिन</h1>
        <div className="space-y-4 p-6">
          <label htmlFor="pw" className="block text-sm font-bold text-[#6b0f1a]">पासवर्ड</label>
          <input id="pw" type="password" value={pw} onChange={(e) => setPw(e.target.value)} className={inputCls} />
          {loginErr && <p role="alert" className="text-sm font-bold text-red-700">{loginErr}</p>}
          <button className={`${BRAND} w-full rounded-md py-3 font-bold`}>लॉगिन</button>
        </div>
      </form>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#fffaf0] px-4 py-8">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-xl border border-[#b8860b]/60 bg-white shadow-md">
        <div className={`${BRAND} flex flex-wrap items-center justify-between gap-3 px-6 py-4`}>
          <h1 className="font-display text-2xl font-bold">एडमिन पैनल</h1>
          <button type="button" onClick={logout} className="rounded-md border border-amber-300 px-4 py-1 text-sm font-bold">लॉगआउट</button>
        </div>

        <div className="flex flex-wrap gap-2 border-b border-stone-200 p-4" role="tablist">
          {tabs.map(([k, l]) => (
            <button key={k} type="button" role="tab" aria-selected={tab === k} onClick={() => setTab(k)}
              className={`rounded-full px-5 py-2 text-sm font-bold ${tab === k ? BRAND : "border border-[#6b0f1a] text-[#6b0f1a] hover:bg-amber-50"}`}>
              {l} ({stats[k]})
            </button>
          ))}
        </div>
        <p className="px-4 pt-3 text-sm text-stone-500">किसी भी सदस्य की पंक्ति पर क्लिक करें, उसका कार्ड और पूरी जानकारी खुल जाएगी।</p>

        {loading ? <p role="status" className="py-14 text-center text-[#6b0f1a]">लोड हो रहा है…</p>
        : error ? <p role="alert" className="py-14 text-center font-bold text-red-700">{error}</p>
        : list.length === 0 ? <p className="py-14 text-center text-stone-500">इस श्रेणी में कोई सदस्य नहीं है।</p>
        : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left">
              <thead><tr className={BRAND}>{["फोटो", "नाम", "गुरु", "मोबाइल", "पता", "कार्ड नं.", "कार्रवाई"].map((c) => <th key={c} scope="col" className="px-4 py-3 font-bold">{c}</th>)}</tr></thead>
              <tbody className="divide-y divide-stone-200">
                {list.map((m) => (
                  <tr key={m._id} onClick={() => navigate(`/members/${m._id}`)} className="cursor-pointer odd:bg-white even:bg-amber-50/60 hover:bg-amber-100/70">
                    <td className="px-4 py-3">{m.photo ? <img src={m.photo} alt={m.name} className="h-16 w-12 rounded object-cover" /> : "—"}</td>
                    <td className="px-4 py-3 font-bold"><Link to={`/members/${m._id}`} className="text-[#6b0f1a] underline">{m.name}</Link></td>
                    <td className="px-4 py-3">{m.guruName}</td>
                    <td className="px-4 py-3">{m.mobile}</td>
                    <td className="px-4 py-3 text-sm">{m.address}</td>
                    <td className="px-4 py-3 text-sm">{m.cardNo}</td>
                    <td className="space-x-3 px-4 py-3 text-sm font-bold" onClick={(e) => e.stopPropagation()}>
                      {tab !== "approved" && <button type="button" onClick={() => setStatus(m._id, "approved")} className="text-green-800 hover:underline">स्वीकृत करें</button>}
                      {tab !== "rejected" && <button type="button" onClick={() => setStatus(m._id, "rejected")} className="text-amber-800 hover:underline">अस्वीकृत</button>}
                      <Link to={`/members/${m._id}?edit=1`} className="text-[#6b0f1a] hover:underline">संपादित करें</Link>
                      <button type="button" onClick={() => remove(m)} className="text-red-700 hover:underline">हटाएँ</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;