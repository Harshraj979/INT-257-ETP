import Link from "next/link";
import { courses } from "@/lib/courses";

export default function CourseList() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            {courses.map((c) => (
                <div key={c.id} className="border p-4 rounded">

                    <h2 className="font-bold text-xl">
                        {c.name}
                    </h2>

                    <p>{c.duration}</p>

                    <Link
                        href={`/course/${c.id}`}
                        className="text-blue-600"
                    >
                        View Course
                    </Link>

                </div>
            ))}

        </div>
    );
}