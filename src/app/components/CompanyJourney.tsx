import { useRef } from "react";
import { motion, useInView } from "motion/react";

const MILESTONES = [
  { year: "2012", title: "Основание компании", desc: "Nobel Group основана в Ташкенте. Первоначальная деятельность — оптовые поставки продуктов питания для местного рынка.", tag: "Основание" },
  { year: "2015", title: "Региональное расширение", desc: "Выход коммерческой деятельности за пределы Ташкента на ключевые региональные рынки. Первые дистрибуторские соглашения с региональными партнерами.", tag: "Расширение" },
  { year: "2018", title: "Дистрибуционная инфраструктура", desc: "Запуск собственного дистрибуционного подразделения с выделенным транспортным парком и региональной складской сетью. Прямой выход на рынок.", tag: "Дистрибуция" },
  { year: "2021", title: "Развитие направления HoReCa", desc: "Запуск специализированного подразделения HoReCa-поставок с разработкой ассортимента и сервисных моделей для ресторанов, гостиниц и кафе.", tag: "HoReCa" },
  { year: "2024", title: "Расширение экосистемы поставок", desc: "Консолидация структуры группы по четырем направлениям. Активное развитие собственного портфеля брендов и партнерств с международными производителями.", tag: "Рост" },
  { year: "Будущее", title: "Производственные инициативы", desc: "Стратегическое развитие производственных и фасовочных мощностей для увеличения добавленной стоимости и укрепления позиций группы на рынке Узбекистана.", tag: "Планы", future: true },
];

export function CompanyJourney() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <section id="history" style={{ background: "#0D0D0D", padding: "110px 80px", position: "relative" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: "linear-gradient(to right, transparent, rgba(201,162,75,0.2) 50%, transparent)" }} />
      <div style={{ maxWidth: 1400, margin: "0 auto" }} ref={ref}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "end", marginBottom: 72 }}>
          <div>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
              <div style={{ width: 24, height: 1, background: "#C9A24B" }} />
              <span style={{ color: "#C9A24B", fontSize: 11, fontWeight: 600, letterSpacing: "0.26em" }}>ИСТОРИЯ КОМПАНИИ</span>
            </motion.div>
            <motion.h2 initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }} style={{ fontSize: "clamp(28px, 3.2vw, 44px)", fontWeight: 800, color: "#FFFFFF", letterSpacing: "-0.02em", lineHeight: 1.1 }}>
              12 ЛЕТ
              <br /><span style={{ color: "#C9A24B" }}>УСТОЙЧИВОГО РОСТА.</span>
            </motion.h2>
          </div>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 }} style={{ color: "#9A9A9A", fontSize: 14, fontWeight: 400, lineHeight: 1.8 }}>
            От целенаправленных оптовых операций до диверсифицированной группы компаний — Nobel Group развивала компетенции органически, шаг за шагом, охватывая все ключевые сектора продовольственной торговли и дистрибуции Узбекистана.
          </motion.p>
        </div>

        <div style={{ position: "relative" }}>
          <div style={{ position: "absolute", left: 116, top: 16, bottom: 16, width: 1, background: "rgba(201,162,75,0.12)" }} />
          <motion.div initial={{ scaleY: 0 }} animate={inView ? { scaleY: 1 } : {}} transition={{ delay: 0.3, duration: 1.2 }}
            style={{ position: "absolute", left: 116, top: 16, bottom: 16, width: 1, background: "linear-gradient(to bottom, #C9A24B, rgba(201,162,75,0.25))", transformOrigin: "top" }} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            {MILESTONES.map((m, i) => (
              <motion.div key={m.year} initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.4 + i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                style={{ display: "grid", gridTemplateColumns: "100px 32px 1fr", gap: "0 24px", alignItems: "flex-start", paddingBottom: i < MILESTONES.length - 1 ? 36 : 0 }}>
                <div style={{ textAlign: "right", paddingTop: 14 }}>
                  <span style={{ color: m.future ? "rgba(201,162,75,0.5)" : "#C9A24B", fontSize: 17, fontWeight: 800 }}>{m.year}</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <div style={{ width: 12, height: 12, borderRadius: "50%", background: m.future ? "#0D0D0D" : "#C9A24B", border: m.future ? "1px solid rgba(201,162,75,0.4)" : "none", marginTop: 17, zIndex: 2, position: "relative", flexShrink: 0 }} />
                </div>
                <div style={{ background: "#111111", border: "1px solid rgba(255,255,255,0.06)", borderLeft: m.future ? "2px solid rgba(201,162,75,0.3)" : "2px solid #C9A24B", padding: "18px 24px", opacity: m.future ? 0.7 : 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                    <div style={{ color: "#FFFFFF", fontSize: 15, fontWeight: 700 }}>{m.title}</div>
                    <div style={{ background: "rgba(201,162,75,0.1)", border: "1px solid rgba(201,162,75,0.2)", color: "#C9A24B", fontSize: 10, fontWeight: 600, letterSpacing: "0.12em", padding: "3px 10px", flexShrink: 0, marginLeft: 16 }}>{m.tag.toUpperCase()}</div>
                  </div>
                  <p style={{ color: "#9A9A9A", fontSize: 13, fontWeight: 400, lineHeight: 1.7, margin: 0 }}>{m.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
