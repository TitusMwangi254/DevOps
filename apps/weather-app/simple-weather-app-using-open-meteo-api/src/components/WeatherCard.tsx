import { useState, useEffect } from "react";
import { getWeatherInfo, type WeatherData } from "@/lib/weather";
import { Droplets, Wind, Thermometer } from "lucide-react";

interface Props {
  data: WeatherData;
}

export default function WeatherCard({ data }: Props) {
  const info = getWeatherInfo(data.weatherCode);

  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const localTime = now.toLocaleString("en-US", { timeZone: data.timezone });
  const local = new Date(localTime);
  const time = local.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true });
  const dayName = local.toLocaleDateString("en-US", { weekday: "long" });
  const date = local.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

  return (
    <div className="w-full max-w-sm mx-auto mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center mb-6">
        <p className="text-muted-foreground text-sm tracking-wide uppercase">
          {data.city}, {data.country}
        </p>
        <p className="text-muted-foreground text-xs mt-1">{dayName} · {date} · {time}</p>
        <div className="text-7xl mt-2 leading-none">{info.icon}</div>
        <h2 className="text-6xl font-[var(--font-display)] mt-2">{data.temperature}°</h2>
        <p className="text-muted-foreground text-sm mt-1">{info.label}</p>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <StatBlock icon={<Thermometer className="w-4 h-4" />} label="Feels like" value={`${data.feelsLike}°`} />
        <StatBlock icon={<Droplets className="w-4 h-4" />} label="Humidity" value={`${data.humidity}%`} />
        <StatBlock icon={<Wind className="w-4 h-4" />} label="Wind" value={`${data.windSpeed} km/h`} />
      </div>
    </div>
  );
}

function StatBlock({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex flex-col items-center gap-1 bg-card rounded-2xl p-4 border border-border">
      <span className="text-muted-foreground">{icon}</span>
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="text-sm font-medium">{value}</span>
    </div>
  );
}
