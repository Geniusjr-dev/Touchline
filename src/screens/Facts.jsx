import { useState, useEffect } from "react";
import { ChevronLeft, MoreHorizontal, MapPin, Calendar, Moon, Sun, ArrowUp, ArrowDown, Search, Newspaper, Trophy, Star, Disc3 } from "lucide-react";

// ---------------- theme ----------------
const THEMES = {
  dark: {
    bg: "#000000", card: "#161719", cardHead: "#161719", divider: "#26282B",
    text: "#FFFFFF", dim: "#8E939B", faint: "#5B6069", tab: "#7A7F87",
    pill: "#1F2124", pillBorder: "#2A2C30", nav: "#0A0A0B", navText: "#8E939B",
    accent: "#4FC263", green: "#3FC463", red: "#F04444", yellow: "#F5C518",
    blue: "#1E9BF0", rateGreen: "#2FA85A", chip: "#26282B",
  },
  light: {
    bg: "#EFF1F3", card: "#FFFFFF", cardHead: "#FFFFFF", divider: "#E7E9EC",
    text: "#0C0D0F", dim: "#666B73", faint: "#A2A7AF", tab: "#8A8F97",
    pill: "#EEF0F2", pillBorder: "#E2E4E7", nav: "#FFFFFF", navText: "#666B73",
    accent: "#1F9E4B", green: "#1E9E4B", red: "#E23B3B", yellow: "#E8B90C",
    blue: "#1877D2", rateGreen: "#22945A", chip: "#F0F2F4",
  },
};

// ---------------- sample match (Orenburg vs Lokomotiv, 1-1) ----------------
const HOME = { name: "Orenburg", short: "ORE", color: "#1C63B7", pos: 7, pl: 4, w: 1, d: 2, l: 1, gd: "4-6", gdiff: "-2", pts: 5 };
const AWAY = { name: "Lokomotiv", short: "LOK", color: "#C8102E", pos: 12, pl: 4, w: 0, d: 3, l: 1, gd: "3-4", gdiff: "-1", pts: 3 };

// event types: goal | yellow | red | sub | miss ; side: home | away
const EVENTS = [
  { m: 3, min: "3'", type: "goal", side: "away", player: "Aleksey Batrakov", assist: "Alexander Silyanov", score: "0 - 1", scored: "away" },
  { m: 29, min: "29'", type: "yellow", side: "home", player: "Evgeny Bolotov" },
  { m: 41, min: "41'", type: "yellow", side: "home", player: "Ruslan Kul" },
  { m: 45, type: "half", label: "HT", score: "0 - 1" },
  { m: 61, min: "61'", type: "sub", side: "home", on: "Andrey Kasadzhikov", off: "Dmitri Rybchinskiy" },
  { m: 61, min: "61'", type: "sub", side: "home", on: "Alexandre Jesus", off: "Gedeon Guzina" },
  { m: 63, min: "63'", type: "goal", side: "home", player: "Andrey Kasadzhikov", assist: "Ruslan Kul", score: "1 - 1", scored: "home" },
  { m: 66, min: "66'", type: "yellow", side: "away", player: "Ilia Lantratov" },
  { m: 69, min: "69'", type: "miss", side: "home", player: "Andrey Kasadzhikov" },
  { m: 72, min: "72'", type: "sub", side: "away", on: "Sergey Pinyaev", off: "Aleksandr Rudenko" },
  { m: 72, min: "72'", type: "sub", side: "away", on: "Ruslan Myalkovskiy", off: "Zelimkhan Bakaev" },
  { m: 78, min: "78'", type: "sub", side: "home", on: "Renat Golybin", off: "Ruslan Kul" },
  { m: 79, min: "79'", type: "sub", side: "away", on: "Nikita Saltykov", off: "Vadim Rakov" },
  { m: 86, min: "86'", type: "sub", side: "home", on: "Danila Vedernikov", off: "Emil Tsenov" },
  { m: 86, min: "86'", type: "sub", side: "home", on: "Benjamín Bosch", off: "Damián Puebla" },
  { m: 93, min: "90'", plus: "+3'", type: "sub", side: "away", on: "Aleksandr Kovalenko", off: "Maksim Nenakhov" },
  { m: 93, min: "90'", plus: "+3'", type: "sub", side: "away", on: "Lucas Fasson", off: "Ilya Eremeev" },
  { m: 999, type: "full", label: "FT", score: "1 - 1" },
];

const TABS_PRE = ["Preview", "H2H"];
const TABS_LIVE = ["Facts", "Commentary", "Lineup", "Stats", "Table", "H2H"];

function Crest({ short, color, size = 24, ring }) {
  return (
    <span className="inline-flex items-center justify-center rounded-full shrink-0"
      style={{ width: size, height: size, background: color, color: "#fff", fontSize: size * 0.36, fontWeight: 800,
        boxShadow: ring ? `0 0 0 1.5px ${ring}` : "none" }}>{short}</span>
  );
}

// ---------------- event icons ----------------
function Ball() { return <span style={{ fontSize: 15, lineHeight: 1 }}>⚽</span>; }
function CardIcon({ color }) { return <span className="inline-block rounded-sm" style={{ width: 11, height: 15, background: color }} />; }
function MissIcon({ t }) {
  return (
    <span className="inline-flex items-center justify-center rounded-sm" style={{ width: 16, height: 13, border: `1.5px solid ${t.dim}`, position: "relative" }}>
      <span style={{ color: t.dim, fontSize: 10, fontWeight: 800, lineHeight: 1 }}>✕</span>
    </span>
  );
}
function SubArrows({ t }) {
  return (
    <span className="inline-flex flex-col items-center" style={{ gap: 2 }}>
      <span className="inline-flex items-center justify-center rounded-full" style={{ width: 15, height: 15, background: t.green }}><ArrowUp size={10} color="#fff" strokeWidth={3} /></span>
      <span className="inline-flex items-center justify-center rounded-full" style={{ width: 15, height: 15, background: t.red }}><ArrowDown size={10} color="#fff" strokeWidth={3} /></span>
    </span>
  );
}

function RunningScore({ score, scored, t }) {
  const [a, b] = score.split(" - ");
  return (
    <span style={{ color: t.dim, fontSize: 13 }}>
      (<span style={{ color: scored === "home" ? t.green : t.dim, fontWeight: 700 }}>{a}</span> - <span style={{ color: scored === "away" ? t.green : t.dim, fontWeight: 700 }}>{b}</span>)
    </span>
  );
}

// ---------------- one timeline event ----------------
function TimelineEvent({ e, t }) {
  if (e.type === "half" || e.type === "full") {
    return (
      <div className="flex items-center gap-3 py-3" >
        <div className="flex-1" style={{ height: 1, background: t.divider }} />
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center justify-center rounded-full" style={{ width: 26, height: 26, border: `1.5px solid ${t.faint}`, color: t.dim, fontSize: 10, fontWeight: 800 }}>{e.label}</span>
          <span style={{ color: t.dim, fontSize: 13, fontWeight: 700 }}>{e.score}</span>
        </div>
        <div className="flex-1" style={{ height: 1, background: t.divider }} />
      </div>
    );
  }

  const minuteBlock = (
    <div className="flex flex-col items-center shrink-0" style={{ minWidth: 34 }}>
      <span style={{ color: t.text, fontSize: 13, fontWeight: 700 }}>{e.min}</span>
      {e.plus && <span style={{ color: t.dim, fontSize: 11, fontWeight: 600 }}>{e.plus}</span>}
    </div>
  );

  const icon = e.type === "goal" ? <Ball />
    : e.type === "yellow" ? <CardIcon color={t.yellow} />
    : e.type === "red" ? <CardIcon color={t.red} />
    : e.type === "miss" ? <MissIcon t={t} />
    : <SubArrows t={t} />;

  const body = (align) => {
    if (e.type === "sub") {
      return (
        <div style={{ textAlign: align }}>
          <div style={{ color: t.green, fontSize: 14, fontWeight: 600 }}>{e.on}</div>
          <div style={{ color: t.red, fontSize: 14, fontWeight: 600 }}>{e.off}</div>
        </div>
      );
    }
    if (e.type === "goal") {
      return (
        <div style={{ textAlign: align }}>
          <div style={{ fontSize: 14 }}>
            <span style={{ color: t.text, fontWeight: 700 }}>{e.player} </span>
            <RunningScore score={e.score} scored={e.scored} t={t} />
          </div>
          {e.assist && <div style={{ color: t.dim, fontSize: 12 }}>Assist by {e.assist}</div>}
        </div>
      );
    }
    if (e.type === "miss") {
      return (
        <div style={{ textAlign: align }}>
          <div style={{ color: t.text, fontSize: 14, fontWeight: 700 }}>{e.player}</div>
          <div style={{ color: t.dim, fontSize: 12 }}>Missed penalty</div>
        </div>
      );
    }
    // card
    return <div style={{ color: t.text, fontSize: 14, fontWeight: 600, textAlign: align }}>{e.player}</div>;
  };

  if (e.side === "home") {
    return (
      <div className="flex items-start gap-2 py-2.5" style={{ paddingRight: 12 }}>
        {minuteBlock}
        <span className="shrink-0 mt-0.5">{icon}</span>
        <div className="flex-1">{body("left")}</div>
      </div>
    );
  }
  return (
    <div className="flex items-start gap-2 py-2.5 justify-end" style={{ paddingLeft: 12 }}>
      <div className="flex-1">{body("right")}</div>
      <span className="shrink-0 mt-0.5">{icon}</span>
      {minuteBlock}
    </div>
  );
}

// ---------------- info cards ----------------
function Card({ t, children, style }) {
  return <div className="mx-3 my-2 rounded-2xl" style={{ background: t.card, ...style }}>{children}</div>;
}

function VenueCard({ t, showAttendance }) {
  return (
    <Card t={t}>
      <div className="flex items-center justify-between px-4 pt-4 pb-3">
        <div className="flex items-center gap-3">
          <Disc3 size={20} color={t.dim} />
          <div>
            <div style={{ color: t.text, fontSize: 16, fontWeight: 700 }}>Stadion Gazovik</div>
            <div style={{ color: t.dim, fontSize: 13 }}>Rostoshi, Russia</div>
          </div>
        </div>
        <span className="inline-flex items-center justify-center rounded-full" style={{ width: 34, height: 34, background: t.chip }}><MapPin size={16} color={t.accent} /></span>
      </div>
      <div style={{ height: 1, background: t.divider }} />
      {showAttendance ? (
        <div className="px-4 py-3">
          <div className="flex items-center justify-between mb-2">
            <span style={{ color: t.text, fontSize: 14 }}><b>Attendance</b> <span style={{ color: t.dim }}>5,678</span></span>
            <span style={{ color: t.text, fontSize: 14 }}><b>Capacity</b> <span style={{ color: t.dim }}>10,046</span></span>
          </div>
          <div className="rounded-full relative" style={{ height: 6, background: t.divider }}>
            <div className="rounded-full absolute left-0 top-0" style={{ height: 6, width: "57%", background: t.accent }} />
            <span className="absolute rounded-full px-2" style={{ left: "44%", top: -8, background: t.accent, fontSize: 11, fontWeight: 800, lineHeight: "22px", color: "#03210F" }}>57%</span>
          </div>
        </div>
      ) : (
        <div className="px-4 py-3 flex items-center justify-between">
          <span style={{ color: t.text, fontSize: 14 }}><b>Capacity</b> <span style={{ color: t.dim }}>10,046</span></span>
        </div>
      )}
      <div style={{ height: 1, background: t.divider }} />
      <div className="px-4 py-3" style={{ color: t.text, fontSize: 14 }}><b>Surface</b> <span style={{ color: t.dim }}>Artificial</span></div>
      <div style={{ height: 1, background: t.divider }} />
      <div className="px-4 py-3 flex items-center gap-2" style={{ color: t.text, fontSize: 14 }}>
        <b>Weather conditions</b><Moon size={15} color={t.dim} /><span style={{ color: t.dim }}>18°C&nbsp;&nbsp;|&nbsp;&nbsp;Clear</span>
      </div>
    </Card>
  );
}

function DetailsCard({ t }) {
  return (
    <Card t={t}>
      <div className="px-4 py-3 flex items-center gap-3"><Calendar size={17} color={t.dim} /><span style={{ color: t.text, fontSize: 14, fontWeight: 600 }}>Fri, 14 Aug 14:00</span></div>
      <div style={{ height: 1, background: t.divider }} />
      <div className="px-4 py-3 flex items-center gap-3">
        <Crest short="PL" color={t.chip === "#26282B" ? "#333" : "#DDD"} size={18} />
        <span className="rounded-full px-3 py-1" style={{ background: t.chip, color: t.text, fontSize: 13, fontWeight: 600 }}>Premier League - Round 4</span>
      </div>
      <div style={{ height: 1, background: t.divider }} />
      <div className="px-4 py-3 flex items-center gap-3"><Disc3 size={17} color={t.dim} /><span style={{ color: t.text, fontSize: 14 }}>Anton Frolov</span></div>
    </Card>
  );
}

function TableSnippet({ t }) {
  const Head = () => (
    <div className="flex items-center px-4 pt-1 pb-2" style={{ color: t.dim, fontSize: 12, fontWeight: 700 }}>
      <span className="flex-1" />
      <span style={{ width: 26, textAlign: "center" }}>PL</span>
      <span style={{ width: 22, textAlign: "center" }}>W</span>
      <span style={{ width: 22, textAlign: "center" }}>D</span>
      <span style={{ width: 22, textAlign: "center" }}>L</span>
      <span style={{ width: 40, textAlign: "center" }}>+/-</span>
      <span style={{ width: 34, textAlign: "center" }}>GD</span>
      <span style={{ width: 34, textAlign: "center" }}>PTS</span>
    </div>
  );
  const Rowr = ({ tm }) => (
    <div className="flex items-center px-4 py-2.5">
      <span style={{ color: t.dim, fontSize: 14, width: 22 }}>{tm.pos}</span>
      <Crest short={tm.short} color={tm.color} size={22} ring={t.divider} />
      <span className="flex-1 truncate pl-2" style={{ color: t.text, fontSize: 14, fontWeight: 600 }}>{tm.name}</span>
      <span style={{ width: 26, textAlign: "center", color: t.text, fontSize: 13 }}>{tm.pl}</span>
      <span style={{ width: 22, textAlign: "center", color: t.text, fontSize: 13 }}>{tm.w}</span>
      <span style={{ width: 22, textAlign: "center", color: t.text, fontSize: 13 }}>{tm.d}</span>
      <span style={{ width: 22, textAlign: "center", color: t.text, fontSize: 13 }}>{tm.l}</span>
      <span style={{ width: 40, textAlign: "center", color: t.dim, fontSize: 13 }}>{tm.gd}</span>
      <span style={{ width: 34, textAlign: "center", color: t.dim, fontSize: 13 }}>{tm.gdiff}</span>
      <span style={{ width: 34, textAlign: "center", color: t.text, fontSize: 14, fontWeight: 700 }}>{tm.pts}</span>
    </div>
  );
  return (
    <Card t={t}>
      <div className="px-4 pt-3 pb-2 flex items-center gap-3">
        <Crest short="PL" color={t.chip === "#26282B" ? "#333" : "#DDD"} size={18} />
        <span style={{ color: t.text, fontSize: 15, fontWeight: 700 }}>Premier League</span>
      </div>
      <Head />
      <Rowr tm={HOME} />
      <Rowr tm={AWAY} />
      <div style={{ height: 6 }} />
    </Card>
  );
}

function TopRated({ t }) {
  const P = ({ rate, name, role, color, side }) => (
    <div className="flex-1 flex items-center gap-2" style={{ justifyContent: side === "away" ? "flex-end" : "flex-start" }}>
      {side === "home" && <RatePill rate={rate} t={t} />}
      <div style={{ textAlign: side === "away" ? "right" : "left" }}>
        <div style={{ color: t.text, fontSize: 14, fontWeight: 700 }}>{name}</div>
        {role && <div style={{ color: t.dim, fontSize: 12 }}>{role}</div>}
      </div>
      <Crest short={side === "home" ? HOME.short : AWAY.short} color={color} size={30} ring={t.divider} />
      {side === "away" && <RatePill rate={rate} t={t} />}
    </div>
  );
  return (
    <Card t={t}>
      <div className="px-4 pt-3 pb-1" style={{ color: t.text, fontSize: 15, fontWeight: 700 }}>Top rated</div>
      <div className="flex items-center px-4 py-3 gap-3">
        <P rate="8.0" name="Tataev" color={HOME.color} side="home" />
        <P rate="9.3" name="Lantratov" role="Keeper" color={AWAY.color} side="away" />
      </div>
    </Card>
  );
}
function RatePill({ rate, t }) {
  const val = parseFloat(rate);
  const bg = val >= 9 ? t.blue : val >= 7 ? t.rateGreen : "#C98A2B";
  return <span className="rounded px-1.5 py-0.5" style={{ background: bg, color: "#fff", fontSize: 12, fontWeight: 800 }}>{rate}</span>;
}

// ---------------- header + tabs ----------------
function Header({ t, status, minute, activeTab, tabs }) {
  return (
    <div className="sticky top-0 z-30" style={{ background: t.bg }}>
      <div className="flex items-center justify-between px-3" style={{ height: 56 }}>
        <button className="flex items-center justify-center rounded-full" style={{ width: 38, height: 38, background: t.pill }}><ChevronLeft size={22} color={t.text} /></button>
        <div className="flex items-center gap-3">
          <Crest short={HOME.short} color={HOME.color} size={26} ring={t.divider} />
          {status === "scheduled"
            ? <span style={{ color: t.text, fontSize: 18, fontWeight: 700 }}>14:00</span>
            : <span className="flex items-center gap-2" style={{ color: t.text, fontSize: 20, fontWeight: 700 }}>1 <span style={{ color: t.dim }}>-</span> 1</span>}
          <Crest short={AWAY.short} color={AWAY.color} size={26} ring={t.divider} />
        </div>
        <button className="flex items-center justify-center rounded-full" style={{ width: 38, height: 38, background: t.pill }}><MoreHorizontal size={20} color={t.text} /></button>
      </div>
      {status !== "scheduled" && (
        <div className="text-center pb-1">
          {status === "live"
            ? <span className="inline-flex items-center gap-1.5" style={{ color: t.red, fontSize: 12, fontWeight: 700 }}><span className="inline-block rounded-full animate-pulse" style={{ width: 6, height: 6, background: t.red }} />{minute}′</span>
            : <span style={{ color: t.dim, fontSize: 12, fontWeight: 700 }}>Full time</span>}
        </div>
      )}
      <div className="flex items-center gap-6 px-4 overflow-x-auto no-scrollbar" style={{ height: 46, borderBottom: `1px solid ${t.divider}` }}>
        {tabs.map((tab) => {
          const active = tab === activeTab;
          return (
            <button key={tab} className="shrink-0 relative h-full" style={{ color: active ? t.text : t.tab, fontSize: 16, fontWeight: active ? 800 : 600 }}>
              {tab}
              {active && <span className="absolute left-0 right-0" style={{ bottom: 0, height: 3, background: t.text, borderRadius: 3 }} />}
            </button>
          );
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

// ---------------- root ----------------
export default function App() {
  const [mode, setMode] = useState("dark");
  const [status, setStatus] = useState("ended"); // scheduled | live | ended
  const [liveMin, setLiveMin] = useState(67);
  const t = THEMES[mode];

  useEffect(() => {
    if (status !== "live") return;
    const i = setInterval(() => setLiveMin((m) => (m < 90 ? m + 1 : m)), 4000);
    return () => clearInterval(i);
  }, [status]);

  const tabs = status === "scheduled" ? TABS_PRE : TABS_LIVE;
  const activeTab = status === "scheduled" ? "Preview" : "Facts";

  // events shown: live -> up to current minute (no FT); ended -> all
  const shown = status === "ended"
    ? EVENTS
    : status === "live"
      ? EVENTS.filter((e) => (e.type === "full" ? false : e.m <= liveMin))
      : [];

  return (
    <div style={{ background: mode === "dark" ? "#0A0A0A" : "#Dfe2e6", fontFamily: "ui-sans-serif, system-ui, -apple-system, sans-serif" }}>
      {/* demo controls */}
      <div className="flex items-center justify-center gap-2 py-2" style={{ maxWidth: 430, margin: "0 auto" }}>
        <span style={{ color: mode === "dark" ? "#777" : "#555", fontSize: 11, fontWeight: 700 }}>PREVIEW:</span>
        {["scheduled", "live", "ended"].map((s) => (
          <button key={s} onClick={() => setStatus(s)} className="rounded-full px-2.5 py-1 capitalize"
            style={{ fontSize: 11, fontWeight: 700, background: status === s ? t.accent : (mode === "dark" ? "#1C1C1E" : "#fff"), color: status === s ? "#fff" : (mode === "dark" ? "#aaa" : "#555"), border: `1px solid ${mode === "dark" ? "#2A2A2C" : "#ddd"}` }}>{s}</button>
        ))}
        <button onClick={() => setMode(mode === "dark" ? "light" : "dark")} className="rounded-full flex items-center justify-center"
          style={{ width: 26, height: 26, background: mode === "dark" ? "#1C1C1E" : "#fff", border: `1px solid ${mode === "dark" ? "#2A2A2C" : "#ddd"}` }}>
          {mode === "dark" ? <Sun size={13} color="#eee" /> : <Moon size={13} color="#333" />}
        </button>
      </div>

      {/* phone frame */}
      <div style={{ background: t.bg, maxWidth: 430, margin: "0 auto", height: 760, position: "relative", overflow: "hidden" }}>
        <div style={{ height: "100%", overflowY: "auto", paddingBottom: 70 }} className="no-scrollbar">
          <Header t={t} status={status} minute={liveMin} activeTab={activeTab} tabs={tabs} />

          <VenueCard t={t} showAttendance={status !== "scheduled"} />
          <DetailsCard t={t} />
          <TableSnippet t={t} />
          {status !== "scheduled" && <TopRated t={t} />}

          {status === "scheduled" ? (
            <div className="mx-3 my-2 rounded-2xl px-4 py-8 text-center" style={{ background: t.card }}>
              <div style={{ color: t.text, fontSize: 15, fontWeight: 700, marginBottom: 4 }}>Not started yet</div>
              <div style={{ color: t.dim, fontSize: 13 }}>Line-ups and match events will appear here once the match kicks off.</div>
            </div>
          ) : (
            <div className="mx-3 my-2 rounded-2xl" style={{ background: t.card, paddingTop: 4, paddingBottom: 8 }}>
              <div className="px-3">
                {shown.map((e, i) => <TimelineEvent key={i} e={e} t={t} />)}
              </div>
              {status === "live" && (
                <div className="text-center py-2" style={{ color: t.faint, fontSize: 12 }}>Recording live…</div>
              )}
            </div>
          )}
        </div>
        <BottomNav t={t} />
      </div>
    </div>
  );
}
