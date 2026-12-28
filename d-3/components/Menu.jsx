"use client";

import {useState} from "react";

export default function Menu({menu}){
    const [cart,setCart]=useState([]);
    return(
        <div>
            <h2 className="text-2xl font-bold mb-4">Menu</h2>
            {menu.map((item)=>(
                <div key={item.id} className="border p-4 mb-3">
                    <h2>{item.name}</h2> 
                    <p>{item.price}</p>

                    <button 
                        onClick={()=>setCart([...cart,item])}
                        className="bg-green-500 text-white px-3 py-1 mr-2"
                    >
                        Add
                    </button>

                    <button
                        onClick={() => setCart(cart.filter((i) => i !== item))}
                        className="bg-red-500 text-white px-3 py-1"
                    >
                        Remove
                    </button>
                </div>
            ))}

            <h2 className="text-2xl font-bold mt-6">My Cart</h2>
            {cart.map((item,index)=>(
                <p key={index}>
                    {item.name}-{item.price}
                </p>
            ))}

            <h3 className="font-bold mt-3">
                Total: ₹{cart.reduce((sum, item) => sum + item.price, 0)}
            </h3>

        </div>
    )
}