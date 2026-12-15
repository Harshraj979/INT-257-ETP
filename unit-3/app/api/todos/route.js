import {NextResponse} from "next/server";
import { todos } from "./data";

export async function GET(){
    return NextResponse.json(todos,{status:200});
}

export async function POST(request){
    try{
        const body=await request.json();
        if(!body.title){
            return NextResponse.json(
                {message: "Title is required" },
                {status:400}
            )
        }

        const newTodo={
            id:Date.now(),
            title:body.title.trim(),
            completed:false
        }
        todos.push(newTodo);
        return NextResponse.json(newTodo,{status:201});
    }
    catch{
        return NextResponse.json(
            {message:"Invalid request body"},
            {status:400}
        )
    }
}