import { useState, useEffect, useCallback, useRef, useMemo } from 'react';

// ═══════════════════════════════════════
// DATA
// ═══════════════════════════════════════
const MEALS = {
  Lundi: {
    color: "#C4547A", bg: "#FDF2F5", emoji: "🌸",
    repas1: {
      nom: "Bowl Poulet Quinoa Avocat", desc: "150g blanc de poulet grillé, 80g quinoa, ½ avocat, tomates cerises, épinards frais, jus de citron",
      kcal: 620, prot: 45, carbs: 48, fat: 24, fiber: 10, prep: "Batch cook poulet + quinoa le dimanche",
      temps: "25 min",
      ingredients: ["150g blanc de poulet", "80g quinoa", "½ avocat", "100g tomates cerises", "50g épinards frais", "Jus d'un demi citron", "1 c.à.c huile d'olive", "Sel, poivre, paprika"],
      recette: ["Rincer le quinoa et le cuire 15 min dans 2 fois son volume d'eau salée. Égoutter et laisser refroidir.", "Couper le poulet en dés, assaisonner avec paprika, sel et poivre.", "Faire griller le poulet à la poêle avec un filet d'huile d'olive, 6-7 min à feu vif en remuant.", "Couper l'avocat en tranches et les tomates cerises en deux.", "Dresser le bowl : quinoa en base, poulet, avocat, tomates et épinards frais par-dessus.", "Arroser de jus de citron et servir."],
      alt: "Remplacer le poulet par 150g de dinde ou tofu. Le quinoa par du boulgour ou riz complet."
    },
    repas2: {
      nom: "Saumon Patate Douce Brocoli", desc: "130g pavé de saumon, 200g patate douce rôtie, 150g brocoli vapeur, 1 c.à.s huile d'olive",
      kcal: 580, prot: 38, carbs: 45, fat: 22, fiber: 8, prep: "Saumon à la poêle 4 min par face",
      temps: "30 min",
      ingredients: ["130g pavé de saumon", "200g patate douce", "150g brocoli", "1 c.à.s huile d'olive", "Sel, poivre", "1 pincée de curcuma", "Jus de citron"],
      recette: ["Préchauffer le four à 200°C.", "Éplucher et couper la patate douce en cubes. Disposer sur une plaque, arroser d'huile d'olive et saupoudrer de curcuma.", "Enfourner les patates douces 20-25 min en retournant à mi-cuisson.", "Pendant ce temps, cuire le brocoli à la vapeur 8-10 min (il doit rester croquant).", "Saler et poivrer le saumon. Le saisir à la poêle 4 min par face à feu moyen-vif.", "Dresser l'assiette : patate douce, brocoli et saumon. Arroser d'un filet de citron."],
      alt: "Remplacer le saumon par de la truite ou du cabillaud. La patate douce par du potimarron."
    }
  },
  Mardi: {
    color: "#9B7BB0", bg: "#F5F0F8", emoji: "💜",
    repas1: {
      nom: "Omelette Gourmande & Pain Complet", desc: "3 œufs, champignons, poivrons, oignon, 30g fromage, 1 tranche pain complet, salade verte",
      kcal: 550, prot: 35, carbs: 28, fat: 30, fiber: 5, prep: "Légumes pré-coupés le dimanche",
      temps: "15 min",
      ingredients: ["3 œufs", "80g champignons", "½ poivron", "¼ oignon", "30g fromage râpé", "1 tranche de pain complet", "Salade verte", "Sel, poivre", "1 c.à.c d'huile d'olive"],
      recette: ["Émincer les champignons, couper le poivron en dés et l'oignon en lamelles.", "Faire revenir les légumes à la poêle avec l'huile d'olive 4-5 min à feu moyen.", "Battre les 3 œufs dans un bol, saler et poivrer.", "Verser les œufs sur les légumes, parsemer de fromage râpé.", "Cuire 3-4 min à couvert à feu doux jusqu'à ce que l'omelette soit prise.", "Servir avec la tranche de pain complet grillée et la salade verte."],
      alt: "Remplacer les champignons par des courgettes. Le fromage râpé par de la feta émiettée."
    },
    repas2: {
      nom: "Curry Doux Lentilles Corail", desc: "100g lentilles corail, 80g riz basmati, lait de coco allégé, curry, curcuma, épinards",
      kcal: 620, prot: 28, carbs: 82, fat: 14, fiber: 12, prep: "Se conserve 4 jours au frigo",
      temps: "25 min",
      ingredients: ["100g lentilles corail", "80g riz basmati", "100ml lait de coco allégé", "1 c.à.s pâte de curry", "1 c.à.c curcuma", "50g épinards frais", "½ oignon", "1 gousse d'ail", "200ml d'eau", "Sel"],
      recette: ["Rincer le riz et les lentilles corail séparément.", "Cuire le riz basmati selon les instructions du paquet (environ 12 min).", "Émincer l'oignon et l'ail, les faire revenir dans une casserole 2-3 min.", "Ajouter la pâte de curry et le curcuma, mélanger 30 secondes.", "Ajouter les lentilles corail, le lait de coco et l'eau. Cuire 15 min à feu doux.", "En fin de cuisson, incorporer les épinards frais et remuer jusqu'à ce qu'ils soient tombés. Servir sur le riz."],
      alt: "Remplacer les lentilles corail par des pois chiches. Ajouter du chou kale à la place des épinards."
    }
  },
  Mercredi: {
    color: "#D09565", bg: "#FDF5EE", emoji: "🧡",
    repas1: {
      nom: "Wrap Thon Frais & Crudités", desc: "1 tortilla complète, 120g thon, fromage frais 0%, carottes râpées, concombre, roquette",
      kcal: 480, prot: 38, carbs: 35, fat: 16, fiber: 6, prep: "Assembler le matin, bien rouler",
      temps: "10 min",
      ingredients: ["1 tortilla complète", "120g thon en conserve (égoutté)", "2 c.à.s fromage frais 0%", "1 carotte râpée", "¼ concombre", "Une poignée de roquette", "Jus de citron", "Sel, poivre"],
      recette: ["Égoutter le thon et l'émietter dans un bol.", "Ajouter le fromage frais, un filet de citron, sel et poivre. Mélanger.", "Couper le concombre en fines rondelles.", "Étaler le mélange thon-fromage sur la tortilla.", "Ajouter la carotte râpée, les rondelles de concombre et la roquette.", "Rouler la tortilla bien serrée en repliant les côtés. Couper en deux si souhaité."],
      alt: "Remplacer le thon par du poulet effiloché ou des sardines. La tortilla par du pain pita."
    },
    repas2: {
      nom: "Poulet Rôti & Légumes du Soleil", desc: "160g cuisse de poulet, courgettes, aubergine, poivrons grillés, huile d'olive, herbes de Provence",
      kcal: 520, prot: 42, carbs: 18, fat: 28, fiber: 7, prep: "Tout au four sur une plaque",
      temps: "40 min",
      ingredients: ["160g cuisse de poulet désossée", "1 courgette", "½ aubergine", "1 poivron", "1 c.à.s huile d'olive", "1 c.à.s herbes de Provence", "2 gousses d'ail", "Sel, poivre"],
      recette: ["Préchauffer le four à 200°C.", "Couper la courgette, l'aubergine et le poivron en gros morceaux.", "Disposer les légumes et le poulet sur une plaque recouverte de papier cuisson.", "Arroser d'huile d'olive, parsemer d'herbes de Provence, ajouter l'ail écrasé. Saler et poivrer.", "Enfourner 35 min en retournant les légumes à mi-cuisson.", "Le poulet est cuit quand le jus qui s'écoule est clair. Servir directement."],
      alt: "Remplacer le poulet par des merguez de volaille. Ajouter des tomates cerises au plaque."
    }
  },
  Jeudi: {
    color: "#6AA3C4", bg: "#EEF5FA", emoji: "💙",
    repas1: {
      nom: "Overnight Oats Protéiné", desc: "60g flocons d'avoine, 200ml lait d'amande, 30g whey vanille, 1 banane, 10g beurre de cacahuète",
      kcal: 520, prot: 35, carbs: 62, fat: 14, fiber: 8, prep: "Préparer la veille au soir",
      temps: "5 min + une nuit",
      ingredients: ["60g flocons d'avoine", "200ml lait d'amande", "30g whey vanille", "1 banane", "10g beurre de cacahuète", "1 c.à.c graines de chia (optionnel)"],
      recette: ["Dans un bocal ou un bol, mélanger les flocons d'avoine, le lait d'amande et la whey vanille.", "Bien remuer pour éviter les grumeaux de whey.", "Couvrir et placer au réfrigérateur toute la nuit (minimum 6h).", "Le matin, remuer les oats. Ajouter un peu de lait si la texture est trop épaisse.", "Couper la banane en rondelles et la disposer sur les oats.", "Ajouter le beurre de cacahuète par-dessus et déguster froid."],
      alt: "Remplacer la whey par du yaourt grec. La banane par des myrtilles ou fraises."
    },
    repas2: {
      nom: "Bœuf Épicé Boulgour & Légumes", desc: "130g bœuf haché 5%, 80g boulgour, courgettes, tomates, oignon, ail, épices mexicaines",
      kcal: 590, prot: 40, carbs: 55, fat: 18, fiber: 9, prep: "Batch cook boulgour avec le quinoa",
      temps: "25 min",
      ingredients: ["130g bœuf haché 5%", "80g boulgour", "1 courgette", "2 tomates", "½ oignon", "1 gousse d'ail", "1 c.à.c cumin", "1 c.à.c paprika fumé", "½ c.à.c piment doux", "Sel, poivre"],
      recette: ["Cuire le boulgour dans 2 fois son volume d'eau bouillante salée pendant 10 min. Égoutter.", "Pendant ce temps, émincer l'oignon et l'ail, couper la courgette en dés et les tomates en morceaux.", "Faire revenir le bœuf haché à feu vif dans une poêle 3-4 min en l'émiettant.", "Ajouter l'oignon, l'ail et les épices. Cuire 2 min.", "Ajouter la courgette et les tomates, cuire 5-6 min à feu moyen en remuant.", "Servir le bœuf épicé sur le boulgour."],
      alt: "Remplacer le bœuf par de la dinde hachée. Le boulgour par du quinoa ou du riz."
    }
  },
  Vendredi: {
    color: "#C49545", bg: "#FDF8EE", emoji: "✨",
    repas1: {
      nom: "Salade Crevettes Mangue Avocat", desc: "150g crevettes, ½ mangue, ½ avocat, roquette, tomates, vinaigrette citron vert",
      kcal: 450, prot: 35, carbs: 28, fat: 20, fiber: 7, prep: "Décongeler crevettes la veille",
      temps: "15 min",
      ingredients: ["150g crevettes décortiquées", "½ mangue", "½ avocat", "50g roquette", "6-8 tomates cerises", "Jus d'un citron vert", "1 c.à.c huile d'olive", "Sel, poivre", "Quelques feuilles de coriandre (optionnel)"],
      recette: ["Si les crevettes sont congelées, les décongeler au frigo la veille.", "Faire sauter les crevettes à la poêle 2-3 min de chaque côté (ou les utiliser froides si déjà cuites).", "Couper la mangue et l'avocat en cubes, les tomates cerises en deux.", "Préparer la vinaigrette : jus de citron vert, huile d'olive, sel et poivre.", "Disposer la roquette dans une assiette, ajouter mangue, avocat, tomates et crevettes.", "Arroser de vinaigrette et parsemer de coriandre si souhaité."],
      alt: "Remplacer les crevettes par du poulet grillé froid. La mangue par de l'ananas frais."
    },
    repas2: {
      nom: "Gratin Courgettes Poulet Chèvre", desc: "140g poulet émincé, 300g courgettes, 40g chèvre, 1 œuf, crème légère, noix de muscade",
      kcal: 530, prot: 44, carbs: 12, fat: 32, fiber: 4, prep: "20 min au four à 200°C",
      temps: "35 min",
      ingredients: ["140g poulet émincé", "300g courgettes", "40g chèvre frais", "1 œuf", "3 c.à.s crème légère", "1 pincée de noix de muscade", "Sel, poivre", "1 c.à.c huile d'olive"],
      recette: ["Préchauffer le four à 200°C.", "Couper les courgettes en rondelles fines et le poulet en lamelles.", "Faire revenir le poulet à la poêle avec l'huile d'olive 5 min. Réserver.", "Dans un bol, battre l'œuf avec la crème, la noix de muscade, sel et poivre.", "Dans un plat à gratin, alterner couches de courgettes et de poulet. Verser l'appareil œuf-crème.", "Émietter le chèvre par-dessus et enfourner 20 min jusqu'à ce que le gratin soit doré."],
      alt: "Remplacer le chèvre par de la mozzarella. Les courgettes par des aubergines."
    }
  },
  Samedi: {
    color: "#6AAF82", bg: "#EEF6F1", emoji: "🌿",
    repas1: {
      nom: "Pancakes Protéiné Fruits Rouges", desc: "50g flocons avoine, 1 œuf, 30g whey, 100ml lait, 100g fruits rouges, sirop d'érable",
      kcal: 480, prot: 35, carbs: 52, fat: 12, fiber: 7, prep: "Mixer la pâte la veille",
      temps: "15 min",
      ingredients: ["50g flocons d'avoine", "1 œuf", "30g whey vanille", "100ml lait", "100g fruits rouges", "1 c.à.s sirop d'érable", "1 c.à.c levure chimique", "Spray de cuisson ou 1 noisette de beurre"],
      recette: ["Mixer les flocons d'avoine en farine dans un blender.", "Ajouter l'œuf, la whey, le lait et la levure chimique. Mixer jusqu'à obtenir une pâte lisse.", "Chauffer une poêle antiadhésive à feu moyen avec un spray de cuisson.", "Verser des petites louches de pâte (environ 3 pancakes). Cuire 2 min jusqu'aux bulles en surface.", "Retourner et cuire encore 1-2 min. Répéter avec le reste de pâte.", "Empiler les pancakes, garnir de fruits rouges et arroser de sirop d'érable."],
      alt: "Remplacer la whey par 50g de fromage blanc. Les fruits rouges par de la banane et du chocolat noir."
    },
    repas2: {
      nom: "Poké Bowl Tofu & Edamame", desc: "150g tofu mariné soja/gingembre, 80g riz, edamame, concombre, carotte, nori, sésame",
      kcal: 580, prot: 32, carbs: 58, fat: 22, fiber: 9, prep: "Mariner le tofu 2h minimum",
      temps: "20 min + marinade",
      ingredients: ["150g tofu ferme", "80g riz à sushi ou basmati", "60g edamame (décortiqués)", "¼ concombre", "1 carotte", "1 feuille de nori", "1 c.à.s graines de sésame", "2 c.à.s sauce soja", "1 c.à.c gingembre frais râpé", "1 c.à.c huile de sésame"],
      recette: ["Couper le tofu en cubes. Mélanger sauce soja, gingembre et huile de sésame dans un bol.", "Faire mariner le tofu dans cette sauce 2h minimum (idéalement la veille).", "Cuire le riz selon les instructions. Laisser tiédir.", "Faire revenir le tofu mariné à la poêle 3-4 min de chaque côté jusqu'à ce qu'il soit doré.", "Couper le concombre en dés et râper la carotte. Couper la feuille de nori en lanières.", "Assembler le bowl : riz, tofu, edamame, concombre, carotte, nori et sésame."],
      alt: "Remplacer le tofu par du saumon cru (version sashimi). Le riz par du riz de chou-fleur."
    }
  },
  Dimanche: {
    color: "#B86B74", bg: "#FDF0F0", emoji: "🌺",
    repas1: {
      nom: "Shakshuka Maison & Pain Grillé", desc: "3 œufs dans sauce tomate, poivrons, oignon, ail, cumin, paprika, 1 tranche pain complet",
      kcal: 480, prot: 28, carbs: 32, fat: 24, fiber: 6, prep: "Jour de prep pour la semaine !",
      temps: "25 min",
      ingredients: ["3 œufs", "400g tomates concassées (boîte)", "1 poivron rouge", "½ oignon", "2 gousses d'ail", "1 c.à.c cumin", "1 c.à.c paprika", "1 tranche de pain complet", "1 c.à.c huile d'olive", "Sel, poivre", "Persil frais (optionnel)"],
      recette: ["Couper le poivron en dés, émincer l'oignon et l'ail.", "Faire revenir l'oignon et le poivron dans l'huile d'olive 5 min à feu moyen.", "Ajouter l'ail, le cumin et le paprika. Remuer 30 secondes.", "Verser les tomates concassées, saler, poivrer. Laisser mijoter 10 min.", "Creuser 3 puits dans la sauce et y casser les œufs. Couvrir et cuire 5-7 min jusqu'à ce que les blancs soient pris.", "Parsemer de persil frais et servir avec le pain complet grillé."],
      alt: "Ajouter de la feta émiettée sur les œufs. Remplacer le pain par des galettes de maïs."
    },
    repas2: {
      nom: "Dinde Fondante Lentilles Vertes", desc: "140g escalope de dinde, 100g lentilles vertes, carottes, céleri, oignon, bouillon, thym",
      kcal: 550, prot: 45, carbs: 48, fat: 12, fiber: 14, prep: "Cuisson douce 30 min",
      temps: "40 min",
      ingredients: ["140g escalope de dinde", "100g lentilles vertes", "2 carottes", "1 branche de céleri", "½ oignon", "300ml bouillon de volaille", "1 branche de thym", "1 feuille de laurier", "Sel, poivre", "1 c.à.c huile d'olive"],
      recette: ["Rincer les lentilles vertes à l'eau froide.", "Éplucher et couper les carottes en rondelles, le céleri en petits morceaux et l'oignon en dés.", "Dans une casserole, faire revenir l'oignon dans l'huile d'olive 2 min.", "Ajouter les lentilles, les carottes, le céleri, le thym, le laurier et le bouillon.", "Porter à ébullition puis cuire à feu doux 25-30 min jusqu'à ce que les lentilles soient tendres.", "Pendant ce temps, griller l'escalope de dinde à la poêle 5 min par face. Couper en tranches et servir sur les lentilles."],
      alt: "Remplacer la dinde par du poulet rôti. Les lentilles vertes par des lentilles beluga."
    }
  }
};

const MACRO_COLORS = { prot: "#5B9BD5", carbs: "#E8954A", fat: "#D4749E", fiber: "#6AAF82" };
const DAYS = Object.keys(MEALS);
const DEFAULT_TARGETS = { kcal: 1500, prot: 130, carbs: 160, fat: 50, fiber: 25 };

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
// HELPERS
// ═══════════════════════════════════════
function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "Bonjour";
  if (h < 14) return "Bon appétit";
  if (h < 18) return "Bon après-midi";
  return "Bonsoir";
}

function getStreak(checked) {
  const today = new Date();
  const jsDay = today.getDay();
  const todayIdx = jsDay === 0 ? 6 : jsDay - 1;
  let streak = 0;
  for (let i = todayIdx; i >= 0; i--) {
    const day = DAYS[i];
    if (checked[`${day}-repas1`] && checked[`${day}-repas2`]) streak++;
    else break;
  }
  return streak;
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
          <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#EDE8F0" strokeWidth={strokeWidth} />
          <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={strokeWidth}
            strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
            style={{ transition: "stroke-dashoffset 0.8s cubic-bezier(.4,0,.2,1)" }} />
        </svg>
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <div className="font-body" style={{ fontSize: size > 75 ? 17 : 14, fontWeight: 700, color: "#1E1B2E", lineHeight: 1 }}>{value}</div>
          <div className="font-body" style={{ fontSize: 8, color: "#8E8498", marginTop: 1 }}>{unit}</div>
        </div>
      </div>
      <div className="font-body" style={{ fontSize: 11, color: "#5C5470", fontWeight: 500 }}>{label}</div>
    </div>
  );
}

function MacroBar({ value, max, color, label }) {
  const pct = Math.min((value / max) * 100, 100);
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
        <span className="font-body" style={{ fontSize: 12, color: "#5C5470", fontWeight: 500 }}>{label}</span>
        <span className="font-body" style={{ fontSize: 12, color: "#1E1B2E", fontWeight: 600 }}>{value}g / {max}g</span>
      </div>
      <div style={{ height: 10, borderRadius: 5, background: "#EDE8F0", overflow: "hidden" }}>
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
          stroke={checked ? color : "#DDD6E1"} strokeWidth="1.8"
          style={{ transition: "all 0.3s ease" }} />
        {checked && (
          <path d="M8 14.5L12 18.5L20 10" stroke="white" strokeWidth="2.2"
            strokeLinecap="round" strokeLinejoin="round" fill="none" />
        )}
      </svg>
    </button>
  );
}

function CookingTimer({ minutes, color }) {
  const [totalSec, setTotalSec] = useState(minutes * 60);
  const [running, setRunning] = useState(false);
  const [initial] = useState(minutes * 60);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (running && totalSec > 0) {
      intervalRef.current = setInterval(() => setTotalSec(s => s - 1), 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    if (totalSec === 0 && running) {
      setRunning(false);
      try { navigator.vibrate?.(500); } catch {}
    }
    return () => clearInterval(intervalRef.current);
  }, [running, totalSec]);

  const mm = String(Math.floor(totalSec / 60)).padStart(2, "0");
  const ss = String(totalSec % 60).padStart(2, "0");
  const pct = totalSec / initial;

  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 12, padding: "12px 16px",
      background: `${color}08`, borderRadius: 14, border: `1px solid ${color}20`
    }}>
      <div style={{ position: "relative", width: 44, height: 44, flexShrink: 0 }}>
        <svg width="44" height="44" style={{ transform: "rotate(-90deg)" }}>
          <circle cx="22" cy="22" r="19" fill="none" stroke={`${color}20`} strokeWidth="3" />
          <circle cx="22" cy="22" r="19" fill="none" stroke={totalSec === 0 ? "#6AAF82" : color} strokeWidth="3"
            strokeDasharray={119.38} strokeDashoffset={119.38 * (1 - pct)} strokeLinecap="round"
            style={{ transition: "stroke-dashoffset 0.5s ease" }} />
        </svg>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ fontSize: 9, fontWeight: 700, color: totalSec === 0 ? "#6AAF82" : color }}>
            {totalSec === 0 ? "✓" : `${mm}:${ss}`}
          </span>
        </div>
      </div>
      <div style={{ flex: 1 }}>
        <div className="font-body" style={{ fontSize: 13, fontWeight: 700, color: "#1E1B2E" }}>
          {totalSec === 0 ? "C'est prêt !" : "Timer cuisine"}
        </div>
        <div className="font-body" style={{ fontSize: 11, color: "#8E8498" }}>
          {totalSec === 0 ? "Bon appétit" : `${mm}:${ss} restantes`}
        </div>
      </div>
      <div style={{ display: "flex", gap: 6 }}>
        <button onClick={() => setRunning(!running)} style={{
          width: 36, height: 36, borderRadius: 10, border: "none",
          background: running ? "#E8954A" : color, cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center",
          color: "white", fontSize: 14, boxShadow: `0 2px 8px ${color}30`
        }}>
          {running ? "⏸" : "▶"}
        </button>
        <button onClick={() => { setRunning(false); setTotalSec(initial); }} style={{
          width: 36, height: 36, borderRadius: 10, border: "1px solid #EDE8F0",
          background: "#FFFFFF", cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center",
          color: "#8E8498", fontSize: 13
        }}>↻</button>
      </div>
    </div>
  );
}

function parseMinutes(temps) {
  const m = temps.match(/(\d+)\s*min/);
  return m ? parseInt(m[1]) : 20;
}

function RecipeModal({ meal, dayColor, onClose }) {
  return (
    <div className="recipe-overlay" onClick={onClose} style={{
      position: "fixed", inset: 0, zIndex: 1000, display: "flex", alignItems: "flex-end", justifyContent: "center",
      background: "rgba(0,0,0,0.45)", backdropFilter: "blur(4px)"
    }}>
      <div className="recipe-modal" onClick={e => e.stopPropagation()} style={{
        width: "100%", maxWidth: 500, maxHeight: "88dvh",
        background: "#fff", borderRadius: "24px 24px 0 0",
        overflow: "hidden", display: "flex", flexDirection: "column"
      }}>
        {/* Header */}
        <div style={{
          background: `linear-gradient(135deg, ${dayColor}, ${dayColor}cc)`,
          padding: "20px 20px 16px", position: "relative", flexShrink: 0
        }}>
          <button onClick={onClose} style={{
            position: "absolute", top: 12, right: 14, background: "rgba(255,255,255,0.2)",
            border: "none", borderRadius: 10, width: 32, height: 32, cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "white", fontSize: 18, fontWeight: 700
          }}>×</button>
          <div className="font-body" style={{ fontSize: 10, fontWeight: 700, color: "rgba(255,255,255,0.7)",
            textTransform: "uppercase", letterSpacing: 1.2, marginBottom: 4 }}>Recette</div>
          <h2 className="font-display" style={{ color: "white", fontSize: 20, margin: 0, fontWeight: 700, lineHeight: 1.3, paddingRight: 30 }}>
            {meal.nom}
          </h2>
          <div style={{ display: "flex", gap: 12, marginTop: 10 }}>
            <span className="font-body" style={{ fontSize: 12, color: "rgba(255,255,255,0.85)", fontWeight: 600 }}>
              ⏱ {meal.temps}
            </span>
            <span className="font-body" style={{ fontSize: 12, color: "rgba(255,255,255,0.85)", fontWeight: 600 }}>
              🔥 {meal.kcal} kcal
            </span>
          </div>
        </div>

        {/* Content */}
        <div style={{ overflowY: "auto", padding: "18px 20px 28px", flex: 1 }}>
          {/* Timer */}
          <div style={{ marginBottom: 18 }}>
            <CookingTimer minutes={parseMinutes(meal.temps)} color={dayColor} />
          </div>

          {/* Ingredients */}
          <h3 className="font-display" style={{ fontSize: 15, color: "#1E1B2E", margin: "0 0 10px", fontWeight: 600 }}>
            Ingrédients
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 22 }}>
            {meal.ingredients.map((ing, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 6, height: 6, borderRadius: 3, background: dayColor, flexShrink: 0 }} />
                <span className="font-body" style={{ fontSize: 13, color: "#5C5470" }}>{ing}</span>
              </div>
            ))}
          </div>

          {/* Steps */}
          <h3 className="font-display" style={{ fontSize: 15, color: "#1E1B2E", margin: "0 0 12px", fontWeight: 600 }}>
            Préparation
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {meal.recette.map((step, i) => (
              <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                <div style={{
                  width: 26, height: 26, borderRadius: 13, flexShrink: 0,
                  background: `${dayColor}15`, color: dayColor,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 12, fontWeight: 700
                }}>{i + 1}</div>
                <p className="font-body" style={{ fontSize: 13, color: "#5C5470", margin: 0, lineHeight: 1.6, flex: 1 }}>
                  {step}
                </p>
              </div>
            ))}
          </div>

          {/* Prep tip */}
          <div style={{
            marginTop: 20, padding: "12px 14px", borderRadius: 14,
            background: `${dayColor}0a`, border: `1px solid ${dayColor}20`
          }}>
            <p className="font-body" style={{ fontSize: 12, color: "#8E8498", margin: 0, fontStyle: "italic" }}>
              💡 {meal.prep}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Confetti({ active }) {
  const [particles, setParticles] = useState([]);
  const prevActive = useRef(false);

  useEffect(() => {
    if (active && !prevActive.current) {
      const colors = ["#B5436A", "#8B6FA0", "#6AAF82", "#5B9BD5", "#E8954A", "#D4749E", "#C49545"];
      const newParticles = Array.from({ length: 32 }).map((_, i) => ({
        id: i,
        x: 50 + (Math.random() - 0.5) * 20,
        color: colors[Math.floor(Math.random() * colors.length)],
        angle: (Math.random() - 0.5) * 120,
        speed: 60 + Math.random() * 80,
        rotation: Math.random() * 360,
        size: 5 + Math.random() * 6,
        delay: Math.random() * 0.15,
      }));
      setParticles(newParticles);
      setTimeout(() => setParticles([]), 1400);
    }
    prevActive.current = active;
  }, [active]);

  if (particles.length === 0) return null;
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 2000, overflow: "hidden" }}>
      {particles.map(p => (
        <div key={p.id} style={{
          position: "absolute", left: `${p.x}%`, top: "45%",
          width: p.size, height: p.size * (Math.random() > 0.5 ? 1 : 1.6),
          background: p.color, borderRadius: Math.random() > 0.5 ? "50%" : 2,
          opacity: 0, transform: `rotate(${p.rotation}deg)`,
          animation: `confettiBurst 1.2s ${p.delay}s cubic-bezier(.2,0,.3,1) forwards`,
          "--tx": `${p.angle}px`, "--speed": `${p.speed}px`,
        }} />
      ))}
    </div>
  );
}

function WaterTracker({ count, onIncrement, onDecrement }) {
  const goal = 8;
  return (
    <div className="fade-slide-in" style={{
      background: "#FFFFFF", borderRadius: 16, padding: "14px 18px", marginBottom: 14,
      border: "1px solid #EDE8F0",
      boxShadow: "0 1px 3px rgba(30,27,46,0.04), 0 4px 12px rgba(30,27,46,0.03)",
      display: "flex", alignItems: "center", gap: 14
    }}>
      <div style={{ fontSize: 24 }}>💧</div>
      <div style={{ flex: 1 }}>
        <div className="font-body" style={{ fontSize: 13, fontWeight: 700, color: "#1E1B2E", marginBottom: 4 }}>
          Hydratation
        </div>
        <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
          {Array.from({ length: goal }).map((_, i) => (
            <div key={i} style={{
              width: 10, height: 22, borderRadius: 5,
              background: i < count ? "#5B9BD5" : "#EDE8F0",
              transition: "background 0.3s ease, transform 0.2s ease",
              transform: i < count ? "scaleY(1)" : "scaleY(0.85)",
            }} />
          ))}
          <span className="font-body" style={{
            fontSize: 12, fontWeight: 600, color: count >= goal ? "#6AAF82" : "#8E8498", marginLeft: 6
          }}>
            {count}/{goal}
          </span>
        </div>
      </div>
      <div style={{ display: "flex", gap: 6 }}>
        <button onClick={onDecrement} style={{
          width: 32, height: 32, borderRadius: 10, border: "1px solid #EDE8F0",
          background: "#FFFFFF", cursor: "pointer", fontSize: 16, color: "#8E8498",
          display: "flex", alignItems: "center", justifyContent: "center"
        }}>−</button>
        <button onClick={onIncrement} style={{
          width: 32, height: 32, borderRadius: 10, border: "none",
          background: "#5B9BD5", cursor: "pointer", fontSize: 16, color: "white",
          display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: "0 2px 8px rgba(91,155,213,0.3)"
        }}>+</button>
      </div>
    </div>
  );
}

function WeightTracker({ log, onAdd, theme }) {
  const [input, setInput] = useState("");
  const last10 = log.slice(-10);
  const latest = last10[last10.length - 1];
  const prev = last10[last10.length - 2];
  const diff = latest && prev ? (latest.kg - prev.kg).toFixed(1) : null;

  const addWeight = () => {
    const val = parseFloat(input.replace(",", "."));
    if (!val || val < 20 || val > 300) return;
    onAdd({ date: new Date().toISOString().slice(0, 10), kg: val });
    setInput("");
  };

  // Mini sparkline
  const sparkH = 40;
  const sparkW = 160;
  let sparkPath = "";
  if (last10.length >= 2) {
    const min = Math.min(...last10.map(d => d.kg)) - 0.5;
    const max = Math.max(...last10.map(d => d.kg)) + 0.5;
    const range = max - min || 1;
    sparkPath = last10.map((d, i) => {
      const x = (i / (last10.length - 1)) * sparkW;
      const y = sparkH - ((d.kg - min) / range) * sparkH;
      return `${i === 0 ? "M" : "L"}${x},${y}`;
    }).join(" ");
  }

  return (
    <div className="fade-slide-in" style={{
      background: theme.card, borderRadius: 16, padding: "20px 18px", marginBottom: 14,
      boxShadow: theme.card === "#FFFFFF" ? "0 1px 3px rgba(30,27,46,0.04), 0 4px 12px rgba(30,27,46,0.03)" : "none",
      border: `1px solid ${theme.border}`
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
        <div>
          <h3 className="font-display" style={{ fontSize: 17, color: theme.text, margin: "0 0 2px", fontWeight: 600 }}>
            Poids
          </h3>
          {latest && (
            <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
              <span className="font-body" style={{ fontSize: 22, fontWeight: 700, color: theme.text }}>
                {latest.kg}
              </span>
              <span className="font-body" style={{ fontSize: 12, color: theme.muted }}>kg</span>
              {diff && (
                <span className="font-body" style={{
                  fontSize: 11, fontWeight: 600,
                  color: parseFloat(diff) <= 0 ? "#6AAF82" : "#E8954A",
                  background: parseFloat(diff) <= 0 ? "rgba(106,175,130,0.1)" : "rgba(232,149,74,0.1)",
                  padding: "2px 6px", borderRadius: 6
                }}>
                  {parseFloat(diff) > 0 ? "+" : ""}{diff}
                </span>
              )}
            </div>
          )}
        </div>
        {sparkPath && (
          <svg width={sparkW} height={sparkH} style={{ flexShrink: 0 }}>
            <path d={sparkPath} fill="none" stroke={theme.primary} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            {last10.map((d, i) => (
              <circle key={i} cx={(i / (last10.length - 1)) * sparkW}
                cy={sparkH - ((d.kg - (Math.min(...last10.map(p => p.kg)) - 0.5)) / ((Math.max(...last10.map(p => p.kg)) + 0.5) - (Math.min(...last10.map(p => p.kg)) - 0.5) || 1)) * sparkH}
                r={i === last10.length - 1 ? 4 : 2}
                fill={i === last10.length - 1 ? theme.primary : `${theme.primary}60`} />
            ))}
          </svg>
        )}
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <input
          type="number" step="0.1" inputMode="decimal"
          value={input} onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && addWeight()}
          placeholder="Ex: 65.5"
          className="font-body"
          style={{
            flex: 1, padding: "10px 14px", borderRadius: 12,
            border: `1.5px solid ${theme.border}`, background: theme.elevated,
            fontSize: 14, color: theme.text, outline: "none",
          }}
        />
        <button onClick={addWeight} className="font-body" style={{
          padding: "10px 18px", borderRadius: 12, border: "none",
          background: theme.primary, color: "white", fontSize: 13, fontWeight: 700,
          cursor: "pointer", boxShadow: `0 2px 8px ${theme.primary}30`
        }}>+</button>
      </div>
    </div>
  );
}

function WeekHistoryChart({ history, currentPct, currentWeek, theme }) {
  const data = [...history, { week: currentWeek, pct: currentPct }].slice(-8);
  if (data.length < 2) return null;
  const maxH = 80;
  return (
    <div className="fade-slide-in" style={{
      background: theme.card, borderRadius: 16, padding: "20px 18px", marginBottom: 14,
      boxShadow: theme.card === "#FFFFFF" ? "0 1px 3px rgba(30,27,46,0.04), 0 4px 12px rgba(30,27,46,0.03)" : "none",
      border: `1px solid ${theme.border}`
    }}>
      <h3 className="font-display" style={{ fontSize: 17, color: theme.text, margin: "0 0 14px", fontWeight: 600 }}>
        Historique
      </h3>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: maxH + 24 }}>
        {data.map((d, i) => {
          const isCurrent = i === data.length - 1;
          const h = Math.max((d.pct / 100) * maxH, 4);
          return (
            <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
              <span className="font-body" style={{ fontSize: 10, fontWeight: 600, color: isCurrent ? theme.primary : theme.muted }}>
                {d.pct}%
              </span>
              <div style={{
                width: "100%", height: h, borderRadius: 6,
                background: isCurrent
                  ? `linear-gradient(180deg, ${theme.primary}, #8B6FA0)`
                  : `${theme.primary}25`,
                transition: "height 0.5s ease"
              }} />
              <span className="font-body" style={{ fontSize: 9, color: theme.muted }}>
                {isCurrent ? "Actuel" : `S${d.week.split("W")[1]}`}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function SwapModal({ sourceDay, sourceKey, onSwap, onClose, currentSwaps }) {
  return (
    <div className="recipe-overlay" onClick={onClose} style={{
      position: "fixed", inset: 0, zIndex: 1000, display: "flex", alignItems: "flex-end", justifyContent: "center",
      background: "rgba(0,0,0,0.45)", backdropFilter: "blur(4px)"
    }}>
      <div className="recipe-modal" onClick={e => e.stopPropagation()} style={{
        width: "100%", maxWidth: 500, maxHeight: "70dvh",
        background: "#fff", borderRadius: "24px 24px 0 0",
        overflow: "hidden", display: "flex", flexDirection: "column"
      }}>
        <div style={{ padding: "20px 20px 12px", borderBottom: "1px solid #EDE8F0" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div className="font-body" style={{ fontSize: 10, fontWeight: 700, color: "#8E8498",
                textTransform: "uppercase", letterSpacing: 1.2, marginBottom: 2 }}>Échanger avec</div>
              <h3 className="font-display" style={{ fontSize: 18, color: "#1E1B2E", margin: 0, fontWeight: 700 }}>
                Choisir un repas
              </h3>
            </div>
            <button onClick={onClose} style={{
              background: "#EDE8F0", border: "none", borderRadius: 10, width: 32, height: 32,
              cursor: "pointer", fontSize: 16, color: "#8E8498",
              display: "flex", alignItems: "center", justifyContent: "center"
            }}>×</button>
          </div>
        </div>
        <div style={{ overflowY: "auto", padding: "12px 16px 28px" }}>
          {DAYS.map(day => {
            const d = MEALS[day];
            return (
              <div key={day} style={{ marginBottom: 12 }}>
                <div className="font-body" style={{
                  fontSize: 11, fontWeight: 700, color: d.color,
                  textTransform: "uppercase", letterSpacing: 1, marginBottom: 6, paddingLeft: 4
                }}>{day}</div>
                {["repas1", "repas2"].map(key => {
                  const isSelf = day === sourceDay && key === sourceKey;
                  const meal = d[key];
                  return (
                    <button key={key} disabled={isSelf} onClick={() => onSwap(day, key)}
                      style={{
                        width: "100%", display: "flex", alignItems: "center", gap: 12,
                        padding: "10px 12px", border: `1px solid ${isSelf ? "#EDE8F0" : d.color + "30"}`,
                        borderRadius: 12, cursor: isSelf ? "default" : "pointer",
                        background: isSelf ? "#F5F0F5" : "transparent",
                        opacity: isSelf ? 0.5 : 1, marginBottom: 6, textAlign: "left",
                        transition: "all 0.15s ease"
                      }}>
                      <div style={{
                        width: 36, height: 36, borderRadius: 10, background: `${d.color}12`,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 11, fontWeight: 700, color: d.color, flexShrink: 0
                      }}>{key === "repas1" ? "R1" : "R2"}</div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div className="font-body" style={{ fontSize: 13, fontWeight: 600, color: "#1E1B2E",
                          overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                          {meal.nom}
                        </div>
                        <div className="font-body" style={{ fontSize: 11, color: "#8E8498" }}>
                          {meal.kcal} kcal
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function DayNotes({ value, onChange, dayColor }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="fade-slide-in" style={{
      background: "#FFFFFF", borderRadius: 16, marginBottom: 14,
      border: "1px solid #EDE8F0",
      boxShadow: "0 1px 3px rgba(30,27,46,0.04), 0 4px 12px rgba(30,27,46,0.03)",
      overflow: "hidden"
    }}>
      <button onClick={() => setOpen(!open)} style={{
        width: "100%", display: "flex", alignItems: "center", gap: 12,
        padding: "14px 18px", border: "none", background: "transparent",
        cursor: "pointer", textAlign: "left"
      }}>
        <span style={{ fontSize: 18 }}>📝</span>
        <span className="font-body" style={{ flex: 1, fontSize: 13, fontWeight: 700, color: "#1E1B2E" }}>
          Notes du jour
        </span>
        {value && <div style={{ width: 8, height: 8, borderRadius: 4, background: dayColor }} />}
        <svg width="16" height="16" viewBox="0 0 16 16" style={{
          transform: open ? "rotate(180deg)" : "rotate(0deg)",
          transition: "transform 0.2s ease"
        }}>
          <path d="M4 6l4 4 4-4" stroke="#8E8498" strokeWidth="2" strokeLinecap="round" fill="none" />
        </svg>
      </button>
      {open && (
        <div style={{ padding: "0 18px 16px" }}>
          <textarea
            value={value || ""}
            onChange={e => onChange(e.target.value)}
            placeholder="Comment s'est passée ta journée ? Ajustements, humeur, remarques..."
            className="font-body"
            style={{
              width: "100%", minHeight: 80, padding: 12, borderRadius: 12,
              border: `1.5px solid ${value ? dayColor + "40" : "#EDE8F0"}`,
              background: value ? `${dayColor}05` : "#FAFAFA",
              fontSize: 13, color: "#1E1B2E", resize: "vertical",
              outline: "none", lineHeight: 1.5,
              transition: "border-color 0.2s ease",
            }}
            onFocus={e => e.target.style.borderColor = dayColor + "60"}
            onBlur={e => e.target.style.borderColor = value ? dayColor + "40" : "#EDE8F0"}
          />
        </div>
      )}
    </div>
  );
}

function MealCard({ meal, label, dayColor, isChecked, onToggle, onShowRecipe, onSwap, onEdit, isSwapped, isCustom, index }) {
  return (
    <div className="meal-card fade-slide-in"
      style={{
        background: "#FFFFFF", borderRadius: 16, padding: "18px 18px 16px",
        marginBottom: 14,
        border: `1.5px solid ${isChecked ? dayColor : "#EDE8F0"}`,
        boxShadow: isChecked ? `0 4px 16px ${dayColor}18` : "0 1px 3px rgba(30,27,46,0.04), 0 4px 12px rgba(30,27,46,0.03)",
        position: "relative", overflow: "hidden",
        animationDelay: `${index * 0.08}s`
      }}>
      {isChecked && (
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3,
          background: `linear-gradient(90deg, ${dayColor}, ${dayColor}99)` }} />
      )}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="font-body" style={{ fontSize: 10, fontWeight: 700, color: dayColor,
            textTransform: "uppercase", letterSpacing: 1.2, marginBottom: 4 }}>
            {label}
          </div>
          <div className="font-display" style={{ fontSize: 17, fontWeight: 600, color: "#1E1B2E", marginBottom: 5, lineHeight: 1.3 }}>
            {meal.nom}
          </div>
          <p className="font-body" style={{ fontSize: 12, color: "#8E8498", lineHeight: 1.55, margin: "0 0 10px" }}>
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
              fontSize: 11, fontWeight: 700, color: "#1E1B2E",
              background: "#F0EBF0", padding: "3px 9px", borderRadius: 8
            }}>{meal.kcal} kcal</span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
            <div className="font-body" style={{ fontSize: 11, color: "#8E8498", fontStyle: "italic", flex: 1 }}>
              💡 {meal.prep}
            </div>
          </div>
          {meal.alt && (
            <div className="font-body" style={{
              fontSize: 11, color: "#8B6FA0", marginTop: 6, padding: "6px 10px",
              background: "rgba(139,111,160,0.06)", borderRadius: 8, lineHeight: 1.5
            }}>
              🔀 {meal.alt}
            </div>
          )}
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 8, flexWrap: "wrap" }}>
            <button onClick={onSwap} className="font-body" style={{
              background: `${dayColor}12`, border: `1px solid ${dayColor}30`,
              borderRadius: 10, padding: "5px 10px", cursor: "pointer",
              fontSize: 11, fontWeight: 600, color: dayColor,
              transition: "all 0.2s ease", flexShrink: 0
            }}>
              🔄{isSwapped ? " *" : ""}
            </button>
            <button onClick={onEdit} className="font-body" style={{
              background: `${dayColor}12`, border: `1px solid ${dayColor}30`,
              borderRadius: 10, padding: "5px 10px", cursor: "pointer",
              fontSize: 11, fontWeight: 600, color: dayColor,
              transition: "all 0.2s ease", flexShrink: 0
            }}>
              ✏️ Modifier
            </button>
            <button onClick={onShowRecipe} className="font-body" style={{
              background: `${dayColor}12`, border: `1px solid ${dayColor}30`,
              borderRadius: 10, padding: "5px 12px", cursor: "pointer",
              fontSize: 11, fontWeight: 600, color: dayColor,
              transition: "all 0.2s ease", flexShrink: 0
            }}>
              📖 Recette
            </button>
            {isCustom && (
              <span className="font-body" style={{
                fontSize: 10, fontWeight: 700, color: "#8B6FA0",
                background: "rgba(139,111,160,0.1)", padding: "3px 8px", borderRadius: 6
              }}>Modifié</span>
            )}
          </div>
        </div>
        <CheckButton checked={isChecked} onToggle={onToggle} color={dayColor} />
      </div>
    </div>
  );
}

// ═══════════════════════════════════════
// MEAL EDIT MODAL
// ═══════════════════════════════════════
function MealEditModal({ meal, day, mealKey, onSave, onReset, onClose, isCustom }) {
  const [form, setForm] = useState(() => ({
    nom: meal.nom || "", desc: meal.desc || "",
    kcal: meal.kcal || 0, prot: meal.prot || 0, carbs: meal.carbs || 0,
    fat: meal.fat || 0, fiber: meal.fiber || 0,
    prep: meal.prep || "", temps: meal.temps || "", alt: meal.alt || "",
    ingredients: meal.ingredients ? [...meal.ingredients] : [""],
    recette: meal.recette ? [...meal.recette] : [""],
  }));

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const setNum = (k, v) => set(k, Math.max(0, parseInt(v) || 0));
  const setListItem = (list, idx, val) => setForm(f => {
    const arr = [...f[list]]; arr[idx] = val; return { ...f, [list]: arr };
  });
  const addListItem = (list) => setForm(f => ({ ...f, [list]: [...f[list], ""] }));
  const removeListItem = (list, idx) => setForm(f => {
    const arr = f[list].filter((_, i) => i !== idx);
    return { ...f, [list]: arr.length ? arr : [""] };
  });

  const inputStyle = {
    width: "100%", padding: "10px 12px", borderRadius: 10,
    border: "1px solid var(--border-default)", fontSize: 14, fontFamily: "'Quicksand', sans-serif",
    background: "var(--bg-elevated)", color: "var(--text-primary)", outline: "none", boxSizing: "border-box",
  };
  const numStyle = { ...inputStyle, width: "100%", textAlign: "center" };
  const labelStyle = { fontSize: 11, fontWeight: 700, color: "var(--text-secondary)", marginBottom: 4, display: "block" };

  return (
    <>
      <div className="recipe-overlay" onClick={onClose}
        style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", zIndex: 1100 }} />
      <div className="recipe-modal" style={{
        position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 1101,
        background: "var(--bg-card)", borderRadius: "20px 20px 0 0",
        maxHeight: "88vh", overflowY: "auto",
        paddingBottom: "env(safe-area-inset-bottom)",
      }}>
        <div style={{ padding: "20px 20px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <h2 className="font-display" style={{ fontSize: 20, margin: 0, color: "var(--text-primary)" }}>
              {day} — {mealKey === "repas1" ? "Repas 1" : "Repas 2"}
            </h2>
            <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 22, color: "var(--text-muted)", cursor: "pointer" }}>✕</button>
          </div>

          {/* Name & Description */}
          <label style={labelStyle}>Nom du repas</label>
          <input value={form.nom} onChange={e => set("nom", e.target.value)} style={{ ...inputStyle, marginBottom: 10 }} />
          <label style={labelStyle}>Description</label>
          <input value={form.desc} onChange={e => set("desc", e.target.value)} style={{ ...inputStyle, marginBottom: 14 }} />

          {/* Macros grid */}
          <label style={labelStyle}>Macros</label>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 14 }}>
            {[
              { k: "kcal", l: "Kcal", c: "#B5436A" },
              { k: "prot", l: "Prot (g)", c: MACRO_COLORS.prot },
              { k: "carbs", l: "Gluc (g)", c: MACRO_COLORS.carbs },
              { k: "fat", l: "Lip (g)", c: MACRO_COLORS.fat },
              { k: "fiber", l: "Fibres (g)", c: MACRO_COLORS.fiber },
            ].map(m => (
              <div key={m.k}>
                <div style={{ fontSize: 10, color: m.c, fontWeight: 600, marginBottom: 3, textAlign: "center" }}>{m.l}</div>
                <input type="number" value={form[m.k]} onChange={e => setNum(m.k, e.target.value)}
                  style={{ ...numStyle, borderColor: `${m.c}40` }} />
              </div>
            ))}
          </div>

          {/* Prep & Time */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 14 }}>
            <div>
              <label style={labelStyle}>Conseil prep</label>
              <input value={form.prep} onChange={e => set("prep", e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Temps</label>
              <input value={form.temps} onChange={e => set("temps", e.target.value)} style={inputStyle} />
            </div>
          </div>

          {/* Ingredients */}
          <label style={labelStyle}>Ingrédients</label>
          {form.ingredients.map((ing, i) => (
            <div key={i} style={{ display: "flex", gap: 6, marginBottom: 6 }}>
              <input value={ing} onChange={e => setListItem("ingredients", i, e.target.value)}
                placeholder={`Ingrédient ${i + 1}`} style={{ ...inputStyle, flex: 1 }} />
              <button onClick={() => removeListItem("ingredients", i)}
                style={{ background: "none", border: "1px solid var(--border-light)", borderRadius: 8, color: "var(--text-muted)", cursor: "pointer", padding: "0 10px", fontSize: 16 }}>−</button>
            </div>
          ))}
          <button onClick={() => addListItem("ingredients")} className="font-body"
            style={{ background: "none", border: "1px dashed var(--border-default)", borderRadius: 8, padding: "8px", width: "100%",
              color: "#8E8498", cursor: "pointer", fontSize: 12, marginBottom: 14 }}>
            + Ajouter un ingrédient
          </button>

          {/* Recipe steps */}
          <label style={labelStyle}>Étapes de la recette</label>
          {form.recette.map((step, i) => (
            <div key={i} style={{ display: "flex", gap: 6, marginBottom: 6 }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: "#B5436A", minWidth: 20, paddingTop: 11 }}>{i + 1}.</span>
              <input value={step} onChange={e => setListItem("recette", i, e.target.value)}
                placeholder={`Étape ${i + 1}`} style={{ ...inputStyle, flex: 1 }} />
              <button onClick={() => removeListItem("recette", i)}
                style={{ background: "none", border: "1px solid var(--border-light)", borderRadius: 8, color: "var(--text-muted)", cursor: "pointer", padding: "0 10px", fontSize: 16 }}>−</button>
            </div>
          ))}
          <button onClick={() => addListItem("recette")} className="font-body"
            style={{ background: "none", border: "1px dashed var(--border-default)", borderRadius: 8, padding: "8px", width: "100%",
              color: "#8E8498", cursor: "pointer", fontSize: 12, marginBottom: 14 }}>
            + Ajouter une étape
          </button>

          {/* Alternative */}
          <label style={labelStyle}>Alternative</label>
          <input value={form.alt} onChange={e => set("alt", e.target.value)} style={{ ...inputStyle, marginBottom: 20 }} />

          {/* Action buttons */}
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={() => {
              const cleaned = {
                ...form,
                ingredients: form.ingredients.filter(s => s.trim()),
                recette: form.recette.filter(s => s.trim()),
              };
              onSave(cleaned);
            }} className="font-body" style={{
              flex: 1, padding: "14px", borderRadius: 12, border: "none",
              background: "#B5436A", color: "white", fontSize: 15, fontWeight: 700, cursor: "pointer"
            }}>
              Sauvegarder
            </button>
            {isCustom && (
              <button onClick={onReset} className="font-body" style={{
                padding: "14px 18px", borderRadius: 12, border: "1px solid var(--border-default)",
                background: "var(--bg-card)", color: "var(--text-muted)", fontSize: 13, fontWeight: 600, cursor: "pointer"
              }}>
                Défaut
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

function ShoppingSection({ cat, color, bg, items, checkedItems, onToggle }) {
  const doneCount = items.filter(i => checkedItems[i]).length;
  return (
    <div className="fade-slide-in" style={{
      background: "#FFFFFF", borderRadius: 16, marginBottom: 14,
      overflow: "hidden",
      boxShadow: "0 1px 3px rgba(30,27,46,0.04), 0 4px 12px rgba(30,27,46,0.03)",
      border: "1px solid #EDE8F0"
    }}>
      <div style={{
        padding: "14px 18px", display: "flex", justifyContent: "space-between", alignItems: "center",
        borderBottom: `2px solid ${color}20`
      }}>
        <span className="font-body" style={{ color: "#1E1B2E", fontSize: 15, fontWeight: 700 }}>{cat}</span>
        <span className="font-body" style={{
          color: color, fontSize: 12, fontWeight: 600,
          background: `${color}10`, padding: "3px 10px", borderRadius: 10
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
              border: `2px solid ${checkedItems[item] ? color : "#DDD6E1"}`,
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
              fontSize: 13, color: checkedItems[item] ? "#B0A8B8" : "#1E1B2E",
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
      background: "rgba(181,67,106,0.05)",
      border: "1px solid rgba(181,67,106,0.12)", display: "flex", alignItems: "center", gap: 12
    }}>
      <span style={{ fontSize: 24 }}>📲</span>
      <div style={{ flex: 1 }}>
        <p className="font-body" style={{ margin: 0, fontSize: 12, fontWeight: 600, color: "#1E1B2E" }}>
          Installer l'app sur votre iPhone
        </p>
        <p className="font-body" style={{ margin: "2px 0 0", fontSize: 11, color: "#8E8498", lineHeight: 1.4 }}>
          Safari → <b>Partager</b> (↑) → <b>Ajouter à l'écran d'accueil</b>
        </p>
      </div>
      <button onClick={onDismiss} style={{
        background: "none", border: "none", cursor: "pointer", padding: 4, fontSize: 18, color: "#B0A8B8"
      }}>×</button>
    </div>
  );
}

// ═══════════════════════════════════════
// SHOPPING — auto-generated from meals
// ═══════════════════════════════════════
const SHOPPING_CATEGORIES = [
  { cat: "Protéines", color: MACRO_COLORS.prot, bg: "#EEF5FA",
    keywords: ["poulet","saumon","œuf","oeuf","thon","dinde","bœuf","boeuf","porc","crevette","tofu","jambon","lardons","fromage","yaourt","lait","crème","whey","edamame"] },
  { cat: "Féculents & Céréales", color: MACRO_COLORS.carbs, bg: "#FDF5EE",
    keywords: ["riz","pâtes","quinoa","pain","patate","pomme de terre","avoine","flocon","tortilla","semoule","boulgour","lentille","pois chiche","nori","sésame"] },
  { cat: "Fruits & Légumes", color: MACRO_COLORS.fiber, bg: "#EEF6F1",
    keywords: ["tomate","oignon","ail","courgette","poivron","épinard","brocoli","carotte","concombre","salade","avocat","citron","banane","pomme","baies","myrtille","framboise","champignon","aubergine","haricot vert","petits pois","chou","roquette","mangue","fruits rouge","céleri","persil","coriandre"] },
  { cat: "Épicerie & Autres", color: "#8B6FA0", bg: "#F5F0F8",
    keywords: ["huile","vinaigre","sauce","miel","moutarde","sel","poivre","épice","cumin","paprika","curry","basilic","origan","herbes","noix","amande","graine","chocolat","cacao","sucre","beurre de cacahuète","sirop","levure","bouillon","laurier","thym","muscade","piment","curcuma","gingembre"] },
];

function generateShopping(getMealFn) {
  const allIngredients = [];
  DAYS.forEach(day => {
    ["repas1", "repas2"].forEach(key => {
      const meal = getMealFn(day, key).meal;
      if (meal.ingredients) {
        meal.ingredients.forEach(ing => allIngredients.push(ing));
      }
    });
  });
  // Deduplicate by lowercase name
  const seen = new Set();
  const unique = [];
  allIngredients.forEach(ing => {
    const k = ing.toLowerCase().replace(/\s+/g, " ").trim();
    if (!seen.has(k)) { seen.add(k); unique.push(ing); }
  });
  // Categorize
  const buckets = SHOPPING_CATEGORIES.map(c => ({ ...c, items: [] }));
  unique.forEach(ing => {
    const low = ing.toLowerCase();
    let placed = false;
    for (let i = 0; i < SHOPPING_CATEGORIES.length; i++) {
      if (SHOPPING_CATEGORIES[i].keywords.some(kw => low.includes(kw))) {
        buckets[i].items.push(ing);
        placed = true;
        break;
      }
    }
    if (!placed) buckets[buckets.length - 1].items.push(ing); // fallback to Épicerie
  });
  return buckets.filter(b => b.items.length > 0);
}

// ═══════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════
export default function App() {
  const weekId = getWeekId();
  const [currentWeek, setCurrentWeek] = usePersistedState('mp-week', weekId);
  const [checked, setChecked] = usePersistedState('mp-checked', {});
  const [shopping, setShopping] = usePersistedState('mp-shopping', {});
  const [view, setView] = useState("plan");
  const viewOrder = { plan: 0, macros: 1, courses: 2 };
  const prevView = useRef("plan");
  const slideDir = viewOrder[view] >= viewOrder[prevView.current] ? "right" : "left";
  useEffect(() => { prevView.current = view; }, [view]);
  const [selectedDay, setSelectedDay] = useState(() => {
    const jsDay = new Date().getDay();
    return DAYS[jsDay === 0 ? 6 : jsDay - 1];
  });
  const [animKey, setAnimKey] = useState(0);
  const [openRecipe, setOpenRecipe] = useState(null);
  const [swapMode, setSwapMode] = useState(null); // { day, key } — selecting target
  const [mealSwaps, setMealSwaps] = usePersistedState('mp-swaps', {}); // { "Lundi-repas1": "Mercredi-repas2" }
  const [notes, setNotes] = usePersistedState('mp-notes', {});
  const [weekHistory, setWeekHistory] = usePersistedState('mp-history', []);
  const [weightLog, setWeightLog] = usePersistedState('mp-weight', []);
  const [darkMode, setDarkMode] = usePersistedState('mp-dark', false);
  const [customMeals, setCustomMeals] = usePersistedState('mp-custom-meals', {});
  const [macroTargets, setMacroTargets] = usePersistedState('mp-macro-targets', DEFAULT_TARGETS);
  const [editingMeal, setEditingMeal] = useState(null); // { day, key }
  const [showTargets, setShowTargets] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', darkMode ? '#141218' : '#FFFFFF');
  }, [darkMode]);

  const t = darkMode ? {
    bg: "#141218", card: "#1E1B24", text: "#EDE8F0", textSec: "#B0A8B8",
    muted: "#7A7286", border: "#2E2A38", borderDef: "#3A3548", elevated: "#2A2735",
    tabBg: "rgba(20,18,24,0.92)", headerBg: "#1E1B24", primary: "#D4749E",
    trackBg: "#2E2A38", pillBg: "#252230",
  } : {
    bg: "#FAFAFA", card: "#FFFFFF", text: "#1E1B2E", textSec: "#5C5470",
    muted: "#8E8498", border: "#EDE8F0", borderDef: "#DDD6E1", elevated: "#FAFAFA",
    tabBg: "rgba(255,255,255,0.92)", headerBg: "#FFFFFF", primary: "#B5436A",
    trackBg: "#EDE8F0", pillBg: "#F0EBF0",
  };
  const todayKey = new Date().toISOString().slice(0, 10);
  const [water, setWater] = usePersistedState('mp-water', { day: todayKey, count: 0 });
  const waterCount = water.day === todayKey ? water.count : 0;
  const [showInstall, setShowInstall] = usePersistedState('mp-install-dismissed', false);
  const [isStandalone] = useState(() =>
    window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone
  );

  // Auto-reset week — save history before clearing
  useEffect(() => {
    if (currentWeek !== weekId) {
      const prevTotal = DAYS.reduce((acc, d) =>
        acc + (checked[`${d}-repas1`] ? 1 : 0) + (checked[`${d}-repas2`] ? 1 : 0), 0);
      const prevPct = Math.round((prevTotal / 14) * 100);
      if (prevTotal > 0) {
        setWeekHistory(prev => [...prev.slice(-7), { week: currentWeek, pct: prevPct }]);
      }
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

  // Resolve meal: custom → swap → default
  const getMeal = (day, key) => {
    const customKey = `${day}_${key}`;
    if (customMeals[customKey]) return { meal: customMeals[customKey], color: MEALS[day].color, swapped: false, custom: true };
    const swapKey = `${day}-${key}`;
    if (mealSwaps[swapKey]) {
      const [sDay, sKey] = mealSwaps[swapKey].split("-");
      const swapCustomKey = `${sDay}_${sKey}`;
      if (customMeals[swapCustomKey]) return { meal: customMeals[swapCustomKey], color: MEALS[sDay].color, swapped: true, custom: true };
      return { meal: MEALS[sDay][sKey], color: MEALS[sDay].color, swapped: true, custom: false };
    }
    return { meal: MEALS[day][key], color: MEALS[day].color, swapped: false, custom: false };
  };

  const handleSwap = (targetDay, targetKey) => {
    const sourceKey = `${swapMode.day}-${swapMode.key}`;
    const targetSwapKey = `${targetDay}-${targetKey}`;
    setMealSwaps(prev => {
      const next = { ...prev };
      // If source had a previous swap, remove it
      delete next[sourceKey];
      // If target had a previous swap, remove it
      delete next[targetSwapKey];
      // Set bidirectional swap
      next[sourceKey] = targetSwapKey;
      next[targetSwapKey] = sourceKey;
      return next;
    });
    setSwapMode(null);
  };

  const dayData = MEALS[selectedDay];
  const dayR1 = getMeal(selectedDay, "repas1").meal;
  const dayR2 = getMeal(selectedDay, "repas2").meal;
  const dayKcal = dayR1.kcal + dayR2.kcal;
  const dayProt = dayR1.prot + dayR2.prot;
  const dayCarbs = dayR1.carbs + dayR2.carbs;
  const dayFat = dayR1.fat + dayR2.fat;
  const dayFiber = dayR1.fiber + dayR2.fiber;

  const avgMacro = (macro) => Math.round(DAYS.reduce((a, d) =>
    a + getMeal(d, "repas1").meal[macro] + getMeal(d, "repas2").meal[macro], 0) / 7);
  const avgKcal = avgMacro("kcal");
  const avgProt = avgMacro("prot");
  const avgCarbs = avgMacro("carbs");
  const avgFat = avgMacro("fat");
  const avgFiber = avgMacro("fiber");

  const dayComplete = !!(checked[`${selectedDay}-repas1`] && checked[`${selectedDay}-repas2`]);

  const shoppingList = useMemo(() => generateShopping(getMeal), [customMeals, mealSwaps]);

  const totalShoppingItems = shoppingList.reduce((a, s) => a + s.items.length, 0);
  const checkedShoppingItems = Object.values(shopping).filter(Boolean).length;
  const streak = getStreak(checked);

  return (
    <div style={{
      minHeight: "100dvh",
      background: t.bg,
      paddingBottom: 84,
      transition: "background 0.3s ease",
    }}>
      {/* ═══ HEADER ═══ */}
      <div style={{
        background: t.headerBg,
        padding: `${isStandalone ? '52px' : '16px'} 20px 16px`,
        borderBottom: `1px solid ${t.border}`,
        position: "sticky", top: 0, zIndex: 800,
        transition: "background 0.3s ease",
      }}>
        <div style={{ maxWidth: 480, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <h1 className="font-display" style={{ color: t.text, fontSize: 22, margin: 0, fontWeight: 700 }}>
                {getGreeting()} ☀
              </h1>
              <p className="font-body" style={{ color: t.muted, fontSize: 11, margin: "2px 0 0", fontWeight: 500 }}>
                Objectif : {macroTargets.kcal} kcal · 2 repas/jour
              </p>
            </div>
            <button onClick={() => setDarkMode(!darkMode)} style={{
              background: "none", border: "none", cursor: "pointer", padding: 4, fontSize: 20,
              marginRight: 4
            }}>
              {darkMode ? "☀️" : "🌙"}
            </button>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              {streak > 0 && (
                <div className="scale-in" style={{
                  display: "flex", alignItems: "center", gap: 4,
                  background: "rgba(106,175,130,0.1)", padding: "4px 10px", borderRadius: 10,
                  border: "1px solid rgba(106,175,130,0.2)"
                }}>
                  <span style={{ fontSize: 14 }}>🔥</span>
                  <span className="font-body" style={{ fontSize: 13, fontWeight: 700, color: "#6AAF82" }}>{streak}</span>
                </div>
              )}
              <div style={{ textAlign: "right" }}>
                <div className="font-body" style={{ color: t.primary, fontSize: 26, fontWeight: 700, lineHeight: 1 }}>{weekProgress}%</div>
                <div className="font-body" style={{ color: t.muted, fontSize: 10, fontWeight: 500, marginTop: 2 }}>cette semaine</div>
              </div>
            </div>
          </div>

          {/* Progress bar */}
          <div style={{ height: 6, borderRadius: 3, background: t.trackBg, overflow: "hidden", marginTop: 12 }}>
            <div style={{ height: "100%", width: `${weekProgress}%`, borderRadius: 3,
              background: `linear-gradient(90deg, ${t.primary}, #8B6FA0)`,
              transition: "width 0.8s cubic-bezier(.4,0,.2,1)" }} />
          </div>
          <div className="font-body" style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
            <span style={{ color: t.muted, fontSize: 10 }}>{totalChecked} / 14 repas</span>
            <span style={{ color: t.muted, fontSize: 10 }}>{checkedShoppingItems} / {totalShoppingItems} courses</span>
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

        <div style={{ height: 14 }} />

        {/* ═══ PLAN VIEW ═══ */}
        {view === "plan" && (
          <div key={`plan-${animKey}`} className={`view-slide-${slideDir}`}>
            {/* Day pills */}
            <div style={{ display: "flex", gap: 6, marginBottom: 16, padding: "2px 0" }}>
              {DAYS.map(day => {
                const dc = MEALS[day].color;
                const isActive = selectedDay === day;
                const dayDone = (checked[`${day}-repas1`] ? 1 : 0) + (checked[`${day}-repas2`] ? 1 : 0);
                return (
                  <button key={day} className="day-pill font-body" onClick={() => switchDay(day)}
                    style={{
                      flex: 1, padding: "10px 2px", border: isActive ? "none" : `1px solid ${t.border}`,
                      borderRadius: 12, cursor: "pointer",
                      background: isActive ? dc : t.card,
                      color: isActive ? "white" : t.textSec,
                      fontSize: 12, fontWeight: isActive ? 700 : 600, position: "relative",
                      boxShadow: isActive ? `0 4px 12px ${dc}30` : "0 1px 4px rgba(30,27,46,0.05)"
                    }}>
                    {day.slice(0, 3)}
                    {dayDone > 0 && (
                      <div style={{
                        position: "absolute", top: -4, right: -2, width: 17, height: 17, borderRadius: 9,
                        background: dayDone === 2 ? MACRO_COLORS.fiber : MACRO_COLORS.carbs,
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
              borderRadius: 16, padding: "18px 20px", marginBottom: 14, color: "white",
              boxShadow: `0 4px 16px ${dayData.color}18`
            }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3 }}>
                  <span className="font-display" style={{ fontSize: 22, fontWeight: 700 }}>{selectedDay}</span>
                  <span style={{ fontSize: 18 }}>{dayData.emoji}</span>
                </div>
                <div className="font-body" style={{ fontSize: 12, opacity: 0.85, marginBottom: 14 }}>
                  {dayKcal} kcal · {(checked[`${selectedDay}-repas1`] ? 1 : 0) + (checked[`${selectedDay}-repas2`] ? 1 : 0)}/2 repas complétés
                </div>
                <div style={{ display: "flex", gap: 12 }}>
                  {[
                    { label: "Prot", val: dayProt, col: MACRO_COLORS.prot },
                    { label: "Gluc", val: dayCarbs, col: MACRO_COLORS.carbs },
                    { label: "Lip", val: dayFat, col: MACRO_COLORS.fat },
                    { label: "Fibres", val: dayFiber, col: MACRO_COLORS.fiber },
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

            {/* Water tracker */}
            <WaterTracker
              count={waterCount}
              onIncrement={() => setWater({ day: todayKey, count: Math.min(waterCount + 1, 8) })}
              onDecrement={() => setWater({ day: todayKey, count: Math.max(waterCount - 1, 0) })}
            />

            {/* Meal cards */}
            {["repas1", "repas2"].map((key, i) => {
              const resolved = getMeal(selectedDay, key);
              return (
                <MealCard
                  key={`${selectedDay}-${key}`}
                  meal={resolved.meal}
                  label={`Repas ${i + 1}`}
                  dayColor={dayData.color}
                  isChecked={!!checked[`${selectedDay}-${key}`]}
                  onToggle={() => toggleMeal(selectedDay, key)}
                  onShowRecipe={() => setOpenRecipe({ meal: resolved.meal, color: dayData.color })}
                  onSwap={() => setSwapMode({ day: selectedDay, key })}
                  onEdit={() => setEditingMeal({ day: selectedDay, key })}
                  isSwapped={resolved.swapped}
                  isCustom={resolved.custom}
                  index={i}
                />
              );
            })}

            {/* Day notes */}
            <DayNotes
              value={notes[selectedDay]}
              onChange={val => setNotes(prev => ({ ...prev, [selectedDay]: val }))}
              dayColor={dayData.color}
            />
          </div>
        )}

        {/* ═══ MACROS VIEW ═══ */}
        {view === "macros" && (
          <div key="macros" className={`view-slide-${slideDir}`}>
            {/* Average circles */}
            <div style={{
              background: t.card, borderRadius: 16, padding: "20px 18px", marginBottom: 14,
              boxShadow: darkMode ? "none" : "0 1px 3px rgba(30,27,46,0.04), 0 4px 12px rgba(30,27,46,0.03)",
              border: `1px solid ${t.border}`
            }}>
              <h3 className="font-display" style={{ fontSize: 17, color: t.text, margin: "0 0 3px", fontWeight: 600 }}>
                Moyenne Journalière
              </h3>
              <p className="font-body" style={{ fontSize: 12, color: "#8E8498", margin: "0 0 16px" }}>
                Objectif : {macroTargets.kcal} kcal
              </p>
              <div style={{ display: "flex", justifyContent: "space-around", alignItems: "flex-start" }}>
                <CircleProgress value={avgKcal} max={macroTargets.kcal} size={88} strokeWidth={7} color="#B5436A" label="Kcal" unit="kcal" />
                <CircleProgress value={avgProt} max={macroTargets.prot} size={70} strokeWidth={6} color={MACRO_COLORS.prot} label="Prot" />
                <CircleProgress value={avgCarbs} max={macroTargets.carbs} size={70} strokeWidth={6} color={MACRO_COLORS.carbs} label="Gluc" />
                <CircleProgress value={avgFat} max={macroTargets.fat} size={70} strokeWidth={6} color={MACRO_COLORS.fat} label="Lip" />
              </div>
            </div>

            {/* Weekly detail */}
            <div style={{
              background: t.card, borderRadius: 16, padding: "20px 18px", marginBottom: 14,
              boxShadow: darkMode ? "none" : "0 1px 3px rgba(30,27,46,0.04), 0 4px 12px rgba(30,27,46,0.03)",
              border: `1px solid ${t.border}`
            }}>
              <h3 className="font-display" style={{ fontSize: 17, color: t.text, margin: "0 0 12px", fontWeight: 600 }}>
                Détail par Jour
              </h3>
              {DAYS.map((day, i) => {
                const d = MEALS[day];
                const r1 = getMeal(day, "repas1").meal;
                const r2 = getMeal(day, "repas2").meal;
                const tk = r1.kcal + r2.kcal;
                const tp = r1.prot + r2.prot;
                const tg = r1.carbs + r2.carbs;
                const tl = r1.fat + r2.fat;
                const tf = r1.fiber + r2.fiber;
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
                            background: dayDone > j ? d.color : "#DDD6E1",
                            transition: "background 0.3s"
                          }} />
                        ))}
                      </div>
                    </div>
                    <div style={{ flex: 1 }}>
                      <div className="font-body" style={{ fontSize: 13, fontWeight: 700, color: "#1E1B2E", marginBottom: 5 }}>
                        {tk} kcal {dayDone === 2 && <span style={{ color: "#6AAF82", fontSize: 12 }}>✓</span>}
                      </div>
                      <div style={{ display: "flex", gap: 3, marginBottom: 3 }}>
                        {[
                          { val: tp, max: macroTargets.prot, col: MACRO_COLORS.prot },
                          { val: tg, max: macroTargets.carbs, col: MACRO_COLORS.carbs },
                          { val: tl, max: macroTargets.fat, col: MACRO_COLORS.fat },
                          { val: tf, max: macroTargets.fiber, col: MACRO_COLORS.fiber },
                        ].map((m, j) => (
                          <div key={j} style={{ flex: 1, height: 5, borderRadius: 3, background: "#EDE8F0", overflow: "hidden" }}>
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
              background: t.card, borderRadius: 16, padding: "20px 18px", marginBottom: 14,
              boxShadow: darkMode ? "none" : "0 1px 3px rgba(30,27,46,0.04), 0 4px 12px rgba(30,27,46,0.03)",
              border: `1px solid ${t.border}`
            }}>
              <h3 className="font-display" style={{ fontSize: 17, color: t.text, margin: "0 0 14px", fontWeight: 600 }}>
                Objectifs Macros
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <MacroBar value={avgProt} max={macroTargets.prot} color={MACRO_COLORS.prot} label={`Protéines (cible : ${macroTargets.prot}g)`} />
                <MacroBar value={avgCarbs} max={macroTargets.carbs} color={MACRO_COLORS.carbs} label={`Glucides (cible : ${macroTargets.carbs}g)`} />
                <MacroBar value={avgFat} max={macroTargets.fat} color={MACRO_COLORS.fat} label={`Lipides (cible : ${macroTargets.fat}g)`} />
                <MacroBar value={avgFiber} max={macroTargets.fiber} color={MACRO_COLORS.fiber} label={`Fibres (cible : ${macroTargets.fiber}g+)`} />
              </div>
            </div>

            {/* Macro targets editor */}
            <div style={{
              background: t.card, borderRadius: 16, padding: "16px 18px", marginBottom: 14,
              boxShadow: darkMode ? "none" : "0 1px 3px rgba(30,27,46,0.04)",
              border: `1px solid ${t.border}`
            }}>
              <button onClick={() => setShowTargets(!showTargets)} className="font-body" style={{
                background: "none", border: "none", cursor: "pointer", width: "100%",
                display: "flex", justifyContent: "space-between", alignItems: "center", padding: 0,
              }}>
                <span style={{ fontSize: 15, fontWeight: 600, color: t.text }}>Personnaliser les objectifs</span>
                <span style={{ fontSize: 14, color: t.muted, transform: showTargets ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}>▼</span>
              </button>
              {showTargets && (
                <div style={{ marginTop: 14 }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 12 }}>
                    {[
                      { k: "kcal", l: "Calories", c: "#B5436A" },
                      { k: "prot", l: "Prot (g)", c: MACRO_COLORS.prot },
                      { k: "carbs", l: "Gluc (g)", c: MACRO_COLORS.carbs },
                      { k: "fat", l: "Lip (g)", c: MACRO_COLORS.fat },
                      { k: "fiber", l: "Fibres (g)", c: MACRO_COLORS.fiber },
                    ].map(m => (
                      <div key={m.k}>
                        <div style={{ fontSize: 10, color: m.c, fontWeight: 600, marginBottom: 3, textAlign: "center" }}>{m.l}</div>
                        <input type="number" value={macroTargets[m.k]}
                          onChange={e => setMacroTargets(prev => ({ ...prev, [m.k]: Math.max(0, parseInt(e.target.value) || 0) }))}
                          style={{
                            width: "100%", padding: "8px", borderRadius: 8, textAlign: "center",
                            border: `1px solid ${m.c}40`, fontSize: 14, fontFamily: "'Quicksand', sans-serif",
                            background: t.elevated, color: t.text, outline: "none", boxSizing: "border-box",
                          }} />
                      </div>
                    ))}
                  </div>
                  <button onClick={() => setMacroTargets(DEFAULT_TARGETS)} className="font-body" style={{
                    background: "none", border: `1px solid ${t.border}`, borderRadius: 8,
                    padding: "6px 12px", fontSize: 11, fontWeight: 600, color: t.muted, cursor: "pointer",
                  }}>
                    Réinitialiser par défaut
                  </button>
                </div>
              )}
            </div>

            {/* Week history */}
            <WeekHistoryChart
              history={weekHistory}
              currentPct={weekProgress}
              currentWeek={weekId}
              theme={t}
            />

            {/* Weight tracker */}
            <WeightTracker
              log={weightLog}
              onAdd={entry => setWeightLog(prev => [...prev.slice(-29), entry])}
              theme={t}
            />

            {/* Data management */}
            <div style={{
              background: t.card, borderRadius: 16, padding: "18px", marginBottom: 14,
              boxShadow: darkMode ? "none" : "0 1px 3px rgba(30,27,46,0.04)",
              border: `1px solid ${t.border}`
            }}>
              <h3 className="font-display" style={{ fontSize: 15, color: t.text, margin: "0 0 12px", fontWeight: 600 }}>
                Gestion des données
              </h3>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <button onClick={() => {
                  const data = JSON.stringify({ customMeals, macroTargets }, null, 2);
                  const blob = new Blob([data], { type: "application/json" });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement("a");
                  a.href = url; a.download = "meal-prep-data.json"; a.click();
                  URL.revokeObjectURL(url);
                }} className="font-body" style={{
                  background: "rgba(181,67,106,0.06)", border: "1px solid rgba(181,67,106,0.15)",
                  borderRadius: 10, padding: "8px 14px", fontSize: 12, fontWeight: 600,
                  color: t.primary, cursor: "pointer"
                }}>
                  Exporter JSON
                </button>
                <label className="font-body" style={{
                  background: "rgba(181,67,106,0.06)", border: "1px solid rgba(181,67,106,0.15)",
                  borderRadius: 10, padding: "8px 14px", fontSize: 12, fontWeight: 600,
                  color: t.primary, cursor: "pointer"
                }}>
                  Importer JSON
                  <input type="file" accept=".json" style={{ display: "none" }} onChange={e => {
                    const file = e.target.files[0];
                    if (!file) return;
                    const reader = new FileReader();
                    reader.onload = (ev) => {
                      try {
                        const data = JSON.parse(ev.target.result);
                        if (data.customMeals) setCustomMeals(data.customMeals);
                        if (data.macroTargets) setMacroTargets(data.macroTargets);
                      } catch { /* invalid JSON */ }
                    };
                    reader.readAsText(file);
                    e.target.value = "";
                  }} />
                </label>
                <button onClick={() => {
                  if (confirm("Réinitialiser tous les repas et objectifs personnalisés ?")) {
                    setCustomMeals({});
                    setMacroTargets(DEFAULT_TARGETS);
                  }
                }} className="font-body" style={{
                  background: "none", border: `1px solid ${t.border}`,
                  borderRadius: 10, padding: "8px 14px", fontSize: 12, fontWeight: 600,
                  color: t.muted, cursor: "pointer"
                }}>
                  Tout réinitialiser
                </button>
              </div>
              {Object.keys(customMeals).length > 0 && (
                <p className="font-body" style={{ fontSize: 11, color: t.muted, marginTop: 10, marginBottom: 0 }}>
                  {Object.keys(customMeals).length} repas personnalisé{Object.keys(customMeals).length > 1 ? "s" : ""}
                </p>
              )}
            </div>
          </div>
        )}

        {/* ═══ COURSES VIEW ═══ */}
        {view === "courses" && (
          <div key="courses" className={`view-slide-${slideDir}`}>
            {/* Action buttons */}
            <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginBottom: 8 }}>
              <button className="font-body" onClick={() => {
                const text = shoppingList.map(s => {
                  const items = s.items.filter(i => !shopping[i]).map(i => `  - ${i}`).join("\n");
                  const done = s.items.filter(i => shopping[i]).map(i => `  ✓ ${i}`).join("\n");
                  return `${s.cat}:\n${items}${done ? "\n" + done : ""}`;
                }).join("\n\n");
                const full = `🛒 Liste de courses — Meal Prep\n\n${text}`;
                if (navigator.share) {
                  navigator.share({ title: "Liste de courses", text: full });
                } else {
                  navigator.clipboard.writeText(full);
                }
              }}
                style={{
                  background: "rgba(181,67,106,0.06)", border: "1px solid rgba(181,67,106,0.15)",
                  borderRadius: 10, padding: "6px 14px", fontSize: 11, fontWeight: 600,
                  color: "#B5436A", cursor: "pointer"
                }}>
                ↗ Partager
              </button>
              <button className="font-body" onClick={() => setShopping({})}
                style={{
                  background: "rgba(181,67,106,0.06)", border: "1px solid rgba(181,67,106,0.15)",
                  borderRadius: 10, padding: "6px 14px", fontSize: 11, fontWeight: 600,
                  color: "#B5436A", cursor: "pointer"
                }}>
                ↻ Réinitialiser
              </button>
            </div>

            {shoppingList.map(section => (
              <ShoppingSection key={section.cat} {...section}
                checkedItems={shopping} onToggle={toggleShopping} />
            ))}

            {/* Tips */}
            <div className="fade-slide-in" style={{
              background: t.card,
              borderRadius: 16, padding: "18px 18px", marginBottom: 14,
              border: `1px solid ${t.border}`,
              boxShadow: darkMode ? "none" : "0 1px 3px rgba(30,27,46,0.04)"
            }}>
              <h3 className="font-display" style={{ fontSize: 15, color: t.primary, margin: "0 0 12px", fontWeight: 600 }}>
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
                  <span style={{ color: "#B5436A", fontSize: 11, flexShrink: 0, marginTop: 1 }}>♥</span>
                  <p className="font-body" style={{ fontSize: 12, color: "#5C5470", margin: 0, lineHeight: 1.5 }}>
                    <strong style={{ color: "#1E1B2E" }}>{tip.t}</strong> — {tip.d}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* ═══ BOTTOM TAB BAR ═══ */}
      <nav style={{
        position: "fixed", bottom: 0, left: 0, right: 0,
        background: t.tabBg, backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
        borderTop: `1px solid ${t.border}`,
        display: "flex", justifyContent: "center",
        zIndex: 900, paddingBottom: "env(safe-area-inset-bottom)"
      }}>
        <div style={{ display: "flex", width: "100%", maxWidth: 480, justifyContent: "space-around", alignItems: "center", height: 64 }}>
          {[
            { id: "plan", label: "Plan", path: "M3 4h18v2H3zm0 7h18v2H3zm0 7h18v2H3z" },
            { id: "macros", label: "Macros", path: "M18 20V10M12 20V4M6 20v-6" },
            { id: "courses", label: "Courses", path: "M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0" },
          ].map(tab => {
            const active = view === tab.id;
            return (
              <button key={tab.id} className="tab-btn font-body" onClick={() => setView(tab.id)}
                style={{
                  flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 3,
                  padding: "8px 0", border: "none", background: "transparent",
                  color: active ? t.primary : t.muted,
                  fontSize: 11, fontWeight: active ? 700 : 500,
                }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
                  stroke={active ? t.primary : t.muted} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d={tab.path} />
                </svg>
                {tab.label}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Confetti on day completion */}
      <Confetti active={dayComplete} />

      {/* Swap modal */}
      {swapMode && (
        <SwapModal
          sourceDay={swapMode.day}
          sourceKey={swapMode.key}
          currentSwaps={mealSwaps}
          onSwap={handleSwap}
          onClose={() => setSwapMode(null)}
        />
      )}

      {/* Recipe modal */}
      {openRecipe && (
        <RecipeModal
          meal={openRecipe.meal}
          dayColor={openRecipe.color}
          onClose={() => setOpenRecipe(null)}
        />
      )}

      {/* Meal edit modal */}
      {editingMeal && (() => {
        const resolved = getMeal(editingMeal.day, editingMeal.key);
        return (
          <MealEditModal
            meal={resolved.meal}
            day={editingMeal.day}
            mealKey={editingMeal.key}
            isCustom={resolved.custom}
            onClose={() => setEditingMeal(null)}
            onSave={(data) => {
              const ck = `${editingMeal.day}_${editingMeal.key}`;
              setCustomMeals(prev => ({ ...prev, [ck]: data }));
              setEditingMeal(null);
            }}
            onReset={() => {
              const ck = `${editingMeal.day}_${editingMeal.key}`;
              setCustomMeals(prev => {
                const next = { ...prev };
                delete next[ck];
                return next;
              });
              setEditingMeal(null);
            }}
          />
        );
      })()}
    </div>
  );
}
