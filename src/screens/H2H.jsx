import { useState } from "react";
import { ChevronLeft, MoreHorizontal, Sun, Moon, Search, Newspaper, Trophy, Star } from "lucide-react";

const THEMES = {
  dark: {
    bg: "#000000", card: "#161719", divider: "#26282B", text: "#FFFFFF", dim: "#8E939B",
    faint: "#5B6069", tab: "#7A7F87", pill: "#1F2124", pillBorder: "#2A2C30", nav: "#0A0A0B",
    navText: "#8E939B", accent: "#4FC263", drawPill: "#5B6069", chip: "#26282B", track: "#26282B",
  },
  light: {
    bg: "#EFF1F3", card: "#FFFFFF", divider: "#E7E9EC", text: "#0C0D0F", dim: "#666B73",
    faint: "#A2A7AF", tab: "#8A8F97", pill: "#EEF0F2", pillBorder: "#E2E4E7", nav: "#FFFFFF",
    navText: "#666B73", accent: "#1F9E4B", drawPill: "#9CA1A9", chip: "#F0F2F4", track: "#E3E6EA",
  },
};

const HOME = { name: "Marseille", short: "MAR", color: "#1E9BF0" };
const AWAY = { name: "Atletico Madrid", short: "ATM", color: "#C8102E" };
const TABS = ["Facts", "Commentary", "Lineup", "Stats", "Table", "H2H"];

const MEETINGS = [
  { date: "Wed, 16 May 2018", comp: "EUROPA LEAGUE", h: "Marseille", hs: "MAR", hc: HOME.color, a: "Atletico Madrid", as: "ATM", ac: AWAY.color, sh: 0, sa: 3 },
  { date: "Thu, 26 Apr 2018", comp: "EUROPA LEAGUE", h: "Atletico Madrid", hs: "ATM", hc: AWAY.color, a: "Marseille", as: "MAR", ac: HOME.color, sh: 1, sa: 0 },
  { date: "Sat, 12 Aug 2017", comp: "FRIENDLY", h: "Marseille", hs: "MAR", hc: HOME.color, a: "Atletico Madrid", as: "ATM", ac: AWAY.color, sh: 2, sa: 2 },
  { date: "Wed, 03 Aug 2016", comp: "FRIENDLY", h: "Marseille", hs: "MAR", hc: HOME.color, a: "Atletico Madrid", as: "ATM", ac: AWAY.color, sh: 3, sa: 1 },
];

function Crest({ short, color, size = 26, ring }) {
  return <span className="inline-flex items-center justify-center rounded-full shrink-0"
    style={{ width: size, height: size, background: color, color: "#fff", fontSize: size * 0.36, fontWeight: 800, boxShadow: ring ? `0 0 0 1.5px ${ring}` : "none" }}>{short}</span>;
}

function Summary({ t }) {
  // compute from home team's perspective (Marseille)
  let hw = 0, d = 0, aw = 0;
  MEETINGS.forEach((m) => {
    const marseilleIsHome = m.h === "Marseille";
    const mFor = marseilleIsHome ? m.sh : m.sa;
    const mAgainst = marseilleIsHome ? m.sa : m.sh;
    if (mFor > mAgainst) hw++; else if (mFor < mAgainst) aw++; else d++;
  });
  const total = hw + d + aw || 1;
  return (
    <div className="mx-3 my-2 rounded-2xl px-4 py-4" style={{ background: t.card }}>
      <div className="flex items-center justify-around mb-4">
        <Stat n={hw} label="Won" color={HOME.color} t={t} />
        <Stat n={d} label="Drawn" color={t.drawPill} t={t} />
        <Stat n={aw} label="Won" color={AWAY.color} t={t} />
      </div>
      <div className="flex rounded-full overflow-hidden" style={{ height: 6, background: t.track }}>
        <div style={{ width: `${(hw / total) * 100}%`, background: HOME.color }} />
        <div style={{ width: `${(d / total) * 100}%`, background: t.drawPill }} />
        <div style={{ width: `${(aw / total) * 100}%`, background: AWAY.color }} />
      </div>
    </div>
  );
}
function Stat({ n, label, color, t }) {
  return (
    <div className="flex flex-col items-center gap-1.5">
      <span className="inline-flex items-center justify-center rounded-full" style={{ minWidth: 54, height: 40, background: color, color: "#fff", fontSize: 18, fontWeight: 800, padding: "0 14px" }}>{n}</span>
      <span style={{ color: t.text, fontSize: 14, fontWeight: 600 }}>{label}</span>
    </div>
  );
}

function MeetingRow({ m, t, last }) {
  return (
    <div className="px-4 py-3" style={{ borderBottom: last ? "none" : `1px solid ${t.divider}` }}>
      <div className="flex items-center justify-between mb-2.5">
        <span style={{ color: t.dim, fontSize: 13 }}>{m.date}</span>
        <span className="rounded px-2 py-0.5" style={{ background: t.chip, color: t.dim, fontSize: 10, fontWeight: 700, letterSpacing: 0.4 }}>{m.comp}</span>
      </div>
      <div className="flex items-center">
        <div className="flex-1 flex items-center justify-end gap-2 min-w-0">
          <span className="truncate text-right" style={{ color: t.text, fontSize: 14, fontWeight: 600 }}>{m.h}</span>
          <Crest short={m.hs} color={m.hc} size={22} ring={t.divider} />
        </div>
        <span className="font-mono px-3 shrink-0" style={{ color: t.text, fontSize: 15, fontWeight: 700 }}>{m.sh} - {m.sa}</span>
        <div className="flex-1 flex items-center justify-start gap-2 min-w-0">
          <Crest short={m.as} color={m.ac} size={22} ring={t.divider} />
          <span className="truncate" style={{ color: t.text, fontSize: 14, fontWeight: 600 }}>{m.a}</span>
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
          <span className="flex items-center gap-2" style={{ color: t.text, fontSize: 20, fontWeight: 700 }}>1 <span style={{ color: t.dim }}>-</span> 2</span>
          <Crest short={AWAY.short} color={AWAY.color} ring={t.divider} />
        </div>
        <button className="flex items-center justify-center rounded-full" style={{ width: 38, height: 38, background: t.pill }}><MoreHorizontal size={20} color={t.text} /></button>
      </div>
      <div className="text-center pb-1"><span style={{ color: t.dim, fontSize: 12, fontWeight: 700 }}>Full time</span></div>
      <div className="flex items-center gap-6 px-4 overflow-x-auto no-scrollbar" style={{ height: 46, borderBottom: `1px solid ${t.divider}` }}>
        {TABS.map((tab) => {
          const active = tab === "H2H";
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
  const [hasHistory, setHasHistory] = useState(true);
  const t = THEMES[mode];

  return (
    <div style={{ background: mode === "dark" ? "#0A0A0A" : "#DFE2E6", fontFamily: "ui-sans-serif, system-ui, -apple-system, sans-serif" }}>
      <div className="flex items-center justify-center gap-2 py-2" style={{ maxWidth: 430, margin: "0 auto" }}>
        <span style={{ color: mode === "dark" ? "#777" : "#555", fontSize: 11, fontWeight: 700 }}>H2H:</span>
        {[["With history", true], ["First meeting", false]].map(([lbl, v]) => (
          <button key={lbl} onClick={() => setHasHistory(v)} className="rounded-full px-2.5 py-1"
            style={{ fontSize: 11, fontWeight: 700, background: hasHistory === v ? t.accent : (mode === "dark" ? "#1C1C1E" : "#fff"), color: hasHistory === v ? "#fff" : (mode === "dark" ? "#aaa" : "#555"), border: `1px solid ${mode === "dark" ? "#2A2A2C" : "#ddd"}` }}>{lbl}</button>
        ))}
        <button onClick={() => setMode(mode === "dark" ? "light" : "dark")} className="rounded-full flex items-center justify-center"
          style={{ width: 26, height: 26, background: mode === "dark" ? "#1C1C1E" : "#fff", border: `1px solid ${mode === "dark" ? "#2A2A2C" : "#ddd"}` }}>
          {mode === "dark" ? <Sun size={13} color="#eee" /> : <Moon size={13} color="#333" />}
        </button>
      </div>

      <div style={{ background: t.bg, maxWidth: 430, margin: "0 auto", height: 760, position: "relative", overflow: "hidden" }}>
        <div style={{ height: "100%", overflowY: "auto", paddingBottom: 70 }} className="no-scrollbar">
          <Header t={t} />

          {hasHistory ? (
            <>
              <Summary t={t} />
              <div className="mx-3 my-2 rounded-2xl overflow-hidden" style={{ background: t.card }}>
                <div className="px-4 pt-3 pb-1" style={{ color: t.text, fontSize: 15, fontWeight: 700 }}>Previous meetings</div>
                {MEETINGS.map((m, i) => <MeetingRow key={i} m={m} t={t} last={i === MEETINGS.length - 1} />)}
              </div>
            </>
          ) : (
            <div className="mx-3 my-2 rounded-2xl px-4 py-10 text-center" style={{ background: t.card }}>
              <div style={{ color: t.text, fontSize: 15, fontWeight: 700, marginBottom: 4 }}>First meeting</div>
              <div style={{ color: t.dim, fontSize: 13 }}>These teams have not met before in the tournament. Head-to-head records build as they play.</div>
            </div>
          )}
        </div>
        <BottomNav t={t} />
      </div>
    </div>
  );
}
