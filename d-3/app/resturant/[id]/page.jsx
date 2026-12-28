import { restaurants } from "@/lib/data";
import Menu from "@/components/Menu";
import {notFound} from "next/navigation";

export default async function ResturantPage({params}){
    const {id}=await params;
    const restaurant=restaurants.find((item)=>item.id===id);

    if(!restaurant) notFound();

    return(
        <div className="p-8">
            <h1 className="text-3xl font-bold">{restaurant.name}</h1>
            <p className="mb-5">{restaurant.category}</p>
            <Menu menu={restaurant.menu}/>
        </div>
    )
}