import { useState } from "react";
import { Menu, Bell, Search, Newspaper, Trophy, Star } from "lucide-react";

// ---------- palette (dark + light) ----------
const THEMES = {
  dark: {
    bg: "#000000", topBar: "#000000", row: "#0E0E0F",
    divider: "#1C1C1E", text: "#FFFFFF", dim: "#8A8A8E", dimDay: "#5A5A5E",
    pill: "#1C1C1E", pillBorder: "#2A2A2C", nav: "#0A0A0A", navText: "#8A8A8E",
    accent: "#5AC46B", live: "#E5484D", bell: "#48484A",
  },
  light: {
    bg: "#F2F3F5", topBar: "#FFFFFF", row: "#FFFFFF",
    divider: "#E7E8EA", text: "#0B0B0C", dim: "#6B6F76", dimDay: "#A6ABB2",
    pill: "#EEF0F2", pillBorder: "#E2E4E7", nav: "#FFFFFF", navText: "#6B6F76",
    accent: "#1F9E4B", live: "#E5484D", bell: "#C2C6CC",
  },
};

const DAYS = ["Thu 14", "Yesterday", "Today", "Tomorrow", "Sun 16 Aug", "Mon 17"];
const ACTIVE_DAY = 3;

function Crest({ short, color, ring }) {
  return (
    <span className="inline-flex items-center justify-center rounded-full shrink-0"
      style={{ width: 30, height: 30, background: color, color: "#fff", fontSize: 10, fontWeight: 800,
        boxShadow: `0 0 0 1.5px ${ring}` }}>
      {short}
    </span>
  );
}

const FIXTURES = [
  { home: "Tottenham", hs: "TOT", hc: "#132257", time: "14:00", away: "Hoffenheim", as: "HOF", ac: "#1C63B7" },
  { home: "Man United", hs: "MUN", hc: "#DA020E", time: "14:45", away: "Milan", as: "MIL", ac: "#FB090B" },
  { home: "Sparta Prague", hs: "SPA", hc: "#111111", time: "15:00", away: "Teplice", as: "TEP", ac: "#F7D417" },
  { home: "Dortmund", hs: "BVB", hc: "#FDE100", time: "15:30", away: "Roma", as: "ROM", ac: "#8E1F2F" },
  { home: "Dukla Banska Bystrica", hs: "DUK", hc: "#C8102E", time: "16:00", away: "Zilina", as: "ZIL", ac: "#0E7A3B" },
  { home: "Shams Azar", hs: "SHA", hc: "#7A1220", time: "16:00", away: "Persepolis", as: "PER", ac: "#B01E2E" },
  { home: "Slovan Bratislava", hs: "SLB", hc: "#1857A6", time: "16:00", away: "Ruzomberok", as: "RUZ", ac: "#B0132A" },
  { home: "Kortrijk", hs: "KOR", hc: "#B01E2E", time: "16:15", away: "Royal Antwerp", as: "ANT", ac: "#7A1220" },
  { home: "Dundee United", hs: "DUN", hc: "#E8862A", time: "16:45", away: "Celtic", as: "CEL", ac: "#188A4C" },
  { home: "FC Utrecht", hs: "UTR", hc: "#C8102E", time: "16:45", away: "AZ Alkmaar", as: "AZ", ac: "#C8102E" },
  { home: "Hapoel Haifa", hs: "HAI", hc: "#1C63B7", time: "17:15", away: "Hapoel Beer Sheva", as: "BSH", ac: "#B01E2E" },
];

function Row({ f, t }) {
  return (
    <div className="flex items-center px-4" style={{ background: t.row, borderBottom: `1px solid ${t.divider}`, minHeight: 76 }}>
      <div className="flex-1 flex items-center justify-end gap-2.5 min-w-0">
        <span className="truncate text-right" style={{ color: t.text, fontSize: 15, fontWeight: 500 }}>{f.home}</span>
        <Crest short={f.hs} color={f.hc} ring={t.divider} />
      </div>
      <div className="px-3 shrink-0" style={{ minWidth: 62, textAlign: "center" }}>
        <span className="font-mono tabular-nums" style={{ color: t.text, fontSize: 15, fontWeight: 600 }}>{f.time}</span>
      </div>
      <div className="flex-1 flex items-center justify-start gap-2.5 min-w-0">
        <Crest short={f.as} color={f.ac} ring={t.divider} />
        <span className="truncate" style={{ color: t.text, fontSize: 15, fontWeight: 500 }}>{f.away}</span>
      </div>
      <button className="shrink-0 pl-1 active:opacity-60" style={{ alignSelf: "flex-end", paddingBottom: 12 }}>
        <Bell size={15} color={t.bell} />
      </button>
    </div>
  );
}

export default function App() {
  const [mode, setMode] = useState("dark");
  const [liveOnly, setLiveOnly] = useState(false);
  const t = THEMES[mode];

  return (
    <div style={{ background: t.bg, maxWidth: 430, margin: "0 auto", minHeight: 640, position: "relative",
      fontFamily: "ui-sans-serif, system-ui, -apple-system, sans-serif", overflow: "hidden" }}>

      {/* top bar */}
      <div className="flex items-center justify-between px-4" style={{ background: t.topBar, height: 56 }}>
        <span style={{ color: t.text, fontSize: 21, fontWeight: 800, letterSpacing: -0.5 }}>
          <span style={{ color: t.accent }}>⚡</span>TOUCHLINE
        </span>
        <div className="flex items-center gap-2">
          <div className="flex items-center rounded-full overflow-hidden" style={{ background: t.pill, border: `1px solid ${t.pillBorder}`, height: 34 }}>
            <button onClick={() => setLiveOnly((v) => !v)} className="flex items-center gap-1.5 px-3 h-full">
              <span className="inline-block rounded-full" style={{ width: 7, height: 7, background: liveOnly ? t.live : t.dim }} />
              <span style={{ color: liveOnly ? t.text : t.dim, fontSize: 13, fontWeight: 700 }}>Live</span>
            </button>
            <div style={{ width: 1, height: 20, background: t.pillBorder }} />
            <button onClick={() => setMode(mode === "dark" ? "light" : "dark")}
              className="flex items-center justify-center px-3 h-full" style={{ color: t.text }}>
              <span style={{ fontSize: 14, fontWeight: 700 }}>{mode === "dark" ? "\u263E" : "\u2600"}</span>
            </button>
          </div>
          <button className="flex items-center justify-center rounded-full"
            style={{ width: 34, height: 34, background: t.pill, border: `1px solid ${t.pillBorder}` }}>
            <Menu size={18} color={t.text} />
          </button>
        </div>
      </div>

      {/* day strip */}
      <div className="flex items-center gap-6 px-4 overflow-x-auto no-scrollbar" style={{ background: t.topBar, height: 48 }}>
        {DAYS.map((d, i) => (
          <button key={d} className="shrink-0" style={{
            color: i === ACTIVE_DAY ? t.text : t.dimDay,
            fontSize: i === ACTIVE_DAY ? 17 : 16, fontWeight: i === ACTIVE_DAY ? 800 : 600, whiteSpace: "nowrap",
          }}>{d}</button>
        ))}
      </div>

      {/* fixtures */}
      <div style={{ paddingBottom: 76 }}>
        {FIXTURES.map((f, i) => <Row key={i} f={f} t={t} />)}
      </div>

      {/* bottom nav */}
      <div className="absolute left-0 right-0 bottom-0 flex items-center px-3"
        style={{ background: t.nav, height: 64, borderTop: `1px solid ${t.divider}` }}>
        <NavItem label="Matches" active t={t} icon={<PitchIcon color={t.accent} />} />
        <NavItem label="News" t={t} icon={<Newspaper size={20} color={t.navText} />} />
        <NavItem label="Leagues" t={t} icon={<Trophy size={20} color={t.navText} />} />
        <NavItem label="Following" t={t} icon={<Star size={20} color={t.navText} />} />
        <div className="flex items-center justify-center" style={{ width: 56 }}>
          <span className="flex items-center justify-center rounded-full"
            style={{ width: 44, height: 44, background: t.pill, border: `1px solid ${t.pillBorder}` }}>
            <Search size={20} color={t.text} />
          </span>
        </div>
      </div>
    </div>
  );
}

function NavItem({ label, icon, active, t }) {
  return (
    <button className="flex-1 flex flex-col items-center gap-1">
      {icon}
      <span style={{ fontSize: 11, fontWeight: active ? 700 : 500, color: active ? t.accent : t.navText }}>{label}</span>
    </button>
  );
}

function PitchIcon({ color }) {
  return (
    <span className="inline-flex items-center justify-center rounded" style={{ width: 30, height: 20, border: `2px solid ${color}`, position: "relative" }}>
      <span style={{ width: 1.5, height: 20, background: color, display: "inline-block" }} />
      <span style={{ position: "absolute", width: 8, height: 8, borderRadius: "50%", border: `1.5px solid ${color}` }} />
    </span>
  );
}
