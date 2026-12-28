import { submitDocument } from "./actions";

export default function Home() {
    return (
        <div className="p-8">

            <h1 className="text-2xl font-bold mb-4">
                Document Submission
            </h1>

            <form action={submitDocument} className="space-y-3">

                <input
                    name="name"
                    placeholder="Applicant Name"
                    required
                    className="border p-2 block"
                />

                <input
                    name="email"
                    type="email"
                    placeholder="Email"
                    required
                    className="border p-2 block"
                />

                <input
                    name="file"
                    type="file"
                    accept=".pdf"
                    required
                    className="border p-2 block"
                />

                <button className="bg-blue-500 text-white p-2">
                    Submit
                </button>

            </form>

        </div>
    );
}