import { getWeather } from "@/lib/weather";
import SearchWeather from "../components/searchWeather";

export default async function Home() {
    const weather = await getWeather();

    return (
        <div className="p-8">

            <h1 className="text-3xl font-bold text-center mb-6">
                Weather Dashboard
            </h1>

            <SearchWeather weather={weather} />

        </div>
    );
}