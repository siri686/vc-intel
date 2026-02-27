import Link from "next/link";
import { companies } from "@/data/companies";

export default function Home() {
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">Companies</h1>
      <div className="space-y-4">
        {companies.map((c) => (
          <div
          key={c.id}
          className="p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition border border-gray-200"
        >
            <h2 className="text-xl font-semibold text-gray-900">{c.name}</h2>
            <p className="text-sm text-gray-500 mt-1">{c.sector}</p>

            <a
              href={`/companies/${c.id}`}
              className="inline-block mt-4 text-sm font-medium text-blue-600 hover:underline"
            >
              View Profile →
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}