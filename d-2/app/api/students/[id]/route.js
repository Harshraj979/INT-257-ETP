import {NextResponse} from "next/server";
import { students } from "@/lib/students";

export async function GET(request,{params}){
    const {id}=await params;
    const student=students.find((s)=>s.id===Number(id));

    if(!student){
        return NextResponse.json(
            { message: "Student not found" },
            { status: 404 }
        );
    }

    return NextResponse.json(
        {
            message: "Student fetched successfully",
            student
        },
        { status: 200 }
    )
}