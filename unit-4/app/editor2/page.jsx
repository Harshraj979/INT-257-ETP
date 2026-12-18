import { verifySession } from "@/lib/session1";
import { redirect } from "next/navigation";

export default async function Editor() {
    const user = await verifySession();

    if (!user) redirect("/login2");
    if (user.role !== "admin" && user.role !== "editor") redirect("/access-denied");

    return <h1 className="text-2xl p-5">Welcome Editor: {user.username}</h1>;
}