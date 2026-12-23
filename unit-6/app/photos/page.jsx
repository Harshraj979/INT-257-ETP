import Link from "next/link";
 
const photos=[
    {id:1,name:"Mountain"},
    {id:2, name: "beach"},
    {id:3,name:"Forest"},
    {id:4, name: "City"},
] ;

export default function Photos(){
    return(
        <div className="p-8">
            <h1 className="text-2xl font-bold mb-6">Photo Gallery</h1>
            <div className="grid grid-cols-2 gap-4">
                {photos.map((photo)=>(
                    <Link 
                        href={`/photo/${photo.id}`}
                        key={photo.id} 
                        className="border rounded-lg p-8 bg-gray-100"
                    >
                        <h2>{photo.name}</h2>
                        <p>Click to view Photo</p>
                    </Link>
                ))}
            </div>
        </div>
    )
}