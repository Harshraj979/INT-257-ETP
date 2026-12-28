import { NextResponse } from "next/server";
import { topics } from "@/lib/topics";

export async function GET(request, { params }) {
    const { id } = await params;

    const topic = topics.find(
        (t) => t.id === Number(id)
    );

    if (!topic) {
        return NextResponse.json(
            { message: "Topic not found" },
            { status: 404 }
        );
    }

    return NextResponse.json(
        { message: "Topic fetched successfully", topic },
        { status: 200 }
    );
}