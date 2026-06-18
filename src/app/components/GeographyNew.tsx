import { useRef, useState } from "react";
import { motion, useInView } from "motion/react";

/*
  Coordinate system: viewBox="0 0 900 430"
  Longitude 55.5–74°E  →  x = (lon - 55.5) / 18.5 * 900
  Latitude  46–36.5°N  →  y = (46 - lat) / 9.5 * 430
*/
function toX(lon: number) { return ((lon - 55.5) / 18.5) * 900; }
function toY(lat: number) { return ((46 - lat) / 9.5) * 430; }

const CITIES = [
  { id: "tashkent",   name: "Ташкент",   role: "Штаб-квартира и главный хаб",  lon: 69.24, lat: 41.30, main: true  },
  { id: "samarkand",  name: "Самарканд", role: "Дистрибуция юг-центр",          lon: 66.95, lat: 39.65, main: false },
  { id: "bukhara",    name: "Бухара",    role: "Западный региональный склад",   lon: 64.42, lat: 39.77, main: false },
  { id: "andijan",    name: "Андижан",   role: "Дистрибуция Ферганской долины", lon: 72.34, lat: 40.78, main: false },
  { id: "namangan",   name: "Наманган",  role: "Север Ферганской долины",       lon: 71.67, lat: 41.00, main: false },
  { id: "fergana",    name: "Фергана",   role: "Восточные операции",            lon: 71.78, lat: 40.38, main: false },
  { id: "nukus",      name: "Нукус",     role: "Западный Каракалпакстан",       lon: 59.61, lat: 42.47, main: false },
  { id: "guliston",   name: "Гулистон",  role: "Сырдарьинский регион",          lon: 68.79, lat: 40.49, main: false },
  { id: "jizzakh",    name: "Жиззах",    role: "Центральный депо",              lon: 67.83, lat: 40.12, main: false },
  { id: "termez",     name: "Термез",    role: "Южная логистическая точка",     lon: 67.28, lat: 37.22, main: false },
  { id: "urgench",    name: "Урганч",    role: "Хорезм регион",                 lon: 60.64, lat: 41.55, main: false },
  { id: "navoi",      name: "Навои",     role: "Навоийский регион",             lon: 65.38, lat: 40.08, main: false },
  { id: "qarshi",     name: "Қарши",     role: "Кашкадарьинский регион",        lon: 65.79, lat: 38.86, main: false },
];

const ROUTES: [string, string][] = [
  ["tashkent", "samarkand"],
  ["tashkent", "namangan"],
  ["tashkent", "guliston"],
  ["samarkand", "bukhara"],
  ["samarkand", "jizzakh"],
  ["samarkand", "termez"],
  ["namangan", "andijan"],
  ["andijan", "fergana"],
  ["bukhara", "urgench"],
  ["bukhara", "navoi"],
  ["bukhara", "qarshi"],
];

function CityDot({ city, inView, delay }: { city: typeof CITIES[0]; inView: boolean; delay: number }) {
  const [hovered, setHovered] = useState(false);
  const cx = toX(city.lon);
  const cy = toY(city.lat);
  const anchor = cx > 450 ? "end" : "start";
  const labelX = cx + (cx > 450 ? -9 : 9);

  return (
    <g onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} style={{ cursor: "pointer" }}>
      {/* Pulse rings for main city */}
      {city.main && (
        <>
          <motion.circle cx={cx} cy={cy} r={22} fill="none" stroke="rgba(201,162,75,0.15)" strokeWidth="1"
            animate={{ scale: [1, 2.2, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeOut" }}
            style={{ transformOrigin: `${cx}px ${cy}px` }}
          />
          <motion.circle cx={cx} cy={cy} r={12} fill="none" stroke="rgba(201,162,75,0.3)" strokeWidth="0.8"
            animate={{ scale: [1, 1.8, 1], opacity: [0.6, 0, 0.6] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut", delay: 0.5 }}
            style={{ transformOrigin: `${cx}px ${cy}px` }}
          />
        </>
      )}
      {/* Hover ring */}
      {hovered && <circle cx={cx} cy={cy} r={city.main ? 10 : 7} fill="none" stroke="rgba(201,162,75,0.5)" strokeWidth="0.8" />}
      {/* Dot */}
      <motion.circle
        cx={cx} cy={cy} r={city.main ? 5.5 : 3.5}
        fill={hovered ? "#D4AF37" : "#C9A24B"}
        opacity={city.main ? 1 : 0.8}
        initial={{ scale: 0, opacity: 0 }}
        animate={inView ? { scale: 1, opacity: city.main ? 1 : 0.8 } : {}}
        transition={{ delay, duration: 0.4 }}
        style={{ filter: hovered ? "drop-shadow(0 0 6px rgba(201,162,75,0.8))" : "none" }}
      />
      {/* City name */}
      <motion.text
        x={labelX} y={cy - 8}
        fill={hovered ? "#FFFFFF" : "rgba(255,255,255,0.85)"}
        fontSize={city.main ? "10" : "8.5"}
        fontWeight={city.main ? "700" : "500"}
        textAnchor={anchor}
        fontFamily="Manrope, sans-serif"
        letterSpacing="0.04em"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: delay + 0.15 }}
      >
        {city.name}
      </motion.text>
      {/* Hover tooltip */}
      {hovered && (
        <g>
          <rect x={cx + (cx > 450 ? -148 : 10)} y={cy + 6} width={138} height={32} fill="#111111" stroke="rgba(201,162,75,0.35)" strokeWidth="0.6" rx="1" />
          <text x={cx + (cx > 450 ? -79 : 79)} y={cy + 17} fill="#C9A24B" fontSize="7.5" fontWeight="600" textAnchor="middle" fontFamily="Manrope, sans-serif" letterSpacing="0.06em">
            {city.role}
          </text>
        </g>
      )}
    </g>
  );
}

/*
  Real Uzbekistan border outline ([lon, lat]), simplified from Natural Earth
  data (johan/world.geo.json, UZB). Captures the recognisable shape: the
  Fergana Valley salient in the east, the southern panhandle down to Termez,
  and the Karakalpakstan / Ustyurt plateau in the west.
*/
const UZ_BORDER: [number, number][] = [
  [66.5186, 37.3628], [66.5461, 37.9747], [65.2160, 38.4027], [64.1702, 38.8924],
  [63.5180, 39.3633], [62.3743, 40.0539], [61.8827, 41.0849], [61.5472, 41.2664],
  [60.4660, 41.2203], [60.0833, 41.4251], [59.9764, 42.2231], [58.6290, 42.7516],
  [57.7865, 42.1706], [56.9322, 41.8260], [57.0964, 41.3223], [55.9682, 41.3086],
  [55.9289, 44.9959], [58.5031, 45.5868], [58.6900, 45.5000], [60.2400, 44.7840],
  [61.0583, 44.4058], [62.0133, 43.5045], [63.1858, 43.6501], [64.9008, 43.7281],
  [66.0980, 42.9977], [66.0234, 41.9946], [66.5106, 41.9876], [66.7140, 41.1684],
  [67.9859, 41.1360], [68.2599, 40.6623], [68.6325, 40.6687], [69.0700, 41.3842],
  [70.3890, 42.0813], [70.9623, 42.2662], [71.2592, 42.1677], [70.4200, 41.5200],
  [71.1579, 41.1436], [71.8701, 41.3929], [73.0554, 40.8660], [71.7749, 40.1458],
  [71.0142, 40.2444], [70.6014, 40.2185], [70.4582, 40.4965], [70.6666, 40.9602],
  [69.3295, 40.7278], [69.0116, 40.0862], [68.5364, 39.5335], [67.7014, 39.5805],
  [67.4422, 39.1401], [68.1760, 38.9016], [68.3920, 38.1570], [67.8300, 37.1450],
  [67.0758, 37.3561], [66.5186, 37.3628],
];

const UZ_PATH = UZ_BORDER
  .map(([lon, lat], i) => `${i === 0 ? "M" : "L"} ${toX(lon).toFixed(2)},${toY(lat).toFixed(2)}`)
  .join(" ") + " Z";

export function GeographyNew() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const cityMap = Object.fromEntries(CITIES.map(c => [c.id, c]));

  return (
    <section id="geography" style={{ background: "#0D0D0D", padding: "110px 80px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: "linear-gradient(to right, transparent, rgba(201,162,75,0.2) 50%, transparent)" }} />
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "linear-gradient(rgba(201,162,75,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(201,162,75,0.02) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: 1400, margin: "0 auto" }} ref={ref}>
        {/* Header */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "end", marginBottom: 48 }}>
          <div>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
              <div style={{ width: 24, height: 1, background: "#C9A24B" }} />
              <span style={{ color: "#C9A24B", fontSize: 11, fontWeight: 600, letterSpacing: "0.26em" }}>ГЕОГРАФИЯ ПРИСУТСТВИЯ</span>
            </motion.div>
            <motion.h2 initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }} style={{ fontSize: "clamp(28px, 3.2vw, 44px)", fontWeight: 800, color: "#FFFFFF", letterSpacing: "-0.02em", lineHeight: 1.1 }}>
              РАБОТАЕМ ПО
              <br /><span style={{ color: "#C9A24B" }}>ВСЕМУ УЗБЕКИСТАНУ.</span>
            </motion.h2>
          </div>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 }}>
            <p style={{ color: "#9A9A9A", fontSize: 14, lineHeight: 1.8, marginBottom: 20 }}>
              Nobel Group развивает систему поставок и дистрибуции, охватывая ключевые регионы страны и обеспечивая эффективное взаимодействие между поставщиками и клиентами.
            </p>
            <div style={{ display: "flex", gap: 32 }}>
              {[{ n: "7+", l: "Регионов охвата" }, { n: "12+", l: "Городов присутствия" }].map(s => (
                <div key={s.l}>
                  <div style={{ color: "#C9A24B", fontSize: 24, fontWeight: 800, lineHeight: 1 }}>{s.n}</div>
                  <div style={{ color: "#9A9A9A", fontSize: 12, marginTop: 4 }}>{s.l}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Map */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.8 }}
          style={{ background: "#0A0A0A", border: "1px solid rgba(255,255,255,0.07)", padding: "32px 40px", position: "relative" }}
        >
          {/* Legend */}
          <div style={{ position: "absolute", top: 20, right: 24, display: "flex", flexDirection: "column", gap: 8 }}>
            {[
              { dot: true, size: 10, label: "Главный хаб" },
              { dot: true, size: 7, label: "Региональный центр" },
              { line: true, label: "Логистический маршрут" },
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                {item.dot && <div style={{ width: item.size, height: item.size, borderRadius: "50%", background: "#C9A24B", opacity: item.size === 10 ? 1 : 0.7 }} />}
                {item.line && <div style={{ width: 20, height: 1, borderTop: "1px dashed rgba(201,162,75,0.45)" }} />}
                <span style={{ color: "#9A9A9A", fontSize: 10, fontWeight: 500 }}>{item.label}</span>
              </div>
            ))}
          </div>

          <svg viewBox="0 0 900 430" style={{ width: "100%", height: "auto", overflow: "visible" }}>
            {/* Country fill */}
            <motion.path
              d={UZ_PATH}
              fill="rgba(201,162,75,0.04)"
              stroke="rgba(201,162,75,0.32)"
              strokeWidth="1.2"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={inView ? { pathLength: 1, opacity: 1 } : {}}
              transition={{ delay: 0.5, duration: 2, ease: "easeInOut" }}
            />

            {/* Logistics routes */}
            {ROUTES.map(([aId, bId], i) => {
              const a = cityMap[aId], b = cityMap[bId];
              if (!a || !b) return null;
              return (
                <motion.line
                  key={i}
                  x1={toX(a.lon)} y1={toY(a.lat)}
                  x2={toX(b.lon)} y2={toY(b.lat)}
                  stroke="rgba(201,162,75,0.22)"
                  strokeWidth="0.8"
                  strokeDasharray="4 5"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={inView ? { pathLength: 1, opacity: 1 } : {}}
                  transition={{ delay: 1.5 + i * 0.07, duration: 0.5 }}
                />
              );
            })}

            {/* Region labels */}
            {[
              { label: "КАРАКАЛПАКСТАН", lon: 60.5, lat: 43.5 },
              { label: "ХОРЕЗМ", lon: 60.8, lat: 41.2 },
              { label: "НАВОИ", lon: 64.5, lat: 41.5 },
              { label: "ФЕРГАНСКАЯ ДОЛИНА", lon: 71.5, lat: 40.8 },
            ].map((r, i) => (
              <motion.text
                key={r.label}
                x={toX(r.lon)} y={toY(r.lat)}
                fill="rgba(255,255,255,0.12)"
                fontSize="7" fontWeight="600" textAnchor="middle"
                fontFamily="Manrope, sans-serif" letterSpacing="0.12em"
                initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 2.2 + i * 0.1 }}
              >
                {r.label}
              </motion.text>
            ))}

            {/* City markers */}
            {CITIES.map((city, i) => (
              <CityDot key={city.id} city={city} inView={inView} delay={1.8 + i * 0.08} />
            ))}
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
