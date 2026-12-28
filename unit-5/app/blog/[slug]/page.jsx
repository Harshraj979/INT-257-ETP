const posts={
    "nextjs-basics":{
        title:"next-js basics",
        description:" Learn the fundamentals of Next.js.",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085"
    },
    "react-guide": {
        title: "React Guide",
        description: "Learn React concepts and build applications.",
        image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee"
    }
}

export async function generateMetadata({params}){
    const {slug}=await params;
    const post=posts[slug];

    if(!post){
        return{
            title: "Post Not Found",
            description: "The requested blog post was not found."
        }
    }

    return{
        title:post.title,
        description:post.description,

        openGraph:{
            title: post.title,
            description: post.description,
            images: [post.image]
        }
    }
}

export default async function BlogPage({ params }) {
    const { slug } = await params;
    const post = posts[slug];

    if (!post) {
        return <h1>Post not found</h1>;
    }

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold">
                {post.title}
            </h1>

            <p className="mt-4">
                {post.description}
            </p>
        </div>
    );
}