import { useState, useEffect, useRef } from "react";
import { Search } from "lucide-react";
import { searchCities, type GeoResult } from "@/lib/weather";

interface Props {
  onSelect: (city: GeoResult) => void;
}

export default function SearchInput({ onSelect }: Props) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<GeoResult[]>([]);
  const [open, setOpen] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    clearTimeout(timerRef.current);
    if (query.length < 2) { setResults([]); return; }
    timerRef.current = setTimeout(async () => {
      const r = await searchCities(query);
      setResults(r);
      setOpen(r.length > 0);
    }, 300);
  }, [query]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={containerRef} className="relative w-full max-w-sm mx-auto">
      <div className="flex items-center gap-2 rounded-full bg-card px-4 py-3 border border-border">
        <Search className="w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search city..."
          className="bg-transparent outline-none w-full text-foreground placeholder:text-muted-foreground text-sm font-[var(--font-body)]"
        />
      </div>
      {open && (
        <ul className="absolute z-10 top-full mt-2 w-full bg-card border border-border rounded-2xl overflow-hidden shadow-lg">
          {results.map((r, i) => (
            <li
              key={i}
              className="px-4 py-3 text-sm cursor-pointer hover:bg-secondary transition-colors"
              onClick={() => { onSelect(r); setQuery(""); setOpen(false); }}
            >
              {r.name}, {r.country}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
