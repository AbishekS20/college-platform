"use client";

import { useState } from "react";

export default function PredictorPage() {
  const [rank, setRank] = useState("");

  return (
    <div className="min-h-screen p-8 bg-green-50">
      <h1 className="text-4xl font-bold mb-6">College Predictor</h1>

      <input
        value={rank}
        onChange={(e) => setRank(e.target.value)}
        placeholder="Enter Rank"
        className="border p-3 rounded"
      />

      <div className="mt-6 bg-white p-6 rounded-xl shadow">
        {rank && <p>Recommended: NIT Calicut</p>}
      </div>
    </div>
  );
}