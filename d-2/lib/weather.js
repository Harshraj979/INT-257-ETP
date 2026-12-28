export const cities = [
    { name: "Delhi", latitude: 28.6139, longitude: 77.2090 },
    { name: "Mumbai", latitude: 19.0760, longitude: 72.8777 },
    { name: "Chandigarh", latitude: 30.7333, longitude: 76.7794 },
    { name: "Bangalore", latitude: 12.9716, longitude: 77.5946 },
    { name: "London", latitude: 51.5072, longitude: -0.1276 },
    { name: "New York", latitude: 40.7128, longitude: -74.0060 }
];

export async function getWeather() {
    const weatherData = await Promise.all(
        cities.map(async (city) => {
            const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m`;

            const response = await fetch(url, {
                next: { revalidate: 60 }
            });

            if (!response.ok) {
                throw new Error("Failed to fetch weather data");
            }

            const data = await response.json();

            return {
                name: city.name,
                temperature: data.current.temperature_2m,
                humidity: data.current.relative_humidity_2m,
                windSpeed: data.current.wind_speed_10m,
                feelsLike: data.current.apparent_temperature,
                weatherCode: data.current.weather_code
            };
        })
    );
    return weatherData;
}