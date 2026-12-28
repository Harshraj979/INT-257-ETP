import CourseList from "@/components/CourseList";

export default function Home() {
    return (
        <div className="p-5">

            <nav className="mb-5 font-bold">
                Online Learning Platform
            </nav>

            <h1 className="text-2xl font-bold mb-4">
                Available Courses
            </h1>

            <CourseList />

        </div>
    );
}