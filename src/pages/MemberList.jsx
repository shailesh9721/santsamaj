import React, { useState, useEffect, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";

const BRAND = "bg-gradient-to-r from-[#2a050b] via-[#6b0f1a] to-[#2a050b] text-amber-300";
const baseCols = ["क्र.सं.", "नाम", "गुरु का नाम", "मोबाइल नम्बर", "सम्प्रदाय", "अखाड़ा", "जारी तिथि"];

const MemberList = () => {
  const navigate = useNavigate();
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  // एडमिन
  const [token, setToken] = useState(sessionStorage.getItem("t"));
  const [showLogin, setShowLogin] = useState(false);
  const [pw, setPw] = useState("");
  const [loginErr, setLoginErr] = useState("");

  const load = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const res = await fetch(`/api/members${token ? "?status=approved" : ""}`, { headers: token ? { Authorization: `Bearer ${token}` } : {} });
      if (res.status === 401) { sessionStorage.removeItem("t"); setToken(null); return; }
      if (!res.ok) throw new Error(`सर्वर ने ${res.status} त्रुटि दी`);
      const data = await res.json();
      if (!Array.isArray(data)) throw new Error("सर्वर से गलत डेटा मिला");
      setMembers(data);
    } catch (e) {
      setError(e instanceof SyntaxError ? "सर्वर से सही जवाब नहीं मिला" : e.message || "डेटा नहीं मिल पाया");
    } finally { setLoading(false); }
  }, [token]);
  useEffect(() => { load(); }, [load]);

  const login = async (e) => {
    e.preventDefault(); setLoginErr("");
    const r = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password: pw }) });
    const d = await r.json();
    if (r.ok) { sessionStorage.setItem("t", d.token); setToken(d.token); setShowLogin(false); setPw(""); } else setLoginErr(d.message);
  };
  const logout = () => { sessionStorage.removeItem("t"); setToken(null); };

  const remove = async (m) => {
    if (!window.confirm(`क्या आप "${m.name}" को हटाना चाहते हैं?`)) return;
    const r = await fetch(`/api/members/${m._id}`, { method: "DELETE", headers: { Authorization: `Bearer ${token}` } });
    if (r.status === 401) { logout(); return setError("लॉगिन की अवधि समाप्त हो गई, दोबारा लॉगिन करें"); }
    load();
  };

  const q = query.trim().toLowerCase();
  const shown = members.filter((m) => [m.name, m.guruName, m.mobile, m.sampraday, m.akhada].some((v) => (v || "").toLowerCase().includes(q)));
  const fmt = (d) => (d ? new Date(d).toLocaleDateString("hi-IN") : "—");
  const cols = token ? [...baseCols, "कार्रवाई"] : baseCols;

  return (
    <div className="min-h-screen bg-[#fffaf0] px-4 py-8">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-xl border border-[#b8860b]/60 bg-white shadow-md">
        <div className={`${BRAND} flex flex-wrap items-center justify-between gap-3 px-6 py-4`}>
          <h1 className="font-display text-2xl font-bold">पंजीकृत सदस्य सूची</h1>
          <span className="rounded-full border border-amber-300 px-4 py-1 text-sm font-bold">कुल सदस्य: {members.length}</span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 p-4">
          <div className="w-full md:max-w-md">
            <label htmlFor="search" className="sr-only">सदस्य खोजें</label>
            <input id="search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="नाम, गुरु, मोबाइल, सम्प्रदाय या अखाड़े से खोजें"
              className="w-full rounded-md border border-stone-300 px-4 py-2.5 focus:border-[#6b0f1a] focus:outline-none focus:ring-2 focus:ring-[#6b0f1a]/30" />
          </div>
          <div className="flex flex-wrap gap-2">
            <Link to="/update?forgot=1" className="rounded-md bg-[#6b0f1a] px-4 py-2 text-sm font-bold text-amber-300 hover:bg-[#2a050b]">कार्ड नंबर पता करें</Link>
            <Link to="/update" className="rounded-md border border-[#6b0f1a] px-4 py-2 text-sm font-bold text-[#6b0f1a] hover:bg-amber-50">अपनी जानकारी बदलें</Link>
          </div>
        </div>
        <p className="px-4 pt-3 text-sm text-stone-500">किसी भी सदस्य की पंक्ति पर क्लिक करके उसका कार्ड देखें।</p>

        {loading ? (
          <p role="status" className="py-14 text-center text-lg text-[#6b0f1a]">डेटा लोड हो रहा है…</p>
        ) : error ? (
          <div role="alert" className="py-14 text-center">
            <p className="font-bold text-red-700">{error}</p>
            <button type="button" onClick={load} className={`${BRAND} mt-4 rounded-md px-6 py-2 font-bold`}>दोबारा कोशिश करें</button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left">
              <thead><tr className={BRAND}>{cols.map((c) => <th key={c} scope="col" className="px-4 py-3 font-bold">{c}</th>)}</tr></thead>
              <tbody className="divide-y divide-stone-200">
                {shown.map((m, i) => (
                  <tr key={m._id} onClick={() => navigate(`/members/${m._id}`)} className="cursor-pointer odd:bg-white even:bg-amber-50/60 hover:bg-amber-100/70">
                    <td className="px-4 py-3 font-semibold">{i + 1}</td>
                    <td className="px-4 py-3 font-bold">
                      <Link to={`/members/${m._id}`} className="text-[#6b0f1a] underline hover:text-[#2a050b]">{m.name}</Link>
                    </td>
                    <td className="px-4 py-3">{m.guruName}</td>
                    <td className="px-4 py-3">{m.mobile}</td>
                    <td className="px-4 py-3">{m.sampraday}</td>
                    <td className="px-4 py-3">{m.akhada}</td>
                    <td className="px-4 py-3">{fmt(m.issueDate)}</td>
                    {token && <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}><button type="button" onClick={() => remove(m)} className="font-bold text-red-700 hover:underline">हटाएँ</button></td>}
                  </tr>
                ))}
              </tbody>
            </table>
            {shown.length === 0 && <p className="py-14 text-center text-stone-500">{members.length === 0 ? "अभी कोई सदस्य पंजीकृत नहीं है।" : "इस खोज से कोई सदस्य नहीं मिला।"}</p>}
          </div>
        )}
      </div>

      {/* एडमिन लॉगिन (हटाने के लिए) */}
      <div className="mx-auto mt-5 max-w-6xl text-center text-sm">
        {token ? (
          <button type="button" onClick={logout} className="text-stone-500 underline">एडमिन लॉगआउट</button>
        ) : (
          <>
            <button type="button" onClick={() => setShowLogin(!showLogin)} className="text-stone-500 underline">एडमिन लॉगिन</button>
            {showLogin && (
              <form onSubmit={login} className="mx-auto mt-3 flex max-w-sm gap-2">
                <label htmlFor="apw" className="sr-only">पासवर्ड</label>
                <input id="apw" type="password" value={pw} onChange={(e) => setPw(e.target.value)} placeholder="पासवर्ड"
                  className="flex-1 rounded-md border border-stone-300 px-3 py-2 focus:border-[#6b0f1a] focus:outline-none" />
                <button className={`${BRAND} rounded-md px-4 font-bold`}>लॉगिन</button>
              </form>
            )}
            {loginErr && <p role="alert" className="mt-2 font-bold text-red-700">{loginErr}</p>}
          </>
        )}
      </div>
    </div>
  );
};

export default MemberList;