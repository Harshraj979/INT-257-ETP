import {NextResponse} from "next/server";
//import {courses} from "@/lib/courses";
import {prisma} from "@/lib/prisma"

//PUT
/*
export async function PUT(request,{params}){
    const {id}=await params;
    const body=await request.json();

    const index=courses.findIndex((c)=>c.id==id);

    if(index===-1){
        return NextResponse.json(
            { message: "Course not found" },
            { status: 404 }
        )
    }

    courses[index].name = body.name;
    courses[index].duration = body.duration;

    return NextResponse.json(
        {
            message: "Course updated successfully",
            course: courses[index]
        },
        { status: 200 }
    );
}
*/

export async function PUT(request,{params}){
    const {id}=await params;
    const body=await request.json();

    const course=await prisma.course.update({
        where:{
            id:Number(id)
        },
        data:{
            name:body.name,
            duration:body.duration
        }
    }) 
    return NextResponse.json(
        {
            message: "Course updated successfully",
            course
        },
        { status: 200 }
    )
}

//delete
/*
export async function DELETE(request,{params}){
    const {id}=await params;
    const index=course.findIndex((c)=>c.id==id);

    if(index===-1){
        return NextResponse.json(
            { message: "Course not found" },
            { status: 404 }
        );
    }

    courses.splice(index,1);

    return NextResponse.json(
        { message: "Course deleted successfully" },
        { status: 200 }
    );
}
*/

export async function DELETE(request,{params}){
    const {id}=await params;
    await prisma.course.delete({
        where:{
            id:Number(id)
        }
    });
    return NextResponse.json(
        {
            message: "Course deleted successfully"
        },
        { status: 200 }
    );
}