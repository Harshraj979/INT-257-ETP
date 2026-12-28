export default function DashboardLayout({children,products,orders,customers}){
    return(
        <div className="p-8">
            {children}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">
                <div id="products">{products}</div>
                <div id="products">{orders}</div>
                <div id="products">{customers}</div>
            </div>
        </div>
    )
}