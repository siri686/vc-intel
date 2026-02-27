import Link from "next/link";
import { companies } from "@/data/companies";

export default function Home() {
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">Companies</h1>
      <div className="space-y-4">
        {companies.map((c) => (
          <div key={c.id} className="p-4 border rounded-lg">
            <h2 className="text-xl font-semibold">{c.name}</h2>
            <p>{c.sector}</p>
            <Link
              href={`/companies/${c.id}`}
              className="text-blue-600 underline"
            >
              View Profile
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}