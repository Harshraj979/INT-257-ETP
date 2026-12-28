"use client";

import { useState } from "react";
import Link from "next/link";
import { jobs } from "@/lib/jobs";

export default function JobList() {
    const [search, setSearch] = useState("");
    const filtered = jobs.filter((j) => j.title.toLowerCase().includes(search.toLowerCase()));

    return (
        <div>
            <input
                className="border p-2 rounded mb-4 w-full"
                placeholder="Search jobs"
                onChange={(e) => setSearch(e.target.value)}
            />

            {filtered.map((j) => (
                <div key={j.id} className="border p-4 rounded mb-3">
                    <h2 className="font-bold">{j.title}</h2>
                    <p>{j.company}</p>

                    <Link
                        className="text-blue-600"
                        href={`/job/${j.id}`}
                    >
                        View Details
                    </Link>
                </div>
            ))}
        </div>
    )
}