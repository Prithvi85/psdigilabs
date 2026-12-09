"use client";

import { useState } from "react";
import styles from "./demo.module.css";

type Tab = "Home" | "Explore" | "Activity" | "Profile";
type WorkoutKind = "Walk" | "Strength" | "Yoga";

const tabs: { label: Tab; icon: "home" | "explore" | "activity" | "profile" }[] = [
  { label: "Home", icon: "home" },
  { label: "Explore", icon: "explore" },
  { label: "Activity", icon: "activity" },
  { label: "Profile", icon: "profile" },
];

const workouts: { title: string; kind: WorkoutKind; duration: string; detail: string; color: string }[] = [
  { title: "Morning energy walk", kind: "Walk", duration: "20 min", detail: "Easy pace · Outdoors", color: "mint" },
  { title: "Full body reset", kind: "Strength", duration: "18 min", detail: "Beginner · No equipment", color: "peach" },
  { title: "Unwind & stretch", kind: "Yoga", duration: "12 min", detail: "All levels · At home", color: "lavender" },
];

function AppIcon({ name }: { name: (typeof tabs)[number]["icon"] | "bell" | "arrow" }) {
  const paths = {
    home: <><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" /><path d="M9 21v-6h6v6" /></>,
    explore: <><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5z" /></>,
    activity: <path d="M3 12h4l3-8 4 16 3-8h4" />,
    profile: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
  };

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}

export default function AndroidDemoPage() {
  const [activeTab, setActiveTab] = useState<Tab>("Home");
  const [filter, setFilter] = useState<WorkoutKind | "All">("All");
  const [dailyGoal, setDailyGoal] = useState(8000);
  const [notifications, setNotifications] = useState(true);
  const [reminders, setReminders] = useState(false);
  const [activeWorkout, setActiveWorkout] = useState<string | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [completedWorkouts, setCompletedWorkouts] = useState(3);
  const [notice, setNotice] = useState("");

  const goalProgress = Math.min(Math.round((6240 / dailyGoal) * 100), 100);
  const remainingSteps = dailyGoal - 6240;

  const startWorkout = (title: string) => {
    setActiveWorkout(title);
    setIsPaused(false);
    setActiveTab("Activity");
    setNotice(`${title} is ready. Have a great session!`);
  };

  const finishWorkout = () => {
    setActiveWorkout(null);
    setIsPaused(false);
    setCompletedWorkouts((count) => count + 1);
    setNotice("Session complete. Nice work showing up today!");
  };

  const toggleSetting = (setting: "notifications" | "reminders") => {
    if (setting === "notifications") {
      setNotifications((enabled) => !enabled);
      setNotice(`Push notifications ${notifications ? "turned off" : "turned on"}.`);
    } else {
      setReminders((enabled) => !enabled);
      setNotice(`Daily reminders ${reminders ? "turned off" : "turned on"}.`);
    }
  };

  return (
    <main className={`${styles.app} android-demo-root`}>
      <div className={styles.statusBar} aria-label="Status bar">
        <span>9:41</span>
        <span className={styles.statusIcons} aria-hidden="true">
          <svg viewBox="0 0 20 14" fill="currentColor"><path d="M1 5a13 13 0 0 1 18 0l-2 2a10 10 0 0 0-14 0L1 5Zm3 3a9 9 0 0 1 12 0l-2 2a6 6 0 0 0-8 0L4 8Zm4 4a3 3 0 0 1 4 0l-2 2-2-2Z" /></svg>
          <span className={styles.battery}>92</span>
        </span>
      </div>

      <header className={styles.appBar}>
        <div className={styles.brandMark} aria-hidden="true">s</div>
        <span className={styles.appName}>stride</span>
        <button
          type="button"
          className={styles.iconButton}
          aria-label="Open profile"
          onClick={() => setActiveTab("Profile")}
        >
          <AppIcon name={activeTab === "Profile" ? "profile" : "bell"} />
          {activeTab !== "Profile" ? <span className={styles.notificationDot} /> : null}
        </button>
      </header>

      {notice ? (
        <div className={styles.notice} role="status">
          <span>{notice}</span>
          <button type="button" aria-label="Dismiss message" onClick={() => setNotice("")}>×</button>
        </div>
      ) : null}

      <div className={styles.content} key={activeTab}>
        {activeTab === "Home" ? (
          <section aria-labelledby="home-title" className={styles.screen}>
            <p className={styles.eyebrow}>MONDAY, MAY 20</p>
            <h1 id="home-title" className={styles.greeting}>Good morning, Alex <span aria-hidden="true">☀</span></h1>
            <p className={styles.subheading}>A little movement goes a long way.</p>

            <article className={styles.goalCard}>
              <div className={styles.goalHeader}>
                <div>
                  <p className={styles.cardEyebrow}>TODAY&apos;S MOVEMENT</p>
                  <p className={styles.goalCount}>6,240 <span>/ {dailyGoal.toLocaleString()}</span></p>
                </div>
                <div className={styles.goalBadge} aria-hidden="true">✦</div>
              </div>
              <div
                className={styles.progressTrack}
                role="progressbar"
                aria-label="Daily step goal"
                aria-valuemin={0}
                aria-valuemax={dailyGoal}
                aria-valuenow={Math.min(6240, dailyGoal)}
              >
                <span style={{ width: `${goalProgress}%` }} />
              </div>
              <div className={styles.goalFooter}>
                <span>
                  {remainingSteps > 0
                    ? `${remainingSteps.toLocaleString()} steps to your goal`
                    : `Goal reached · ${(Math.abs(remainingSteps)).toLocaleString()} steps ahead`}
                </span>
                <span>{goalProgress}%</span>
              </div>
            </article>

            <div className={styles.statsRow}>
              <article className={styles.statCard}><span className={styles.statIcon}>🔥</span><strong>5 days</strong><span>current streak</span></article>
              <article className={styles.statCard}><span className={styles.statIcon}>◷</span><strong>32 min</strong><span>active today</span></article>
            </div>

            <div className={styles.sectionHeading}>
              <div><p className={styles.eyebrow}>PICK UP THE PACE</p><h2>Made for today</h2></div>
              <button type="button" className={styles.textButton} onClick={() => setActiveTab("Explore")}>See all</button>
            </div>
            <WorkoutCard workout={workouts[0]} onStart={startWorkout} />
            <button type="button" className={styles.secondaryButton} onClick={() => setActiveTab("Activity")}>
              View your activity <AppIcon name="arrow" />
            </button>
          </section>
        ) : null}

        {activeTab === "Explore" ? (
          <section aria-labelledby="explore-title" className={styles.screen}>
            <p className={styles.eyebrow}>MOVE YOUR WAY</p>
            <h1 id="explore-title" className={styles.screenTitle}>Find your next move</h1>
            <p className={styles.subheading}>Short sessions, made to fit your day.</p>
            <div className={styles.filters} aria-label="Filter workouts">
              {(["All", "Walk", "Strength", "Yoga"] as const).map((kind) => (
                <button
                  type="button"
                  key={kind}
                  className={`${styles.filterChip} ${filter === kind ? styles.filterActive : ""}`}
                  aria-pressed={filter === kind}
                  onClick={() => setFilter(kind)}
                >
                  {kind}
                </button>
              ))}
            </div>
            <div className={styles.workoutList}>
              {workouts.filter((workout) => filter === "All" || workout.kind === filter).map((workout) => (
                <WorkoutCard key={workout.title} workout={workout} onStart={startWorkout} />
              ))}
            </div>
          </section>
        ) : null}

        {activeTab === "Activity" ? (
          <section aria-labelledby="activity-title" className={styles.screen}>
            <p className={styles.eyebrow}>YOUR MOMENTUM</p>
            <h1 id="activity-title" className={styles.screenTitle}>Activity</h1>
            <p className={styles.subheading}>Every step is progress. Keep it up.</p>

            {activeWorkout ? (
              <article className={styles.sessionCard}>
                <div className={styles.sessionTop}><span className={styles.liveIndicator} />{isPaused ? "SESSION PAUSED" : "NOW IN SESSION"}</div>
                <h2>{activeWorkout}</h2>
                <p>{isPaused ? "Take your time. You can pick this back up whenever you’re ready." : "You’ve got this. Stay present and enjoy the movement."}</p>
                <div className={styles.sessionActions}>
                  <button type="button" className={styles.lightButton} onClick={() => setIsPaused((paused) => !paused)}>{isPaused ? "Resume" : "Pause"}</button>
                  <button type="button" className={styles.finishButton} onClick={finishWorkout}>Finish session</button>
                </div>
              </article>
            ) : (
              <article className={styles.emptyCard}>
                <span className={styles.emptyIcon} aria-hidden="true">✦</span>
                <h2>{completedWorkouts ? "You’re building a rhythm" : "Your next win starts here"}</h2>
                <p>{completedWorkouts} sessions completed this week. Choose a quick workout to get moving.</p>
                <button type="button" className={styles.primaryButton} onClick={() => setActiveTab("Explore")}>Explore workouts <AppIcon name="arrow" /></button>
              </article>
            )}

            <article className={styles.weekCard}>
              <div className={styles.sectionHeading}>
                <div><p className={styles.eyebrow}>YOUR WEEK</p><h2>Keep your streak alive</h2></div>
                <span className={styles.weekTotal}>3 / 5 days</span>
              </div>
              <div className={styles.weekBars} aria-label="Weekly movement: Monday through Sunday">
                {[42, 70, 54, 88, 30, 18, 12].map((height, index) => (
                  <div className={styles.weekDay} key={`${index}-${["M", "T", "W", "T", "F", "S", "S"][index]}`}>
                    <span className={styles.barTrack}><i style={{ height: `${height}%` }} /></span>
                    <span>{["M", "T", "W", "T", "F", "S", "S"][index]}</span>
                  </div>
                ))}
              </div>
            </article>
          </section>
        ) : null}

        {activeTab === "Profile" ? (
          <section aria-labelledby="profile-title" className={styles.screen}>
            <p className={styles.eyebrow}>YOUR SPACE</p>
            <h1 id="profile-title" className={styles.screenTitle}>Profile</h1>
            <article className={styles.profileCard}>
              <div className={styles.avatar}>A</div>
              <div><h2>Alex Morgan</h2><p>Finding my own pace since May 2024</p></div>
              <span className={styles.profileArrow} aria-hidden="true">›</span>
            </article>

            <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>YOUR ROUTINE</p><h2>Daily movement goal</h2></div></div>
            <article className={styles.preferenceCard}>
              <div><strong>{dailyGoal.toLocaleString()} steps</strong><span>A goal that moves with you</span></div>
              <button
                type="button"
                className={styles.goalAdjust}
                aria-label="Change daily movement goal"
                onClick={() => setDailyGoal((goal) => goal === 6000 ? 8000 : goal === 8000 ? 10000 : 6000)}
              >
                Change
              </button>
            </article>

            <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>PREFERENCES</p><h2>Make it yours</h2></div></div>
            <div className={styles.settingsCard}>
              <SettingRow label="Push notifications" detail="Helpful updates about your progress" enabled={notifications} onToggle={() => toggleSetting("notifications")} />
              <SettingRow label="Daily reminders" detail="A gentle nudge to get moving" enabled={reminders} onToggle={() => toggleSetting("reminders")} />
            </div>
            <p className={styles.version}>STRIDE · YOUR PERSONAL MOVEMENT SPACE</p>
          </section>
        ) : null}
      </div>

      <nav className={styles.bottomNav} aria-label="App navigation">
        {tabs.map((tab) => (
          <button
            type="button"
            key={tab.label}
            className={`${styles.navButton} ${activeTab === tab.label ? styles.navActive : ""}`}
            aria-current={activeTab === tab.label ? "page" : undefined}
            onClick={() => { setActiveTab(tab.label); setNotice(""); }}
          >
            <AppIcon name={tab.icon} />
            <span>{tab.label}</span>
          </button>
        ))}
      </nav>
      <div className={styles.gestureBar} aria-hidden="true"><span /></div>
    </main>
  );
}

function WorkoutCard({
  workout,
  onStart,
}: {
  workout: (typeof workouts)[number];
  onStart: (title: string) => void;
}) {
  return (
    <article className={`${styles.workoutCard} ${styles[workout.color]}`}>
      <div className={styles.workoutArt} aria-hidden="true">
        <span>{workout.kind === "Walk" ? "↗" : workout.kind === "Strength" ? "✳" : "☼"}</span>
      </div>
      <div className={styles.workoutInfo}>
        <span className={styles.workoutType}>{workout.kind} <i /> {workout.duration}</span>
        <h3>{workout.title}</h3>
        <p>{workout.detail}</p>
      </div>
      <button type="button" className={styles.playButton} aria-label={`Start ${workout.title}`} onClick={() => onStart(workout.title)}>▶</button>
    </article>
  );
}

function SettingRow({
  label,
  detail,
  enabled,
  onToggle,
}: {
  label: string;
  detail: string;
  enabled: boolean;
  onToggle: () => void;
}) {
  return (
    <div className={styles.settingRow}>
      <div><strong>{label}</strong><span>{detail}</span></div>
      <button
        type="button"
        className={`${styles.switch} ${enabled ? styles.switchOn : ""}`}
        role="switch"
        aria-checked={enabled}
        aria-label={label}
        onClick={onToggle}
      >
        <span />
      </button>
    </div>
  );
}
