import {NextResponse} from "next/server";
import {students} from "@/lib/students";

export async function GET(){
    return NextResponse.json(
        {
            message: "Students fetched successfully",
            students
        },
        { status: 200 }
    );
}

export async function POST(request){
    const body=await request.json();

    if (!body.name || !body.email || !body.course) {
        return NextResponse.json(
            { message: "All fields are required" },
            { status: 400 }
        );
    }
    const newStudent = {
        id: students.length + 1,
        name: body.name,
        email: body.email,
        course: body.course
    };

    students.push(newStudent);

    return NextResponse.json(
        {
            message: "Student added successfully",
            student: newStudent
        },
        { status: 201 }
    );
}