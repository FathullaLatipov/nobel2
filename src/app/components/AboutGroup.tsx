import { useRef } from "react";
import { motion, useInView } from "motion/react";

const CAPABILITIES = [
  { id: "import",       label: "Импорт и закупки" },
  { id: "wholesale",    label: "Оптовая торговля" },
  { id: "distribution", label: "Региональная дистрибуция" },
  { id: "horeca",       label: "HoReCa-поставки" },
  { id: "brand",        label: "Развитие брендов" },
  { id: "logistics",    label: "Логистика и складская инфраструктура" },
  { id: "production",   label: "Производственные и фасовочные проекты" },
];

/* SVG hub constants */
const CX = 260;
const CY = 260;
const R_OUTER = 218;
const R_NODE  = 152;

/* Six direction nodes, hexagon layout starting from top, clockwise */
const NODES = [
  { lines: ["Импорт",       "и закупки"],   icon: "M3 7h18M3 12h10M3 17h6",                                                                              deg: -90  },
  { lines: ["Региональная", "дистрибуция"], icon: "M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5",                                            deg: -30  },
  { lines: ["HoReCa",       "поставки"],    icon: "M18 8h1a4 4 0 010 8h-1M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z",                                     deg:  30  },
  { lines: ["Развитие",     "брендов"],     icon: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",      deg:  90  },
  { lines: ["Логистика",    "и склад"],     icon: "M1 3h15v13H1zM16 8l4 2v6h-4z",                                                                        deg:  150 },
  { lines: ["Производство", "и фасовка"],   icon: "M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18", deg: 210  },
];

function polar(r: number, deg: number): [number, number] {
  const rad = (deg * Math.PI) / 180;
  return [CX + r * Math.cos(rad), CY + r * Math.sin(rad)];
}

export function AboutGroup() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" style={{ background: "#0D0D0D", padding: "110px 80px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: "linear-gradient(to right, transparent, rgba(201,162,75,0.22) 50%, transparent)" }} />
      <div style={{ maxWidth: 1400, margin: "0 auto" }} ref={ref}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>

          {/* ── Left column ── */}
          <div>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
              <div style={{ width: 24, height: 1, background: "#C9A24B" }} />
              <span style={{ color: "#C9A24B", fontSize: 11, fontWeight: 600, letterSpacing: "0.26em" }}>О КОМПАНИИ</span>
            </motion.div>

            <motion.h2 initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }} style={{ fontSize: "clamp(28px, 3.2vw, 44px)", fontWeight: 800, color: "#FFFFFF", letterSpacing: "-0.02em", lineHeight: 1.1, marginBottom: 24 }}>
              ОДНА ГРУППА.
              <br />МНОЖЕСТВО ВОЗМОЖНОСТЕЙ.
            </motion.h2>

            <motion.p initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 }} style={{ color: "#9A9A9A", fontSize: 15, lineHeight: 1.8, marginBottom: 12 }}>
              Nobel Group — развивающаяся группа компаний, специализирующаяся на поставках продуктов питания и развитии эффективной системы дистрибуции в Узбекистане.
            </motion.p>
            <motion.p initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.25 }} style={{ color: "#9A9A9A", fontSize: 14, lineHeight: 1.8, marginBottom: 28 }}>
              Наша задача — создавать устойчивые связи между производителями, поставщиками и рынком, обеспечивая стабильный рост и развитие бизнеса наших партнеров.
            </motion.p>

            <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
              {CAPABILITIES.map((cap, i) => (
                <motion.div key={cap.id} initial={{ opacity: 0, x: -16 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.3 + i * 0.07 }} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#C9A24B", flexShrink: 0 }} />
                  <span style={{ color: "#FFFFFF", fontSize: 14, fontWeight: 500 }}>{cap.label}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* ── Right column: single SVG hub (guaranteed centering) ── */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
            style={{ width: "100%", margin: "0 auto" }}
          >
            <svg viewBox="0 0 520 520" style={{ width: "100%", height: "auto", display: "block" }}>
              <defs>
                <radialGradient id="ag-center-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#C9A24B" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#C9A24B" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* 1. Outer orbit ring — slow rotation with 3 golden markers */}
              <motion.g
                animate={inView ? { rotate: 360 } : {}}
                transition={{ duration: 65, repeat: Infinity, ease: "linear" }}
                style={{ transformOrigin: `${CX}px ${CY}px` }}
              >
                <circle cx={CX} cy={CY} r={R_OUTER} fill="none" stroke="rgba(201,162,75,0.13)" strokeWidth="0.6" />
                {[0, 120, 240].map(d => {
                  const [px, py] = polar(R_OUTER, d);
                  return <circle key={d} cx={px} cy={py} r="3.5" fill="#C9A24B" opacity="0.8" />;
                })}
              </motion.g>

              {/* 2. Inner dashed ring — counter-rotation */}
              <motion.g
                animate={inView ? { rotate: -360 } : {}}
                transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
                style={{ transformOrigin: `${CX}px ${CY}px` }}
              >
                <circle cx={CX} cy={CY} r={88} fill="none" stroke="rgba(201,162,75,0.14)" strokeWidth="0.5" strokeDasharray="2 5" />
              </motion.g>

              {/* 3. Hexagon ring connecting adjacent nodes */}
              {NODES.map((_, i) => {
                const [ax, ay] = polar(R_NODE, NODES[i].deg);
                const [bx, by] = polar(R_NODE, NODES[(i + 1) % 6].deg);
                return (
                  <motion.line key={i} x1={ax} y1={ay} x2={bx} y2={by}
                    stroke="rgba(201,162,75,0.18)" strokeWidth="0.5"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={inView ? { pathLength: 1, opacity: 1 } : {}}
                    transition={{ delay: 0.6 + i * 0.06, duration: 0.5 }}
                  />
                );
              })}

              {/* 4. Spokes from center (animated running dash) */}
              {NODES.map((n, i) => {
                const [nx, ny] = polar(R_NODE, n.deg);
                return (
                  <motion.line key={i} x1={CX} y1={CY} x2={nx} y2={ny}
                    stroke="rgba(201,162,75,0.32)" strokeWidth="0.6" strokeDasharray="2 3"
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1, strokeDashoffset: [0, -10] } : {}}
                    transition={{
                      opacity: { delay: 0.8 + i * 0.06, duration: 0.4 },
                      strokeDashoffset: { duration: 1.8, repeat: Infinity, ease: "linear" },
                    }}
                  />
                );
              })}

              {/* 5. Radial glow behind center */}
              <motion.circle cx={CX} cy={CY} r="78" fill="url(#ag-center-glow)"
                animate={inView ? { r: [72, 90, 72], opacity: [1, 0.35, 1] } : {}}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* 6. Two orbiting particles */}
              {([
                [R_OUTER, 30,  25, 1 ],
                [166,     44, 165, -1],
              ] as [number, number, number, number][]).map(([r, dur, start, dir], k) => (
                <motion.g key={k}
                  animate={inView ? { rotate: [start, start + 360 * dir] } : {}}
                  transition={{ duration: dur, repeat: Infinity, ease: "linear" }}
                  style={{ transformOrigin: `${CX}px ${CY}px` }}
                >
                  <circle cx={CX} cy={CY - r} r={k === 0 ? 3 : 2.5}
                    fill="#C9A24B" opacity={k === 0 ? 0.7 : 0.5} />
                </motion.g>
              ))}

              {/* 7. Six capability nodes (box + icon + label) */}
              {NODES.map((n, i) => {
                const [nx, ny] = polar(R_NODE, n.deg);
                const isTop    = i === 0;
                const isBottom = i === 3;
                const isRight  = i === 1 || i === 2;
                const anchor   = (isTop || isBottom) ? "middle" : isRight ? "start" : "end";
                const labelX   = (isTop || isBottom) ? nx : isRight ? nx + 25 : nx - 25;
                const labelY   = isTop ? ny - 26 : isBottom ? ny + 26 : ny - 6;

                return (
                  <motion.g key={i}
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.7 + i * 0.09 }}
                  >
                    {/* Icon box */}
                    <rect x={nx - 17} y={ny - 17} width={34} height={34}
                      fill="#0A0A0A" stroke="rgba(201,162,75,0.42)" strokeWidth="0.8" />
                    {/* Icon path: 24×24 design, scaled 0.7× and centered at node */}
                    <g transform={`translate(${nx - 8.4}, ${ny - 8.4}) scale(0.7)`}>
                      <path d={n.icon} fill="none" stroke="#C9A24B" strokeWidth="1.5"
                        strokeLinecap="round" strokeLinejoin="round" />
                    </g>
                    {/* Two-line label */}
                    <text x={labelX} y={labelY} textAnchor={anchor}
                      fill="rgba(255,255,255,0.82)" fontSize="9.5" fontWeight="600"
                      fontFamily="Manrope, sans-serif" letterSpacing="0.01em">
                      <tspan x={labelX} dy="0">{n.lines[0]}</tspan>
                      <tspan x={labelX} dy="13">{n.lines[1]}</tspan>
                    </text>
                  </motion.g>
                );
              })}

              {/* 8. Center: NOBEL GROUP — guaranteed at (CX, CY) = centre of SVG */}
              <motion.g
                initial={{ opacity: 0, scale: 0.85 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.5, type: "spring", stiffness: 130, damping: 16 }}
                style={{ transformOrigin: `${CX}px ${CY}px` }}
              >
                <motion.rect x={CX - 52} y={CY - 38} width={104} height={76}
                  fill="#181000"
                  strokeWidth="0.9"
                  animate={inView ? { stroke: ["rgba(201,162,75,0.45)", "rgba(201,162,75,0.85)", "rgba(201,162,75,0.45)"] } : {}}
                  transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
                />
                <text x={CX} y={CY - 6} textAnchor="middle"
                  fill="#C9A24B" fontSize="9" fontWeight="600"
                  fontFamily="Manrope, sans-serif" letterSpacing="0.24em">
                  NOBEL
                </text>
                <text x={CX} y={CY + 14} textAnchor="middle"
                  fill="#FFFFFF" fontSize="15" fontWeight="800"
                  fontFamily="Manrope, sans-serif" letterSpacing="0.05em">
                  GROUP
                </text>
              </motion.g>

            </svg>
          </motion.div>

        </div>

        {/* Mission + Values */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, marginTop: 64, paddingTop: 56, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.6 }}>
            <div style={{ color: "#C9A24B", fontSize: 11, fontWeight: 600, letterSpacing: "0.22em", marginBottom: 16 }}>МИССИЯ</div>
            <div style={{ color: "#FFFFFF", fontSize: 18, fontWeight: 700, marginBottom: 14, lineHeight: 1.3 }}>Наша миссия</div>
            <p style={{ color: "#9A9A9A", fontSize: 14, lineHeight: 1.8 }}>
              Обеспечивать рынок Узбекистана качественными, востребованными и доступными продуктами питания через надежную систему поставок, местного производства, дистрибуции и долгосрочного партнерства.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.7 }}>
            <div style={{ color: "#C9A24B", fontSize: 11, fontWeight: 600, letterSpacing: "0.22em", marginBottom: 16 }}>ЦЕННОСТИ</div>
            <div style={{ color: "#FFFFFF", fontSize: 18, fontWeight: 700, marginBottom: 14, lineHeight: 1.3 }}>Принципы нашей работы</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {["Надежность", "Ответственность", "Качество", "Партнерство", "Оперативность", "Развитие"].map((v) => (
                <div key={v} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#C9A24B", flexShrink: 0 }} />
                  <span style={{ color: "#FFFFFF", fontSize: 13, fontWeight: 500 }}>{v}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
