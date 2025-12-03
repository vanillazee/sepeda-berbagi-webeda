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

export default function TimePatterns() {
  const [hourly, setHourly] = useState(null);
  const [temp, setTemp] = useState(null);
  const [hum, setHum] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [h, t, u] = await Promise.all([
          api.hourly(),
          api.temp(),
          api.hum(),
        ]);
        setHourly(h);
        setTemp(t);
        setHum(u);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) return <div>Loading time patterns...</div>;
  if (!hourly) return <div>Failed to load time data.</div>;

  return (
    <>
      <div className="card">
        <div className="card-title">Average hourly rentals</div>
        <div className="card-subtitle">
          Hour-of-day pattern of hourly rentals. Peaks typically correspond to
          commuting hours in the morning and evening.
        </div>
        <div style={{ width: "100%", height: 260 }}>
          <ResponsiveContainer>
            <LineChart data={hourly}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="hr" />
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

      {temp && (
        <div className="card">
          <div className="card-title">Average rentals by temperature bin</div>
          <div className="card-subtitle">
            Demand increases with temperature up to a comfortable range, then
            tends to stabilise.
          </div>
          <div style={{ width: "100%", height: 240 }}>
            <ResponsiveContainer>
              <BarChart data={temp}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="temp_bin"
                  tick={{ fontSize: 10 }}
                  interval={0}
                />
                <YAxis />
                <Tooltip />
                <Bar dataKey="cnt" fill="#4285f4" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {hum && (
        <div className="card">
          <div className="card-title">Average rentals by humidity bin</div>
          <div className="card-subtitle">
            High humidity generally reduces bike usage, reflecting less
            comfortable riding conditions.
          </div>
          <div style={{ width: "100%", height: 240 }}>
            <ResponsiveContainer>
              <BarChart data={hum}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="hum_bin"
                  tick={{ fontSize: 10 }}
                  interval={0}
                />
                <YAxis />
                <Tooltip />
                <Bar dataKey="cnt" fill="#34a853" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </>
  );
}