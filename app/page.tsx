"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  Heart,
  Scale,
  Eye,
  GraduationCap,
  MessageCircle,
  CheckCircle,
} from "lucide-react";

type College = {
  id: number;
  name: string;
  location: string;
  fees: string;
  rating: string;
};

export default function HomePage() {
  const router = useRouter();

  const [colleges, setColleges] = useState<College[]>([]);
  const [search, setSearch] = useState("");
  const [saved, setSaved] = useState<number[]>([]);
  const [compare, setCompare] = useState<number[]>([]);
  const [toast, setToast] = useState("");

  /* ---------------- FETCH FROM BACKEND ---------------- */
  useEffect(() => {
    const fetchColleges = async () => {
      try {
        const res = await fetch("/api/colleges");
        const data = await res.json();
        setColleges(data);
      } catch (err) {
        console.error("API Error:", err);
      }
    };

    fetchColleges();
  }, []);

  /* ---------------- TOAST ---------------- */
  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2000);
  };

  /* ---------------- SAVE ---------------- */
  const toggleSave = (id: number) => {
    setSaved((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

    showToast("Saved updated ❤️");
  };

  /* ---------------- COMPARE ---------------- */
  const toggleCompare = (id: number) => {
    setCompare((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

    showToast("Compare updated ⚖");
  };

  /* ---------------- FILTER ---------------- */
  const filtered = colleges.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-purple-100">

      {/* TOAST */}
      {toast && (
        <div className="fixed top-5 right-5 bg-black text-white px-4 py-2 rounded-xl shadow-lg flex items-center gap-2 z-50">
          <CheckCircle size={18} />
          {toast}
        </div>
      )}

      {/* NAVBAR */}
      <nav className="bg-white/80 backdrop-blur-xl shadow px-8 py-4 flex justify-between items-center border-b">

        <div className="flex items-center gap-2 text-2xl font-bold text-indigo-700">
          <GraduationCap />
          CollegeFinder
        </div>

        <div className="flex gap-5 text-sm font-medium">
          <button onClick={() => router.push("/saved")}>Saved</button>
          <button onClick={() => router.push("/compare")}>Compare</button>
          <button onClick={() => router.push("/discussion")}>Q&A</button>
          <button onClick={() => router.push("/predictor")}>Predictor</button>
          <button onClick={() => router.push("/login")}>Login</button>
        </div>
      </nav>

      {/* HERO */}
      <section className="text-center py-14">
        <h1 className="text-5xl font-bold text-gray-800">
          Find Your Dream College
        </h1>

        <p className="text-gray-600 mt-3">
          Compare • Save • Predict • Discuss
        </p>

        {/* SEARCH */}
        <div className="mt-8 flex justify-center">
          <div className="flex items-center gap-2 bg-white shadow-xl rounded-xl px-4 py-3 w-[520px] border">
            <Search className="text-gray-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search colleges..."
              className="w-full outline-none"
            />
          </div>
        </div>
      </section>

      {/* CARDS */}
      <div className="grid md:grid-cols-3 gap-8 px-10 pb-20">

        {filtered.map((c) => (
          <div
            key={c.id}
            className="bg-white rounded-2xl shadow-xl p-6 hover:scale-[1.03] transition"
          >

            {/* IMAGE */}
            <div className="h-40 bg-gradient-to-r from-indigo-400 to-purple-500 rounded-xl mb-4"></div>

            <h2 className="text-xl font-bold">{c.name}</h2>
            <p className="text-gray-500">{c.location}</p>

            <div className="text-sm mt-2 space-y-1">
              <p>💰 {c.fees}</p>
              <p>⭐ {c.rating}</p>
            </div>

            {/* ACTIONS */}
            <div className="flex flex-wrap gap-2 mt-5">

              <button
                onClick={() => router.push("/details")}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700"
              >
                👁 View
              </button>

              <button
                onClick={() => toggleCompare(c.id)}
                className={`px-4 py-2 rounded-lg shadow text-white ${
                  compare.includes(c.id)
                    ? "bg-purple-700"
                    : "bg-purple-600 hover:bg-purple-700"
                }`}
              >
                ⚖ Compare
              </button>

              <button
                onClick={() => toggleSave(c.id)}
                className={`px-4 py-2 rounded-lg shadow text-white ${
                  saved.includes(c.id)
                    ? "bg-pink-700"
                    : "bg-pink-600 hover:bg-pink-700"
                }`}
              >
                ❤️ Save
              </button>

            </div>

          </div>
        ))}
      </div>
    </div>
  );
}