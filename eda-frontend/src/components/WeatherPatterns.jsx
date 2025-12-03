import { useEffect, useState } from "react";
import { api } from "../api";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

const weatherLabel = (code) => {
  const map = {
    1: "Clear / Few clouds",
    2: "Mist / Cloudy",
    3: "Light rain / Snow",
    4: "Heavy rain / Snow / Storm",
  };
  return map[code] || String(code);
};

export default function WeatherPatterns() {
  const [monthly, setMonthly] = useState(null);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const [m, wRaw] = await Promise.all([api.monthly(), api.weather()]);
        setMonthly(m);

        const w = wRaw.map((row) => ({
          weathersit: row.weathersit,
          avg_cnt: row.avg_cnt ?? row.cnt,
          label: weatherLabel(row.weathersit),
        }));

        setWeather(w);
      } catch (err) {
        console.error("WeatherPatterns error:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) return <div>Loading weather patterns...</div>;
  if (error) return <div style={{ color: "red" }}>Error: {error}</div>;
  if (!monthly) return <div>Failed to load weather data.</div>;

  return (
    <>
      <div className="card">
        <div className="card-title">Average rentals by month</div>
        <div className="card-subtitle">
          Monthly trend of bike usage, reflecting seasonal patterns over the
          year.
        </div>
        <div style={{ width: "100%", height: 260 }}>
          <ResponsiveContainer>
            <LineChart data={monthly}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="cnt"
                stroke="#1a73e8"
                strokeWidth={2}
                dot={{ r: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {weather && (
        <div className="card">
          <div className="card-title">Average rentals by weather condition</div>
          <div className="card-subtitle">
            Clear weather supports the highest demand, while rain and snow
            strongly reduce usage.
          </div>
          <div style={{ width: "100%", height: 240 }}>
            <ResponsiveContainer>
              <BarChart data={weather}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="label" tick={{ fontSize: 10 }} interval={0} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="avg_cnt" fill="#ea4335" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </>
  );
}
