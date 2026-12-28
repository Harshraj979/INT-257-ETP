import Link from "next/link";
import { topics } from "@/lib/topics";

export default async function TopicDetails({ params }) {

    const { lang, id } = await params;

    const topic = topics.find(
        (t) => t.id === Number(id)
    );

    if (!topic) {
        return <h1>Help Topic Not Found</h1>;
    }

    const language = lang === "hi" ? "hi" : "en";

    return (
        <div className="p-8">

            <h1 className="text-2xl font-bold mb-4">
                {topic.title[language]}
            </h1>

            <p>
                {topic.description[language]}
            </p>

            <Link
                href={`/${language}/support`}
                className="text-blue-500 underline block mt-5"
            >
                Back to Support
            </Link>

        </div>
    );
}