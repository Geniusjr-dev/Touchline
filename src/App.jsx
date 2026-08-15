import { useState } from "react";
import MatchesHome from "./screens/MatchesHome.jsx";
import Facts from "./screens/Facts.jsx";
import Stats from "./screens/Stats.jsx";
import Lineup from "./screens/Lineup.jsx";
import H2H from "./screens/H2H.jsx";
import Table from "./screens/Table.jsx";

const SCREENS = [
  ["Matches", MatchesHome],
  ["Facts", Facts],
  ["Stats", Stats],
  ["Lineup", Lineup],
  ["H2H", H2H],
  ["Table", Table],
];

export default function App() {
  const [active, setActive] = useState("Matches");
  const Current = SCREENS.find(([n]) => n === active)[1];

  return (
    <div style={{ minHeight: "100vh", background: "#0A0A0A" }}>
      {/* prototype nav */}
      <div style={{ position: "sticky", top: 0, zIndex: 100, background: "#111214", borderBottom: "1px solid #222", padding: "10px 12px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
          <span style={{ color: "#4FC263", fontWeight: 800, fontSize: 16, letterSpacing: -0.3 }}>⚡ Touchline</span>
          <span style={{ color: "#666", fontSize: 12 }}>design prototype</span>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginLeft: "auto" }}>
            {SCREENS.map(([name]) => (
              <button key={name} onClick={() => setActive(name)}
                style={{
                  fontSize: 13, fontWeight: 700, padding: "6px 12px", borderRadius: 999, cursor: "pointer",
                  background: active === name ? "#4FC263" : "#1C1C1E",
                  color: active === name ? "#062" : "#bbb",
                  border: "1px solid " + (active === name ? "#4FC263" : "#2A2A2C"),
                }}>
                {name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <Current />
      </div>

      <div style={{ textAlign: "center", color: "#555", fontSize: 12, padding: "16px" }}>
        Touchline — grassroots live scores. Prototype with sample data.
      </div>
    </div>
  );
}
