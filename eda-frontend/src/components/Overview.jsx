import { useEffect, useState } from "react";
import { api } from "../api";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function Overview() {
  const [summary, setSummary] = useState(null);
  const [dist, setDist] = useState(null);
  const [box, setBox] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [s, d, b] = await Promise.all([
          api.summary(),
          api.cntDistribution(),
          api.cntBoxplot(),
        ]);
        setSummary(s);
        setDist(d);
        setBox(b);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) return <div>Loading overview...</div>;
  if (!summary) return <div>Failed to load data.</div>;

  const histData =
    dist &&
    dist.counts.map((count, i) => ({
      bin: `${Math.round(dist.bin_edges[i])}-${Math.round(
        dist.bin_edges[i + 1]
      )}`,
      count,
    }));

  return (
    <>
      <div className="card">
        <div className="card-title">Dataset overview</div>
        <div className="card-subtitle">
          Basic information about the bike sharing hourly dataset.
        </div>
        <div className="card-row">
          <SummaryItem label="Rows" value={summary.n_rows} />
          <SummaryItem label="Columns" value={summary.n_cols} />
          <SummaryItem
            label="Date range"
            value={`${summary.date_min} – ${summary.date_max}`}
          />
          <SummaryItem
            label="cnt (mean / median)"
            value={`${summary.cnt_mean.toFixed(2)} / ${summary.cnt_median.toFixed(
              2
            )}`}
          />
          <SummaryItem
            label="cnt (min / max)"
            value={`${summary.cnt_min} – ${summary.cnt_max}`}
          />
        </div>
      </div>

      <div className="card">
        <div className="card-title">Distribution of hourly rentals (cnt)</div>
        <div className="card-subtitle">
          Histogram of hourly rental counts. The distribution is right-skewed
          with several high-demand peak hours.
        </div>
        {histData && (
          <div style={{ width: "100%", height: 260 }}>
            <ResponsiveContainer>
              <BarChart data={histData}>
                <XAxis dataKey="bin" tick={{ fontSize: 10 }} interval={2} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#4c8ef7" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {box && (
        <div className="card">
          <div className="card-title">Boxplot statistics for cnt</div>
          <div className="card-subtitle">
            Summary of the boxplot for hourly rentals, based on the IQR rule.
          </div>
          <div className="card-row">
            <SummaryItem label="Q1" value={box.q1.toFixed(2)} />
            <SummaryItem label="Q3" value={box.q3.toFixed(2)} />
            <SummaryItem label="IQR" value={box.iqr.toFixed(2)} />
            <SummaryItem label="Lower fence" value={box.lower_fence.toFixed(2)} />
            <SummaryItem label="Upper fence" value={box.upper_fence.toFixed(2)} />
            <SummaryItem label="# Outlier hours" value={box.n_outliers} />
          </div>
        </div>
      )}
    </>
  );
}

function SummaryItem({ label, value }) {
  return (
    <div style={{ minWidth: 160 }}>
      <div style={{ fontSize: 12, color: "#5f6368" }}>{label}</div>
      <div style={{ fontSize: 16, fontWeight: 500 }}>{value}</div>
    </div>
  );
}

export default Overview;