const API_BASE = "http://127.0.0.1:5000";

async function getJSON(path) {
  const url = `${API_BASE}${path}`;
  console.log("Fetching:", url);
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`);
  }
  return res.json();
}

export const api = {
  summary: () => getJSON("/api/summary"),
  cntDistribution: () => getJSON("/api/cnt/distribution"),
  cntBoxplot: () => getJSON("/api/cnt/boxplot"),
  hourly: () => getJSON("/api/hourly"),
  temp: () => getJSON("/api/temp"),
  hum: () => getJSON("/api/hum"),
  monthly: () => getJSON("/api/monthly"),
  weather: () => getJSON("/api/weather"),
  correlation: () => getJSON("/api/correlation"),
};
