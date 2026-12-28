export default function DashboardPage() {
    return (
        <div>
            <h1 className="text-3xl font-bold">
                E-commerce Dashboard
            </h1>

            <nav className="flex gap-5 mt-5">
                <a href="#products" className="text-blue-500">Products</a>
                <a href="#orders" className="text-blue-500">Orders</a>
                <a href="#customers" className="text-blue-500">Customers</a>
            </nav>
        </div>
    );
}