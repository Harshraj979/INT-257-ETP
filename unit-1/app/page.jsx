
"use client"

import {useState,useEffect} from "react";

export default function Home() {
  const projectName = "My Next.js Project";

  const [today,setToday]=useState("");
  useEffect(()=>{
    setToday(new Date().toLocaleDateString(""))
  },[])


  return (
    <div className="text-center mt-16 p-8">
      <h1 className="text-3xl font-bold text-blue-600 mb-4">
        Welcome to {projectName}
      </h1>

      <p className="text-lg">
        Today&apos;s Date: {today}
      </p>
    </div>
  );
}