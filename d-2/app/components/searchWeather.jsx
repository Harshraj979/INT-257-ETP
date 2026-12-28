"use client";

import { useState } from "react";

export default function SearchWeather({ weather }) {
    const [search, setSearch] = useState("");

    const filteredWeather = weather.filter((city) =>
        city.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div>
            <input
                type="text"
                placeholder="Search city..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="border p-3 rounded w-full mb-6"
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {filteredWeather.length > 0 ? (
                    filteredWeather.map((city) => (
                        <div key={city.name}
                            className="border rounded-lg p-5 shadow">

                            <h2 className="text-xl font-bold">
                                {city.name}
                            </h2>

                            <p className="text-3xl font-bold my-3">
                                {city.temperature} °C
                            </p>

                            <p>Feels Like: {city.feelsLike} °C</p>
                            <p>Humidity: {city.humidity}%</p>
                            <p>Wind Speed: {city.windSpeed} km/h</p>
                        </div>
                    ))
                ) : (
                    <p>No city found!</p>
                )}
            </div>
        </div>
    );
}