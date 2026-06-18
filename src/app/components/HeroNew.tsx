import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

const IMAGES = {
  main: "https://images.unsplash.com/photo-1553413077-190dd305871c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920",
  truck: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  boxes: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  meeting: "https://images.unsplash.com/photo-1758518729685-f88df7890776?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
};

export function HeroNew() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);
  const fadeOut = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section ref={ref} id="hero" style={{ position: "relative", height: "100vh", minHeight: 720, overflow: "hidden", background: "#0A0A0A" }}>
      {/* Parallax background */}
      <motion.div style={{ position: "absolute", inset: "-8% 0", y: bgY }}>
        <div
          style={{
            width: "100%", height: "116%",
            backgroundImage: `url(${IMAGES.main})`,
            backgroundSize: "cover", backgroundPosition: "center 40%",
            filter: "brightness(0.28) saturate(0.5)",
          }}
        />
      </motion.div>

      {/* Overlays */}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(10,10,10,0.88) 55%, rgba(10,10,10,0.2) 100%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "30%", background: "linear-gradient(to top, #0A0A0A, transparent)", pointerEvents: "none" }} />

      {/* Right photo collage */}
      <motion.div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: "42%", opacity: fadeOut }}>
        {[
          { img: IMAGES.truck, top: "8%", right: "8%", w: "58%", h: "38%", label: "ЛОГИСТИКА" },
          { img: IMAGES.boxes, bottom: "12%", right: "38%", w: "48%", h: "32%", label: "СКЛАД" },
          { img: IMAGES.meeting, bottom: "12%", right: "4%", w: "38%", h: "32%", label: "ПАРТНЕРСТВО" },
        ].map((p, i) => (
          <div key={i} style={{ position: "absolute", top: p.top, bottom: p.bottom, right: p.right, width: p.w, height: p.h, overflow: "hidden" }}>
            <motion.div
              initial={{ scale: 1.1, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.8 + i * 0.2, duration: 1 }}
              style={{ width: "100%", height: "100%", backgroundImage: `url(${p.img})`, backgroundSize: "cover", backgroundPosition: "center", filter: "brightness(0.5) saturate(0.65)" }}
            />
            <div style={{ position: "absolute", inset: 0, border: "1px solid rgba(201,162,75,0.22)", pointerEvents: "none" }} />
            <div style={{ position: "absolute", bottom: 10, left: 12, color: "#C9A24B", fontSize: 9, fontWeight: 600, letterSpacing: "0.2em" }}>{p.label}</div>
          </div>
        ))}
      </motion.div>

      {/* Left content */}
      <motion.div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 80px", maxWidth: 700, y: contentY, opacity: fadeOut }}>
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15, duration: 0.6 }}
          style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 32 }}
        >
          <div style={{ width: 28, height: 1, background: "#C9A24B" }} />
          <span style={{ color: "#C9A24B", fontSize: 11, fontWeight: 600, letterSpacing: "0.26em" }}>
            ГРУППА КОМПАНИЙ · УЗБЕКИСТАН
          </span>
        </motion.div>

        {/* Headline — line by line reveal */}
        {[
          { text: "СОЗДАЕМ БУДУЩЕЕ", delay: 0.3 },
          { text: "ПРОДОВОЛЬСТВЕННОЙ", delay: 0.42 },
          { text: "ДИСТРИБУЦИИ.", delay: 0.54, gold: true },
        ].map(({ text, delay, gold }) => (
          <div key={text} style={{ overflow: "hidden", lineHeight: 1 }}>
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: "0%" }}
              transition={{ delay, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              style={{ fontSize: "clamp(32px, 5vw, 64px)", fontWeight: 800, letterSpacing: "-0.025em", lineHeight: 1.1, color: gold ? "#C9A24B" : "#FFFFFF", display: "block", paddingBottom: "0.06em" }}
            >
              {text}
            </motion.div>
          </div>
        ))}

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.65 }}
          style={{ color: "#9A9A9A", fontSize: 15, fontWeight: 400, lineHeight: 1.8, marginTop: 24, marginBottom: 40, maxWidth: 520 }}
        >
          Nobel Group объединяет поставщиков, дистрибьюторов, ретейлеров и партнеров HoReCa в единую надежную экосистему торговли, логистики и развития рынка.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 0.55 }}
          style={{ display: "flex", gap: 14, alignItems: "center" }}
        >
          <a
            href="#about"
            style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#C9A24B", color: "#0A0A0A", textDecoration: "none", fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", padding: "14px 28px", transition: "all 0.3s" }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "#D4AF37"; e.currentTarget.style.boxShadow = "0 6px 20px rgba(201,162,75,0.35)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "#C9A24B"; e.currentTarget.style.boxShadow = "none"; }}
          >
            О ГРУППЕ КОМПАНИЙ
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>
          </a>
          <a
            href="#contact"
            style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "transparent", color: "#FFFFFF", textDecoration: "none", fontSize: 12, fontWeight: 600, letterSpacing: "0.08em", padding: "13px 28px", border: "1px solid rgba(255,255,255,0.25)", transition: "all 0.3s" }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#C9A24B"; e.currentTarget.style.color = "#C9A24B"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.25)"; e.currentTarget.style.color = "#FFFFFF"; }}
          >
            СТАТЬ ПАРТНЕРОМ
          </a>
        </motion.div>
      </motion.div>

      {/* Bottom stat strip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        style={{ position: "absolute", bottom: 0, left: 0, right: 0, borderTop: "1px solid rgba(255,255,255,0.08)", background: "rgba(10,10,10,0.85)", backdropFilter: "blur(16px)", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", padding: "0 80px" }}
      >
        {[
          { n: "14+", l: "Лет на рынке" },
          { n: "4", l: "Направления бизнеса" },
          { n: "7", l: "Регионов охвата" },
          { n: "200+", l: "Активных партнеров" },
        ].map((item, i) => (
          <div key={item.l} style={{ padding: "20px 0", borderLeft: i > 0 ? "1px solid rgba(255,255,255,0.07)" : "none", paddingLeft: i > 0 ? 28 : 0, display: "flex", alignItems: "center", gap: 14 }}>
            <span style={{ color: "#C9A24B", fontSize: 26, fontWeight: 800, lineHeight: 1 }}>{item.n}</span>
            <span style={{ color: "#9A9A9A", fontSize: 12, fontWeight: 400, lineHeight: 1.4 }}>{item.l}</span>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
