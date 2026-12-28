import Link from "next/link";
import {products} from "@/lib/products";

export default async function ProductModal({params}){
    const {id}=await params;
    const product=products.find((p)=>p.id===Number(id));

    if(!product){
        return <h1>Product not found</h1>
    }

    return(
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
            <div className="bg-black p-8 rounded-lg w-96">
                <h1 className="text-2xl font-bold">{product.name}</h1>
                <p> Price: {product.price}</p>
                <p>{product.description}</p>

                <Link href="/products" className="text-red-500 underline mt-4 block">Close modal</Link>
            </div>
        </div>
    )
}