import {prisma} from "@/lib/prisma";
import { addProduct,updateProduct,deleteProduct } from "@/lib/actions3";

export default async function ProductPage(){
    const products=await prisma.product.findMany();

    return(
        <div className="p-8">
            <h1 className="text-2xl font-bold mb-5">Product management</h1>

            <form action={addProduct} className="mb-8 space-y-3">
                <input name="name" placeholder="product name" className="border p-2 block" required/>
                <input name="price" type="number" placeholder="product price" className="border p-2 block" required/>
                <input name="category" placeholder="product category" className="border p-2 block" required/>

                <button className="bg-blue-500 text-white p-2">Add Product</button>
            </form>

            {products.map((product)=>(
                <div key={product.id} className="border p-4 mb-4">
                    <p>ID: {product.id}</p>

                    <form action={updateProduct} className="space-y-2">
                        <input type="hidden" name="id" value={product.id}/>
                        <input name="name" defaultValue={product.name} className="border p-2 block"/>
                        <input name="price" type="number" defaultValue={product.price} className="border p-2 block"/>
                        <input name="category" defaultValue={product.category} className="border p-2 block"/>

                        <button className="bg-green-600 text-white p-2">Update</button>
                    </form>

                    <form action={deleteProduct} className="mt-3">
                        <input type="hidden" name="id" value={product.id}/>
                        <button className="bg-red-500 text-white p-2">Delete</button>
                    </form>
                </div>
            ))}
        </div>
    )
}