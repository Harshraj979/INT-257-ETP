"use client"

import {useRouter,useParams} from "next/navigation";

export default function PhotoModal(){
    const router=useRouter();
    const params=useParams();

    return(
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center">
            <div className="bg-white p-8 rounded-lg w-96">
                <button
                    onClick={()=>router.back()}
                    className="bg-red-500 text-white px-3 py-2 rounded mb-4"
                >
                    Close
                </button>
                <h1> Photo {params.id}</h1>
                <p>This pic is displayed inside a modal</p>
            </div>
        </div>
    );
}