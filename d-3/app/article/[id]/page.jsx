import { notFound } from "next/navigation";

// Generate metadata
export async function generateMetadata({ params }) {
    const { id } = await params;
    const article = articles.find((a) => a.id === id);

    if (!article) {
        return { title: "Article Not Found" };
    }

    return {
        title: article.title,
        description: article.content
    };
}

// Display article
export default async function ArticlePage({ params }) {

    const { id } = await params;

    const article = articles.find((a) => a.id === id);


    if (!article) {
        notFound();
    }

    return (
        <div className="p-5">

            <h1 className="text-2xl font-bold">
                {article.title}
            </h1>

            <p className="mt-3">
                {article.content}
            </p>

        </div>
    );
}