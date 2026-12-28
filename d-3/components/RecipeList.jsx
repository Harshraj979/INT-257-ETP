"use client";

import {useState} from "react";
import Link from "next/link";
import {recipes} from "@/lib/recipe";

export default function RecipeList(){
    const [search,setSearch]=useState("");
    const query = search.trim().toLowerCase();

    const filtered = recipes.filter((r) =>
        r.name.toLowerCase().includes(query) ||
        r.ingredients.some((ingredient) =>
            ingredient.toLowerCase().includes(query)
        )
    );

    return(
        <div>
            <input
                className="border p-2 my-4"
                placeholder="Search recipes or ingredients"
                aria-label="Search recipes or ingredients"
                value={search}
                onChange={(e)=>setSearch(e.target.value)}
            />
            {filtered.length > 0 ? (
                filtered.map((r) => (
                    <div key={r.id} className="border p-3 mb-3">
                        <h2>{r.name}</h2>
                        <Link href={`/recipe/${r.id}`}>
                            View Recipe
                        </Link>
                    </div>
                ))
            ) : (
                <p>No recipes match your search.</p>
            )}
        </div>
    )
}