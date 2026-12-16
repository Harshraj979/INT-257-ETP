"use client"

import { useState, useOptimistic, useTransition } from "react";
import { likePost } from "./actions";

export default function Home() {
    const [likes, setLikes] = useState(10);
    const [optimisticLikes, setOptimisticLikes] = useOptimistic(likes);
    const [isPending, startTransition] = useTransition();

    function handleLike() {
        startTransition(async () => {
            setOptimisticLikes(likes + 1);
            try {
                await likePost();
                setLikes(prev => prev + 1);
            }
            catch {
                alert("failed to like");
            }
        });
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen">
            <button 
                className="bg-blue-500 text-white px-4 py-2 rounded-md"
                onClick={handleLike} disabled={isPending}>
                Like ({optimisticLikes})
            </button>
        </div>
    )
}