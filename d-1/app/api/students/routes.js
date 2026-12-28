/*1. Create a Route Handler at /api/students.
2. Implement GET to return all students.
3. Implement POST to add a student.
4. Read JSON data from the POST request.
5. Return suitable JSON responses and status codes.
*/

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