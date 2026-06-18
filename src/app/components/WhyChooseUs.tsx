import { useRef, useState } from "react";
import { motion, useInView } from "motion/react";

const CARDS = [
  { icon: "M12 2L4 6v6c0 5.5 3.5 10.7 8 12 4.5-1.3 8-6.5 8-12V6L12 2zM9 12l2 2 4-4", title: "Сильная дистрибуционная сеть", desc: "Развитая система поставок и устойчивое присутствие на региональном рынке Узбекистана." },
  { icon: "M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2zM22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z", title: "Экспертиза в FMCG", desc: "Глубокое понимание продовольственного рынка: поведение потребителей, регуляторная среда, сезонный спрос." },
  { icon: "M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75", title: "Гибкая модель сотрудничества", desc: "Индивидуальный подход к каждому партнеру — эксклюзивное представительство, дистрибуция или агентские схемы." },
  { icon: "M1 3h15v13H1zM16 8l4 2v6h-4zM5.5 21a1.5 1.5 0 100-3M18.5 21a1.5 1.5 0 100-3", title: "Стабильные поставки", desc: "Налаженные отношения с поставщиками и многоисточниковые закупки обеспечивают стабильное наличие товара." },
  { icon: "M2 3h20v4H2zM2 10h20v4H2zM2 17h12", title: "Операционная эффективность", desc: "Профессиональное управление логистикой, складом и дистрибуцией снижает совокупные издержки партнеров." },
  { icon: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM8 11l3 3 5-5", title: "Долгосрочное партнерство", desc: "Прозрачная отчетность, честные коммерческие условия и ориентация на совместный рост — основа всех отношений." },
];

function TrustCard({ card, delay, inView }: { card: typeof CARDS[0]; delay: number; inView: boolean }) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ background: "#111111", border: hovered ? "1px solid rgba(201,162,75,0.35)" : "1px solid rgba(255,255,255,0.06)", padding: "32px 28px", transition: "all 0.35s ease", transform: hovered ? "translateY(-4px)" : "translateY(0)", boxShadow: hovered ? "0 12px 32px rgba(0,0,0,0.4)" : "none", cursor: "default", position: "relative" }}
    >
      <div style={{ position: "absolute", top: 0, left: 0, width: hovered ? 48 : 28, height: 2, background: "#C9A24B", transition: "width 0.35s ease" }} />
      <div style={{ marginBottom: 20 }}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#C9A24B" strokeWidth="1.2" strokeLinecap="round"><path d={card.icon} /></svg>
      </div>
      <div style={{ color: "#FFFFFF", fontSize: 15, fontWeight: 700, marginBottom: 12 }}>{card.title}</div>
      <p style={{ color: "#9A9A9A", fontSize: 13, fontWeight: 400, lineHeight: 1.75, margin: 0 }}>{card.desc}</p>
    </motion.div>
  );
}

export function WhyChooseUs() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <section id="why" style={{ background: "#0A0A0A", padding: "110px 80px", position: "relative" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: "linear-gradient(to right, transparent, rgba(201,162,75,0.2) 50%, transparent)" }} />
      <div style={{ maxWidth: 1400, margin: "0 auto" }} ref={ref}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "end", marginBottom: 56 }}>
          <div>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
              <div style={{ width: 24, height: 1, background: "#C9A24B" }} />
              <span style={{ color: "#C9A24B", fontSize: 11, fontWeight: 600, letterSpacing: "0.26em" }}>ПОЧЕМУ NOBEL GROUP</span>
            </motion.div>
            <motion.h2 initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }} style={{ fontSize: "clamp(28px, 3.2vw, 44px)", fontWeight: 800, color: "#FFFFFF", letterSpacing: "-0.02em", lineHeight: 1.1 }}>
              НАДЕЖНЫЙ ПАРТНЕР
              <br /><span style={{ color: "#C9A24B" }}>ДЛЯ УСТОЙЧИВОГО РОСТА.</span>
            </motion.h2>
          </div>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 }}>
            <p style={{ color: "#9A9A9A", fontSize: 14, lineHeight: 1.8, marginBottom: 24 }}>Международные поставщики и местные деловые партнеры выбирают Nobel Group, потому что мы выполняем обязательства — по качеству, охвату, коммуникации и коммерческим результатам.</p>
            <div style={{ display: "flex", gap: 32 }}>
              {[{ n: "200+", l: "Активных партнеров" }, { n: "14+", l: "Лет на рынке" }].map((s) => (
                <div key={s.l}>
                  <div style={{ color: "#C9A24B", fontSize: 28, fontWeight: 800, lineHeight: 1 }}>{s.n}</div>
                  <div style={{ color: "#9A9A9A", fontSize: 12, marginTop: 4 }}>{s.l}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
          {CARDS.map((card, i) => <TrustCard key={card.title} card={card} delay={0.2 + i * 0.08} inView={inView} />)}
        </div>
      </div>
    </section>
  );
}
