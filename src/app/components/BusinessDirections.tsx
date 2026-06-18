import { useRef, useState } from "react";
import { motion, useInView } from "motion/react";

const DIRECTIONS = [
  {
    id: "import",
    number: "01",
    name: "Импорт и закупки",
    tagline: "Международные поставки",
    desc: "Организация поставок продуктов питания и сырья от международных производителей и поставщиков. Мы берем на себя полный цикл закупок — от поиска поставщика до поступления товара на склад.",
    benefits: ["Прямые контракты с производителями", "Мультикатегорийный портфель", "Таможенная и логистическая поддержка", "Контроль качества и сертификация"],
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#C9A24B" strokeWidth="1.1" strokeLinecap="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>,
  },
  {
    id: "distribution",
    number: "02",
    name: "Дистрибуция",
    tagline: "Региональная сеть поставок",
    desc: "Развитие региональной сети продаж и поставок продукции по всей территории Узбекистана. Собственный транспортный парк, складская инфраструктура и прямое присутствие в ключевых регионах.",
    benefits: ["Охват 7 регионов", "Собственный транспортный парк", "Температурный контроль", "Отслеживание заказов в реальном времени"],
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#C9A24B" strokeWidth="1.1" strokeLinecap="round"><rect x="1" y="3" width="15" height="13"/><path d="M16 8h4l3 5v4h-7V8zM5.5 21a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM18.5 21a1.5 1.5 0 100-3 1.5 1.5 0 000 3z"/></svg>,
  },
  {
    id: "horeca",
    number: "03",
    name: "HoReCa",
    tagline: "Рестораны, гостиницы, кафе",
    desc: "Комплексное обеспечение предприятий общественного питания. Специализированный ассортимент, гибкие условия заказа и стабильные поставки для профессионального использования.",
    benefits: ["Ассортимент для HoReCa", "Гибкий минимальный заказ", "Выделенные менеджеры", "Приоритетная доставка"],
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#C9A24B" strokeWidth="1.1" strokeLinecap="round"><path d="M18 8h1a4 4 0 010 8h-1M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z"/><path d="M6 1v3M10 1v3M14 1v3"/></svg>,
  },
  {
    id: "brand",
    number: "04",
    name: "Развитие брендов",
    tagline: "Продвижение и рост",
    desc: "Продвижение продуктовых категорий и создание долгосрочной ценности для рынка. Мы помогаем международным производителям выйти на рынок Узбекистана и построить устойчивое присутствие.",
    benefits: ["Вывод бренда на рынок", "Размещение в ретейле", "Управление категорией", "Локальные маркетинговые активации"],
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#C9A24B" strokeWidth="1.1" strokeLinecap="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>,
  },
];

function DirectionCard({ dir, index, inView }: { dir: typeof DIRECTIONS[0]; index: number; inView: boolean }) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.15 + index * 0.1, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ background: hovered ? "#141414" : "#111111", border: hovered ? "1px solid rgba(201,162,75,0.45)" : "1px solid rgba(255,255,255,0.07)", padding: "36px 32px", transition: "all 0.35s ease", transform: hovered ? "translateY(-6px)" : "translateY(0)", boxShadow: hovered ? "0 16px 40px rgba(0,0,0,0.5), 0 0 16px rgba(201,162,75,0.08)" : "none", cursor: "default", display: "flex", flexDirection: "column", position: "relative" }}
    >
      <div style={{ position: "absolute", top: 0, left: 0, width: hovered ? "100%" : "40px", height: 2, background: "linear-gradient(to right, #C9A24B, transparent)", transition: "width 0.4s ease" }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
        <span style={{ color: "rgba(201,162,75,0.35)", fontSize: 13, fontWeight: 700, letterSpacing: "0.2em" }}>{dir.number}</span>
        <div style={{ opacity: hovered ? 1 : 0.7, transition: "opacity 0.3s" }}>{dir.icon}</div>
      </div>
      <div style={{ color: "#FFFFFF", fontSize: 20, fontWeight: 800, letterSpacing: "-0.01em", marginBottom: 6 }}>{dir.name}</div>
      <div style={{ color: "#C9A24B", fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", marginBottom: 16 }}>{dir.tagline.toUpperCase()}</div>
      <p style={{ color: "#9A9A9A", fontSize: 13, fontWeight: 400, lineHeight: 1.75, marginBottom: 24, flex: 1 }}>{dir.desc}</p>
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.07)", paddingTop: 20, display: "flex", flexDirection: "column", gap: 8 }}>
        {dir.benefits.map((b) => (
          <div key={b} style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="#C9A24B" strokeWidth="1.2" strokeLinecap="round"/></svg>
            <span style={{ color: "#9A9A9A", fontSize: 12 }}>{b}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export function BusinessDirections() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <section id="business" style={{ background: "#0A0A0A", padding: "110px 80px", position: "relative" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: "linear-gradient(to right, transparent, rgba(201,162,75,0.2) 50%, transparent)" }} />
      <div style={{ maxWidth: 1400, margin: "0 auto" }} ref={ref}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "end", marginBottom: 56 }}>
          <div>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
              <div style={{ width: 24, height: 1, background: "#C9A24B" }} />
              <span style={{ color: "#C9A24B", fontSize: 11, fontWeight: 600, letterSpacing: "0.26em" }}>НАПРАВЛЕНИЯ ДЕЯТЕЛЬНОСТИ</span>
            </motion.div>
            <motion.h2 initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }} style={{ fontSize: "clamp(28px, 3.2vw, 44px)", fontWeight: 800, color: "#FFFFFF", letterSpacing: "-0.02em", lineHeight: 1.1 }}>
              ЧЕТЫРЕ НАПРАВЛЕНИЯ.
              <br /><span style={{ color: "#C9A24B" }}>ОДНА ЦЕЛЬ.</span>
            </motion.h2>
          </div>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 }} style={{ color: "#9A9A9A", fontSize: 14, fontWeight: 400, lineHeight: 1.8 }}>
            Каждое направление Nobel Group работает как самостоятельная бизнес-единица с выделенными командами и инфраструктурой — и при этом использует общие ресурсы группы: закупки, логистику и аналитику рынка.
          </motion.p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
          {DIRECTIONS.map((dir, i) => <DirectionCard key={dir.id} dir={dir} index={i} inView={inView} />)}
        </div>
      </div>
    </section>
  );
}
