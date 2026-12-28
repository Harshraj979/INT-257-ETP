"use client";

import { useState } from "react";
import Link from "next/link";
import { articles } from "@/lib/articles";

export default function Home() {
    const [search, setSearch] = useState("");

    const filtered = articles.filter((a) =>
        a.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="p-5">
            <h1 className="text-2xl font-bold">
                Student Magazine
            </h1>

            <input
                className="border p-2 my-4"
                placeholder="Search articles"
                onChange={(e) => setSearch(e.target.value)}
            />

            {filtered.map((a) => (
                <div key={a.id} className="border p-3 mb-3">
                    <h2>{a.title}</h2>

                    <Link href={`/article/${a.id}`}>
                        Read Article
                    </Link>

                </div>
            ))}

        </div>
    );
}