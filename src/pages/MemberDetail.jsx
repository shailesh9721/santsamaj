import React, { useState, useEffect, useCallback } from "react";
import { Link, useParams } from "react-router-dom";
import CardPair, { PrintButton } from "../components/PrintableCards";
import OwnerPrint from "../components/OwnerPrint";

const BRAND = "bg-gradient-to-r from-[#2a050b] via-[#6b0f1a] to-[#2a050b] text-amber-300";
const inputCls = "w-full rounded-md border border-stone-300 px-3 py-2.5 focus:border-[#6b0f1a] focus:outline-none focus:ring-2 focus:ring-[#6b0f1a]/30";
const statusLabel = { pending: ["लंबित", "bg-amber-100 text-amber-800"], approved: ["स्वीकृत", "bg-green-100 text-green-800"], rejected: ["अस्वीकृत", "bg-red-100 text-red-800"] };
const toForm = (m) => ({
  name: m.name || "", guruName: m.guruName || "", address: m.address || "", mobile: m.mobile || "",
  sampraday: m.sampraday || "", akhada: m.akhada || "",
  issueDate: m.issueDate ? new Date(m.issueDate).toISOString().slice(0, 10) : "",
});

// कंपोनेंट के बाहर, ताकि टाइप करते समय कर्सर न हटे
const Field = ({ htmlFor, label, ...p }) => (
  <div>
    <label htmlFor={htmlFor} className="mb-1 block text-sm font-bold text-[#6b0f1a]">{label}</label>
    <input id={htmlFor} className={inputCls} {...p} />
  </div>
);

const MemberDetail = () => {
  const { id } = useParams();
  const token = sessionStorage.getItem("t");
  const admin = !!token;
  const [m, setM] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  // एडमिन संपादन
  const [editing, setEditing] = useState(admin && new URLSearchParams(window.location.search).get("edit") === "1");
  const [form, setForm] = useState({});
  const [photoFile, setPhotoFile] = useState(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);

  const load = useCallback(async () => {
    try {
      const r = await fetch(`/api/members/${id}`, { headers: token ? { Authorization: `Bearer ${token}` } : {} });
      const d = await r.json();
      if (!r.ok) throw new Error(d.message);
      setM(d); setForm(toForm(d));
    } catch (e) { setError(e.message || "जानकारी नहीं मिल पाई"); }
    finally { setLoading(false); }
  }, [id, token]);
  useEffect(() => { load(); }, [load]);

  const setStatus = async (status) => {
    await fetch(`/api/members/${id}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ status }),
    });
    load();
  };

  const save = async (e) => {
    e.preventDefault();
    setBusy(true); setMsg(null);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (photoFile) fd.append("photo", photoFile);
      const r = await fetch(`/api/members/${id}`, { method: "PUT", headers: { Authorization: `Bearer ${token}` }, body: fd });
      const d = await r.json();
      if (r.status === 401) return setMsg({ err: "लॉगिन की अवधि समाप्त हो गई, दोबारा लॉगिन करें" });
      if (!r.ok) return setMsg({ err: d.message });
      setPhotoFile(null); setEditing(false); setMsg({ ok: "जानकारी बदल दी गई" });
      load();
    } catch { setMsg({ err: "सर्वर से संपर्क नहीं हो पाया" }); }
    finally { setBusy(false); }
  };

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  return (
    <div className="min-h-screen bg-[#fffaf0] px-4 py-8">
      <div className="mx-auto max-w-4xl">
        <Link to={admin ? "/admin" : "/members"} className="text-sm font-bold text-[#6b0f1a] underline">← {admin ? "एडमिन पैनल" : "सदस्य सूची"} पर लौटें</Link>

        {loading ? <p role="status" className="py-20 text-center text-[#6b0f1a]">लोड हो रहा है…</p>
        : error ? <p role="alert" className="py-20 text-center font-bold text-red-700">{error}</p>
        : (
          <>
            {admin && (
              <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl border border-[#b8860b]/60 bg-white p-4 shadow-sm">
                <span className="font-bold text-[#6b0f1a]">स्थिति:</span>
                <span className={`rounded-full px-3 py-1 text-sm font-bold ${statusLabel[m.status || "approved"][1]}`}>{statusLabel[m.status || "approved"][0]}</span>
                <span className="flex-1" />
                <button type="button" onClick={() => { setEditing(!editing); setMsg(null); }} className="rounded-md border-2 border-[#6b0f1a] px-4 py-2 text-sm font-bold text-[#6b0f1a] hover:bg-amber-50">
                  {editing ? "संपादन बंद करें" : "✏️ संपादित करें"}
                </button>
                {m.status !== "approved" && m.status && <button type="button" onClick={() => setStatus("approved")} className="rounded-md bg-green-800 px-4 py-2 text-sm font-bold text-white">स्वीकृत करें</button>}
                {m.status !== "rejected" && <button type="button" onClick={() => setStatus("rejected")} className="rounded-md bg-red-700 px-4 py-2 text-sm font-bold text-white">अस्वीकृत करें</button>}
                <PrintButton m={m} className="rounded-md bg-[#6b0f1a] px-4 py-2 text-sm font-bold text-amber-300" />
              </div>
            )}
            {msg && <p role="status" className={`mt-3 rounded-md px-3 py-2 text-sm font-bold ${msg.ok ? "bg-green-50 text-green-800" : "bg-red-50 text-red-700"}`}>{msg.ok || msg.err}</p>}

            {/* एडमिन के लिए संपादन फॉर्म */}
            {admin && editing && (
              <form onSubmit={save} className="mt-4 overflow-hidden rounded-xl border border-[#b8860b]/60 bg-white shadow-sm">
                <h2 className={`${BRAND} px-5 py-3 font-display text-lg font-bold`}>जानकारी संपादित करें</h2>
                <div className="grid gap-4 p-5 md:grid-cols-2">
                  <Field htmlFor="e_name" label="नाम" required value={form.name} onChange={set("name")} />
                  <Field htmlFor="e_guru" label="गुरु का नाम" required value={form.guruName} onChange={set("guruName")} />
                  <Field htmlFor="e_address" label="पता" required value={form.address} onChange={set("address")} />
                  <Field htmlFor="e_mobile" label="मोबाइल नम्बर" required type="tel" inputMode="numeric" maxLength={10} pattern="[6-9][0-9]{9}" title="10 अंकों का सही मोबाइल नंबर" value={form.mobile} onChange={set("mobile")} />
                  <Field htmlFor="e_sampraday" label="सम्प्रदाय" value={form.sampraday} onChange={set("sampraday")} />
                  <Field htmlFor="e_akhada" label="अखाड़ा" value={form.akhada} onChange={set("akhada")} />
                  <Field htmlFor="e_date" label="जारी तिथि" type="date" value={form.issueDate} onChange={set("issueDate")} />
                  <div>
                    <label htmlFor="e_photo" className="mb-1 block text-sm font-bold text-[#6b0f1a]">नई फोटो (वैकल्पिक)</label>
                    <input id="e_photo" type="file" accept="image/*" onChange={(e) => setPhotoFile(e.target.files[0])}
                      className="w-full text-sm file:mr-3 file:rounded file:border-0 file:bg-[#6b0f1a] file:px-4 file:py-2 file:font-bold file:text-amber-300" />
                  </div>
                </div>
                <div className="flex gap-3 border-t border-stone-200 p-5">
                  <button disabled={busy} className={`${BRAND} rounded-md px-6 py-2.5 font-bold disabled:opacity-60`}>{busy ? "सहेजा जा रहा है…" : "बदलाव सहेजें"}</button>
                  <button type="button" onClick={() => { setEditing(false); setForm(toForm(m)); setPhotoFile(null); }} className="rounded-md border border-[#6b0f1a] px-6 py-2.5 font-bold text-[#6b0f1a]">रद्द करें</button>
                </div>
              </form>
            )}

            {/* पहचान पत्र (आगे + पीछे): स्क्रीन के हिसाब से छोटा-बड़ा */}
            <div className="mt-6 flex justify-center">
              <div className="[zoom:0.78] sm:[zoom:1.35] lg:[zoom:1.7]">
                <CardPair m={admin ? m : { ...m, address: "" }} />
              </div>
            </div>

            {!admin && <OwnerPrint cardNo={m.cardNo} />}
          </>
        )}
      </div>
    </div>
  );
};

export default MemberDetail;