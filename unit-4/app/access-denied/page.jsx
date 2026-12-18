import Link from "next/link";

export default function AccessDenied() {
    return (
        <div className="p-5">
            <h1 className="text-2xl text-red-500">Access Denied!</h1>
            <p>You dont have permission to access this page.</p>
            <Link href="/dashboard">Go to Dashboard</Link>
        </div>
    );
}