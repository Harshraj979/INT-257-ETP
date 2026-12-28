"use client"

import { useState } from "react";
import Link from "next/link";
import { restaurants } from "@/lib/data";

export default function Home() {
  const [category, setCategory] = useState("All");
  let data = restaurants;

  if (category !== "All") {
    data = restaurants.filter((item) => item.category === category);
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-5">Food delivery app</h1>
      <div className="flex gap-3 mb-5">
        <button onClick={() => setCategory("All")}>All</button>
        <button onClick={() => setCategory("Fast Food")}>Fast Food</button>
        <button onClick={() => setCategory("Chinese")}>Chinese</button>
        <button onClick={() => setCategory("Italian")}>Italian</button>
      </div>

      {data.map((item)=>(
        <div key={item.id} className="border p-4 mb-2 rounded">
          <h2 className="text-xl font-bold">{item.name}</h2>
          <p>{item.category}</p>

          <Link href={`/resturant/${item.id}`} className="text-blue-600 underline">View Menu</Link>
        </div>
      ))}
    </div>
  )
}