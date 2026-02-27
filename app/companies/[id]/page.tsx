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
      <h1 className="text-3xl font-bold">{company.name}</h1>
      <p>{company.website}</p>

      <button
        onClick={enrich}
        className="mt-4 px-4 py-2 bg-black text-white rounded"
      >
        {loading ? "Enriching..." : "Enrich"}
      </button>

      {data && (
        <div className="mt-6 p-4 border rounded">
          <h2 className="font-semibold text-lg">Summary</h2>
          <p>{data.summary}</p>

          <h2 className="mt-4 font-semibold">Keywords</h2>
          <ul className="list-disc pl-6">
            {data.keywords.map((k: string) => (
              <li key={k}>{k}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}