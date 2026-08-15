import { useState } from "react";
import { ChevronLeft, MoreHorizontal, Sun, Moon, Search, Newspaper, Trophy, Star } from "lucide-react";

const THEMES = {
  dark: {
    bg: "#000000", card: "#161719", divider: "#26282B", text: "#FFFFFF", dim: "#8E939B",
    faint: "#5B6069", tab: "#7A7F87", pill: "#1F2124", pillBorder: "#2A2C30", nav: "#0A0A0B",
    navText: "#8E939B", accent: "#4FC263", seg: "#0E0F11", segActive: "#26282B",
    qual: "#3FC463", win: "#3FC463", draw: "#6B7079", loss: "#F04444", hl: "#1C2A22",
  },
  light: {
    bg: "#EFF1F3", card: "#FFFFFF", divider: "#E7E9EC", text: "#0C0D0F", dim: "#666B73",
    faint: "#A2A7AF", tab: "#8A8F97", pill: "#EEF0F2", pillBorder: "#E2E4E7", nav: "#FFFFFF",
    navText: "#666B73", accent: "#1F9E4B", seg: "#E7E9EC", segActive: "#FFFFFF",
    qual: "#1F9E4B", win: "#1F9E4B", draw: "#9CA1A9", loss: "#E23B3B", hl: "#E9F6EE",
  },
};

const HOME = { name: "Buya Stars", short: "BUY", color: "#18A558" };
const AWAY = { name: "Kabonwule FC", short: "KAB", color: "#2563EB" };
const TABS = ["Facts", "Commentary", "Lineup", "Stats", "Table", "H2H"];

// pos, team, short, color, PL W D L GF GA GD PTS form(last5, newest last)
const TABLE_ALL = [
  { name: "Buya Stars", short: "BUY", color: "#18A558", pl: 7, w: 5, d: 1, l: 1, gf: 14, ga: 6, pts: 16, form: ["W", "W", "D", "W", "L"] },
  { name: "Kabonwule FC", short: "KAB", color: "#2563EB", pl: 7, w: 4, d: 2, l: 1, gf: 12, ga: 7, pts: 14, form: ["W", "D", "W", "W", "L"] },
  { name: "Banda-Buya United", short: "BBU", color: "#DC2626", pl: 7, w: 4, d: 1, l: 2, gf: 11, ga: 8, pts: 13, form: ["L", "W", "W", "D", "W"] },
  { name: "Katiejeli Kotoko", short: "KAT", color: "#7C3AED", pl: 7, w: 3, d: 2, l: 2, gf: 10, ga: 9, pts: 11, form: ["D", "L", "W", "W", "D"] },
  { name: "Kpandai Warriors", short: "KPW", color: "#EA580C", pl: 7, w: 2, d: 3, l: 2, gf: 9, ga: 9, pts: 9, form: ["D", "W", "D", "L", "L"] },
  { name: "Nkanchina United", short: "NKA", color: "#0891B2", pl: 7, w: 2, d: 2, l: 3, gf: 8, ga: 11, pts: 8, form: ["L", "D", "L", "W", "D"] },
  { name: "Kitare FC", short: "KIT", color: "#DB2777", pl: 7, w: 1, d: 2, l: 4, gf: 6, ga: 12, pts: 5, form: ["L", "L", "D", "L", "W"] },
  { name: "Bladjai Stars", short: "BLA", color: "#CA8A04", pl: 7, w: 0, d: 3, l: 4, gf: 5, ga: 13, pts: 3, form: ["L", "D", "L", "L", "D"] },
];
const TABLE_HOME = [
  { name: "Buya Stars", short: "BUY", color: "#18A558", pl: 4, w: 3, d: 1, l: 0, gf: 9, ga: 2, pts: 10, form: ["W", "W", "D", "W"] },
  { name: "Banda-Buya United", short: "BBU", color: "#DC2626", pl: 4, w: 3, d: 0, l: 1, gf: 8, ga: 4, pts: 9, form: ["W", "W", "L", "W"] },
  { name: "Kabonwule FC", short: "KAB", color: "#2563EB", pl: 3, w: 2, d: 1, l: 0, gf: 7, ga: 3, pts: 7, form: ["W", "D", "W"] },
  { name: "Katiejeli Kotoko", short: "KAT", color: "#7C3AED", pl: 4, w: 2, d: 1, l: 1, gf: 6, ga: 4, pts: 7, form: ["W", "D", "W", "L"] },
  { name: "Kpandai Warriors", short: "KPW", color: "#EA580C", pl: 3, w: 1, d: 2, l: 0, gf: 5, ga: 3, pts: 5, form: ["D", "W", "D"] },
  { name: "Nkanchina United", short: "NKA", color: "#0891B2", pl: 4, w: 1, d: 1, l: 2, gf: 5, ga: 6, pts: 4, form: ["D", "L", "W", "L"] },
  { name: "Kitare FC", short: "KIT", color: "#DB2777", pl: 3, w: 1, d: 1, l: 1, gf: 4, ga: 4, pts: 4, form: ["L", "D", "W"] },
  { name: "Bladjai Stars", short: "BLA", color: "#CA8A04", pl: 4, w: 0, d: 2, l: 2, gf: 3, ga: 6, pts: 2, form: ["D", "L", "L", "D"] },
];
const TABLE_AWAY = [
  { name: "Kabonwule FC", short: "KAB", color: "#2563EB", pl: 4, w: 2, d: 1, l: 1, gf: 5, ga: 4, pts: 7, form: ["W", "W", "L", "D"] },
  { name: "Buya Stars", short: "BUY", color: "#18A558", pl: 3, w: 2, d: 0, l: 1, gf: 5, ga: 4, pts: 6, form: ["W", "L", "W"] },
  { name: "Katiejeli Kotoko", short: "KAT", color: "#7C3AED", pl: 3, w: 1, d: 1, l: 1, gf: 4, ga: 5, pts: 4, form: ["L", "W", "D"] },
  { name: "Banda-Buya United", short: "BBU", color: "#DC2626", pl: 3, w: 1, d: 1, l: 1, gf: 3, ga: 4, pts: 4, form: ["L", "W", "D"] },
  { name: "Kpandai Warriors", short: "KPW", color: "#EA580C", pl: 4, w: 1, d: 1, l: 2, gf: 4, ga: 6, pts: 4, form: ["W", "D", "L", "L"] },
  { name: "Nkanchina United", short: "NKA", color: "#0891B2", pl: 3, w: 1, d: 1, l: 1, gf: 3, ga: 5, pts: 4, form: ["L", "D", "W"] },
  { name: "Kitare FC", short: "KIT", color: "#DB2777", pl: 4, w: 0, d: 1, l: 3, gf: 2, ga: 8, pts: 1, form: ["L", "L", "D", "L"] },
  { name: "Bladjai Stars", short: "BLA", color: "#CA8A04", pl: 3, w: 0, d: 1, l: 2, gf: 2, ga: 7, pts: 1, form: ["L", "L", "D"] },
];
const DATA = { All: TABLE_ALL, Home: TABLE_HOME, Away: TABLE_AWAY };

function Crest({ short, color, size = 22, ring }) {
  return <span className="inline-flex items-center justify-center rounded-full shrink-0"
    style={{ width: size, height: size, background: color, color: "#fff", fontSize: size * 0.36, fontWeight: 800, boxShadow: ring ? `0 0 0 1.5px ${ring}` : "none" }}>{short}</span>;
}

function FormDots({ form, t }) {
  const col = (r) => (r === "W" ? t.win : r === "D" ? t.draw : t.loss);
  return (
    <div className="flex gap-1 justify-end">
      {form.slice(-5).map((r, i) => (
        <span key={i} className="inline-flex items-center justify-center rounded-full" style={{ width: 16, height: 16, background: col(r), color: "#fff", fontSize: 9, fontWeight: 800 }}>{r}</span>
      ))}
    </div>
  );
}

function Th({ children, w }) { return <span style={{ width: w, textAlign: "center", display: "inline-block" }}>{children}</span>; }

function Head({ t }) {
  return (
    <div className="flex items-center px-3 py-2" style={{ color: t.dim, fontSize: 11, fontWeight: 700 }}>
      <span style={{ width: 22 }} />
      <span className="flex-1 pl-1">Team</span>
      <Th w={22}>PL</Th><Th w={20}>W</Th><Th w={20}>D</Th><Th w={20}>L</Th><Th w={30}>GD</Th><Th w={30}>PTS</Th>
      <span style={{ width: 96, textAlign: "right", paddingRight: 4 }}>Form</span>
    </div>
  );
}

function Row({ tm, pos, t, highlight, qualify }) {
  const gd = tm.gf - tm.ga;
  return (
    <div className="flex items-center px-3 py-2.5" style={{ background: highlight ? t.hl : "transparent", borderBottom: `1px solid ${t.divider}` }}>
      <div className="flex items-center" style={{ width: 22 }}>
        <span style={{ width: 3, height: 22, borderRadius: 2, background: qualify ? t.qual : "transparent", marginRight: 5 }} />
        <span style={{ color: t.dim, fontSize: 13, fontWeight: 600 }}>{pos}</span>
      </div>
      <div className="flex-1 flex items-center gap-2 min-w-0 pl-1">
        <Crest short={tm.short} color={tm.color} ring={t.divider} />
        <span className="truncate" style={{ color: t.text, fontSize: 13.5, fontWeight: 600 }}>{tm.name}</span>
      </div>
      <Th w={22}><span style={{ color: t.text, fontSize: 13 }}>{tm.pl}</span></Th>
      <Th w={20}><span style={{ color: t.dim, fontSize: 13 }}>{tm.w}</span></Th>
      <Th w={20}><span style={{ color: t.dim, fontSize: 13 }}>{tm.d}</span></Th>
      <Th w={20}><span style={{ color: t.dim, fontSize: 13 }}>{tm.l}</span></Th>
      <Th w={30}><span style={{ color: t.dim, fontSize: 13 }}>{gd > 0 ? "+" + gd : gd}</span></Th>
      <Th w={30}><span style={{ color: t.text, fontSize: 14, fontWeight: 800 }}>{tm.pts}</span></Th>
      <span style={{ width: 96 }}><FormDots form={tm.form} t={t} /></span>
    </div>
  );
}

function Header({ t }) {
  return (
    <div className="sticky top-0 z-30" style={{ background: t.bg }}>
      <div className="flex items-center justify-between px-3" style={{ height: 56 }}>
        <button className="flex items-center justify-center rounded-full" style={{ width: 38, height: 38, background: t.pill }}><ChevronLeft size={22} color={t.text} /></button>
        <div className="flex items-center gap-3">
          <Crest short={HOME.short} color={HOME.color} size={26} ring={t.divider} />
          <span className="flex items-center gap-2" style={{ color: t.text, fontSize: 20, fontWeight: 700 }}>2 <span style={{ color: t.dim }}>-</span> 1</span>
          <Crest short={AWAY.short} color={AWAY.color} size={26} ring={t.divider} />
        </div>
        <button className="flex items-center justify-center rounded-full" style={{ width: 38, height: 38, background: t.pill }}><MoreHorizontal size={20} color={t.text} /></button>
      </div>
      <div className="text-center pb-1"><span style={{ color: t.dim, fontSize: 12, fontWeight: 700 }}>Full time</span></div>
      <div className="flex items-center gap-6 px-4 overflow-x-auto no-scrollbar" style={{ height: 46, borderBottom: `1px solid ${t.divider}` }}>
        {TABS.map((tab) => {
          const active = tab === "Table";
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
  const rows = DATA[seg];

  return (
    <div style={{ background: mode === "dark" ? "#0A0A0A" : "#DFE2E6", fontFamily: "ui-sans-serif, system-ui, -apple-system, sans-serif" }}>
      <div className="flex items-center justify-center gap-2 py-2" style={{ maxWidth: 430, margin: "0 auto" }}>
        <span style={{ color: mode === "dark" ? "#777" : "#555", fontSize: 11, fontWeight: 700 }}>TABLE TAB</span>
        <button onClick={() => setMode(mode === "dark" ? "light" : "dark")} className="rounded-full flex items-center justify-center"
          style={{ width: 26, height: 26, background: mode === "dark" ? "#1C1C1E" : "#fff", border: `1px solid ${mode === "dark" ? "#2A2A2C" : "#ddd"}` }}>
          {mode === "dark" ? <Sun size={13} color="#eee" /> : <Moon size={13} color="#333" />}
        </button>
      </div>

      <div style={{ background: t.bg, maxWidth: 430, margin: "0 auto", height: 760, position: "relative", overflow: "hidden" }}>
        <div style={{ height: "100%", overflowY: "auto", paddingBottom: 70 }} className="no-scrollbar">
          <Header t={t} />

          {/* competition title */}
          <div className="flex items-center gap-2 px-4 pt-3 pb-1">
            <Trophy size={17} color={t.accent} />
            <span style={{ color: t.text, fontSize: 15, fontWeight: 800 }}>Ijon Memorial Championship</span>
            <span style={{ color: t.dim, fontSize: 13 }}>· Group A</span>
          </div>

          {/* All / Home / Away */}
          <div className="px-3 pt-2 pb-1">
            <div className="flex rounded-full p-1" style={{ background: t.seg }}>
              {["All", "Home", "Away"].map((s) => (
                <button key={s} onClick={() => setSeg(s)} className="flex-1 py-2 rounded-full"
                  style={{ background: seg === s ? t.segActive : "transparent", color: seg === s ? t.accent : t.dim, fontSize: 14, fontWeight: 700 }}>{s}</button>
              ))}
            </div>
          </div>

          <div className="mx-2 my-2 rounded-2xl overflow-hidden" style={{ background: t.card }}>
            <Head t={t} />
            <div style={{ height: 1, background: t.divider }} />
            {rows.map((tm, i) => (
              <Row key={tm.short} tm={tm} pos={i + 1} t={t}
                highlight={tm.short === HOME.short || tm.short === AWAY.short}
                qualify={i < 4} />
            ))}
          </div>

          {/* legend */}
          <div className="flex items-center gap-2 px-4 py-2">
            <span style={{ width: 10, height: 10, borderRadius: 2, background: t.qual }} />
            <span style={{ color: t.dim, fontSize: 12 }}>Advances to the knockout stage</span>
          </div>

          <div className="px-4 py-2 text-center" style={{ color: t.faint, fontSize: 12 }}>
            The table builds itself from every recorded result, applying your tournament's points and tie-breaker rules.
          </div>
        </div>
        <BottomNav t={t} />
      </div>
    </div>
  );
}
