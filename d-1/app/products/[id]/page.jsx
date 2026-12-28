import Link from "next/link";
import {products} from "@/lib/products"

export default async function ProductDetails({params}){
    const {id}=await params;

    const product=products.find((p)=>p.id===Number(id));

    if(!product){
        return <h1>Product not found</h1>
    }

    return(
        <div className="p-8">
            <h1 className="text-2xl font-bold">{product.name}</h1>
            <p>Price:{product.price}</p>
            <p>{product.description}</p>

            <Link href="/products" className="text-blue-500 underline">Back to products</Link>
        </div>
    )
}