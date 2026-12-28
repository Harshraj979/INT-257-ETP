import JobList from "@/components/JobList";

export default function Home() {
    return (
        <div className="p-5">
            <nav className="mb-6 font-bold">Placement Portal</nav>
            <h1 className="text-2xl font-bold mb-4">
                Available Jobs
            </h1>
            <JobList />
        </div>
    );
}