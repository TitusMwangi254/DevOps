import { useState } from "react";
import SearchInput from "@/components/SearchInput";
import WeatherCard from "@/components/WeatherCard";
import { fetchWeather, type WeatherData, type GeoResult } from "@/lib/weather";

const Index = () => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSelect = async (city: GeoResult) => {
    setLoading(true);
    try {
      const data = await fetchWeather(city.latitude, city.longitude, city.name, city.country, city.timezone);
      setWeather(data);
    } catch (e) {
      console.error("Failed to fetch weather", e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 py-12">
      <h1 className="text-3xl mb-8 text-center">Weather</h1>
      <SearchInput onSelect={handleSelect} />
      {loading && (
        <p className="mt-8 text-muted-foreground text-sm animate-pulse">Loading...</p>
      )}
      {weather && !loading && <WeatherCard data={weather} />}
      {!weather && !loading && (
        <p className="mt-12 text-muted-foreground text-sm">Search for a city to see the weather</p>
      )}
    </main>
  );
};

export default Index;
