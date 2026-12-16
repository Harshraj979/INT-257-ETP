//Implement login using cookies for session management. Create /login, /dashboard (protected), and /admin (admin role only). 
// Use middleware to redirect unauthenticated users to /login, and restrict /admin to users with the "admin" role.

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { logout } from "../actions";

export default async function Admin() {
    const cookieStore = await cookies();
    const role = cookieStore.get("role")?.value;

    if (!role) redirect("/login");

    if (role !== "admin") redirect("/dashboard");

    return (
        <div>
            <h1>Admin Panel</h1>
            <p>Welcome Admin!</p>

            <form action={logout}>
                <button>Logout</button>
            </form>
        </div>
    );
}