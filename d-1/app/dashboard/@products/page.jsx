export default function ProductsPage() {
    const products = [
        { id: 1, name: "Laptop", price: 50000 },
        { id: 2, name: "Mobile", price: 20000 },
        { id: 3, name: "Headphones", price: 2000 }
    ];

    return (
        <div className="border p-4 rounded">
            <h2 className="text-xl font-bold mb-3">Products</h2>

            {products.map((product) => (
                <div key={product.id} className="border p-2 mb-2">
                    <p>{product.name}</p>
                    <p>Price: ₹{product.price}</p>
                </div>
            ))}
        </div>
    );
}