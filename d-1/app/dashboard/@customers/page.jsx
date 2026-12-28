export default function CustomersPage() {
    const customers = [
        { id: 1, name: "Rahul", email: "rahul@gmail.com" },
        { id: 2, name: "Aman", email: "aman@gmail.com" },
        { id: 3, name: "Priya", email: "priya@gmail.com" }
    ];

    return (
        <div className="border p-4 rounded">
            <h2 className="text-xl font-bold mb-3">Customers</h2>

            {customers.map((customer) => (
                <div key={customer.id} className="border p-2 mb-2">
                    <p>{customer.name}</p>
                    <p>{customer.email}</p>
                </div>
            ))}
        </div>
    );
}