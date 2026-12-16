import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { logout } from "../actions";

export default async function Dashboard() {
    const cookieStore = await cookies();
    const role = cookieStore.get("role")?.value;

    if (!role) redirect("/login");

    return (
        <div>
            <h1>Dashboard</h1>
            <p>Welcome User!</p>

            <form action={logout}>
                <button>Logout</button>
            </form>
        </div>
    );
}