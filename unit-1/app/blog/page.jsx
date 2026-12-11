//Implement a blog section with dynamic routing.
//  Create a /blog page that lists five blog posts (stored in a local array) with titles as links. 
// Create a dynamic route /blog/[slug] that displays the title and content of the selected post. 
// Show a "Post not found" message using notFound() if the slug does not match.

import Link from "next/link"

export default async function Blog(){
    const res=await fetch("https://jsonplaceholder.typicode.com/posts");
    const posts=await res.json();

    return(
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-6">My Blogs</h1>
            <div className="space-y-4">
                {posts.map((post)=>(
                    <div key={post.id} className="bg-gray-100 p-4 rounded">
                        <h2 className="text-xl font-semibold mb-2">{post.title}</h2>
                        <Link href={`/blog/${post.id}`} className="text-blue-500 hover:underline">
                            Read more
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    )
}