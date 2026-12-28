import { jobs } from "@/lib/jobs";
import { notFound } from "next/navigation";
import ApplicationForm from "@/components/ApplicationForm";

export default async function JobPage({ params }) {
    const { id } = await params;
    const job = jobs.find((j) => j.id === id);

    if (!job) {
        notFound();
    }

    return (
        <div className="p-5">
            <h1 className="text-2xl font-bold">
                {job.title}
            </h1>

            <p>{job.company}</p>

            <h2 className="font-bold mt-4">Description</h2>
            <p>{job.description}</p>

            <h2 className="font-bold mt-4">Eligibility</h2>
            <p>{job.eligibility}</p>

            <ApplicationForm />

        </div>
    );
}