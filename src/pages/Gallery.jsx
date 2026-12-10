import React, { useState, useEffect, useCallback } from "react";

const BRAND = "bg-gradient-to-r from-[#2a050b] via-[#6b0f1a] to-[#2a050b] text-amber-300";
const filters = [["all", "सभी"], ["image", "फोटो"], ["video", "वीडियो"]];

const Gallery = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [openIdx, setOpenIdx] = useState(null);

  // एडमिन
  const [token, setToken] = useState(sessionStorage.getItem("t"));
  const [showAdmin, setShowAdmin] = useState(false);
  const [pw, setPw] = useState("");
  const [title, setTitle] = useState("");
  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try { setItems(await (await fetch("/api/gallery")).json()); } catch { setItems([]); }
    setLoading(false);
  }, []);
  useEffect(() => { load(); }, [load]);

  const shown = items.filter((i) => filter === "all" || i.type === filter);
  const current = openIdx !== null ? shown[openIdx] : null;

  // लाइटबॉक्स: कीबोर्ड
  useEffect(() => {
    if (openIdx === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpenIdx(null);
      if (e.key === "ArrowRight") setOpenIdx((i) => (i + 1) % shown.length);
      if (e.key === "ArrowLeft") setOpenIdx((i) => (i - 1 + shown.length) % shown.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openIdx, shown.length]);

  const login = async (e) => {
    e.preventDefault();
    const r = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password: pw }) });
    const d = await r.json();
    if (r.ok) { sessionStorage.setItem("t", d.token); setToken(d.token); setMsg(null); } else setMsg({ err: d.message });
  };

  const upload = async (e) => {
    e.preventDefault();
    if (!file) return setMsg({ err: "फोटो या वीडियो चुनें" });
    setBusy(true); setMsg(null);
    const fd = new FormData(); fd.append("title", title); fd.append("file", file);
    const r = await fetch("/api/gallery", { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: fd });
    const d = await r.json(); setBusy(false);
    if (r.status === 401) { sessionStorage.removeItem("t"); setToken(null); return setMsg({ err: d.message }); }
    if (!r.ok) return setMsg({ err: d.message });
    setTitle(""); setFile(null); e.target.reset(); setMsg({ ok: "गैलरी में जोड़ दिया गया" }); load();
  };

  const remove = async (id) => {
    if (!window.confirm("क्या आप इसे हटाना चाहते हैं?")) return;
    await fetch(`/api/gallery/${id}`, { method: "DELETE", headers: { Authorization: `Bearer ${token}` } });
    load();
  };

  return (
    <div className="min-h-screen bg-[#fffaf0] px-4 py-8">
      <div className="mx-auto max-w-6xl">
        <div className={`${BRAND} rounded-t-xl px-6 py-4 text-center`}>
          <h1 className="font-display text-3xl font-bold">गैलरी</h1>
          <p className="text-sm text-amber-100/80">न्यास के कार्यक्रमों की फोटो और वीडियो</p>
        </div>

        <div className="rounded-b-xl border border-t-0 border-[#b8860b]/60 bg-white p-4 shadow-md md:p-6">
          {/* फ़िल्टर */}
          <div className="mb-6 flex justify-center gap-2" role="group" aria-label="फ़िल्टर">
            {filters.map(([k, l]) => (
              <button key={k} type="button" aria-pressed={filter === k} onClick={() => setFilter(k)}
                className={`rounded-full px-5 py-2 text-sm font-bold transition ${filter === k ? BRAND : "border border-[#6b0f1a] text-[#6b0f1a] hover:bg-amber-50"}`}>
                {l}
              </button>
            ))}
          </div>

          {loading ? (
            <p role="status" className="py-14 text-center text-[#6b0f1a]">लोड हो रहा है…</p>
          ) : shown.length === 0 ? (
            <p className="py-14 text-center text-stone-500">अभी गैलरी में कुछ नहीं है।</p>
          ) : (
            <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
              {shown.map((it, i) => (
                <li key={it._id} className="group relative aspect-square overflow-hidden rounded-lg bg-stone-200">
                  <button type="button" onClick={() => setOpenIdx(i)} className="h-full w-full" aria-label={it.title || (it.type === "video" ? "वीडियो खोलें" : "फोटो खोलें")}>
                    {it.type === "image"
                      ? <img src={it.url} alt={it.title} loading="lazy" className="h-full w-full object-cover transition duration-300 group-hover:scale-105" />
                      : <video src={`${it.url}#t=0.5`} preload="metadata" muted className="h-full w-full object-cover" />}
                    {it.type === "video" && (
                      <span className="absolute inset-0 flex items-center justify-center bg-black/25">
                        <span className={`${BRAND} flex h-12 w-12 items-center justify-center rounded-full text-xl`}>▶</span>
                      </span>
                    )}
                    {it.title && <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-2 pb-2 pt-6 text-left text-sm text-white">{it.title}</span>}
                  </button>
                  {token && (
                    <button type="button" onClick={() => remove(it._id)} className="absolute right-2 top-2 rounded bg-red-700 px-2 py-1 text-xs font-bold text-white">हटाएँ</button>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* एडमिन पैनल */}
        <div className="mt-6 text-center">
          <button type="button" onClick={() => setShowAdmin(!showAdmin)} className="text-sm text-stone-500 underline">
            {showAdmin ? "एडमिन पैनल बंद करें" : "एडमिन: फोटो/वीडियो जोड़ें"}
          </button>
        </div>
        {showAdmin && (
          <div className="mx-auto mt-4 max-w-md overflow-hidden rounded-xl border border-[#b8860b]/60 bg-white shadow-md">
            <h2 className={`${BRAND} px-5 py-3 font-display text-lg font-bold`}>{token ? "नया फोटो / वीडियो जोड़ें" : "एडमिन लॉगिन"}</h2>
            {!token ? (
              <form onSubmit={login} className="space-y-3 p-5">
                <label htmlFor="pw" className="block text-sm font-bold text-[#6b0f1a]">पासवर्ड</label>
                <input id="pw" type="password" value={pw} onChange={(e) => setPw(e.target.value)} className="w-full rounded-md border border-stone-300 px-3 py-2.5 focus:border-[#6b0f1a] focus:outline-none focus:ring-2 focus:ring-[#6b0f1a]/30" />
                <button className={`${BRAND} w-full rounded-md py-2.5 font-bold`}>लॉगिन</button>
              </form>
            ) : (
              <form onSubmit={upload} className="space-y-3 p-5">
                <label htmlFor="title" className="block text-sm font-bold text-[#6b0f1a]">शीर्षक (वैकल्पिक)</label>
                <input id="title" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full rounded-md border border-stone-300 px-3 py-2.5 focus:border-[#6b0f1a] focus:outline-none focus:ring-2 focus:ring-[#6b0f1a]/30" />
                <label htmlFor="file" className="block text-sm font-bold text-[#6b0f1a]">फोटो या वीडियो (अधिकतम 100MB)</label>
                <input id="file" type="file" accept="image/*,video/*" onChange={(e) => setFile(e.target.files[0])} className="w-full text-sm file:mr-3 file:rounded file:border-0 file:bg-[#6b0f1a] file:px-4 file:py-2 file:font-bold file:text-amber-300" />
                <button disabled={busy} className={`${BRAND} w-full rounded-md py-2.5 font-bold disabled:opacity-50`}>{busy ? "अपलोड हो रहा है…" : "गैलरी में जोड़ें"}</button>
              </form>
            )}
            {msg && <p role="status" className={`px-5 pb-4 text-sm font-bold ${msg.ok ? "text-green-800" : "text-red-700"}`}>{msg.ok || msg.err}</p>}
          </div>
        )}
      </div>

      {/* लाइटबॉक्स */}
      {current && (
        <div role="dialog" aria-modal="true" aria-label="गैलरी" className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4" onClick={() => setOpenIdx(null)}>
          <button type="button" aria-label="बंद करें" onClick={() => setOpenIdx(null)} className="absolute right-4 top-4 text-3xl text-white">✕</button>
          {shown.length > 1 && <>
            <button type="button" aria-label="पिछला" onClick={(e) => { e.stopPropagation(); setOpenIdx((openIdx - 1 + shown.length) % shown.length); }} className="absolute left-3 text-5xl text-white">‹</button>
            <button type="button" aria-label="अगला" onClick={(e) => { e.stopPropagation(); setOpenIdx((openIdx + 1) % shown.length); }} className="absolute right-3 text-5xl text-white">›</button>
          </>}
          <figure className="max-h-full max-w-4xl text-center" onClick={(e) => e.stopPropagation()}>
            {current.type === "image"
              ? <img src={current.url} alt={current.title} className="max-h-[80vh] rounded" />
              : <video key={current._id} src={current.url} controls autoPlay className="max-h-[80vh] rounded" />}
            {current.title && <figcaption className="mt-3 text-white">{current.title}</figcaption>}
          </figure>
        </div>
      )}
    </div>
  );
};

export default Gallery;