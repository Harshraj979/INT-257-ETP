import { NextResponse } from "next/server";
import { verifySession } from "@/lib/session1";

export async function GET() {
    const user = await verifySession();

    if (!user) {
        return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }
    if (user.role !== "admin") {
        return NextResponse.json({ message: "Access Denied" }, { status: 403 });
    }
    return NextResponse.json([
        { username: "harsh", role: "admin" },
        { username: "rahul", role: "editor" },
        { username: "aman", role: "user" }
    ]);
}