import { useState, useEffect, useCallback } from 'react';

// ═══════════════════════════════════════
// DATA
// ═══════════════════════════════════════
const MEALS = {
  Lundi: {
    color: "#d4749e", bg: "#fce4ec", emoji: "🌸",
    repas1: { nom: "Bowl Poulet Quinoa Avocat", desc: "150g blanc de poulet grillé, 80g quinoa, ½ avocat, tomates cerises, épinards frais, jus de citron", kcal: 620, prot: 45, carbs: 48, fat: 24, fiber: 10, prep: "Batch cook poulet + quinoa le dimanche" },
    repas2: { nom: "Saumon Patate Douce Brocoli", desc: "130g pavé de saumon, 200g patate douce rôtie, 150g brocoli vapeur, 1 c.à.s huile d'olive", kcal: 580, prot: 38, carbs: 45, fat: 22, fiber: 8, prep: "Saumon à la poêle 4 min par face" }
  },
  Mardi: {
    color: "#b388b0", bg: "#f3e5f5", emoji: "💜",
    repas1: { nom: "Omelette Gourmande & Pain Complet", desc: "3 œufs, champignons, poivrons, oignon, 30g fromage, 1 tranche pain complet, salade verte", kcal: 550, prot: 35, carbs: 28, fat: 30, fiber: 5, prep: "Légumes pré-coupés le dimanche" },
    repas2: { nom: "Curry Doux Lentilles Corail", desc: "100g lentilles corail, 80g riz basmati, lait de coco allégé, curry, curcuma, épinards", kcal: 620, prot: 28, carbs: 82, fat: 14, fiber: 12, prep: "Se conserve 4 jours au frigo" }
  },
  Mercredi: {
    color: "#e8a87c", bg: "#fff3e0", emoji: "🧡",
    repas1: { nom: "Wrap Thon Frais & Crudités", desc: "1 tortilla complète, 120g thon, fromage frais 0%, carottes râpées, concombre, roquette", kcal: 480, prot: 38, carbs: 35, fat: 16, fiber: 6, prep: "Assembler le matin, bien rouler" },
    repas2: { nom: "Poulet Rôti & Légumes du Soleil", desc: "160g cuisse de poulet, courgettes, aubergine, poivrons grillés, huile d'olive, herbes de Provence", kcal: 520, prot: 42, carbs: 18, fat: 28, fiber: 7, prep: "Tout au four sur une plaque" }
  },
  Jeudi: {
    color: "#7eb8d4", bg: "#e3f2fd", emoji: "💙",
    repas1: { nom: "Overnight Oats Protéiné", desc: "60g flocons d'avoine, 200ml lait d'amande, 30g whey vanille, 1 banane, 10g beurre de cacahuète", kcal: 520, prot: 35, carbs: 62, fat: 14, fiber: 8, prep: "Préparer la veille au soir" },
    repas2: { nom: "Bœuf Épicé Boulgour & Légumes", desc: "130g bœuf haché 5%, 80g boulgour, courgettes, tomates, oignon, ail, épices mexicaines", kcal: 590, prot: 40, carbs: 55, fat: 18, fiber: 9, prep: "Batch cook boulgour avec le quinoa" }
  },
  Vendredi: {
    color: "#d4a853", bg: "#fff8e1", emoji: "✨",
    repas1: { nom: "Salade Crevettes Mangue Avocat", desc: "150g crevettes, ½ mangue, ½ avocat, roquette, tomates, vinaigrette citron vert", kcal: 450, prot: 35, carbs: 28, fat: 20, fiber: 7, prep: "Décongeler crevettes la veille" },
    repas2: { nom: "Gratin Courgettes Poulet Chèvre", desc: "140g poulet émincé, 300g courgettes, 40g chèvre, 1 œuf, crème légère, noix de muscade", kcal: 530, prot: 44, carbs: 12, fat: 32, fiber: 4, prep: "20 min au four à 200°C" }
  },
  Samedi: {
    color: "#7fb895", bg: "#e8f5e9", emoji: "🌿",
    repas1: { nom: "Pancakes Protéiné Fruits Rouges", desc: "50g flocons avoine, 1 œuf, 30g whey, 100ml lait, 100g fruits rouges, sirop d'érable", kcal: 480, prot: 35, carbs: 52, fat: 12, fiber: 7, prep: "Mixer la pâte la veille" },
    repas2: { nom: "Poké Bowl Tofu & Edamame", desc: "150g tofu mariné soja/gingembre, 80g riz, edamame, concombre, carotte, nori, sésame", kcal: 580, prot: 32, carbs: 58, fat: 22, fiber: 9, prep: "Mariner le tofu 2h minimum" }
  },
  Dimanche: {
    color: "#c97b84", bg: "#fbe9e7", emoji: "🌺",
    repas1: { nom: "Shakshuka Maison & Pain Grillé", desc: "3 œufs dans sauce tomate, poivrons, oignon, ail, cumin, paprika, 1 tranche pain complet", kcal: 480, prot: 28, carbs: 32, fat: 24, fiber: 6, prep: "Jour de prep pour la semaine !" },
    repas2: { nom: "Dinde Fondante Lentilles Vertes", desc: "140g escalope de dinde, 100g lentilles vertes, carottes, céleri, oignon, bouillon, thym", kcal: 550, prot: 45, carbs: 48, fat: 12, fiber: 14, prep: "Cuisson douce 30 min" }
  }
};

const MACRO_COLORS = { prot: "#7eb8d4", carbs: "#f0b77d", fat: "#e8a0bf", fiber: "#a8d5ba" };
const DAYS = Object.keys(MEALS);

// ═══════════════════════════════════════
// PERSISTENCE HOOK
// ═══════════════════════════════════════
function usePersistedState(key, defaultValue) {
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : defaultValue;
    } catch { return defaultValue; }
  });

  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(state)); } catch {}
  }, [key, state]);

  return [state, setState];
}

// ═══════════════════════════════════════
// WEEK TRACKING — auto-reset each Monday
// ═══════════════════════════════════════
function getWeekId() {
  const now = new Date();
  const jan1 = new Date(now.getFullYear(), 0, 1);
  const weekNum = Math.ceil(((now - jan1) / 86400000 + jan1.getDay() + 1) / 7);
  return `${now.getFullYear()}-W${weekNum}`;
}

// ═══════════════════════════════════════
// COMPONENTS
// ═══════════════════════════════════════

function CircleProgress({ value, max, size = 80, strokeWidth = 6, color, label, unit = "g" }) {
  const r = (size - strokeWidth) / 2;
  const circ = 2 * Math.PI * r;
  const pct = Math.min(value / max, 1);
  const offset = circ * (1 - pct);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
      <div style={{ position: "relative", width: size, height: size }}>
        <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
          <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#f0e6ef" strokeWidth={strokeWidth} />
          <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={strokeWidth}
            strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
            style={{ transition: "stroke-dashoffset 0.8s cubic-bezier(.4,0,.2,1)" }} />
        </svg>
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <div className="font-body" style={{ fontSize: size > 75 ? 17 : 14, fontWeight: 700, color: "#3d3040", lineHeight: 1 }}>{value}</div>
          <div className="font-body" style={{ fontSize: 8, color: "#9a8da3", marginTop: 1 }}>{unit}</div>
        </div>
      </div>
      <div className="font-body" style={{ fontSize: 11, color: "#6b5b73", fontWeight: 500 }}>{label}</div>
    </div>
  );
}

function MacroBar({ value, max, color, label }) {
  const pct = Math.min((value / max) * 100, 100);
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
        <span className="font-body" style={{ fontSize: 12, color: "#6b5b73", fontWeight: 500 }}>{label}</span>
        <span className="font-body" style={{ fontSize: 12, color: "#3d3040", fontWeight: 600 }}>{value}g / {max}g</span>
      </div>
      <div style={{ height: 10, borderRadius: 5, background: "#f0e6ef", overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${pct}%`, borderRadius: 5,
          background: `linear-gradient(90deg, ${color}, ${color}bb)`,
          transition: "width 0.8s cubic-bezier(.4,0,.2,1)" }} />
      </div>
    </div>
  );
}

function CheckButton({ checked, onToggle, color }) {
  return (
    <button onClick={onToggle}
      className={checked ? "check-pop" : ""}
      style={{ background: "none", border: "none", cursor: "pointer", padding: 6, flexShrink: 0 }}>
      <svg width="28" height="28" viewBox="0 0 28 28">
        <circle cx="14" cy="14" r="12.5" fill={checked ? color : "none"}
          stroke={checked ? color : "#e0d0e5"} strokeWidth="1.8"
          style={{ transition: "all 0.3s ease" }} />
        {checked && (
          <path d="M8 14.5L12 18.5L20 10" stroke="white" strokeWidth="2.2"
            strokeLinecap="round" strokeLinejoin="round" fill="none" />
        )}
      </svg>
    </button>
  );
}

function MealCard({ meal, label, dayColor, isChecked, onToggle, index }) {
  return (
    <div className="meal-card fade-slide-in"
      style={{
        background: "rgba(255,255,255,0.92)", borderRadius: 20, padding: "16px 16px 14px",
        marginBottom: 12, backdropFilter: "blur(10px)",
        border: `1.5px solid ${isChecked ? dayColor : "#f0e6ef"}`,
        boxShadow: isChecked ? `0 4px 20px ${dayColor}22` : "0 2px 12px rgba(0,0,0,0.03)",
        position: "relative", overflow: "hidden",
        animationDelay: `${index * 0.08}s`
      }}>
      {isChecked && (
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3,
          background: `linear-gradient(90deg, ${dayColor}, #c3aed6)` }} />
      )}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="font-body" style={{ fontSize: 10, fontWeight: 700, color: dayColor,
            textTransform: "uppercase", letterSpacing: 1.2, marginBottom: 4 }}>
            {label}
          </div>
          <div className="font-display" style={{ fontSize: 16, fontWeight: 600, color: "#3d3040", marginBottom: 5, lineHeight: 1.3 }}>
            {meal.nom}
          </div>
          <p className="font-body" style={{ fontSize: 12, color: "#9a8da3", lineHeight: 1.55, margin: "0 0 10px" }}>
            {meal.desc}
          </p>

          {/* Macro pills */}
          <div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginBottom: 8 }}>
            {[
              { label: "P", val: meal.prot, col: MACRO_COLORS.prot },
              { label: "G", val: meal.carbs, col: MACRO_COLORS.carbs },
              { label: "L", val: meal.fat, col: MACRO_COLORS.fat },
              { label: "F", val: meal.fiber, col: MACRO_COLORS.fiber },
            ].map(m => (
              <span key={m.label} className="font-body" style={{
                fontSize: 11, fontWeight: 600, color: m.col,
                background: `${m.col}15`, padding: "3px 9px", borderRadius: 8
              }}>{m.val}g {m.label}</span>
            ))}
            <span className="font-body" style={{
              fontSize: 11, fontWeight: 700, color: "#3d3040",
              background: "#f5eff4", padding: "3px 9px", borderRadius: 8
            }}>{meal.kcal} kcal</span>
          </div>

          <div className="font-body" style={{ fontSize: 11, color: "#c0b0ca", fontStyle: "italic" }}>
            💡 {meal.prep}
          </div>
        </div>
        <CheckButton checked={isChecked} onToggle={onToggle} color={dayColor} />
      </div>
    </div>
  );
}

function ShoppingSection({ cat, color, bg, items, checkedItems, onToggle }) {
  const doneCount = items.filter(i => checkedItems[i]).length;
  return (
    <div className="fade-slide-in" style={{
      background: "rgba(255,255,255,0.92)", borderRadius: 20, marginBottom: 14,
      overflow: "hidden", boxShadow: "0 2px 12px rgba(0,0,0,0.04)"
    }}>
      <div style={{
        background: `linear-gradient(135deg, ${color}, ${color}cc)`,
        padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center"
      }}>
        <span className="font-body" style={{ color: "white", fontSize: 14, fontWeight: 700 }}>{cat}</span>
        <span className="font-body" style={{
          color: "white", fontSize: 12, fontWeight: 600,
          background: "rgba(255,255,255,0.2)", padding: "2px 10px", borderRadius: 10
        }}>{doneCount}/{items.length}</span>
      </div>
      <div style={{ padding: "4px 6px" }}>
        {items.map(item => (
          <button key={item} onClick={() => onToggle(item)}
            style={{
              display: "flex", alignItems: "center", gap: 10, width: "100%",
              padding: "10px 12px", border: "none", borderRadius: 12, cursor: "pointer",
              background: checkedItems[item] ? `${bg}` : "transparent",
              transition: "all 0.2s ease", textAlign: "left"
            }}>
            <div style={{
              width: 20, height: 20, borderRadius: 6, flexShrink: 0,
              border: `2px solid ${checkedItems[item] ? color : "#e0d0e5"}`,
              background: checkedItems[item] ? color : "transparent",
              display: "flex", alignItems: "center", justifyContent: "center",
              transition: "all 0.2s ease"
            }}>
              {checkedItems[item] && (
                <svg width="11" height="11" viewBox="0 0 11 11">
                  <path d="M2 5.5L4.5 8L9 3" stroke="white" strokeWidth="1.8" strokeLinecap="round" fill="none" />
                </svg>
              )}
            </div>
            <span className="font-body" style={{
              fontSize: 13, color: checkedItems[item] ? "#b8a8c0" : "#3d3040",
              textDecoration: checkedItems[item] ? "line-through" : "none",
              fontWeight: 500, transition: "all 0.2s ease"
            }}>{item}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function InstallBanner({ onDismiss }) {
  return (
    <div className="fade-slide-in" style={{
      margin: "0 16px 12px", padding: "14px 16px", borderRadius: 16,
      background: "linear-gradient(135deg, #d4749e22, #c3aed622)",
      border: "1px solid #e8a0bf44", display: "flex", alignItems: "center", gap: 12
    }}>
      <span style={{ fontSize: 24 }}>📲</span>
      <div style={{ flex: 1 }}>
        <p className="font-body" style={{ margin: 0, fontSize: 12, fontWeight: 600, color: "#3d3040" }}>
          Installer l'app sur votre iPhone
        </p>
        <p className="font-body" style={{ margin: "2px 0 0", fontSize: 11, color: "#9a8da3", lineHeight: 1.4 }}>
          Safari → <b>Partager</b> (↑) → <b>Ajouter à l'écran d'accueil</b>
        </p>
      </div>
      <button onClick={onDismiss} style={{
        background: "none", border: "none", cursor: "pointer", padding: 4, fontSize: 18, color: "#b8a8c0"
      }}>×</button>
    </div>
  );
}

// ═══════════════════════════════════════
// SHOPPING DATA
// ═══════════════════════════════════════
const SHOPPING = [
  { cat: "Protéines", color: MACRO_COLORS.prot, bg: "#e3f2fd", items: [
    "Blanc de poulet (500g)", "Cuisse poulet désossée (160g)", "Escalope dinde (140g)",
    "Pavé de saumon (130g)", "Crevettes (150g)", "Bœuf haché 5% (130g)",
    "Thon en conserve (120g)", "Œufs x12", "Fromage râpé (30g)", "Chèvre frais (40g)"]},
  { cat: "Féculents & Céréales", color: MACRO_COLORS.carbs, bg: "#fff3e0", items: [
    "Quinoa (250g)", "Riz basmati (250g)", "Boulgour (200g)",
    "Flocons d'avoine (200g)", "Pain complet", "Tortillas complètes x4",
    "Lentilles corail (200g)", "Lentilles vertes (200g)"]},
  { cat: "Fruits & Légumes", color: MACRO_COLORS.fiber, bg: "#e8f5e9", items: [
    "Avocats x3", "Tomates cerises", "Épinards frais", "Brocoli",
    "Courgettes x4", "Poivrons x3", "Aubergine x1", "Carottes",
    "Champignons", "Oignons", "Patate douce", "Concombre",
    "Roquette", "Bananes x2", "Mangue x1", "Fruits rouges (200g)", "Citrons x3"]},
  { cat: "Épicerie & Autres", color: "#c3aed6", bg: "#ede7f6", items: [
    "Lait de coco allégé", "Whey vanille (2 doses)", "Beurre de cacahuète",
    "Huile d'olive", "Lait d'amande", "Sirop d'érable", "Edamame (80g)",
    "Algue nori + sésame", "Sauce soja", "Épices variées",
    "Herbes de Provence", "Fromage frais 0%", "Crème légère"]}
];

// ═══════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════
export default function App() {
  const weekId = getWeekId();
  const [currentWeek, setCurrentWeek] = usePersistedState('mp-week', weekId);
  const [checked, setChecked] = usePersistedState('mp-checked', {});
  const [shopping, setShopping] = usePersistedState('mp-shopping', {});
  const [view, setView] = useState("plan");
  const [selectedDay, setSelectedDay] = useState(() => {
    const jsDay = new Date().getDay();
    return DAYS[jsDay === 0 ? 6 : jsDay - 1];
  });
  const [animKey, setAnimKey] = useState(0);
  const [showInstall, setShowInstall] = usePersistedState('mp-install-dismissed', false);
  const [isStandalone] = useState(() =>
    window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone
  );

  // Auto-reset week
  useEffect(() => {
    if (currentWeek !== weekId) {
      setChecked({});
      setShopping({});
      setCurrentWeek(weekId);
    }
  }, [weekId, currentWeek]);

  const toggleMeal = useCallback((day, meal) => {
    const key = `${day}-${meal}`;
    setChecked(prev => ({ ...prev, [key]: !prev[key] }));
  }, []);

  const toggleShopping = useCallback((item) => {
    setShopping(prev => ({ ...prev, [item]: !prev[item] }));
  }, []);

  const switchDay = (day) => {
    setSelectedDay(day);
    setAnimKey(k => k + 1);
  };

  const totalChecked = DAYS.reduce((acc, d) =>
    acc + (checked[`${d}-repas1`] ? 1 : 0) + (checked[`${d}-repas2`] ? 1 : 0), 0);
  const weekProgress = Math.round((totalChecked / 14) * 100);

  const dayData = MEALS[selectedDay];
  const dayKcal = dayData.repas1.kcal + dayData.repas2.kcal;
  const dayProt = dayData.repas1.prot + dayData.repas2.prot;
  const dayCarbs = dayData.repas1.carbs + dayData.repas2.carbs;
  const dayFat = dayData.repas1.fat + dayData.repas2.fat;
  const dayFiber = dayData.repas1.fiber + dayData.repas2.fiber;

  const avg = (fn) => Math.round(DAYS.reduce((a, d) => a + fn(MEALS[d]), 0) / 7);
  const avgKcal = avg(d => d.repas1.kcal + d.repas2.kcal);
  const avgProt = avg(d => d.repas1.prot + d.repas2.prot);
  const avgCarbs = avg(d => d.repas1.carbs + d.repas2.carbs);
  const avgFat = avg(d => d.repas1.fat + d.repas2.fat);
  const avgFiber = avg(d => d.repas1.fiber + d.repas2.fiber);

  const totalShoppingItems = SHOPPING.reduce((a, s) => a + s.items.length, 0);
  const checkedShoppingItems = Object.values(shopping).filter(Boolean).length;

  return (
    <div style={{
      minHeight: "100vh", minHeight: "100dvh",
      background: "linear-gradient(165deg, #fefbf6 0%, #fff0f5 25%, #ede7f6 55%, #fef3e8 85%, #fefbf6 100%)",
    }}>
      {/* ═══ HEADER ═══ */}
      <div style={{
        background: "linear-gradient(135deg, #d4749e 0%, #c3aed6 45%, #e8a87c 100%)",
        padding: `${isStandalone ? '52px' : '24px'} 20px 20px`,
        borderRadius: "0 0 28px 28px",
        boxShadow: "0 8px 32px rgba(212,116,158,0.25)",
        position: "relative", overflow: "hidden"
      }}>
        {/* Subtle decoration circles */}
        <div style={{ position: "absolute", top: -20, right: -20, width: 100, height: 100,
          borderRadius: "50%", background: "rgba(255,255,255,0.08)" }} />
        <div style={{ position: "absolute", bottom: -10, left: -10, width: 60, height: 60,
          borderRadius: "50%", background: "rgba(255,255,255,0.06)" }} />

        <div style={{ maxWidth: 480, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
            <div>
              <h1 className="font-display" style={{ color: "white", fontSize: 24, margin: 0, fontWeight: 700, letterSpacing: 0.3 }}>
                Meal Prep ✨
              </h1>
              <p className="font-body" style={{ color: "rgba(255,255,255,0.8)", fontSize: 11, margin: "3px 0 0", fontWeight: 500 }}>
                1 200 – 1 500 kcal · 2 repas/jour
              </p>
            </div>
            <div style={{ textAlign: "right" }}>
              <div className="font-body" style={{ color: "white", fontSize: 30, fontWeight: 700, lineHeight: 1 }}>{weekProgress}%</div>
              <div className="font-body" style={{ color: "rgba(255,255,255,0.7)", fontSize: 10, fontWeight: 500, marginTop: 2 }}>cette semaine</div>
            </div>
          </div>

          {/* Progress bar */}
          <div style={{ height: 7, borderRadius: 4, background: "rgba(255,255,255,0.2)", overflow: "hidden", position: "relative" }}>
            <div style={{ height: "100%", width: `${weekProgress}%`, borderRadius: 4, background: "rgba(255,255,255,0.95)",
              transition: "width 0.8s cubic-bezier(.4,0,.2,1)", position: "relative" }}>
              <div className="progress-shimmer" style={{ position: "absolute", inset: 0, borderRadius: 4 }} />
            </div>
          </div>
          <div className="font-body" style={{ display: "flex", justifyContent: "space-between", marginTop: 5 }}>
            <span style={{ color: "rgba(255,255,255,0.6)", fontSize: 10 }}>{totalChecked} / 14 repas</span>
            <span style={{ color: "rgba(255,255,255,0.6)", fontSize: 10 }}>{checkedShoppingItems} / {totalShoppingItems} courses</span>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 480, margin: "0 auto", padding: "0 14px" }}>
        {/* Install banner (iOS Safari only) */}
        {!isStandalone && !showInstall && (
          <div style={{ marginTop: 12 }}>
            <InstallBanner onDismiss={() => setShowInstall(true)} />
          </div>
        )}

        {/* ═══ TABS ═══ */}
        <div style={{ display: "flex", gap: 8, marginTop: isStandalone || showInstall ? 14 : 4, marginBottom: 14 }}>
          {[
            { id: "plan", label: "Programme", icon: "📋" },
            { id: "macros", label: "Macros", icon: "📊" },
            { id: "courses", label: "Courses", icon: "🛒" },
          ].map(tab => (
            <button key={tab.id} className="tab-btn font-body" onClick={() => setView(tab.id)}
              style={{
                flex: 1, padding: "11px 6px", border: "none", borderRadius: 14,
                background: view === tab.id
                  ? "linear-gradient(135deg, #d4749e, #c3aed6)"
                  : "rgba(255,255,255,0.85)",
                color: view === tab.id ? "white" : "#6b5b73",
                fontSize: 13, fontWeight: 600,
                boxShadow: view === tab.id ? "0 4px 16px rgba(212,116,158,0.25)" : "0 2px 8px rgba(0,0,0,0.04)",
                letterSpacing: 0.2
              }}>
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* ═══ PLAN VIEW ═══ */}
        {view === "plan" && (
          <div key={`plan-${animKey}`}>
            {/* Day pills */}
            <div style={{ display: "flex", gap: 6, marginBottom: 16, padding: "2px 0" }}>
              {DAYS.map(day => {
                const dc = MEALS[day].color;
                const isActive = selectedDay === day;
                const dayDone = (checked[`${day}-repas1`] ? 1 : 0) + (checked[`${day}-repas2`] ? 1 : 0);
                return (
                  <button key={day} className="day-pill font-body" onClick={() => switchDay(day)}
                    style={{
                      flex: 1, padding: "9px 2px", border: "none", borderRadius: 14, cursor: "pointer",
                      background: isActive ? dc : "rgba(255,255,255,0.85)",
                      color: isActive ? "white" : "#6b5b73",
                      fontSize: 11, fontWeight: isActive ? 700 : 600, position: "relative",
                      boxShadow: isActive ? `0 4px 16px ${dc}40` : "0 1px 6px rgba(0,0,0,0.04)"
                    }}>
                    {day.slice(0, 3)}
                    {dayDone > 0 && (
                      <div style={{
                        position: "absolute", top: -4, right: -2, width: 17, height: 17, borderRadius: 9,
                        background: dayDone === 2 ? "#a8d5ba" : "#f0b77d",
                        color: "white", fontSize: 9, fontWeight: 700,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        boxShadow: "0 2px 6px rgba(0,0,0,0.15)"
                      }}>{dayDone === 2 ? "✓" : "1"}</div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Day summary */}
            <div className="fade-slide-in" style={{
              background: `linear-gradient(135deg, ${dayData.color}, ${dayData.color}cc)`,
              borderRadius: 22, padding: "18px 20px", marginBottom: 14, color: "white",
              boxShadow: `0 8px 28px ${dayData.color}30`, position: "relative", overflow: "hidden"
            }}>
              <div style={{ position: "absolute", top: -15, right: -15, width: 80, height: 80,
                borderRadius: "50%", background: "rgba(255,255,255,0.08)" }} />
              <div style={{ position: "relative", zIndex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3 }}>
                  <span className="font-display" style={{ fontSize: 22, fontWeight: 700 }}>{selectedDay}</span>
                  <span style={{ fontSize: 18 }}>{dayData.emoji}</span>
                </div>
                <div className="font-body" style={{ fontSize: 12, opacity: 0.85, marginBottom: 14 }}>
                  {dayKcal} kcal · {(checked[`${selectedDay}-repas1`] ? 1 : 0) + (checked[`${selectedDay}-repas2`] ? 1 : 0)}/2 repas complétés
                </div>
                <div style={{ display: "flex", gap: 12 }}>
                  {[
                    { label: "Prot", val: dayProt, col: "#7eb8d4" },
                    { label: "Gluc", val: dayCarbs, col: "#f0b77d" },
                    { label: "Lip", val: dayFat, col: "#e8a0bf" },
                    { label: "Fibres", val: dayFiber, col: "#a8d5ba" },
                  ].map(m => (
                    <div key={m.label} style={{ flex: 1, textAlign: "center", background: "rgba(255,255,255,0.12)",
                      borderRadius: 12, padding: "8px 4px" }}>
                      <div className="font-body" style={{ fontSize: 17, fontWeight: 700 }}>{m.val}g</div>
                      <div className="font-body" style={{ fontSize: 10, opacity: 0.75, marginTop: 1 }}>
                        <span style={{ display: "inline-block", width: 6, height: 6, borderRadius: 3,
                          background: m.col, marginRight: 3, verticalAlign: "middle" }} />
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Meal cards */}
            {["repas1", "repas2"].map((key, i) => (
              <MealCard
                key={`${selectedDay}-${key}`}
                meal={dayData[key]}
                label={`Repas ${i + 1}`}
                dayColor={dayData.color}
                isChecked={!!checked[`${selectedDay}-${key}`]}
                onToggle={() => toggleMeal(selectedDay, key)}
                index={i}
              />
            ))}
          </div>
        )}

        {/* ═══ MACROS VIEW ═══ */}
        {view === "macros" && (
          <div className="fade-slide-in">
            {/* Average circles */}
            <div style={{
              background: "rgba(255,255,255,0.92)", borderRadius: 22, padding: "18px 16px", marginBottom: 14,
              boxShadow: "0 2px 16px rgba(0,0,0,0.04)"
            }}>
              <h3 className="font-display" style={{ fontSize: 17, color: "#3d3040", margin: "0 0 3px", fontWeight: 600 }}>
                Moyenne Journalière
              </h3>
              <p className="font-body" style={{ fontSize: 12, color: "#9a8da3", margin: "0 0 16px" }}>
                Objectif : 1 200 – 1 500 kcal
              </p>
              <div style={{ display: "flex", justifyContent: "space-around", alignItems: "flex-start" }}>
                <CircleProgress value={avgKcal} max={1500} size={88} strokeWidth={7} color="#d4749e" label="Kcal" unit="kcal" />
                <CircleProgress value={avgProt} max={130} size={70} strokeWidth={6} color={MACRO_COLORS.prot} label="Prot" />
                <CircleProgress value={avgCarbs} max={160} size={70} strokeWidth={6} color={MACRO_COLORS.carbs} label="Gluc" />
                <CircleProgress value={avgFat} max={50} size={70} strokeWidth={6} color={MACRO_COLORS.fat} label="Lip" />
              </div>
            </div>

            {/* Weekly detail */}
            <div style={{
              background: "rgba(255,255,255,0.92)", borderRadius: 22, padding: "18px 16px", marginBottom: 14,
              boxShadow: "0 2px 16px rgba(0,0,0,0.04)"
            }}>
              <h3 className="font-display" style={{ fontSize: 17, color: "#3d3040", margin: "0 0 12px", fontWeight: 600 }}>
                Détail par Jour
              </h3>
              {DAYS.map((day, i) => {
                const d = MEALS[day];
                const tk = d.repas1.kcal + d.repas2.kcal;
                const tp = d.repas1.prot + d.repas2.prot;
                const tg = d.repas1.carbs + d.repas2.carbs;
                const tl = d.repas1.fat + d.repas2.fat;
                const tf = d.repas1.fiber + d.repas2.fiber;
                const dayDone = (checked[`${day}-repas1`] ? 1 : 0) + (checked[`${day}-repas2`] ? 1 : 0);
                return (
                  <div key={day} style={{
                    padding: "12px 0",
                    borderBottom: i < 6 ? "1px solid #f5eff4" : "none",
                    display: "flex", alignItems: "center", gap: 10,
                    opacity: dayDone === 2 ? 0.65 : 1,
                    transition: "opacity 0.3s"
                  }}>
                    <div style={{
                      width: 44, height: 44, borderRadius: 12,
                      background: d.bg, display: "flex", flexDirection: "column",
                      alignItems: "center", justifyContent: "center", flexShrink: 0
                    }}>
                      <div className="font-body" style={{ fontSize: 11, fontWeight: 700, color: d.color }}>{day.slice(0, 3)}</div>
                      <div style={{ display: "flex", gap: 2, marginTop: 2 }}>
                        {[0, 1].map(j => (
                          <div key={j} style={{
                            width: 5, height: 5, borderRadius: 3,
                            background: dayDone > j ? d.color : "#e0d0e5",
                            transition: "background 0.3s"
                          }} />
                        ))}
                      </div>
                    </div>
                    <div style={{ flex: 1 }}>
                      <div className="font-body" style={{ fontSize: 13, fontWeight: 700, color: "#3d3040", marginBottom: 5 }}>
                        {tk} kcal {dayDone === 2 && <span style={{ color: "#a8d5ba", fontSize: 12 }}>✓</span>}
                      </div>
                      <div style={{ display: "flex", gap: 3, marginBottom: 3 }}>
                        {[
                          { val: tp, max: 130, col: MACRO_COLORS.prot },
                          { val: tg, max: 160, col: MACRO_COLORS.carbs },
                          { val: tl, max: 50, col: MACRO_COLORS.fat },
                          { val: tf, max: 25, col: MACRO_COLORS.fiber },
                        ].map((m, j) => (
                          <div key={j} style={{ flex: 1, height: 5, borderRadius: 3, background: "#f0e6ef", overflow: "hidden" }}>
                            <div style={{ height: "100%", width: `${Math.min((m.val / m.max) * 100, 100)}%`,
                              borderRadius: 3, background: m.col, transition: "width 0.6s ease" }} />
                          </div>
                        ))}
                      </div>
                      <div className="font-body" style={{ display: "flex", gap: 8 }}>
                        {[
                          { l: "P", v: tp, c: MACRO_COLORS.prot },
                          { l: "G", v: tg, c: MACRO_COLORS.carbs },
                          { l: "L", v: tl, c: MACRO_COLORS.fat },
                          { l: "F", v: tf, c: MACRO_COLORS.fiber },
                        ].map(m => (
                          <span key={m.l} style={{ fontSize: 10, color: m.c, fontWeight: 600 }}>{m.v}g {m.l}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Macro targets */}
            <div style={{
              background: "rgba(255,255,255,0.92)", borderRadius: 22, padding: "18px 16px", marginBottom: 14,
              boxShadow: "0 2px 16px rgba(0,0,0,0.04)"
            }}>
              <h3 className="font-display" style={{ fontSize: 17, color: "#3d3040", margin: "0 0 14px", fontWeight: 600 }}>
                Objectifs Macros
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <MacroBar value={avgProt} max={130} color={MACRO_COLORS.prot} label="Protéines (cible : 100-130g)" />
                <MacroBar value={avgCarbs} max={160} color={MACRO_COLORS.carbs} label="Glucides (cible : 110-160g)" />
                <MacroBar value={avgFat} max={50} color={MACRO_COLORS.fat} label="Lipides (cible : 30-50g)" />
                <MacroBar value={avgFiber} max={25} color={MACRO_COLORS.fiber} label="Fibres (cible : 25g+)" />
              </div>
            </div>
          </div>
        )}

        {/* ═══ COURSES VIEW ═══ */}
        {view === "courses" && (
          <div>
            {/* Reset button */}
            <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 8 }}>
              <button className="font-body" onClick={() => setShopping({})}
                style={{
                  background: "rgba(212,116,158,0.08)", border: "1px solid rgba(212,116,158,0.2)",
                  borderRadius: 10, padding: "6px 14px", fontSize: 11, fontWeight: 600,
                  color: "#d4749e", cursor: "pointer"
                }}>
                ↻ Réinitialiser
              </button>
            </div>

            {SHOPPING.map(section => (
              <ShoppingSection key={section.cat} {...section}
                checkedItems={shopping} onToggle={toggleShopping} />
            ))}

            {/* Tips */}
            <div className="fade-slide-in" style={{
              background: "linear-gradient(135deg, rgba(212,116,158,0.06), rgba(195,174,214,0.06))",
              borderRadius: 22, padding: "16px 18px", marginBottom: 14,
              border: "1px solid rgba(232,160,191,0.15)"
            }}>
              <h3 className="font-display" style={{ fontSize: 15, color: "#d4749e", margin: "0 0 12px", fontWeight: 600 }}>
                ♥ Conseils Meal Prep
              </h3>
              {[
                { t: "Dimanche = Jour Prep", d: "Cuisez protéines, céréales et découpez les légumes en batch." },
                { t: "Hydratation", d: "Minimum 2L d'eau par jour + thé vert." },
                { t: "Fenêtre alimentaire", d: "Espacez vos 2 repas de 6-8h (ex : 12h et 19h)." },
                { t: "Précision", d: "Balance de cuisine pour respecter les portions." },
                { t: "Écoute-toi", d: "Ne descends jamais sous 1 200 kcal. Ajoute des légumes verts si faim." },
              ].map((tip, i) => (
                <div key={i} style={{ display: "flex", gap: 8, marginBottom: 10, alignItems: "flex-start" }}>
                  <span style={{ color: "#d4749e", fontSize: 11, flexShrink: 0, marginTop: 1 }}>♥</span>
                  <p className="font-body" style={{ fontSize: 12, color: "#6b5b73", margin: 0, lineHeight: 1.5 }}>
                    <strong style={{ color: "#3d3040" }}>{tip.t}</strong> — {tip.d}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Bottom spacer for iOS safe area */}
        <div style={{ height: 32 }} />
      </div>
    </div>
  );
}
