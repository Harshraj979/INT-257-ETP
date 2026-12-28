export default function OrdersPage() {
    const orders = [
        { id: 1, product: "Laptop", status: "Delivered" },
        { id: 2, product: "Mobile", status: "Pending" },
        { id: 3, product: "Headphones", status: "Shipped" }
    ];

    return (
        <div className="border p-4 rounded">
            <h2 className="text-xl font-bold mb-3">Orders</h2>

            {orders.map((order) => (
                <div key={order.id} className="border p-2 mb-2">
                    <p>Order ID: {order.id}</p>
                    <p>Product: {order.product}</p>
                    <p>Status: {order.status}</p>
                </div>
            ))}
        </div>
    );
}