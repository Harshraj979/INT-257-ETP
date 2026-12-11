import Link from "next/link";

export default async function SSGPage(){
    const res=await fetch('https://jsonplaceholder.typicode.com/posts/1',{cache:'force-cache'});
    const post=await res.json();
    const buildTime=new Date().toLocaleTimeString();

    return(
        <main className="max-w-xl mx-auto p-8 space-y-4">
            <Link href="/" className="text-blue-600 underline">Home</Link>
            <h1 className="text-xl font-bold">SSG Page</h1>
            <p className="bg-gray-100 p-3 rounded">Build Time:{buildTime}</p>

            <div className="border p-4 rounded">
                <h2 className="font-semibold">{post.title}</h2>
                <p className="text-sm text-gray-600 mt-1">{post.body}</p>
            </div>
        </main>
    )
}