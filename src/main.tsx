import React from "react";
import { createRoot } from "react-dom/client";
import {
  CalendarDays,
  Check,
  ChefHat,
  ClipboardList,
  Home,
  ListChecks,
  RefreshCcw,
  Share2,
  ShoppingCart,
  Sparkles,
  Timer,
  UserRound
} from "lucide-react";
import "./styles.css";

type Tab = "home" | "profile" | "menu" | "shopping" | "mine";
type MealType = "早餐" | "午餐" | "晚餐";

type UserProfile = {
  childAgeRange: string;
  familySize: string;
  goals: string[];
  tastePreferences: string[];
  avoidIngredients: string[];
  customAvoid: string;
  cookTimeLimit: string;
  needLunchbox: boolean;
};

type Ingredient = {
  name: string;
  amount: string;
};

type Meal = {
  type: MealType;
  name: string;
  items: string[];
  tags: string[];
  cookTimeMinutes: number;
  reason: string;
  ingredients: Ingredient[];
  steps: string[];
  alternatives: string[];
  note: string;
};

type DayPlan = {
  day: string;
  meals: Meal[];
};

type ShoppingCategory = {
  category: string;
  items: Ingredient[];
};

type NutritionSummary = {
  fishAndSeafoodTimes: number;
  soyProductsTimes: number;
  eggDairyCoverage: string;
  darkVegetablesCoverage: string;
  wholeGrainCoverage: string;
  summary: string;
};

type WeeklyPlan = {
  planId: string;
  generatedAt: string;
  weekPlan: DayPlan[];
  shoppingList: ShoppingCategory[];
  nutritionSummary: NutritionSummary;
};

const defaultProfile: UserProfile = {
  childAgeRange: "7-9 岁",
  familySize: "4 人",
  goals: ["营养均衡", "快手省时"],
  tastePreferences: ["清淡", "家常", "不辣"],
  avoidIngredients: ["花生"],
  customAvoid: "",
  cookTimeLimit: "30 分钟",
  needLunchbox: true
};

const profileOptions = {
  childAgeRange: ["3-6 岁", "7-9 岁", "10-12 岁"],
  familySize: ["2 人", "3 人", "4 人", "5 人及以上"],
  goals: ["营养均衡", "长高补钙", "挑食改善", "少油少盐", "快手省时"],
  tastePreferences: ["清淡", "不辣", "家常", "少糖", "少油"],
  avoidIngredients: ["海鲜", "牛奶", "鸡蛋", "花生", "豆制品"],
  cookTimeLimit: ["15 分钟", "30 分钟", "45 分钟"]
};

const dayNames = ["周一", "周二", "周三", "周四", "周五", "周六", "周日"];

const mealLibrary: Record<MealType, Meal[]> = {
  早餐: [
    {
      type: "早餐",
      name: "鸡蛋蔬菜饼配温牛奶",
      items: ["鸡蛋蔬菜饼", "温牛奶", "苹果"],
      tags: ["快手", "补钙", "孩子友好"],
      cookTimeMinutes: 15,
      reason: "蛋奶和蔬菜都有覆盖，口味温和，适合工作日早晨。",
      ingredients: [
        { name: "鸡蛋", amount: "2 个" },
        { name: "胡萝卜", amount: "半根" },
        { name: "牛奶", amount: "500ml" }
      ],
      steps: ["蔬菜切碎后和鸡蛋、面粉拌匀。", "平底锅少油小火煎熟。", "搭配温牛奶和水果上桌。"],
      alternatives: ["牛奶可换成无糖酸奶", "胡萝卜可换成西葫芦"],
      note: "鸡蛋过敏家庭需要替换为杂粮粥或肉松饭团。"
    },
    {
      type: "早餐",
      name: "南瓜小米粥配鸡丝卷",
      items: ["南瓜小米粥", "鸡丝卷", "蓝莓"],
      tags: ["粗粮", "清淡", "暖胃"],
      cookTimeMinutes: 25,
      reason: "小米和南瓜口感软糯，鸡丝补充蛋白质，适合孩子接受。",
      ingredients: [
        { name: "小米", amount: "150g" },
        { name: "南瓜", amount: "300g" },
        { name: "鸡胸肉", amount: "200g" }
      ],
      steps: ["小米和南瓜一起煮成粥。", "鸡胸肉煮熟撕丝。", "用薄饼卷入鸡丝和黄瓜条。"],
      alternatives: ["鸡丝可换成牛肉丝", "蓝莓可换成香蕉"],
      note: "早餐粥可前一晚预约电饭煲。"
    },
    {
      type: "早餐",
      name: "番茄牛肉面",
      items: ["番茄牛肉面", "水煮青菜"],
      tags: ["快手", "家常", "能量充足"],
      cookTimeMinutes: 20,
      reason: "主食、蛋白质和蔬菜同碗完成，早晨执行成本低。",
      ingredients: [
        { name: "牛肉片", amount: "250g" },
        { name: "番茄", amount: "3 个" },
        { name: "面条", amount: "400g" }
      ],
      steps: ["番茄炒软后加水煮汤底。", "放入面条和牛肉片煮熟。", "另烫青菜后一起盛出。"],
      alternatives: ["牛肉可换成鸡蛋", "面条可换成米粉"],
      note: "汤底少盐，孩子碗可再稀释一点。"
    }
  ],
  午餐: [
    {
      type: "午餐",
      name: "番茄牛腩饭配西兰花",
      items: ["番茄牛腩", "西兰花", "杂粮饭"],
      tags: ["适合带饭", "补铁", "家常"],
      cookTimeMinutes: 45,
      reason: "牛肉和深色蔬菜搭配，杂粮饭增加饱腹感，适合带饭。",
      ingredients: [
        { name: "牛腩", amount: "600g" },
        { name: "番茄", amount: "5 个" },
        { name: "西兰花", amount: "2 颗" }
      ],
      steps: ["牛腩焯水后和番茄炖煮。", "西兰花焯水后少油快炒。", "搭配杂粮饭分装。"],
      alternatives: ["牛腩可换成牛肉丸", "西兰花可换成菠菜"],
      note: "炖菜可一次做两餐，降低工作日压力。"
    },
    {
      type: "午餐",
      name: "虾仁豆腐蒸蛋套餐",
      items: ["虾仁豆腐蒸蛋", "清炒油麦菜", "米饭"],
      tags: ["补钙", "清淡", "孩子友好"],
      cookTimeMinutes: 30,
      reason: "蒸蛋软嫩，豆腐和虾仁提供优质蛋白，整体少油。",
      ingredients: [
        { name: "虾仁", amount: "300g" },
        { name: "嫩豆腐", amount: "2 盒" },
        { name: "鸡蛋", amount: "4 个" }
      ],
      steps: ["鸡蛋加温水打散过筛。", "放入豆腐和虾仁蒸熟。", "油麦菜快炒后搭配米饭。"],
      alternatives: ["虾仁可换成鸡肉丁", "豆腐可换成菌菇"],
      note: "海鲜过敏家庭应选择鸡肉替代版本。"
    },
    {
      type: "午餐",
      name: "香菇鸡腿焖饭",
      items: ["香菇鸡腿焖饭", "紫菜蛋花汤"],
      tags: ["省时", "适合带饭", "一锅出"],
      cookTimeMinutes: 35,
      reason: "饭菜一锅完成，鸡腿肉更嫩，适合忙碌家庭。",
      ingredients: [
        { name: "鸡腿肉", amount: "500g" },
        { name: "香菇", amount: "250g" },
        { name: "大米", amount: "600g" }
      ],
      steps: ["鸡腿肉和香菇切块调味。", "和米饭一起放入电饭煲。", "出锅后搭配快手汤。"],
      alternatives: ["香菇可换成口蘑", "鸡腿可换成排骨"],
      note: "调味控制酱油量，孩子份单独少盐。"
    }
  ],
  晚餐: [
    {
      type: "晚餐",
      name: "清蒸鲈鱼配冬瓜汤",
      items: ["清蒸鲈鱼", "冬瓜丸子汤", "米饭"],
      tags: ["鱼虾", "清淡", "家常"],
      cookTimeMinutes: 35,
      reason: "鱼肉口感细嫩，晚餐清淡不厚重，适合全家共享。",
      ingredients: [
        { name: "鲈鱼", amount: "1 条" },
        { name: "冬瓜", amount: "500g" },
        { name: "猪肉馅", amount: "250g" }
      ],
      steps: ["鲈鱼加姜葱清蒸。", "冬瓜和肉丸煮汤。", "搭配米饭和少量酱汁。"],
      alternatives: ["鲈鱼可换成鳕鱼", "冬瓜汤可换成番茄汤"],
      note: "给孩子吃鱼时注意提前挑刺。"
    },
    {
      type: "晚餐",
      name: "土豆胡萝卜炖鸡",
      items: ["土豆胡萝卜炖鸡", "蒜蓉生菜", "玉米饭"],
      tags: ["家常", "孩子友好", "少油"],
      cookTimeMinutes: 40,
      reason: "软烂炖菜接受度高，搭配叶菜和粗粮主食更均衡。",
      ingredients: [
        { name: "鸡腿", amount: "3 个" },
        { name: "土豆", amount: "3 个" },
        { name: "胡萝卜", amount: "2 根" }
      ],
      steps: ["鸡腿切块焯水。", "和土豆、胡萝卜一起炖软。", "另炒生菜并搭配玉米饭。"],
      alternatives: ["鸡腿可换成排骨", "玉米饭可换成红薯饭"],
      note: "炖菜适合留出第二天午餐便当。"
    },
    {
      type: "晚餐",
      name: "豆腐菌菇肉末煲",
      items: ["豆腐菌菇肉末煲", "清炒菠菜", "紫米饭"],
      tags: ["豆制品", "深色蔬菜", "下饭"],
      cookTimeMinutes: 30,
      reason: "豆腐软嫩，菌菇提鲜，孩子容易入口。",
      ingredients: [
        { name: "北豆腐", amount: "2 块" },
        { name: "口蘑", amount: "250g" },
        { name: "猪肉末", amount: "250g" }
      ],
      steps: ["肉末炒香后加入菌菇。", "放入豆腐小火焖煮。", "菠菜快炒，搭配紫米饭。"],
      alternatives: ["猪肉末可换成牛肉末", "菠菜可换成小白菜"],
      note: "豆制品忌口家庭可替换为番茄肉丸煲。"
    }
  ]
};

const shoppingList: ShoppingCategory[] = [
  {
    category: "肉禽蛋奶",
    items: [
      { name: "鸡蛋", amount: "14 个" },
      { name: "牛奶", amount: "2L" },
      { name: "鸡腿肉", amount: "1kg" },
      { name: "牛腩", amount: "600g" }
    ]
  },
  {
    category: "鱼虾海鲜",
    items: [
      { name: "鲈鱼", amount: "1 条" },
      { name: "虾仁", amount: "300g" }
    ]
  },
  {
    category: "蔬菜菌菇",
    items: [
      { name: "西兰花", amount: "2 颗" },
      { name: "菠菜", amount: "500g" },
      { name: "番茄", amount: "8 个" },
      { name: "香菇", amount: "250g" }
    ]
  },
  {
    category: "主食粗粮",
    items: [
      { name: "大米", amount: "2kg" },
      { name: "小米", amount: "300g" },
      { name: "玉米粒", amount: "300g" },
      { name: "面条", amount: "400g" }
    ]
  },
  {
    category: "豆制品",
    items: [
      { name: "嫩豆腐", amount: "2 盒" },
      { name: "北豆腐", amount: "2 块" }
    ]
  },
  {
    category: "水果",
    items: [
      { name: "苹果", amount: "7 个" },
      { name: "蓝莓", amount: "2 盒" }
    ]
  }
];

const nutritionSummary: NutritionSummary = {
  fishAndSeafoodTimes: 3,
  soyProductsTimes: 3,
  eggDairyCoverage: "本周早餐多次安排蛋奶，午餐包含蒸蛋和豆腐。",
  darkVegetablesCoverage: "西兰花、菠菜、油麦菜等深色蔬菜覆盖较充分。",
  wholeGrainCoverage: "安排了小米粥、杂粮饭、玉米饭和紫米饭。",
  summary: "本周搭配偏家常清淡，鱼虾、蛋奶、豆制品、深色蔬菜和粗粮都有安排，适合日常家庭均衡饮食。"
};

function createMockPlan(): WeeklyPlan {
  const weekPlan = dayNames.map((day, dayIndex) => ({
    day,
    meals: (["早餐", "午餐", "晚餐"] as MealType[]).map((mealType, mealIndex) => ({
      ...mealLibrary[mealType][(dayIndex + mealIndex) % mealLibrary[mealType].length]
    }))
  }));

  return {
    planId: `plan_${Date.now()}`,
    generatedAt: new Date().toISOString(),
    weekPlan,
    shoppingList,
    nutritionSummary
  };
}

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const value = localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

function App() {
  const [tab, setTab] = React.useState<Tab>("home");
  const [profile, setProfile] = React.useState<UserProfile>(() =>
    loadFromStorage("family-menu-profile", defaultProfile)
  );
  const [plan, setPlan] = React.useState<WeeklyPlan | null>(() =>
    loadFromStorage<WeeklyPlan | null>("family-menu-plan", null)
  );
  const [selectedMeal, setSelectedMeal] = React.useState<Meal | null>(null);
  const [checkedItems, setCheckedItems] = React.useState<string[]>(() =>
    loadFromStorage("family-menu-checked", [])
  );
  const [toast, setToast] = React.useState("");

  React.useEffect(() => {
    localStorage.setItem("family-menu-profile", JSON.stringify(profile));
  }, [profile]);

  React.useEffect(() => {
    if (plan) {
      localStorage.setItem("family-menu-plan", JSON.stringify(plan));
    }
  }, [plan]);

  React.useEffect(() => {
    localStorage.setItem("family-menu-checked", JSON.stringify(checkedItems));
  }, [checkedItems]);

  function showToast(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(""), 1800);
  }

  function generatePlan() {
    const nextPlan = createMockPlan();
    setPlan(nextPlan);
    setCheckedItems([]);
    setTab("menu");
    showToast("已生成本周三餐菜单");
  }

  function toggleListValue(field: "goals" | "tastePreferences" | "avoidIngredients", value: string) {
    setProfile((current) => {
      const exists = current[field].includes(value);
      return {
        ...current,
        [field]: exists ? current[field].filter((item) => item !== value) : [...current[field], value]
      };
    });
  }

  function replaceMeal(day: string, mealType: MealType) {
    if (!plan) return;
    const currentDay = plan.weekPlan.find((item) => item.day === day);
    const currentMeal = currentDay?.meals.find((meal) => meal.type === mealType);
    const library = mealLibrary[mealType];
    const currentIndex = Math.max(0, library.findIndex((meal) => meal.name === currentMeal?.name));
    const nextMeal = { ...library[(currentIndex + 1) % library.length] };

    setPlan({
      ...plan,
      weekPlan: plan.weekPlan.map((dayPlan) =>
        dayPlan.day === day
          ? {
              ...dayPlan,
              meals: dayPlan.meals.map((meal) => (meal.type === mealType ? nextMeal : meal))
            }
          : dayPlan
      )
    });
    showToast(`${day}${mealType}已换成：${nextMeal.name}`);
  }

  function copyShoppingList() {
    if (!plan) return;
    const text = plan.shoppingList
      .map((group) => `${group.category}\n${group.items.map((item) => `- ${item.name} ${item.amount}`).join("\n")}`)
      .join("\n\n");
    navigator.clipboard
      .writeText(text)
      .then(() => showToast("采购清单已复制"))
      .catch(() => showToast("当前浏览器不支持自动复制"));
  }

  return (
    <div className="app-shell">
      <main className="phone-frame">
        <Header />

        {tab === "home" && (
          <HomePage
            hasPlan={Boolean(plan)}
            profile={profile}
            plan={plan}
            onGenerate={generatePlan}
            onGoProfile={() => setTab("profile")}
            onGoMenu={() => setTab("menu")}
          />
        )}
        {tab === "profile" && (
          <ProfilePage
            profile={profile}
            onProfileChange={setProfile}
            onToggleListValue={toggleListValue}
            onGenerate={generatePlan}
          />
        )}
        {tab === "menu" && (
          <MenuPage
            plan={plan}
            onGenerate={generatePlan}
            onMealClick={setSelectedMeal}
            onReplaceMeal={replaceMeal}
          />
        )}
        {tab === "shopping" && (
          <ShoppingPage
            plan={plan}
            checkedItems={checkedItems}
            onToggleItem={(key) =>
              setCheckedItems((current) =>
                current.includes(key) ? current.filter((item) => item !== key) : [...current, key]
              )
            }
            onCopy={copyShoppingList}
            onGenerate={generatePlan}
          />
        )}
        {tab === "mine" && <MinePage profile={profile} plan={plan} onGoProfile={() => setTab("profile")} />}

        <BottomNav activeTab={tab} onChange={setTab} />
      </main>

      {selectedMeal && <MealDetail meal={selectedMeal} onClose={() => setSelectedMeal(null)} />}
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

function Header() {
  return (
    <section className="top-bar">
      <div>
        <p className="eyebrow">AI 家庭菜单助手</p>
        <h1>本周三餐安排好了</h1>
      </div>
      <div className="avatar">
        <ChefHat size={22} />
      </div>
    </section>
  );
}

function HomePage({
  hasPlan,
  profile,
  plan,
  onGenerate,
  onGoProfile,
  onGoMenu
}: {
  hasPlan: boolean;
  profile: UserProfile;
  plan: WeeklyPlan | null;
  onGenerate: () => void;
  onGoProfile: () => void;
  onGoMenu: () => void;
}) {
  return (
    <section className="page home-page">
      <div className="hero-panel">
        <div className="hero-copy">
          <p>适合有娃家庭的 AI 一周三餐菜单，自动兼顾孩子口味、做饭时间和采购清单。</p>
          <button className="primary-button" onClick={onGenerate}>
            <Sparkles size={18} />
            生成本周菜单
          </button>
        </div>
        <div className="hero-plate" aria-label="家庭餐盘示意图">
          <div className="plate-main" />
          <div className="plate-side one" />
          <div className="plate-side two" />
        </div>
      </div>

      <div className="quick-grid">
        <button className="mini-action" onClick={onGoProfile}>
          <UserRound size={20} />
          <span>家庭画像</span>
        </button>
        <button className="mini-action" onClick={hasPlan ? onGoMenu : onGenerate}>
          <CalendarDays size={20} />
          <span>一周菜单</span>
        </button>
        <button className="mini-action" onClick={onGenerate}>
          <RefreshCcw size={20} />
          <span>重新生成</span>
        </button>
      </div>

      <section className="content-card compact">
        <div className="section-title-row">
          <h2>当前偏好</h2>
          <button className="text-button" onClick={onGoProfile}>修改</button>
        </div>
        <div className="preference-line">
          <span>{profile.childAgeRange}</span>
          <span>{profile.familySize}</span>
          <span>{profile.cookTimeLimit}</span>
          <span>{profile.needLunchbox ? "需要带饭" : "无需带饭"}</span>
        </div>
        <div className="chips">
          {[...profile.goals, ...profile.tastePreferences].slice(0, 5).map((item) => (
            <span className="chip active" key={item}>{item}</span>
          ))}
        </div>
      </section>

      {plan ? (
        <section className="content-card compact">
          <div className="section-title-row">
            <h2>最近菜单</h2>
            <button className="text-button" onClick={onGoMenu}>查看</button>
          </div>
          <p className="muted-text">
            已生成 {plan.weekPlan.length} 天菜单，包含 {plan.weekPlan.length * 3} 餐和{" "}
            {plan.shoppingList.reduce((sum, group) => sum + group.items.length, 0)} 个采购项。
          </p>
        </section>
      ) : (
        <section className="empty-state">
          <ClipboardList size={28} />
          <h2>还没有本周菜单</h2>
          <p>先填写或确认家庭画像，再生成一份适合本周执行的三餐安排。</p>
        </section>
      )}
    </section>
  );
}

function ProfilePage({
  profile,
  onProfileChange,
  onToggleListValue,
  onGenerate
}: {
  profile: UserProfile;
  onProfileChange: React.Dispatch<React.SetStateAction<UserProfile>>;
  onToggleListValue: (field: "goals" | "tastePreferences" | "avoidIngredients", value: string) => void;
  onGenerate: () => void;
}) {
  return (
    <section className="page">
      <Section title="孩子年龄段">
        <OptionGroup
          values={profileOptions.childAgeRange}
          selected={[profile.childAgeRange]}
          onSelect={(value) => onProfileChange((current) => ({ ...current, childAgeRange: value }))}
        />
      </Section>

      <Section title="家庭人数">
        <OptionGroup
          values={profileOptions.familySize}
          selected={[profile.familySize]}
          onSelect={(value) => onProfileChange((current) => ({ ...current, familySize: value }))}
        />
      </Section>

      <Section title="饮食目标">
        <OptionGroup
          values={profileOptions.goals}
          selected={profile.goals}
          onSelect={(value) => onToggleListValue("goals", value)}
          multi
        />
      </Section>

      <Section title="口味偏好">
        <OptionGroup
          values={profileOptions.tastePreferences}
          selected={profile.tastePreferences}
          onSelect={(value) => onToggleListValue("tastePreferences", value)}
          multi
        />
      </Section>

      <Section title="忌口与过敏">
        <OptionGroup
          values={profileOptions.avoidIngredients}
          selected={profile.avoidIngredients}
          onSelect={(value) => onToggleListValue("avoidIngredients", value)}
          multi
        />
        <input
          className="input"
          value={profile.customAvoid}
          placeholder="其他忌口，例如：香菜、羊肉"
          onChange={(event) => onProfileChange((current) => ({ ...current, customAvoid: event.target.value }))}
        />
      </Section>

      <Section title="单餐做饭时间">
        <OptionGroup
          values={profileOptions.cookTimeLimit}
          selected={[profile.cookTimeLimit]}
          onSelect={(value) => onProfileChange((current) => ({ ...current, cookTimeLimit: value }))}
        />
      </Section>

      <label className="toggle-row">
        <span>
          <strong>需要带饭</strong>
          <small>午餐优先选择适合分装和复热的菜</small>
        </span>
        <input
          type="checkbox"
          checked={profile.needLunchbox}
          onChange={(event) => onProfileChange((current) => ({ ...current, needLunchbox: event.target.checked }))}
        />
      </label>

      <button className="primary-button full-width" onClick={onGenerate}>
        <Sparkles size={18} />
        保存并生成菜单
      </button>
    </section>
  );
}

function MenuPage({
  plan,
  onGenerate,
  onMealClick,
  onReplaceMeal
}: {
  plan: WeeklyPlan | null;
  onGenerate: () => void;
  onMealClick: (meal: Meal) => void;
  onReplaceMeal: (day: string, mealType: MealType) => void;
}) {
  if (!plan) {
    return (
      <section className="page">
        <section className="empty-state">
          <CalendarDays size={30} />
          <h2>先生成一周菜单</h2>
          <p>原型会根据家庭画像生成 mock 菜单，用于确认页面和流程。</p>
          <button className="primary-button" onClick={onGenerate}>立即生成</button>
        </section>
      </section>
    );
  }

  return (
    <section className="page">
      <div className="section-title-row sticky-title">
        <div>
          <p className="eyebrow">一周三餐</p>
          <h2>本周菜单</h2>
        </div>
        <button className="icon-button" onClick={onGenerate} aria-label="重新生成菜单">
          <RefreshCcw size={19} />
        </button>
      </div>

      <NutritionPanel summary={plan.nutritionSummary} />

      <div className="week-list">
        {plan.weekPlan.map((dayPlan) => (
          <article className="day-card" key={dayPlan.day}>
            <h3>{dayPlan.day}</h3>
            <div className="meal-stack">
              {dayPlan.meals.map((meal) => (
                <MealRow
                  key={`${dayPlan.day}-${meal.type}`}
                  meal={meal}
                  onOpen={() => onMealClick(meal)}
                  onReplace={() => onReplaceMeal(dayPlan.day, meal.type)}
                />
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function MealRow({ meal, onOpen, onReplace }: { meal: Meal; onOpen: () => void; onReplace: () => void }) {
  return (
    <div className="meal-row">
      <button className="meal-main" onClick={onOpen}>
        <span className="meal-type">{meal.type}</span>
        <strong>{meal.name}</strong>
        <small>{meal.items.join(" / ")}</small>
        <span className="tag-line">
          {meal.tags.slice(0, 3).map((tag) => (
            <span className="tag" key={tag}>{tag}</span>
          ))}
          <span className="time-tag">
            <Timer size={13} />
            {meal.cookTimeMinutes} 分钟
          </span>
        </span>
      </button>
      <button className="swap-button" onClick={onReplace} aria-label={`替换${meal.type}`}>
        <RefreshCcw size={17} />
      </button>
    </div>
  );
}

function ShoppingPage({
  plan,
  checkedItems,
  onToggleItem,
  onCopy,
  onGenerate
}: {
  plan: WeeklyPlan | null;
  checkedItems: string[];
  onToggleItem: (key: string) => void;
  onCopy: () => void;
  onGenerate: () => void;
}) {
  if (!plan) {
    return (
      <section className="page">
        <section className="empty-state">
          <ShoppingCart size={30} />
          <h2>暂无采购清单</h2>
          <p>生成菜单后会自动合并一周食材。</p>
          <button className="primary-button" onClick={onGenerate}>生成菜单</button>
        </section>
      </section>
    );
  }

  const total = plan.shoppingList.reduce((sum, group) => sum + group.items.length, 0);

  return (
    <section className="page">
      <div className="section-title-row">
        <div>
          <p className="eyebrow">自动合并</p>
          <h2>采购清单</h2>
        </div>
        <button className="secondary-button" onClick={onCopy}>
          <ClipboardList size={17} />
          复制
        </button>
      </div>
      <p className="muted-text">共 {total} 项，已勾选 {checkedItems.length} 项。</p>

      <div className="shopping-groups">
        {plan.shoppingList.map((group) => (
          <article className="shopping-card" key={group.category}>
            <h3>{group.category}</h3>
            {group.items.map((item) => {
              const key = `${group.category}-${item.name}`;
              const checked = checkedItems.includes(key);
              return (
                <button
                  className={`shopping-item ${checked ? "checked" : ""}`}
                  key={key}
                  onClick={() => onToggleItem(key)}
                >
                  <span className="checkmark">{checked && <Check size={14} />}</span>
                  <span>{item.name}</span>
                  <small>{item.amount}</small>
                </button>
              );
            })}
          </article>
        ))}
      </div>
    </section>
  );
}

function MinePage({
  profile,
  plan,
  onGoProfile
}: {
  profile: UserProfile;
  plan: WeeklyPlan | null;
  onGoProfile: () => void;
}) {
  return (
    <section className="page">
      <section className="content-card">
        <div className="profile-summary">
          <div className="avatar large">
            <UserRound size={24} />
          </div>
          <div>
            <h2>我的家庭偏好</h2>
            <p className="muted-text">{profile.childAgeRange} · {profile.familySize} · {profile.cookTimeLimit}</p>
          </div>
        </div>
        <button className="secondary-button full-width" onClick={onGoProfile}>编辑家庭画像</button>
      </section>

      <section className="content-card">
        <div className="section-title-row">
          <h2>历史菜单</h2>
          <span className="pill">P1</span>
        </div>
        {plan ? (
          <div className="history-item">
            <CalendarDays size={20} />
            <span>最近一次生成</span>
            <small>{new Date(plan.generatedAt).toLocaleDateString("zh-CN")}</small>
          </div>
        ) : (
          <p className="muted-text">还没有历史菜单。</p>
        )}
      </section>

      <section className="content-card">
        <div className="section-title-row">
          <h2>分享菜单卡</h2>
          <span className="pill">P1</span>
        </div>
        <button className="secondary-button full-width">
          <Share2 size={17} />
          生成分享卡预览
        </button>
      </section>
    </section>
  );
}

function NutritionPanel({ summary }: { summary: NutritionSummary }) {
  return (
    <section className="nutrition-panel">
      <div className="section-title-row">
        <h2>本周均衡提示</h2>
        <ListChecks size={18} />
      </div>
      <p>{summary.summary}</p>
      <div className="metric-grid">
        <span>鱼虾 {summary.fishAndSeafoodTimes} 次</span>
        <span>豆制品 {summary.soyProductsTimes} 次</span>
        <span>粗粮覆盖</span>
      </div>
    </section>
  );
}

function MealDetail({ meal, onClose }: { meal: Meal; onClose: () => void }) {
  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <section className="meal-modal" role="dialog" aria-modal="true" onClick={(event) => event.stopPropagation()}>
        <div className="modal-handle" />
        <div className="section-title-row">
          <div>
            <p className="eyebrow">{meal.type} · {meal.cookTimeMinutes} 分钟</p>
            <h2>{meal.name}</h2>
          </div>
          <button className="icon-button" onClick={onClose} aria-label="关闭详情">×</button>
        </div>
        <p className="reason-text">{meal.reason}</p>

        <h3>食材</h3>
        <div className="ingredient-list">
          {meal.ingredients.map((item) => (
            <span key={item.name}>{item.name} {item.amount}</span>
          ))}
        </div>

        <h3>简易做法</h3>
        <ol className="steps">
          {meal.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>

        <h3>替换建议</h3>
        <div className="chips">
          {meal.alternatives.map((item) => (
            <span className="chip" key={item}>{item}</span>
          ))}
        </div>
        <p className="note-text">{meal.note}</p>
      </section>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="content-card">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function OptionGroup({
  values,
  selected,
  onSelect,
  multi = false
}: {
  values: string[];
  selected: string[];
  onSelect: (value: string) => void;
  multi?: boolean;
}) {
  return (
    <div className="option-grid">
      {values.map((value) => {
        const isSelected = selected.includes(value);
        return (
          <button className={`option-button ${isSelected ? "selected" : ""}`} key={value} onClick={() => onSelect(value)}>
            {multi && <span className="option-check">{isSelected && <Check size={13} />}</span>}
            {value}
          </button>
        );
      })}
    </div>
  );
}

function BottomNav({ activeTab, onChange }: { activeTab: Tab; onChange: (tab: Tab) => void }) {
  const tabs: Array<{ key: Tab; label: string; icon: React.ReactNode }> = [
    { key: "home", label: "首页", icon: <Home size={20} /> },
    { key: "menu", label: "菜单", icon: <CalendarDays size={20} /> },
    { key: "shopping", label: "采购", icon: <ShoppingCart size={20} /> },
    { key: "mine", label: "我的", icon: <UserRound size={20} /> }
  ];

  return (
    <nav className="bottom-nav">
      {tabs.map((item) => (
        <button
          className={activeTab === item.key ? "active" : ""}
          key={item.key}
          onClick={() => onChange(item.key)}
        >
          {item.icon}
          <span>{item.label}</span>
        </button>
      ))}
    </nav>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
