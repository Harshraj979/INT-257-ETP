/*
A college wants an API for managing its courses.

a) Create a Route Handler for retrieving all courses.
b) Implement GET and POST HTTP methods.
c) Implement PUT to update an existing course.
d) Implement DELETE to remove a course.
e) Return suitable status messages in the API responses.
*/


import { NextResponse } from "next/server";
//import { courses } from "@/lib/courses";
import { prisma } from "@/lib/prisma";

// GET
/*
export async function GET() {
    return NextResponse.json(
        { courses },
        { status: 200 }
    );
}
*/

export async function GET(){
    const courses=await prisma.course.findMany();
    return NextResponse.json(
        {
            message: "Courses fetched successfully",
            courses
        },
        {status:200}
    )
}

// POST
/*
export async function POST(request) {
    const body = await request.json();

    const newCourse = {
        id: Date.now(),
        name: body.name,
        duration: body.duration
    };

    courses.push(newCourse);

    return NextResponse.json(
        {
            message: "Course added successfully",
            course: newCourse
        },
        { status: 201 }
    );
}
*/

export async function POST(request){
    const body=await request.json();
    const course=await prisma.course.create({
        data:{
            name:body.name,
            duration:body.duration
        }
    });

    return NextResponse.json(
        {
            message: "Course added successfully",
            course
        },
        {status:201}
    )
}