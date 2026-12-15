import { NextResponse } from "next/server";
import { todos } from "../data";

export async function PUT(request, { params }) {
    const { id } = await params;
    const body = await request.json();

    const todo = todos.find((t) => t.id === Number(id));

    if (!todo) {
        return NextResponse.json(
            { message: "Todo not found" },
            { status: 404 }
        )
    }

    todo.title = body.title;
    todo.completed = body.completed;

    return NextResponse.json(todo, { status: 200 })
}

export async function DELETE(request, { params }) {
    const { id } = await params;
    const index = todos.findIndex((t) => t.id === Number(id));

    if (index === -1) {
        return NextResponse.json(
            { message: "Todo not found" },
            { status: 404 }
        );
    }

    todos.splice(index,1);

    return NextResponse.json(
        { message: "Todo deleted successfully" },
        { status: 200 }
    )
}