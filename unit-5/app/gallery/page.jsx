// Create a gallery page that uses the next/image component to display five optimized images with width, height, and priority on the first image. 
// Use generateMetadata to set a dynamic title and description, and lazy-load a heavy component with next/dynamic.

import Image from "next/image";
import dynamic from "next/dynamic";

const HeavyComponent=dynamic(
    ()=>import("./HeavyComponent"),{
        loading:()=><p>Component loading....</p>
    }
)

const images=[
    "/images/image-1.svg",
    "/images/image-2.svg",
    "/images/image-3.svg",
    "/images/image-4.svg",
    "/images/image-5.svg",
]

//dynamic metadata
export async function generateMetadata({searchParams}){
    const params=await searchParams;
    const category=params.category|| "nature";

    return{
        title:`${category} Gallery`,
        description:`Explore our beautful ${category} image gallery`
    }
}


export default function Gallery(){
    return(
        <div className="p-5">
            <h1 className="text-2xl font-bold mb-5">Image Gallery</h1>
            <div className="grid grid-cols-2 gap-4">
                {images.map((src,index)=>(
                    <Image
                        key={src}
                        src={src}
                        alt={`Gallery image ${index+1}`}
                        width={400}
                        height={400}
                        priority={index===0}
                        className="rounded"
                    />
                ))}
            </div>
            <HeavyComponent/>
        </div>
    )
}