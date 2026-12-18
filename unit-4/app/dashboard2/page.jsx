import { verifySession } from "@/lib/session1";
import { redirect } from "next/navigation";
import { logout } from "../actions2";

export default async function Dashboard() {
    const user = await verifySession();

    if (!user) redirect("/login2");

    return (
        <div className="p-5">
            <h1>Welcome {user.username}</h1>
            <p>Role: {user.role}</p>
            <form action={logout}>
                <button className="bg-red-500 text-white p-2 mt-3">Logout</button>
            </form>
        </div>
    );
}