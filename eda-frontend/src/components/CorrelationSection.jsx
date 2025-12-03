import { useEffect, useState } from "react";
import { api } from "../api";

function valueToBg(v) {
  if (v === null || v === undefined) return "transparent";
  const alpha = Math.min(Math.abs(v), 0.9); // 0..0.9
  if (v >= 0) {
    // hijau untuk positif
    return `rgba(52, 168, 83, ${alpha})`;
  }
  // merah untuk negatif
  return `rgba(234, 67, 53, ${alpha})`;
}

export default function CorrelationSection() {
  const [corr, setCorr] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const c = await api.correlation();
        setCorr(c);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) return <div>Loading correlation matrix...</div>;
  if (!corr) return <div>Failed to load correlation data.</div>;

  const features = Object.keys(corr);

  return (
    <div className="card">
      <div className="card-title">Correlation matrix (numerical features)</div>
      <div className="card-subtitle">
        Pairwise Pearson correlations between key numerical features. Strong
        positive values indicate that features move together, while negative
        values indicate opposite trends.
      </div>

      <div style={{ overflowX: "auto" }}>
        <table
          style={{
            borderCollapse: "collapse",
            minWidth: "400px",
            fontSize: 12,
          }}
        >
          <thead>
            <tr>
              <th
                style={{
                  border: "1px solid #dadce0",
                  padding: "4px 8px",
                  background: "#f1f3f4",
                }}
              >
                feature
              </th>
              {features.map((f) => (
                <th
                  key={f}
                  style={{
                    border: "1px solid #dadce0",
                    padding: "4px 8px",
                    background: "#f1f3f4",
                  }}
                >
                  {f}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {features.map((rowKey) => (
              <tr key={rowKey}>
                <th
                  style={{
                    border: "1px solid #dadce0",
                    padding: "4px 8px",
                    background: "#f1f3f4",
                    textAlign: "left",
                  }}
                >
                  {rowKey}
                </th>
                {features.map((colKey) => {
                  const v = corr[rowKey][colKey];
                  return (
                    <td
                      key={colKey}
                      style={{
                        border: "1px solid #dadce0",
                        padding: "4px 6px",
                        textAlign: "right",
                        backgroundColor: valueToBg(v),
                        color: Math.abs(v) > 0.6 ? "white" : "#202124",
                      }}
                    >
                      {v.toFixed(2)}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p style={{ fontSize: 12, color: "#5f6368", marginTop: 8 }}>
        For model design, we mainly focus on correlations with <b>cnt</b>.
        Temperature, hour of day, and month show positive association with
        demand, while humidity is negatively correlated.
      </p>
    </div>
  );
}