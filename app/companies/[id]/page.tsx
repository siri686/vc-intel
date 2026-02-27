"use client";

import { useParams } from "next/navigation";
import { companies } from "@/data/companies";
import { useState } from "react";

export default function CompanyPage() {
  const { id } = useParams();
  const company = companies.find((c) => c.id === id);

  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const enrich = async () => {
    setLoading(true);
    const res = await fetch("/api/enrich", {
      method: "POST",
      body: JSON.stringify({ url: company?.website }),
    });
    const result = await res.json();
    setData(result);
    setLoading(false);
  };

  if (!company) return <div>Not found</div>;

  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold text-gray-900">
        {company.name}
        </h1>
        <div className="mt-3 inline-block px-3 py-1 text-sm font-medium bg-green-100 text-green-700 rounded-full">
            Thesis Match Score: 82%
        </div>
      <p>{company.website}</p>

      <button
        onClick={enrich}
        className="mt-4 px-4 py-2 bg-black text-white rounded hover:bg-gray-800 transition"
        >
        {loading ? "Enriching..." : "Enrich"}
    </button>

      {data && (
        <div className="mt-6 p-6 bg-white rounded-xl shadow-sm border border-gray-200">
          <h2 className="font-semibold text-lg">Summary</h2>
          <p>{data.summary}</p>

          <h2 className="mt-4 font-semibold">Keywords</h2>
          <div className="flex flex-wrap gap-2 mt-2">
            {data.keywords.map((k: string) => (
                <span
                key={k}
                className="px-3 py-1 text-sm bg-gray-100 rounded-full"
                >
                {k}
                </span>
            ))}
        </div>
          <p className="mt-4 text-sm text-gray-500">
            Source: {data.source}
        </p>
        <p className="text-sm text-gray-500">
        Enriched at: {data.timestamp}
        </p>
        <div className="mt-10">
            <h2 className="text-lg font-semibold mb-4">Signals Timeline</h2>

            <div className="space-y-3">
                <div className="p-4 bg-white rounded-lg shadow-sm border border-gray-200">
                <p className="text-sm text-gray-800">
                    🚀 Product-focused positioning on homepage
                </p>
                <p className="text-xs text-gray-500 mt-1">
                    Detected from website content
                </p>
                </div>

                <div className="p-4 bg-white rounded-lg shadow-sm border border-gray-200">
                <p className="text-sm text-gray-800">
                    📢 Active marketing copy present
                </p>
                <p className="text-xs text-gray-500 mt-1">
                    Public website analysis
                </p>
                </div>
            </div>
            </div>
        </div>
      )}
    </div>
  );
}