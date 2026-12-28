import Link from "next/link";
import { topics } from "@/lib/topics";

export default async function SupportPage({ params }) {
    const { lang } = await params;

    const labels = {
        en: {
            heading: "Student Support Portal",
            topics: "Help Topics",
            view: "View Details"
        },
        hi: {
            heading: "छात्र सहायता पोर्टल",
            topics: "सहायता विषय",
            view: "विवरण देखें"
        }
    };

    const text = labels[lang] || labels.en;

    return (
        <div className="p-8">

            {/* Language Navigation */}
            <div className="mb-5 space-x-4">

                <Link href="/en/support" className="text-blue-500 underline">
                    English
                </Link>

                <Link href="/hi/support" className="text-blue-500 underline">
                    हिंदी
                </Link>

            </div>

            <h1 className="text-2xl font-bold mb-5">
                {text.heading}
            </h1>

            <h2 className="text-xl font-bold mb-3">
                {text.topics}
            </h2>

            {topics.map((topic) => (

                <div key={topic.id} className="border p-4 mb-4">

                    <h3 className="font-bold">
                        {topic.title[lang] || topic.title.en}
                    </h3>

                    <Link
                        href={`/${lang}/support/${topic.id}`}
                        className="text-blue-500 underline"
                    >
                        {text.view}
                    </Link>

                </div>

            ))}

        </div>
    );
}