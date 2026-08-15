import { useState } from "react";
import { ChevronLeft, MoreHorizontal, Sun, Moon, Search, Newspaper, Trophy, Star } from "lucide-react";

const THEMES = {
  dark: {
    bg: "#000000", card: "#161719", divider: "#26282B", text: "#FFFFFF", dim: "#8E939B",
    faint: "#5B6069", tab: "#7A7F87", pill: "#1F2124", pillBorder: "#2A2C30", nav: "#0A0A0B",
    navText: "#8E939B", accent: "#4FC263", seg: "#0E0F11", segActive: "#26282B", track: "#2C2F33",
  },
  light: {
    bg: "#EFF1F3", card: "#FFFFFF", divider: "#E7E9EC", text: "#0C0D0F", dim: "#666B73",
    faint: "#A2A7AF", tab: "#8A8F97", pill: "#EEF0F2", pillBorder: "#E2E4E7", nav: "#FFFFFF",
    navText: "#666B73", accent: "#1F9E4B", seg: "#E7E9EC", segActive: "#FFFFFF", track: "#E1E4E8",
  },
};

const HOME = { name: "Orenburg", short: "ORE", color: "#1C63B7" };
const AWAY = { name: "Lokomotiv", short: "LOK", color: "#C8102E" };
const TABS = ["Facts", "Commentary", "Lineup", "Stats", "Table", "H2H"];

// stat sets per segment. [homeValue, awayValue, homeNum, awayNum]  (Num used to decide leader; null = no leader pill / grassroots-only shown plain)
const STATS = {
  All: {
    possession: [62, 38],
    top: [
      { name: "Total shots", h: "11", a: "6", hn: 11, an: 6, core: true },
      { name: "Shots on target", h: "6", a: "2", hn: 6, an: 2, core: true },
      { name: "Touches in opposition box", h: "22", a: "13", hn: 22, an: 13 },
      { name: "Big chances", h: "1", a: "3", hn: 1, an: 3 },
      { name: "Big chances missed", h: "0", a: "1", hn: 0, an: 1 },
      { name: "Accurate passes", h: "532 (90%)", a: "297 (83%)", hn: 532, an: 297 },
      { name: "Fouls committed", h: "7", a: "13", hn: 7, an: 13, core: true },
      { name: "Offsides", h: "2", a: "3", hn: 2, an: 3, core: true },
      { name: "Corners", h: "9", a: "1", hn: 9, an: 1, core: true },
    ],
    shots: [
      { name: "Total shots", h: "11", a: "6", hn: 11, an: 6 },
      { name: "Shots on target", h: "6", a: "2", hn: 6, an: 2 },
      { name: "Shots off target", h: "4", a: "3", hn: 4, an: 3 },
      { name: "Blocked shots", h: "1", a: "1", hn: 1, an: 1 },
      { name: "Hit woodwork", h: "0", a: "1", hn: 0, an: 1 },
    ],
  },
  "1st": {
    possession: [58, 42],
    top: [
      { name: "Total shots", h: "5", a: "4", hn: 5, an: 4, core: true },
      { name: "Shots on target", h: "2", a: "1", hn: 2, an: 1, core: true },
      { name: "Touches in opposition box", h: "9", a: "8", hn: 9, an: 8 },
      { name: "Big chances", h: "0", a: "2", hn: 0, an: 2 },
      { name: "Big chances missed", h: "0", a: "1", hn: 0, an: 1 },
      { name: "Accurate passes", h: "268 (91%)", a: "141 (80%)", hn: 268, an: 141 },
      { name: "Fouls committed", h: "4", a: "6", hn: 4, an: 6, core: true },
      { name: "Offsides", h: "1", a: "2", hn: 1, an: 2, core: true },
      { name: "Corners", h: "5", a: "0", hn: 5, an: 0, core: true },
    ],
    shots: [
      { name: "Total shots", h: "5", a: "4", hn: 5, an: 4 },
      { name: "Shots on target", h: "2", a: "1", hn: 2, an: 1 },
      { name: "Shots off target", h: "2", a: "2", hn: 2, an: 2 },
      { name: "Blocked shots", h: "1", a: "1", hn: 1, an: 1 },
      { name: "Hit woodwork", h: "0", a: "0", hn: 0, an: 0 },
    ],
  },
  "2nd": {
    possession: [66, 34],
    top: [
      { name: "Total shots", h: "6", a: "2", hn: 6, an: 2, core: true },
      { name: "Shots on target", h: "4", a: "1", hn: 4, an: 1, core: true },
      { name: "Touches in opposition box", h: "13", a: "5", hn: 13, an: 5 },
      { name: "Big chances", h: "1", a: "1", hn: 1, an: 1 },
      { name: "Big chances missed", h: "0", a: "0", hn: 0, an: 0 },
      { name: "Accurate passes", h: "264 (89%)", a: "156 (85%)", hn: 264, an: 156 },
      { name: "Fouls committed", h: "3", a: "7", hn: 3, an: 7, core: true },
      { name: "Offsides", h: "1", a: "1", hn: 1, an: 1, core: true },
      { name: "Corners", h: "4", a: "1", hn: 4, an: 1, core: true },
    ],
    shots: [
      { name: "Total shots", h: "6", a: "2", hn: 6, an: 2 },
      { name: "Shots on target", h: "4", a: "1", hn: 4, an: 1 },
      { name: "Shots off target", h: "2", a: "1", hn: 2, an: 1 },
      { name: "Blocked shots", h: "0", a: "0", hn: 0, an: 0 },
      { name: "Hit woodwork", h: "0", a: "1", hn: 0, an: 1 },
    ],
  },
};

function Crest({ short, color, size = 26, ring }) {
  return <span className="inline-flex items-center justify-center rounded-full shrink-0"
    style={{ width: size, height: size, background: color, color: "#fff", fontSize: size * 0.36, fontWeight: 800, boxShadow: ring ? `0 0 0 1.5px ${ring}` : "none" }}>{short}</span>;
}

function ValuePill({ value, leader, color, t }) {
  if (leader) return <span className="rounded-full px-2.5 py-1" style={{ background: color, color: "#fff", fontSize: 14, fontWeight: 700 }}>{value}</span>;
  return <span style={{ color: t.text, fontSize: 14, fontWeight: 600, padding: "0 4px" }}>{value}</span>;
}

function StatRow({ s, t }) {
  const homeLead = s.hn > s.an;
  const awayLead = s.an > s.hn;
  return (
    <div className="flex items-center py-2.5 px-4">
      <div style={{ width: 96 }} className="flex justify-start">
        <ValuePill value={s.h} leader={homeLead} color={HOME.color} t={t} />
      </div>
      <div className="flex-1 text-center" style={{ color: t.dim, fontSize: 13 }}>{s.name}</div>
      <div style={{ width: 96 }} className="flex justify-end">
        <ValuePill value={s.a} leader={awayLead} color={AWAY.color} t={t} />
      </div>
    </div>
  );
}

function PossessionBar({ vals, t }) {
  const [h, a] = vals;
  return (
    <div className="px-4 pt-3 pb-4">
      <div className="text-center mb-2" style={{ color: t.dim, fontSize: 13 }}>Ball possession</div>
      <div className="flex items-center rounded-full overflow-hidden" style={{ height: 30 }}>
        <div className="flex items-center pl-3" style={{ width: `${h}%`, background: HOME.color, height: "100%" }}>
          <span style={{ color: "#fff", fontSize: 14, fontWeight: 800 }}>{h}%</span>
        </div>
        <div className="flex items-center justify-end pr-3" style={{ width: `${a}%`, background: AWAY.color, height: "100%" }}>
          <span style={{ color: "#fff", fontSize: 14, fontWeight: 800 }}>{a}%</span>
        </div>
      </div>
    </div>
  );
}

function Header({ t }) {
  return (
    <div className="sticky top-0 z-30" style={{ background: t.bg }}>
      <div className="flex items-center justify-between px-3" style={{ height: 56 }}>
        <button className="flex items-center justify-center rounded-full" style={{ width: 38, height: 38, background: t.pill }}><ChevronLeft size={22} color={t.text} /></button>
        <div className="flex items-center gap-3">
          <Crest short={HOME.short} color={HOME.color} ring={t.divider} />
          <span className="flex items-center gap-2" style={{ color: t.text, fontSize: 20, fontWeight: 700 }}>1 <span style={{ color: t.dim }}>-</span> 1</span>
          <Crest short={AWAY.short} color={AWAY.color} ring={t.divider} />
        </div>
        <button className="flex items-center justify-center rounded-full" style={{ width: 38, height: 38, background: t.pill }}><MoreHorizontal size={20} color={t.text} /></button>
      </div>
      <div className="text-center pb-1"><span style={{ color: t.dim, fontSize: 12, fontWeight: 700 }}>Full time</span></div>
      <div className="flex items-center gap-6 px-4 overflow-x-auto no-scrollbar" style={{ height: 46, borderBottom: `1px solid ${t.divider}` }}>
        {TABS.map((tab) => {
          const active = tab === "Stats";
          return <button key={tab} className="shrink-0 relative h-full" style={{ color: active ? t.text : t.tab, fontSize: 16, fontWeight: active ? 800 : 600 }}>
            {tab}{active && <span className="absolute left-0 right-0" style={{ bottom: 0, height: 3, background: t.text, borderRadius: 3 }} />}</button>;
        })}
      </div>
    </div>
  );
}

function BottomNav({ t }) {
  return (
    <div className="absolute left-0 right-0 bottom-0 flex items-center px-3" style={{ background: t.nav, height: 62, borderTop: `1px solid ${t.divider}` }}>
      {[["Matches", <PitchIcon color={t.accent} />, true], ["News", <Newspaper size={19} color={t.navText} />], ["Leagues", <Trophy size={19} color={t.navText} />], ["Following", <Star size={19} color={t.navText} />]].map(([l, ic, a]) => (
        <button key={l} className="flex-1 flex flex-col items-center gap-1">{ic}<span style={{ fontSize: 11, fontWeight: a ? 700 : 500, color: a ? t.accent : t.navText }}>{l}</span></button>
      ))}
      <div className="flex items-center justify-center" style={{ width: 54 }}>
        <span className="flex items-center justify-center rounded-full" style={{ width: 42, height: 42, background: t.pill, border: `1px solid ${t.pillBorder}` }}><Search size={19} color={t.text} /></span>
      </div>
    </div>
  );
}
function PitchIcon({ color }) {
  return <span className="inline-flex items-center justify-center rounded" style={{ width: 28, height: 19, border: `2px solid ${color}`, position: "relative" }}>
    <span style={{ width: 1.5, height: 19, background: color }} /><span style={{ position: "absolute", width: 7, height: 7, borderRadius: "50%", border: `1.5px solid ${color}` }} /></span>;
}

export default function App() {
  const [mode, setMode] = useState("dark");
  const [seg, setSeg] = useState("All");
  const t = THEMES[mode];
  const data = STATS[seg];

  return (
    <div style={{ background: mode === "dark" ? "#0A0A0A" : "#DFE2E6", fontFamily: "ui-sans-serif, system-ui, -apple-system, sans-serif" }}>
      <div className="flex items-center justify-center gap-2 py-2" style={{ maxWidth: 430, margin: "0 auto" }}>
        <span style={{ color: mode === "dark" ? "#777" : "#555", fontSize: 11, fontWeight: 700 }}>STATS TAB</span>
        <button onClick={() => setMode(mode === "dark" ? "light" : "dark")} className="rounded-full flex items-center justify-center"
          style={{ width: 26, height: 26, background: mode === "dark" ? "#1C1C1E" : "#fff", border: `1px solid ${mode === "dark" ? "#2A2A2C" : "#ddd"}` }}>
          {mode === "dark" ? <Sun size={13} color="#eee" /> : <Moon size={13} color="#333" />}
        </button>
      </div>

      <div style={{ background: t.bg, maxWidth: 430, margin: "0 auto", height: 760, position: "relative", overflow: "hidden" }}>
        <div style={{ height: "100%", overflowY: "auto", paddingBottom: 70 }} className="no-scrollbar">
          <Header t={t} />

          {/* segmented control */}
          <div className="px-3 pt-3 pb-1">
            <div className="flex rounded-full p-1" style={{ background: t.seg }}>
              {["All", "1st", "2nd"].map((s) => (
                <button key={s} onClick={() => setSeg(s)} className="flex-1 py-2 rounded-full"
                  style={{ background: seg === s ? t.segActive : "transparent", color: seg === s ? t.accent : t.dim, fontSize: 14, fontWeight: 700 }}>
                  {s === "All" ? "All" : s === "1st" ? "1st" : "2nd"}
                </button>
              ))}
            </div>
          </div>

          {/* Top stats card */}
          <div className="mx-3 my-2 rounded-2xl" style={{ background: t.card, paddingBottom: 6 }}>
            <div className="text-center pt-4 pb-1" style={{ color: t.text, fontSize: 17, fontWeight: 800 }}>Top stats</div>
            <PossessionBar vals={data.possession} t={t} />
            {data.top.map((s, i) => (
              <div key={i}>
                <StatRow s={s} t={t} />
                {i < data.top.length - 1 && <div style={{ height: 1, background: t.divider, marginLeft: 16, marginRight: 16 }} />}
              </div>
            ))}
          </div>

          {/* Shots card */}
          <div className="mx-3 my-2 rounded-2xl" style={{ background: t.card, paddingBottom: 6 }}>
            <div className="text-center pt-4 pb-2" style={{ color: t.text, fontSize: 17, fontWeight: 800 }}>Shots</div>
            {data.shots.map((s, i) => (
              <div key={i}>
                <StatRow s={s} t={t} />
                {i < data.shots.length - 1 && <div style={{ height: 1, background: t.divider, marginLeft: 16, marginRight: 16 }} />}
              </div>
            ))}
          </div>

          <div className="px-4 py-3 text-center" style={{ color: t.faint, fontSize: 12 }}>
            In Touchline, the scorer enters the core stats (shots, on target, fouls, offsides, corners). Advanced figures stay optional.
          </div>
        </div>
        <BottomNav t={t} />
      </div>
    </div>
  );
}
