import { useState } from "react";
import { ChevronLeft, MoreHorizontal, Sun, Moon, Search, Newspaper, Trophy, Star, ArrowUp, ArrowDown, X, Plus, Share2 } from "lucide-react";

const THEMES = {
  dark: {
    bg: "#000000", card: "#161719", divider: "#26282B", text: "#FFFFFF", dim: "#8E939B",
    faint: "#5B6069", tab: "#7A7F87", pill: "#1F2124", pillBorder: "#2A2C30", nav: "#0A0A0B",
    navText: "#8E939B", accent: "#4FC263", green: "#3FC463", red: "#F04444", yellow: "#F5C518",
    pitch1: "#173D24", pitch2: "#1B4429", pitchLine: "rgba(255,255,255,0.22)", disc: "#0E2C1A",
  },
  light: {
    bg: "#EFF1F3", card: "#FFFFFF", divider: "#E7E9EC", text: "#0C0D0F", dim: "#666B73",
    faint: "#A2A7AF", tab: "#8A8F97", pill: "#EEF0F2", pillBorder: "#E2E4E7", nav: "#FFFFFF",
    navText: "#666B73", accent: "#1F9E4B", green: "#1E9E4B", red: "#E23B3B", yellow: "#E8B90C",
    pitch1: "#2E9B4E", pitch2: "#2B9349", pitchLine: "rgba(255,255,255,0.5)", disc: "#1C6E38",
  },
};

const HOME = { name: "Marseille", short: "MAR", color: "#1E9BF0", form: "4-2-3-1", rate: "6.4" };
const AWAY = { name: "Atletico Madrid", short: "ATM", color: "#C8102E", form: "5-3-2", rate: "6.7" };

const HOME_XI = [
  { n: 12, name: "De Lange", x: 50, y: 7, rate: 5.2 },
  { n: 22, name: "Weah", x: 16, y: 17, rate: 6.1, off: "87'" },
  { n: 5, name: "Balerdi", x: 39, y: 17, rate: 4.6, off: "82'", yellow: true },
  { n: 19, name: "Kondogbia", x: 61, y: 17, rate: 6.7, off: "82'", yellow: true },
  { n: 33, name: "Emerson", x: 84, y: 17, rate: 6.4, off: "87'" },
  { n: 8, name: "Abdelli", x: 35, y: 27, rate: 6.4, off: "76'" },
  { n: 23, name: "Højbjerg", x: 65, y: 27, rate: 6.7 },
  { n: 77, name: "Harit", x: 19, y: 37, rate: 7.1, off: "87'" },
  { n: 7, name: "Gomes", x: 50, y: 37, rate: 7.2, off: "76'" },
  { n: 14, name: "Paixão", x: 81, y: 37, rate: 7.8, potm: true, yellow: true, goal: true, off: "82'" },
  { n: 9, name: "Gouiri", x: 50, y: 46, rate: 6.6 },
];
const AWAY_XI = [
  { n: 11, name: "Lookman", x: 35, y: 55, rate: 7.3, goal: true, off: "70'" },
  { n: 7, name: "Lee", x: 63, y: 55, rate: 6.1, off: "35'" },
  { n: 5, name: "Cardoso", x: 22, y: 66, rate: 6.7, off: "56'" },
  { n: 6, name: "Koke", x: 50, y: 66, rate: 6.7, off: "56'" },
  { n: 8, name: "Barrios", x: 78, y: 66, rate: 6.6, off: "46'" },
  { n: 22, name: "Grimaldo", x: 14, y: 77, rate: 6.2, off: "35'", yellow: true },
  { n: 17, name: "Hancko", x: 32, y: 77, rate: 7.4 },
  { n: 24, name: "Le Normand", x: 50, y: 77, rate: 6.8, yellow: true, off: "69'" },
  { n: 27, name: "Domínguez", x: 68, y: 77, rate: 5.8, off: "70'" },
  { n: 20, name: "Simeone", x: 86, y: 77, rate: 6.0, yellow: true, off: "35'" },
  { n: 13, name: "Oblak", x: 50, y: 88, rate: 7.5 },
];
const BENCH_HOME = [
  { n: 27, name: "Timber", pos: "Midfielder", on: "76'", rate: 5.9 },
  { n: 6, name: "Nnadi", pos: "Midfielder", on: "76'", rate: 6.3 },
  { n: 46, name: "Koum", pos: "Defender", on: "82'" },
  { n: 11, name: "Maupay", pos: "Attacker", on: "82'" },
  { n: 76, name: "Mmadi", pos: "Attacker", on: "82'" },
];
const BENCH_AWAY = [
  { n: 30, name: "Martinez", pos: "Defender", on: "35'", rate: 6.5 },
  { n: 4, name: "Mendoza", pos: "Midfielder", on: "35'", rate: 7.4, goal: true },
  { n: 12, name: "Martín", pos: "Attacker", on: "35'", rate: 7.6, goal: true },
  { n: 54, name: "Ortiz", pos: "Attacker", on: "46'", rate: 7.2 },
  { n: 23, name: "Hjulmand", pos: "Midfielder", on: "56'", rate: 6.4 },
];
const OUT = [{ name: "Sørloth", reason: "Muscle injury", date: "Late August 2026", color: AWAY.color, short: AWAY.short }];

const TABS = ["Facts", "Commentary", "Lineup", "Stats", "Table", "H2H"];

function rateColor(v, t) {
  if (v >= 7.5) return "#1E9BF0";
  if (v >= 7) return t.green;
  if (v >= 6) return "#C98A2B";
  return t.red;
}
function Crest({ short, color, size = 26, ring }) {
  return <span className="inline-flex items-center justify-center rounded-full shrink-0"
    style={{ width: size, height: size, background: color, color: "#fff", fontSize: size * 0.36, fontWeight: 800, boxShadow: ring ? `0 0 0 1.5px ${ring}` : "none" }}>{short}</span>;
}
function RateBadge({ v, potm, t, size = "sm" }) {
  const s = size === "sm" ? { f: 10, h: 16, px: 4 } : { f: 12, h: 18, px: 5 };
  return <span className="inline-flex items-center gap-0.5 rounded" style={{ background: rateColor(v, t), color: "#fff", fontSize: s.f, fontWeight: 800, height: s.h, padding: `0 ${s.px}px` }}>
    {v.toFixed(1)}{potm && <Star size={s.f - 1} color="#fff" fill="#fff" />}</span>;
}

// player on pitch
function PitchPlayer({ p, t }) {
  return (
    <div className="absolute flex flex-col items-center" style={{ left: `${p.x}%`, top: `${p.y}%`, transform: "translate(-50%,-50%)", width: 56 }}>
      <div className="relative">
        <div className="rounded-full flex items-center justify-center" style={{ width: 38, height: 38, background: t.disc, border: `1.5px solid rgba(255,255,255,0.35)` }}>
          <span style={{ color: "#fff", fontSize: 14, fontWeight: 700 }}>{p.n}</span>
        </div>
        {/* rating badge */}
        <span className="absolute" style={{ top: -6, right: -10 }}><RateBadge v={p.rate} potm={p.potm} t={t} /></span>
        {/* sub off */}
        {p.off && (
          <span className="absolute flex items-center gap-0.5" style={{ top: -6, left: -18 }}>
            <span style={{ color: "#fff", fontSize: 9, fontWeight: 700, textShadow: "0 1px 2px rgba(0,0,0,.8)" }}>{p.off}</span>
            <span className="inline-flex items-center justify-center rounded-full" style={{ width: 13, height: 13, background: t.red }}><ArrowDown size={9} color="#fff" strokeWidth={3} /></span>
          </span>
        )}
        {/* event icons */}
        <span className="absolute flex gap-0.5" style={{ bottom: -4, left: "50%", transform: "translateX(-50%)" }}>
          {p.yellow && <span className="rounded-sm" style={{ width: 8, height: 11, background: t.yellow }} />}
          {p.red && <span className="rounded-sm" style={{ width: 8, height: 11, background: t.red }} />}
          {p.goal && <span style={{ fontSize: 11 }}>⚽</span>}
        </span>
      </div>
      <span style={{ color: "#fff", fontSize: 11, fontWeight: 600, marginTop: 8, textShadow: "0 1px 3px rgba(0,0,0,.9)", whiteSpace: "nowrap" }}>
        {p.n} {p.name}
      </span>
    </div>
  );
}

function Pitch({ t }) {
  return (
    <div className="relative mx-3 my-2 rounded-2xl overflow-hidden" style={{ height: 600, background: `repeating-linear-gradient(${t.pitch1}, ${t.pitch1} 60px, ${t.pitch2} 60px, ${t.pitch2} 120px)` }}>
      {/* markings */}
      <div className="absolute left-0 right-0" style={{ top: "50%", height: 1, background: t.pitchLine }} />
      <div className="absolute rounded-full" style={{ top: "50%", left: "50%", width: 90, height: 90, border: `1px solid ${t.pitchLine}`, transform: "translate(-50%,-50%)" }} />
      <div className="absolute" style={{ top: 0, left: "50%", width: 150, height: 54, border: `1px solid ${t.pitchLine}`, borderTop: "none", transform: "translateX(-50%)" }} />
      <div className="absolute" style={{ bottom: 0, left: "50%", width: 150, height: 54, border: `1px solid ${t.pitchLine}`, borderBottom: "none", transform: "translateX(-50%)" }} />
      <div className="absolute" style={{ top: 0, left: "50%", width: 66, height: 22, border: `1px solid ${t.pitchLine}`, borderTop: "none", transform: "translateX(-50%)" }} />
      <div className="absolute" style={{ bottom: 0, left: "50%", width: 66, height: 22, border: `1px solid ${t.pitchLine}`, borderBottom: "none", transform: "translateX(-50%)" }} />
      {HOME_XI.map((p) => <PitchPlayer key={"h" + p.n} p={p} t={t} />)}
      {AWAY_XI.map((p) => <PitchPlayer key={"a" + p.n} p={p} t={t} />)}
    </div>
  );
}

function TeamHeader({ tm, t, align }) {
  return (
    <div className="flex items-center gap-2 mx-3 mt-3 mb-1" style={{ justifyContent: align === "right" ? "flex-end" : "flex-start" }}>
      <RateBadge v={parseFloat(tm.rate)} t={t} size="lg" />
      <Crest short={tm.short} color={tm.color} size={22} ring={t.divider} />
      <span style={{ color: t.text, fontSize: 15, fontWeight: 700 }}>{tm.name}</span>
      <span style={{ color: t.dim, fontSize: 14, fontWeight: 600 }}>{tm.form}</span>
    </div>
  );
}

function BenchRow({ p, t }) {
  return (
    <div className="flex items-center gap-2 py-2">
      <div className="flex flex-col items-center" style={{ width: 30 }}>
        <span style={{ color: t.dim, fontSize: 10, fontWeight: 700 }}>{p.on}</span>
        <span className="inline-flex items-center justify-center rounded-full" style={{ width: 14, height: 14, background: t.green }}><ArrowUp size={9} color="#fff" strokeWidth={3} /></span>
      </div>
      <div className="relative">
        <div className="rounded-full flex items-center justify-center" style={{ width: 34, height: 34, background: t.pill, border: `1px solid ${t.divider}` }}>
          <span style={{ color: t.text, fontSize: 12, fontWeight: 700 }}>{p.n}</span>
        </div>
        {p.goal && <span className="absolute" style={{ bottom: -3, right: -3, fontSize: 11 }}>⚽</span>}
      </div>
      <div className="flex-1 min-w-0">
        <div className="truncate" style={{ color: t.text, fontSize: 13, fontWeight: 600 }}>{p.n} {p.name}</div>
        <div style={{ color: t.dim, fontSize: 11 }}>{p.pos}</div>
      </div>
      {p.rate != null && <RateBadge v={p.rate} t={t} />}
    </div>
  );
}

function Legend({ t }) {
  const items = [
    ["⚽", "Goal"], ["own", "Own goal"], ["miss", "Missed penalty"], ["save", "Saved penalties"],
    ["assist", "Assist"], ["sub", "Substitution"], ["yellow", "Yellow card"], ["red", "Red card"],
    ["2yellow", "Second yellow"], ["inj", "Injured"], ["intl", "International duty"],
  ];
  const icon = (k) => {
    if (k === "⚽") return <span style={{ fontSize: 14 }}>⚽</span>;
    if (k === "yellow") return <span className="rounded-sm" style={{ width: 10, height: 13, background: t.yellow }} />;
    if (k === "red") return <span className="rounded-sm" style={{ width: 10, height: 13, background: t.red }} />;
    if (k === "2yellow") return <span className="inline-flex"><span className="rounded-sm" style={{ width: 9, height: 12, background: t.yellow }} /><span className="rounded-sm" style={{ width: 9, height: 12, background: t.red, marginLeft: -3 }} /></span>;
    if (k === "sub") return <span className="inline-flex flex-col"><span className="rounded-full" style={{ width: 12, height: 12, background: t.green }} /></span>;
    if (k === "inj") return <span className="inline-flex items-center justify-center rounded-full" style={{ width: 14, height: 14, background: t.red }}><Plus size={9} color="#fff" strokeWidth={3} /></span>;
    if (k === "miss") return <span className="inline-flex items-center justify-center rounded-sm" style={{ width: 15, height: 12, border: `1.5px solid ${t.dim}`, color: t.dim, fontSize: 9, fontWeight: 800 }}>✕</span>;
    return <span className="inline-flex items-center justify-center rounded-full" style={{ width: 14, height: 14, background: t.pill, border: `1px solid ${t.divider}`, fontSize: 9 }}>•</span>;
  };
  return (
    <div className="grid grid-cols-2 gap-x-6 gap-y-3 px-4 py-4">
      {items.map(([k, label]) => (
        <div key={label} className="flex items-center gap-2.5">
          <span className="inline-flex items-center justify-center" style={{ width: 18 }}>{icon(k)}</span>
          <span style={{ color: t.text, fontSize: 13, fontWeight: 600 }}>{label}</span>
        </div>
      ))}
    </div>
  );
}

function MiniPitch({ tm, xi, t }) {
  return (
    <div className="rounded-xl overflow-hidden relative" style={{ background: t.pitch2, height: 150 }}>
      <div className="absolute left-0 right-0" style={{ top: "50%", height: 1, background: t.pitchLine }} />
      {xi.map((p) => (
        <span key={p.n} className="absolute rounded-full" style={{ left: `${p.x}%`, top: `${p.y}%`, width: 8, height: 8, background: "#fff", transform: "translate(-50%,-50%)" }} />
      ))}
      <div className="absolute bottom-1 left-0 right-0 text-center" style={{ color: "#fff", fontSize: 11, fontWeight: 700, textShadow: "0 1px 2px rgba(0,0,0,.8)" }}>{tm.name}</div>
    </div>
  );
}

function ShareSheet({ t, onClose }) {
  return (
    <div className="absolute inset-0 flex items-end z-50" style={{ background: "rgba(0,0,0,0.6)" }} onClick={onClose}>
      <div className="w-full rounded-t-2xl p-4" style={{ background: t.card }} onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <span style={{ color: t.text, fontSize: 17, fontWeight: 800 }}>Share line-ups</span>
          <button onClick={onClose}><X size={20} color={t.dim} /></button>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <div className="text-center mb-1" style={{ color: t.dim, fontSize: 12, fontWeight: 700 }}>Home</div>
            <MiniPitch tm={HOME} xi={HOME_XI} t={t} />
          </div>
          <div>
            <div className="text-center mb-1" style={{ color: t.dim, fontSize: 12, fontWeight: 700 }}>Away</div>
            <MiniPitch tm={AWAY} xi={AWAY_XI} t={t} />
          </div>
        </div>
        <button className="w-full mt-4 py-3 rounded-xl flex items-center justify-center gap-2" style={{ background: t.accent, color: "#fff", fontWeight: 700 }}>
          <Share2 size={17} color="#fff" /> Share
        </button>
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
          const active = tab === "Lineup";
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
  const [share, setShare] = useState(false);
  const t = THEMES[mode];

  return (
    <div style={{ background: mode === "dark" ? "#0A0A0A" : "#DFE2E6", fontFamily: "ui-sans-serif, system-ui, -apple-system, sans-serif" }}>
      <div className="flex items-center justify-center gap-2 py-2" style={{ maxWidth: 430, margin: "0 auto" }}>
        <span style={{ color: mode === "dark" ? "#777" : "#555", fontSize: 11, fontWeight: 700 }}>LINEUP TAB</span>
        <button onClick={() => setMode(mode === "dark" ? "light" : "dark")} className="rounded-full flex items-center justify-center"
          style={{ width: 26, height: 26, background: mode === "dark" ? "#1C1C1E" : "#fff", border: `1px solid ${mode === "dark" ? "#2A2A2C" : "#ddd"}` }}>
          {mode === "dark" ? <Sun size={13} color="#eee" /> : <Moon size={13} color="#333" />}
        </button>
      </div>

      <div style={{ background: t.bg, maxWidth: 430, margin: "0 auto", height: 760, position: "relative", overflow: "hidden" }}>
        <div style={{ height: "100%", overflowY: "auto", paddingBottom: 70 }} className="no-scrollbar">
          <Header t={t} />

          <TeamHeader tm={HOME} t={t} align="left" />
          <Pitch t={t} />
          <TeamHeader tm={AWAY} t={t} align="left" />

          {/* share button */}
          <button onClick={() => setShare(true)} className="flex items-center justify-center gap-2 mx-3 my-2 py-3 rounded-2xl w-auto"
            style={{ background: t.card, color: t.text, fontWeight: 700, width: "calc(100% - 24px)" }}>
            <Share2 size={16} color={t.text} /> Share line-ups
          </button>

          {/* bench */}
          <div className="mx-3 my-2 rounded-2xl px-3 py-3" style={{ background: t.card }}>
            <div style={{ color: t.text, fontSize: 16, fontWeight: 800, marginBottom: 4 }}>Bench</div>
            <div className="grid grid-cols-2 gap-x-4">
              <div>{BENCH_HOME.map((p) => <BenchRow key={p.n} p={p} t={t} />)}</div>
              <div>{BENCH_AWAY.map((p) => <BenchRow key={p.n} p={p} t={t} />)}</div>
            </div>
          </div>

          {/* injured / suspended */}
          <div className="mx-3 my-2 rounded-2xl px-4 py-3" style={{ background: t.card }}>
            <div style={{ color: t.text, fontSize: 15, fontWeight: 800, marginBottom: 8 }}>Injured and suspended players</div>
            {OUT.map((p) => (
              <div key={p.name} className="flex flex-col items-center py-2">
                <div className="relative">
                  <Crest short={p.short} color={p.color} size={40} ring={t.divider} />
                  <span className="absolute inline-flex items-center justify-center rounded-full" style={{ bottom: -2, right: -2, width: 16, height: 16, background: t.red }}><Plus size={11} color="#fff" strokeWidth={3} /></span>
                </div>
                <div style={{ color: t.text, fontSize: 14, fontWeight: 700, marginTop: 6 }}>{p.name}</div>
                <div style={{ color: t.dim, fontSize: 12 }}>{p.reason}</div>
                <div style={{ color: t.dim, fontSize: 12 }}>{p.date}</div>
              </div>
            ))}
          </div>

          {/* legend */}
          <div className="mx-3 my-2 rounded-2xl" style={{ background: t.card }}>
            <Legend t={t} />
          </div>

          <div className="px-4 py-3 text-center" style={{ color: t.faint, fontSize: 12 }}>
            In Touchline, managers build the line-up and formation; player photos and ratings are uploaded or entered, shown as numbers until then.
          </div>
        </div>
        {share && <ShareSheet t={t} onClose={() => setShare(false)} />}
        <BottomNav t={t} />
      </div>
    </div>
  );
}
