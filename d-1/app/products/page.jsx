import Link from "next/link";
import {products} from "@/lib/products";

export default function ProductsPage(){
    return (
        <div className="p-8">
            <h1 className="text-2xl font-bold mb-5">Products</h1>

            {products.map((product)=>(
                <div key={product.id} className="border p-4 mb-4">
                    <h2 className="font-bold">{product.name}</h2>
                    <p>Price: {product.price}</p>
                    <Link href={`/products/${product.id}`}>View Details</Link>
                </div>
            ))}
        </div>
    );
}