import { courses } from "@/lib/courses";
import { notFound } from "next/navigation";
import EnrollmentForm from "@/components/EnrollmentForm";

export default async function CoursePage({ params }) {

    const { id } = await params;

    const course = courses.find((c) => c.id === id);

    if (!course) {
        notFound();
    }

    return (
        <div className="p-5">

            <h1 className="text-2xl font-bold">
                {course.name}
            </h1>

            <p className="mt-3">{course.description}</p>

            <p>Duration: {course.duration}</p>

            <p>Instructor: {course.instructor}</p>

            <EnrollmentForm />

        </div>
    );
}