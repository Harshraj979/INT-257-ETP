// Create a Client Component named PostsList that fetches posts from https://jsonplaceholder.typicode.com/posts using useEffect and useState. Display a loading state, an error state, and the first 10 posts. Add a search input that filters posts by title in real time.

"use client";

import {useState,useEffect} from "react";
import axios from "axios";

export default function PostsList(){
    const [posts,setPosts]=useState([]);
    const [loading,setLoading]=useState(true);
    const [error,setError]=useState("");
    const [search,setSearch]=useState("");

    useEffect(()=>{
        async function fetchPosts(){
            try{
                const res=await axios.get("https://jsonplaceholder.typicode.com/posts");
                setPosts(res.data.slice(0,10));
            }
            catch(err){
                setError(err);
            }
            finally{
                setLoading(false);
            }
        }
        fetchPosts();
    },[])

    const filteredPosts=posts.filter((post)=>
        post.title.toLowerCase().includes(search.toLowerCase())
    );

    if(loading){
        return <p>Loading posts...</p>
    }
    
    if(error){
        return <p className="text-red-500">{error}</p>
    }

    return(
        <div className="p-8 bg-gray-100 min-h-screen">
            <h1 className="text-3xl font-bold mb-6">Posts List</h1>
            <input 
                type="text" 
                placeholder="Search by title..." 
                value={search}
                onChange={(e)=>setSearch(e.target.value)}
                className="w-full p-3 border rounded mb-6"
            />

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {filteredPosts.length>0?(
                    filteredPosts.map((post)=>(
                        <div key={post.id} className="bg-gray p-5 rounded shadow">
                            <h2 className="font-bold text-lg mb-2">{post.title}</h2>
                            <p>{post.body}</p>
                        </div>
                    ))
                ):(
                    <p>No posts found</p>
                )
                    }
            </div>
        </div>
    )
}
