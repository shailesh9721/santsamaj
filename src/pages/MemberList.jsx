import React, { useState, useEffect } from "react";

// नेवबार और रजिस्टर पेज वाला वही रंग
const BRAND = "bg-gradient-to-r from-[#2a050b] via-[#6b0f1a] to-[#2a050b] text-amber-300";

const columns = ["क्र.सं.", "नाम", "गुरु का नाम", "मोबाइल नम्बर", "सम्प्रदाय", "अखाड़ा", "जारी तिथि"];

// डेमो डेटा (जब तक बैकएंड कनेक्ट नहीं होता)
const demoMembers = [
  { _id: "1", name: "महंत रामदास", guruName: "श्री स्वामी जी", mobile: "9876543210", sampraday: "रामानंदी", akhada: "निर्वाणी", issueDate: "2026-12-01" },
  { _id: "2", name: "स्वामी विवेकानंद", guruName: "श्री गुरु महाराज", mobile: "9123456780", sampraday: "दशनामी", akhada: "जूना", issueDate: "2026-11-15" },
];

const MemberList = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  useEffect(() => {
    // बैकएंड जुड़ने पर:
    // fetch('/api/members')
    //   .then(res => res.json())
    //   .then(data => { setMembers(data); setLoading(false); })
    //   .catch(err => { console.error(err); setLoading(false); });

    const t = setTimeout(() => {
      setMembers(demoMembers);
      setLoading(false);
    }, 500);
    return () => clearTimeout(t);
  }, []);

  const q = query.trim().toLowerCase();
  const shown = members.filter((m) =>
    [m.name, m.guruName, m.mobile, m.sampraday, m.akhada].some((v) => (v || "").toLowerCase().includes(q))
  );

  const fmt = (d) => (d ? new Date(d).toLocaleDateString("hi-IN") : "—");

  return (
    <div className="min-h-screen bg-[#fffaf0] px-4 py-8">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-xl border border-[#b8860b]/60 bg-white shadow-md">
        {/* शीर्षक पट्टी */}
        <div className={`${BRAND} flex flex-wrap items-center justify-between gap-3 px-6 py-4`}>
          <h1 className="font-display text-2xl font-bold">पंजीकृत सदस्य सूची</h1>
          <span className="rounded-full border border-amber-300 px-4 py-1 text-sm font-bold">
            कुल सदस्य: {members.length}
          </span>
        </div>

        {/* खोज */}
        <div className="border-b border-stone-200 p-4">
          <label htmlFor="search" className="sr-only">सदस्य खोजें</label>
          <input
            id="search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="नाम, गुरु, मोबाइल, सम्प्रदाय या अखाड़े से खोजें"
            className="w-full rounded-md border border-stone-300 px-4 py-2.5 focus:border-[#6b0f1a] focus:outline-none focus:ring-2 focus:ring-[#6b0f1a]/30 md:max-w-md"
          />
        </div>

        {loading ? (
          <p role="status" className="py-14 text-center text-lg text-[#6b0f1a]">डेटा लोड हो रहा है…</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left">
              <thead>
                <tr className={BRAND}>
                  {columns.map((c) => (
                    <th key={c} scope="col" className="px-4 py-3 font-bold">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200">
                {shown.map((m, i) => (
                  <tr key={m._id} className="odd:bg-white even:bg-amber-50/60 hover:bg-amber-100/60">
                    <td className="px-4 py-3 font-semibold">{i + 1}</td>
                    <td className="px-4 py-3 font-bold text-[#6b0f1a]">{m.name}</td>
                    <td className="px-4 py-3">{m.guruName}</td>
                    <td className="px-4 py-3">{m.mobile}</td>
                    <td className="px-4 py-3">{m.sampraday}</td>
                    <td className="px-4 py-3">{m.akhada}</td>
                    <td className="px-4 py-3">{fmt(m.issueDate)}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {shown.length === 0 && (
              <p className="py-14 text-center text-stone-500">
                {members.length === 0
                  ? "अभी कोई सदस्य पंजीकृत नहीं है। सदस्य पंजीकरण पेज से नया सदस्य जोड़ें।"
                  : "इस खोज से कोई सदस्य नहीं मिला।"}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default MemberList;