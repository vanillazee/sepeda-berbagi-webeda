import { useState } from "react";
import Layout from "./components/Layout";
import Overview from "./components/Overview";
import TimePatterns from "./components/TimePatterns";
import WeatherPatterns from "./components/WeatherPatterns";
import CorrelationSection from "./components/CorrelationSection";

function App() {
  const [activePage, setActivePage] = useState("overview");

  let content;
  if (activePage === "overview") content = <Overview />;
  else if (activePage === "time") content = <TimePatterns />;
  else if (activePage === "weather") content = <WeatherPatterns />;
  else if (activePage === "correlation") content = <CorrelationSection />;

  return (
    <Layout activePage={activePage} onChangePage={setActivePage}>
      {content}
    </Layout>
  );
}

export default App;