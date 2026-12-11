// Create a /products page that simulates a slow data load using a 2-second delay. 
// Implement a loading.js file to show a loading message while the page loads, and an error.js file that displays an error message 
// with a "Try Again" button when the data fetch fails. Add a button or condition to trigger the error deliberately.

import Link from "next/link";

async function getProducts(shouldFail) {
    await new Promise((resolve) => setTimeout(resolve, 2000));

    if (shouldFail) {
        throw new Error('Error while fetching products');
    }
    return [
        { id: 1, name: 'Wireless Mechanical Keyboard', price: '$120' },
        { id: 2, name: 'USB-C Docking Station', price: '$85' },
        { id: 3, name: '27-inch 4K Monitor', price: '$350' },
    ];
}

export default async function ProductsPage({searchParams}){
    const resolvedParams=await searchParams;
    const triggerParams=resolvedParams?.error==='true';

    const products=await getProducts(triggerParams);

    return(
        <div className="p-8 max-w-xl mx-auto">
            <h1 className="text-2xl font-bold mb-4">Products</h1>
            <ul className="space-y-2 mb-6">
                {products.map((product)=>(
                    <li key={product.id} className="p-3 border rounded flex justify-between">
                        <span>{product.name}</span>
                        <span>{product.price}</span>
                    </li>
                ))}
            </ul>
            <Link 
                href="/products?error=true"
                className="inline-block px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
            >
                Trigger Error
            </Link>
        </div>
    )
}