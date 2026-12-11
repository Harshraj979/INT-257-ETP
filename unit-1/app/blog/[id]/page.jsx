import { notFound } from "next/navigation";


export default async function BlogPost({ params }) {
    const { id } = await params;
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)

    if (!res.ok) {
        notFound();
    }

    const post = await res.json();

    if (!post.id) {
        notFound();
    }

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold text-blue-600 mb-4 capitalize">
                {post.title}
            </h1>

            <p className="text-gray-700 text-lg">
                {post.body}
            </p>
        </div>
    )
}