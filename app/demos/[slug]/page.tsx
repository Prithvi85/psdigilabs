"use client";

import { useEffect, useState } from "react";
import styles from "./demo.module.css";

type Stage = "auth" | "goals" | "app";
type Tab = "Home" | "Workouts" | "Diet" | "Profile";
type WorkoutCat = "Stretching" | "Abdominal" | "Strength";

const APK_URL = "/downloads/fithub-fitness-app.apk";

const WORKOUT_CATEGORIES: Record<
  WorkoutCat,
  { img: string; exercises: { title: string; sec: number; cal: number; steps: string[] }[] }
> = {
  Stretching: {
    img: "/fithub/stretching_demo.jpg",
    exercises: [
      {
        title: "Overhead Side Stretch",
        sec: 30,
        cal: 15,
        steps: [
          "Stand tall and raise both arms overhead.",
          "Gently lean right for 15s, then left for 15s.",
        ],
      },
      {
        title: "Hamstring Stretch",
        sec: 40,
        cal: 20,
        steps: [
          "Extend one leg forward on the mat.",
          "Hinge from the hips with a flat back and hold.",
        ],
      },
    ],
  },
  Abdominal: {
    img: "/fithub/abdominal_demo.jpg",
    exercises: [
      {
        title: "Crunches",
        sec: 30,
        cal: 40,
        steps: [
          "Lie back with knees bent and feet flat.",
          "Curl shoulders up using your core, then lower slowly.",
        ],
      },
      {
        title: "Forearm Plank",
        sec: 45,
        cal: 45,
        steps: [
          "Align elbows under shoulders in a straight line.",
          "Brace core and glutes without sagging hips.",
        ],
      },
    ],
  },
  Strength: {
    img: "/fithub/strength_demo.jpg",
    exercises: [
      {
        title: "Dumbbell Squats",
        sec: 45,
        cal: 60,
        steps: [
          "Stand shoulder-width apart with weights at sides.",
          "Push hips back to parallel, then drive through heels.",
        ],
      },
      {
        title: "Overhead Press",
        sec: 40,
        cal: 55,
        steps: [
          "Hold dumbbells at shoulder height.",
          "Press straight overhead and lower with control.",
        ],
      },
    ],
  },
};

const DIET_PLANS = [
  {
    name: "Vegan Diet",
    img: "/fithub/vegan_diet.jpg",
    macro: "50% Carbs · 25% Protein · 25% Fats",
    summary: "Plant-powered meals rich in legumes, quinoa, greens, and healthy seeds.",
    sample: "Oats with berries · Quinoa chickpea bowl · Grilled tofu & broccoli",
  },
  {
    name: "Fast Food",
    img: "/fithub/fast_food_diet.jpg",
    macro: "40% Carbs · 30% Protein · 30% Fats",
    summary: "Smart portion-controlled comfort meals with lean turkey/chicken & baked sides.",
    sample: "Whole-grain egg muffin · Turkey burger & sweet potato fries",
  },
  {
    name: "Low-Carb Diet",
    img: "/fithub/low_carb_diet.jpg",
    macro: "20% Carbs · 45% Protein · 35% Fats",
    summary: "Lean protein with non-starchy greens to stabilize energy and support fat loss.",
    sample: "Spinach omelet · Herb chicken with broccoli & asparagus",
  },
  {
    name: "Keto Diet",
    img: "/fithub/keto_diet.jpg",
    macro: "5% Carbs · 25% Protein · 70% Fats",
    summary: "High-fat, very-low-carb nutrition designed to shift your body into ketosis.",
    sample: "Poached eggs & avocado · Seared salmon with olive oil greens",
  },
  {
    name: "Whole 30 Diet",
    img: "/fithub/whole30_diet.jpg",
    macro: "30% Carbs · 35% Protein · 35% Fats",
    summary: "30-day whole-food reset free of added sugars, grains, and processed items.",
    sample: "Sweet potato hash · Grilled steak bowl with peppers & avocado",
  },
  {
    name: "Mediterranean Diet",
    img: "/fithub/mediterranean_diet.jpg",
    macro: "45% Carbs · 20% Protein · 35% Fats",
    summary: "Heart-healthy coastal eating with fish, olive oil, olives, and fresh veggies.",
    sample: "Greek yogurt & walnuts · Grilled herb fish with tomato & feta",
  },
];

export default function AndroidDemoPage() {
  const [stage, setStage] = useState<Stage>("auth");
  const [tab, setTab] = useState<Tab>("Home");

  // User & auto-calculated profile
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [gender, setGender] = useState<"Female" | "Male">("Female");
  const [age, setAge] = useState(28);
  const [weightKg, setWeightKg] = useState(62);
  const [heightCm, setHeightCm] = useState(168);
  const [targetWeightKg, setTargetWeightKg] = useState(58);
  const [activity, setActivity] = useState<"Low" | "Moderate" | "High">("Moderate");

  // Trackers
  const [calEaten, setCalEaten] = useState(400);
  const [calBurnt, setCalBurnt] = useState(300);
  const [waterGlasses, setWaterGlasses] = useState(3);
  const [sleepHours, setSleepHours] = useState(8);

  // Workouts & Diet state
  const [selectedCat, setSelectedCat] = useState<WorkoutCat | null>(null);
  const [activeExIdx, setActiveExIdx] = useState<number | null>(null);
  const [timerSec, setTimerSec] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedDiet, setSelectedDiet] = useState(DIET_PLANS[0]);
  const [showRegime, setShowRegime] = useState(false);
  const [showApkPrompt, setShowApkPrompt] = useState(false);

  // Auto calculations (BMI, BMR, TDEE, Daily Calorie Goal, Water Goal)
  const heightM = heightCm / 100;
  const bmi = heightM > 0 ? weightKg / (heightM * heightM) : 0;
  const bmiCategory =
    bmi < 18.5 ? "Underweight" : bmi < 25 ? "Normal" : bmi < 30 ? "Overweight" : "Obese";
  const bmr =
    10 * weightKg + 6.25 * heightCm - 5 * age + (gender === "Male" ? 5 : -161);
  const mult = activity === "Low" ? 1.375 : activity === "High" ? 1.725 : 1.55;
  const tdee = Math.round(bmr * mult);
  const deltaPerDay = Math.max(-700, Math.min(500, Math.round(((targetWeightKg - weightKg) * 7700) / 42)));
  const dailyCalGoal = Math.max(gender === "Male" ? 1400 : 1200, tdee + deltaPerDay);
  const waterGoal = Math.max(6, Math.min(14, Math.round((weightKg * 35) / 250)));
  const burnGoal = activity === "High" ? 550 : activity === "Low" ? 350 : 450;

  useEffect(() => {
    if (!isPlaying || timerSec <= 0) return;
    const id = setInterval(() => {
      setTimerSec((s) => {
        if (s <= 1) {
          setIsPlaying(false);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [isPlaying, timerSec]);

  const resolvedName =
    userName.trim() ||
    (userEmail.includes("@")
      ? userEmail.split("@")[0].replace(/[._-]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
      : "Athlete");

  const startExercise = (idx: number) => {
    if (!selectedCat) return;
    const ex = WORKOUT_CATEGORIES[selectedCat].exercises[idx];
    setActiveExIdx(idx);
    setTimerSec(ex.sec);
    setIsPlaying(true);
  };

  const completeExercise = () => {
    if (!selectedCat || activeExIdx === null) return;
    const ex = WORKOUT_CATEGORIES[selectedCat].exercises[activeExIdx];
    setCalBurnt((c) => c + ex.cal);
    setActiveExIdx(null);
    setIsPlaying(false);
    setShowApkPrompt(true);
  };

  return (
    <div className={`${styles.viewport} android-demo-root`}>
      <main className={styles.app}>
        <header className={styles.appBar}>
          <div className={styles.brandRow}>
            <img src="/fithub/fithub_logo.png" alt="FitHub" className={styles.brandLogo} />
            <span className={styles.appName}>FitHub</span>
          </div>
          <a href={APK_URL} download="Fithub-Fitness-App.apk" className={styles.apkChip}>
            ⬇ APK
          </a>
        </header>

        <div className={styles.content}>
          {stage === "auth" ? (
            <section className={styles.centerCol}>
              <img src="/fithub/fithub_logo.png" alt="FitHub Logo" className={styles.heroLogo} />
              <h1 className={styles.title}>FitHub Fitness App</h1>
              <p className={styles.muted}>
                Sign in with Google/Gmail to personalize your name, auto-calculate BMI &amp; daily regime, and test the live app.
              </p>
              <input
                className={styles.input}
                placeholder="Your Name (e.g. Prithvi)"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
              />
              <input
                className={styles.input}
                placeholder="Gmail Address (optional)"
                type="email"
                value={userEmail}
                onChange={(e) => setUserEmail(e.target.value)}
              />
              <button
                type="button"
                className={styles.primaryBtn}
                onClick={() => setStage("goals")}
              >
                Continue with Google
              </button>
              <button
                type="button"
                className={styles.outlineBtn}
                onClick={() => setStage("app")}
              >
                Skip to Live App
              </button>
            </section>
          ) : stage === "goals" ? (
            <section className={styles.screen}>
              <h1 className={styles.title}>Welcome {resolvedName}</h1>
              <p className={styles.muted}>Adjust your stats to auto-calculate your fitness regime:</p>

              <div className={styles.grid2}>
                {(["Female", "Male"] as const).map((g) => (
                  <button
                    key={g}
                    type="button"
                    className={gender === g ? styles.primaryBtn : styles.outlineBtn}
                    onClick={() => setGender(g)}
                  >
                    {g}
                  </button>
                ))}
              </div>

              <label className={styles.trackerLabel}>
                Age: {age} yrs
                <input
                  type="range"
                  min={16}
                  max={75}
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  style={{ width: "100%" }}
                />
              </label>

              <label className={styles.trackerLabel}>
                Weight: {weightKg} kg → Target: {targetWeightKg} kg
                <input
                  type="range"
                  min={40}
                  max={130}
                  value={weightKg}
                  onChange={(e) => setWeightKg(Number(e.target.value))}
                  style={{ width: "100%" }}
                />
              </label>

              <label className={styles.trackerLabel}>
                Height: {heightCm} cm
                <input
                  type="range"
                  min={140}
                  max={205}
                  value={heightCm}
                  onChange={(e) => setHeightCm(Number(e.target.value))}
                  style={{ width: "100%" }}
                />
              </label>

              <div className={styles.grid2} style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
                {(["Low", "Moderate", "High"] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    className={activity === lvl ? styles.primaryBtn : styles.outlineBtn}
                    onClick={() => setActivity(lvl)}
                  >
                    {lvl}
                  </button>
                ))}
              </div>

              <div className={styles.regimeBanner}>
                <span>
                  BMI {bmi.toFixed(1)} ({bmiCategory}) · {dailyCalGoal} Cal/day · {waterGoal} glasses
                </span>
              </div>

              <button
                type="button"
                className={styles.primaryBtn}
                onClick={() => {
                  setStage("app");
                  setTab("Home");
                }}
              >
                Generate My Regime →
              </button>
            </section>
          ) : (
            <section className={styles.screen}>
              {showApkPrompt ? (
                <div className={styles.downloadCard}>
                  <p className={styles.downloadTitle}>Liked it? Download the APK Now!</p>
                  <p className={styles.muted}>
                    Install the full native Android FitHub app on your phone.
                  </p>
                  <a href={APK_URL} download="Fithub-Fitness-App.apk" className={styles.primaryBtn}>
                    Download Fithub APK (54.6 MB)
                  </a>
                </div>
              ) : null}

              {tab === "Home" ? (
                <>
                  <h1 className={styles.title}>Hi {resolvedName}!</h1>
                  <button
                    type="button"
                    className={styles.regimeBanner}
                    onClick={() => setShowRegime((v) => !v)}
                  >
                    <span>
                      BMI {bmi.toFixed(1)} ({bmiCategory}) · {showRegime ? "Hide" : "View"} Full Regime
                    </span>
                    <span>{showRegime ? "▲" : "▼"}</span>
                  </button>

                  {showRegime ? (
                    <div className={styles.card}>
                      <div className={styles.metricsRow}>
                        <div className={styles.metricBox}>
                          <div className={styles.metricVal}>{bmi.toFixed(1)}</div>
                          <div className={styles.metricLbl}>{bmiCategory}</div>
                        </div>
                        <div className={styles.metricBox}>
                          <div className={styles.metricVal}>{Math.round(bmr)}</div>
                          <div className={styles.metricLbl}>BMR Cal</div>
                        </div>
                        <div className={styles.metricBox}>
                          <div className={styles.metricVal}>{tdee}</div>
                          <div className={styles.metricLbl}>TDEE Cal</div>
                        </div>
                      </div>
                      <p className={styles.muted} style={{ marginTop: 8 }}>
                        Auto Target: <strong>{dailyCalGoal} Cal/day</strong> · Burn{" "}
                        <strong>{burnGoal} Cal</strong> · Water <strong>{waterGoal} glasses</strong>
                      </p>
                    </div>
                  ) : null}

                  <div className={styles.trackerRow}>
                    <div>
                      <div className={styles.trackerLabel}>Eat up to {dailyCalGoal} Cal</div>
                      <div className={styles.trackerSub}>{calEaten} Cal eaten today</div>
                    </div>
                    <button
                      type="button"
                      className={styles.addBtn}
                      onClick={() => setCalEaten((c) => c + 150)}
                    >
                      +
                    </button>
                  </div>

                  <div className={styles.trackerRow}>
                    <div>
                      <div className={styles.trackerLabel}>Burn {burnGoal} Cal</div>
                      <div className={styles.trackerSub}>{calBurnt} Cal burnt today</div>
                    </div>
                    <button
                      type="button"
                      className={styles.addBtn}
                      onClick={() => setCalBurnt((c) => c + 50)}
                    >
                      +
                    </button>
                  </div>

                  <div className={styles.trackerRow}>
                    <div>
                      <div className={styles.trackerLabel}>{waterGoal} Glasses of Water</div>
                      <div className={styles.trackerSub}>{waterGlasses} glasses logged</div>
                    </div>
                    <button
                      type="button"
                      className={styles.addBtn}
                      onClick={() => setWaterGlasses((w) => w + 1)}
                    >
                      +
                    </button>
                  </div>

                  <div className={styles.trackerRow}>
                    <div>
                      <div className={styles.trackerLabel}>Sleep Goal: {sleepHours} hrs</div>
                      <div className={styles.trackerSub}>11:00 PM → 7:00 AM</div>
                    </div>
                    <button
                      type="button"
                      className={styles.addBtn}
                      onClick={() => setSleepHours((h) => (h >= 10 ? 7 : h + 1))}
                    >
                      +
                    </button>
                  </div>

                  <div className={styles.downloadCard}>
                    <p className={styles.downloadTitle}>Liked the FitHub preview?</p>
                    <a href={APK_URL} download="Fithub-Fitness-App.apk" className={styles.primaryBtn}>
                      Download the APK Now
                    </a>
                  </div>
                </>
              ) : tab === "Workouts" ? (
                selectedCat && activeExIdx !== null ? (
                  <>
                    <button
                      type="button"
                      className={styles.outlineBtn}
                      onClick={() => {
                        setActiveExIdx(null);
                        setIsPlaying(false);
                      }}
                    >
                      ← Back to {selectedCat}
                    </button>
                    <h2 className={styles.title}>
                      {WORKOUT_CATEGORIES[selectedCat].exercises[activeExIdx].title}
                    </h2>
                    <div className={styles.playerBox}>
                      <img
                        src={WORKOUT_CATEGORIES[selectedCat].img}
                        alt={selectedCat}
                        className={styles.playerImg}
                      />
                      <div className={styles.playerControls}>
                        <button
                          type="button"
                          onClick={() => setIsPlaying((p) => !p)}
                          style={{ background: "none", border: "none", color: "#61b269" }}
                        >
                          {isPlaying ? "❚❚ Pause" : "▶ Play"}
                        </button>
                        <span>00:{timerSec.toString().padStart(2, "0")}</span>
                      </div>
                    </div>
                    <div className={styles.card}>
                      {WORKOUT_CATEGORIES[selectedCat].exercises[activeExIdx].steps.map(
                        (step, idx) => (
                          <p key={idx} className={styles.muted}>
                            {idx + 1}. {step}
                          </p>
                        ),
                      )}
                    </div>
                    <button
                      type="button"
                      className={styles.primaryBtn}
                      onClick={completeExercise}
                    >
                      Complete &amp; Log (+
                      {WORKOUT_CATEGORIES[selectedCat].exercises[activeExIdx].cal} Cal)
                    </button>
                  </>
                ) : selectedCat ? (
                  <>
                    <button
                      type="button"
                      className={styles.outlineBtn}
                      onClick={() => setSelectedCat(null)}
                    >
                      ← All Workouts
                    </button>
                    <h2 className={styles.title}>{selectedCat} Exercises</h2>
                    <div className={styles.grid2}>
                      {WORKOUT_CATEGORIES[selectedCat].exercises.map((ex, i) => (
                        <button
                          key={ex.title}
                          type="button"
                          className={styles.tileCard}
                          onClick={() => startExercise(i)}
                        >
                          <img
                            src={WORKOUT_CATEGORIES[selectedCat].img}
                            alt={ex.title}
                            className={styles.tileImg}
                          />
                          <span className={styles.tileTitle}>
                            ▶ {ex.title} ({ex.sec}s)
                          </span>
                        </button>
                      ))}
                    </div>
                  </>
                ) : (
                  <>
                    <h1 className={styles.title}>Workouts</h1>
                    <div className={styles.grid2}>
                      {(Object.keys(WORKOUT_CATEGORIES) as WorkoutCat[]).map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          className={styles.tileCard}
                          onClick={() => setSelectedCat(cat)}
                        >
                          <img
                            src={WORKOUT_CATEGORIES[cat].img}
                            alt={cat}
                            className={styles.tileImg}
                          />
                          <span className={styles.tileTitle}>{cat}</span>
                        </button>
                      ))}
                    </div>
                  </>
                )
              ) : tab === "Diet" ? (
                <>
                  <h1 className={styles.title}>Choose Your Diet Plan</h1>
                  <div className={styles.grid2}>
                    {DIET_PLANS.map((plan) => (
                      <button
                        key={plan.name}
                        type="button"
                        className={`${styles.tileCard} ${
                          selectedDiet.name === plan.name ? styles.tileActive : ""
                        }`}
                        onClick={() => {
                          setSelectedDiet(plan);
                          setShowApkPrompt(true);
                        }}
                      >
                        <img src={plan.img} alt={plan.name} className={styles.tileImg} />
                        <span className={styles.tileTitle}>{plan.name}</span>
                      </button>
                    ))}
                  </div>
                  <div className={styles.card}>
                    <h2 className={styles.title} style={{ fontSize: 15 }}>
                      {selectedDiet.name}
                    </h2>
                    <p className={styles.muted} style={{ color: "#21984a", fontWeight: 700 }}>
                      {selectedDiet.macro}
                    </p>
                    <p className={styles.muted} style={{ marginTop: 4 }}>
                      {selectedDiet.summary}
                    </p>
                    <p className={styles.muted} style={{ marginTop: 6 }}>
                      <strong>Sample Menu:</strong> {selectedDiet.sample}
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <h1 className={styles.title}>{resolvedName}</h1>
                  <div className={styles.metricsRow}>
                    <div className={styles.metricBox}>
                      <div className={styles.metricVal}>{weightKg}kg</div>
                      <div className={styles.metricLbl}>Current</div>
                    </div>
                    <div className={styles.metricBox}>
                      <div className={styles.metricVal}>{targetWeightKg}kg</div>
                      <div className={styles.metricLbl}>Goal</div>
                    </div>
                    <div className={styles.metricBox}>
                      <div className={styles.metricVal}>{bmi.toFixed(1)}</div>
                      <div className={styles.metricLbl}>BMI</div>
                    </div>
                  </div>
                  <div className={styles.downloadCard}>
                    <p className={styles.downloadTitle}>
                      Liked the FitHub App? Download the APK Now!
                    </p>
                    <p className={styles.muted}>
                      Get the full offline Android APK (with all trackers, workout player, and diet plans).
                    </p>
                    <a href={APK_URL} download="Fithub-Fitness-App.apk" className={styles.primaryBtn}>
                      Download Fithub APK
                    </a>
                  </div>
                  <button
                    type="button"
                    className={styles.outlineBtn}
                    onClick={() => setStage("goals")}
                  >
                    Edit Goals &amp; Recalculate
                  </button>
                </>
              )}
            </section>
          )}
        </div>

        {stage === "app" ? (
          <nav className={styles.bottomNav} aria-label="App navigation">
            {(["Home", "Workouts", "Diet", "Profile"] as Tab[]).map((t) => (
              <button
                key={t}
                type="button"
                className={`${styles.navBtn} ${tab === t ? styles.navActive : ""}`}
                onClick={() => setTab(t)}
              >
                <span>{t === "Home" ? "🏠" : t === "Workouts" ? "🏋️" : t === "Diet" ? "🥗" : "👤"}</span>
                <span>{t}</span>
              </button>
            ))}
          </nav>
        ) : null}
      </main>
    </div>
  );
}
