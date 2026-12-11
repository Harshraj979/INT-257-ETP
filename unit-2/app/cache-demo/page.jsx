// Implement caching and revalidation. Create a page that fetches data from a public API with next: { revalidate: 30 }. 
// Add a Server Action or Route Handler that calls revalidatePath() when a "Refresh Data" button is clicked, and display the time at which the data was last fetched.

import { refreshData } from "../actions";

export default async function Cachepage() {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts", { next: { revalidate: 30 } });
    if (!res.ok) {
        throw new Error("Failed to fetch posts");
    }
    const posts=await res.json();
    const lastFetched = res.headers.get("date");
    return (
        <div className="p-8">
            <h1 className="text-2xl font-bold mb-4">Caching an revalidation</h1>
            <p className="mb-4 text-gray-600">Last Fetched: {lastFetched}</p>
            <form action={refreshData}>
                <button
                    type="submit"
                    className="bg-blue-600 text-white px-4 py-2 rounded mb-6"
                >
                    Refresh Data
                </button>
            </form>

            <div className="grid gap-4">
                {posts.slice(0, 10).map((post) => (
                    <div key={post.id} className="border p-4 rounded">
                        <h2 className="font-semibold">{post.title}</h2>
                        <p className="text-gray-600 mt-2">{post.body}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}