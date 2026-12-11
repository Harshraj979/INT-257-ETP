"use client"
import {useState,useEffect} from 'react';
import Link from 'next/link';

export default function CSRPage(){
    const [post,setPost]=useState(null);
    const [clientTime,setClientTime]=useState('');

    useEffect(()=>{
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setClientTime(new Date().toLocaleTimeString());
        fetch('https://jsonplaceholder.typicode.com/posts/1')
            .then((res)=>res.json())
            .then((data)=>setPost(data))
    },[])

    if (!post) {
        return <p>Loading...</p>;
    }

    return(
        <main className="max-w-xl mx-auto p-8 space-y-4">
            <Link href="/" className="text-blue-600 underline">Home</Link>
            <h1 className="text-xl font-bold">CSR Page</h1>
            <p className="bg-gray-100 p-3 rounded">Cient Time:{clientTime}</p>

            <div className="border p-4 rounded">
                <h2 className="font-semibold">{post.title}</h2>
                <p className="text-sm text-gray-600 mt-1">{post.body}</p>
            </div>
        </main>
    )
}