(() => {
  "use strict";

  const STORAGE_KEY = "ironRoutine_v2_state";
  const BACKUP_KEY = "ironRoutine_v2_backup";
  const SCHEMA_VERSION = 2;
  const DOW_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  const PROGRAM = [
    {
      id: "push_a",
      shortCode: "Push A",
      title: "Push A — Incline & Overhead",
      focus: "Upper chest, front/side delts & triceps long head",
      cardio: "20–25 min incline treadmill walk (5–8% incline) or moderate stationary bike after lifting.",
      exercises: [
        { id: "incline_db_press", name: "Incline Dumbbell Press", sets: 3, minReps: 8, maxReps: 10, restSec: 120, defaultW: 10, step: 2.5, unit: "kg/hand", compound: true },
        { id: "flat_mach_press", name: "Flat Machine Chest Press", sets: 3, minReps: 8, maxReps: 10, restSec: 105, defaultW: 7.5, step: 2.5, unit: "kg/side", compound: false },
        { id: "seated_db_ohp", name: "Seated DB Overhead Press", sets: 3, minReps: 8, maxReps: 10, restSec: 105, defaultW: 10, step: 2.5, unit: "kg/hand", compound: false },
        { id: "cable_lat_raise", name: "Cable Lateral Raise", sets: 4, minReps: 12, maxReps: 15, restSec: 60, defaultW: 5, step: 2.5, unit: "kg", compound: false },
        { id: "oh_cable_tri", name: "Overhead Cable Triceps Ext", sets: 3, minReps: 10, maxReps: 12, restSec: 75, defaultW: 15, step: 2.5, unit: "kg", compound: false }
      ]
    },
    {
      id: "pull_a",
      shortCode: "Pull A",
      title: "Pull A — Width & Upper Back",
      focus: "Lats, mid-back thickness, rear delts & biceps",
      cardio: "20–25 min stationary bike (optional: finish last 12 min with 4 rounds of 1 min hard / 2 min easy).",
      exercises: [
        { id: "wide_lat_pd", name: "Wide-Grip Lat Pulldown", sets: 3, minReps: 8, maxReps: 10, restSec: 120, defaultW: 40, step: 5, unit: "kg", compound: true },
        { id: "chest_supp_row", name: "Chest-Supported Row", sets: 3, minReps: 8, maxReps: 10, restSec: 105, defaultW: 12.5, step: 2.5, unit: "kg/side", compound: false },
        { id: "seated_cable_row", name: "Seated Cable Row (Neutral)", sets: 3, minReps: 10, maxReps: 12, restSec: 90, defaultW: 40, step: 5, unit: "kg", compound: false },
        { id: "rev_pec_deck", name: "Reverse Pec Deck Fly", sets: 3, minReps: 12, maxReps: 15, restSec: 60, defaultW: 25, step: 5, unit: "kg", compound: false },
        { id: "incline_db_curl", name: "Incline Dumbbell Curl", sets: 3, minReps: 10, maxReps: 12, restSec: 75, defaultW: 7.5, step: 2.5, unit: "kg/hand", compound: false }
      ]
    },
    {
      id: "legs_a",
      shortCode: "Legs A",
      title: "Legs A — Quads & Posterior Chain",
      focus: "Heavy quads, hamstrings & calves",
      cardio: "15 min easy, low-resistance spin on the stationary bike to flush leg fatigue.",
      exercises: [
        { id: "leg_press_mid", name: "45° Leg Press (Mid-Low Foot)", sets: 4, minReps: 8, maxReps: 10, restSec: 150, defaultW: 65, step: 5, unit: "kg", compound: true },
        { id: "db_rdl", name: "Dumbbell Romanian Deadlift", sets: 3, minReps: 8, maxReps: 10, restSec: 120, defaultW: 15, step: 2.5, unit: "kg/hand", compound: false },
        { id: "leg_ext", name: "Leg Extension Machine", sets: 3, minReps: 12, maxReps: 15, restSec: 75, defaultW: 45, step: 5, unit: "kg", compound: false },
        { id: "leg_curl", name: "Seated / Lying Leg Curl", sets: 3, minReps: 10, maxReps: 12, restSec: 90, defaultW: 65, step: 5, unit: "kg", compound: false },
        { id: "calf_raise", name: "Standing / Machine Calf Raise", sets: 4, minReps: 12, maxReps: 15, restSec: 60, defaultW: 17.5, step: 2.5, unit: "kg", compound: false }
      ]
    },
    {
      id: "push_b",
      shortCode: "Push B",
      title: "Push B — Flat Strength & Chest Stretch",
      focus: "Horizontal press power, side delts & triceps",
      cardio: "20–25 min incline treadmill walk (5–8% incline) or moderate stationary bike.",
      exercises: [
        { id: "flat_bench", name: "Barbell / Smith Bench Press", sets: 3, minReps: 6, maxReps: 8, restSec: 150, defaultW: 7.5, step: 2.5, unit: "kg/side", compound: true },
        { id: "incline_db_press", name: "Incline DB / Machine Press", sets: 3, minReps: 10, maxReps: 12, restSec: 105, defaultW: 10, step: 2.5, unit: "kg/hand", compound: false },
        { id: "pec_deck", name: "Pec Deck Chest Fly", sets: 3, minReps: 12, maxReps: 15, restSec: 75, defaultW: 25, step: 5, unit: "kg", compound: false },
        { id: "seated_db_lat", name: "Seated DB Lateral Raise", sets: 4, minReps: 12, maxReps: 15, restSec: 60, defaultW: 5, step: 2.5, unit: "kg/hand", compound: false },
        { id: "rope_pushdown", name: "Cable Rope Triceps Pushdown", sets: 3, minReps: 10, maxReps: 12, restSec: 75, defaultW: 35, step: 5, unit: "kg", compound: false }
      ]
    },
    {
      id: "pull_b",
      shortCode: "Pull B",
      title: "Pull B — Thickness & Arm Density",
      focus: "Lower lats, upper back, posture & forearms",
      cardio: "20–25 min moderate stationary bike after lifting.",
      exercises: [
        { id: "vbar_pd", name: "Close V-Bar Lat Pulldown", sets: 3, minReps: 8, maxReps: 10, restSec: 120, defaultW: 40, step: 5, unit: "kg", compound: true },
        { id: "wide_cable_row", name: "Wide-Grip Seated Cable Row", sets: 3, minReps: 10, maxReps: 12, restSec: 90, defaultW: 40, step: 5, unit: "kg", compound: false },
        { id: "sa_db_row", name: "Single-Arm Dumbbell Row", sets: 3, minReps: 10, maxReps: 12, restSec: 90, defaultW: 15, step: 2.5, unit: "kg", compound: false },
        { id: "face_pull", name: "Cable Face Pull", sets: 3, minReps: 12, maxReps: 15, restSec: 60, defaultW: 25, step: 5, unit: "kg", compound: false },
        { id: "hammer_curl", name: "Dumbbell Hammer Curl", sets: 3, minReps: 10, maxReps: 12, restSec: 75, defaultW: 12.5, step: 2.5, unit: "kg/hand", compound: false }
      ]
    },
    {
      id: "legs_b",
      shortCode: "Legs B",
      title: "Legs B — Glutes, Hams & Balance",
      focus: "Single-leg power, glutes, hamstrings & calves",
      cardio: "Skip gym cardio today — hit 8,000–10,000+ daily steps so your legs recover cleanly.",
      exercises: [
        { id: "leg_press_high", name: "High-Foot Leg Press", sets: 3, minReps: 10, maxReps: 12, restSec: 135, defaultW: 60, step: 5, unit: "kg", compound: true },
        { id: "bulgarian_split", name: "Bulgarian Split Squat", sets: 3, minReps: 8, maxReps: 10, restSec: 90, defaultW: 10, step: 2.5, unit: "kg/hand", compound: false },
        { id: "leg_curl", name: "Seated / Lying Leg Curl", sets: 3, minReps: 10, maxReps: 12, restSec: 90, defaultW: 65, step: 5, unit: "kg", compound: false },
        { id: "leg_ext", name: "Leg Extension Machine", sets: 3, minReps: 12, maxReps: 15, restSec: 75, defaultW: 45, step: 5, unit: "kg", compound: false },
        { id: "calf_raise", name: "Standing / Machine Calf Raise", sets: 4, minReps: 12, maxReps: 15, restSec: 60, defaultW: 17.5, step: 2.5, unit: "kg", compound: false }
      ]
    }
  ];

  function todayISO(offsetDays = 0) {
    const d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() + offsetDays);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function parseISO(iso) {
    if (!iso || typeof iso !== "string") return null;
    const parts = iso.split("-").map(Number);
    if (parts.length !== 3 || parts.some(Number.isNaN)) return null;
    return new Date(parts[0], parts[1] - 1, parts[2], 12, 0, 0, 0);
  }

  function daysBetween(isoA, isoB) {
    const a = parseISO(isoA);
    const b = parseISO(isoB);
    if (!a || !b) return 0;
    return Math.round((b.getTime() - a.getTime()) / 86400000);
  }

  function formatReadableDate(iso) {
    const d = parseISO(iso);
    if (!d) return iso || "";
    return `${DOW_SHORT[d.getDay()]}, ${MONTHS[d.getMonth()]} ${d.getDate()}`;
  }

  function addDaysISO(iso, days) {
    const d = parseISO(iso) || new Date();
    d.setDate(d.getDate() + days);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function roundToStep(val, step = 2.5) {
    return Math.max(0, Math.round(val / step) * step);
  }

  function buildDefaultCalibration() {
    const map = {};
    PROGRAM.forEach((sess) => {
      sess.exercises.forEach((ex) => {
        if (!map[ex.id]) {
          map[ex.id] = {
            weight: ex.defaultW,
            targetReps: ex.minReps,
            status: "push",
            hint: `Calibrated baseline: ${ex.defaultW} ${ex.unit} × ${ex.minReps}–${ex.maxReps}`,
            missedStreak: 0
          };
        }
      });
    });
    return map;
  }

  function buildDefaultState() {
    const today = todayISO();
    return {
      schemaVersion: SCHEMA_VERSION,
      nextSessionIndex: 0,
      selectedSessionIndex: null,
      preferredRestDays: [0, 3],
      calibration: buildDefaultCalibration(),
      history: [],
      weights: [{ date: today, kg: 119.0 }],
      grooming: {
        lastBeardTrim: addDaysISO(today, -5),
        beardInterval: 6,
        lastHaircut: addDaysISO(today, -20),
        haircutInterval: 25
      },
      draft: null,
      timerEndAt: null
    };
  }

  function sanitizeState(raw) {
    const base = buildDefaultState();
    if (!raw || typeof raw !== "object") return base;
    const clean = { ...base };
    if (Number.isInteger(raw.nextSessionIndex) && raw.nextSessionIndex >= 0 && raw.nextSessionIndex < PROGRAM.length) {
      clean.nextSessionIndex = raw.nextSessionIndex;
    }
    if (raw.selectedSessionIndex === null || (Number.isInteger(raw.selectedSessionIndex) && raw.selectedSessionIndex >= 0 && raw.selectedSessionIndex < PROGRAM.length)) {
      clean.selectedSessionIndex = raw.selectedSessionIndex;
    }
    if (Array.isArray(raw.preferredRestDays)) {
      clean.preferredRestDays = raw.preferredRestDays.filter((d) => Number.isInteger(d) && d >= 0 && d <= 6);
    }
    if (raw.calibration && typeof raw.calibration === "object") {
      Object.keys(clean.calibration).forEach((exId) => {
        const c = raw.calibration[exId];
        if (c && typeof c === "object") {
          clean.calibration[exId] = {
            weight: Number.isFinite(Number(c.weight)) ? Number(c.weight) : clean.calibration[exId].weight,
            targetReps: Number.isFinite(Number(c.targetReps)) ? Number(c.targetReps) : clean.calibration[exId].targetReps,
            status: ["up", "push", "hold"].includes(c.status) ? c.status : "push",
            hint: typeof c.hint === "string" ? c.hint : clean.calibration[exId].hint,
            missedStreak: Number.isInteger(c.missedStreak) ? c.missedStreak : 0
          };
        }
      });
    }
    if (Array.isArray(raw.history)) {
      clean.history = raw.history.filter((h) => h && typeof h === "object" && typeof h.date === "string" && typeof h.sessionId === "string");
    }
    if (Array.isArray(raw.weights) && raw.weights.length > 0) {
      clean.weights = raw.weights
        .filter((w) => w && typeof w.date === "string" && Number.isFinite(Number(w.kg)))
        .map((w) => ({ date: w.date, kg: Number(w.kg) }))
        .sort((a, b) => a.date.localeCompare(b.date));
    }
    if (raw.grooming && typeof raw.grooming === "object") {
      clean.grooming = {
        lastBeardTrim: parseISO(raw.grooming.lastBeardTrim) ? raw.grooming.lastBeardTrim : base.grooming.lastBeardTrim,
        beardInterval: Number(raw.grooming.beardInterval) || 6,
        lastHaircut: parseISO(raw.grooming.lastHaircut) ? raw.grooming.lastHaircut : base.grooming.lastHaircut,
        haircutInterval: Number(raw.grooming.haircutInterval) || 25
      };
    }
    if (raw.draft && typeof raw.draft === "object" && typeof raw.draft.sessionId === "string") {
      clean.draft = raw.draft;
    }
    if (Number.isFinite(Number(raw.timerEndAt)) && Number(raw.timerEndAt) > Date.now()) {
      clean.timerEndAt = Number(raw.timerEndAt);
    }
    return clean;
  }

  let storageAvailable = true;
  function loadState() {
    try {
      const primary = localStorage.getItem(STORAGE_KEY);
      if (primary) return sanitizeState(JSON.parse(primary));
      const mirror = localStorage.getItem(BACKUP_KEY);
      if (mirror) return sanitizeState(JSON.parse(mirror));
    } catch (_) {
      try {
        const mirror = localStorage.getItem(BACKUP_KEY);
        if (mirror) return sanitizeState(JSON.parse(mirror));
      } catch (__) {
        storageAvailable = false;
      }
    }
    return buildDefaultState();
  }

  function saveState() {
    if (!storageAvailable) return;
    try {
      const payload = JSON.stringify(state);
      localStorage.setItem(STORAGE_KEY, payload);
      if (localStorage.getItem(STORAGE_KEY) === payload) {
        localStorage.setItem(BACKUP_KEY, payload);
      }
    } catch (_) {
      storageAvailable = false;
      const warn = document.getElementById("storage-warning");
      if (warn) warn.classList.remove("hidden");
    }
  }

  let state = loadState();
  let timerInterval = null;
  let toastTimeout = null;

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => el.classList.add("hidden"), 2800);
  }

  function getActiveSessionIndex() {
    return state.selectedSessionIndex !== null ? state.selectedSessionIndex : state.nextSessionIndex;
  }

  function getActiveSession() {
    return PROGRAM[getActiveSessionIndex()] || PROGRAM[0];
  }

  function ensureDraftForSession(session) {
    if (state.draft && state.draft.sessionId === session.id) return state.draft;
    const exercises = {};
    session.exercises.forEach((ex) => {
      const cal = state.calibration[ex.id] || { weight: ex.defaultW, targetReps: ex.minReps };
      exercises[ex.id] = Array.from({ length: ex.sets }, () => ({
        w: String(cal.weight),
        r: String(cal.targetReps),
        done: false
      }));
    });
    state.draft = { sessionId: session.id, date: todayISO(), exercises, cardioMin: "", steps: "" };
    saveState();
    return state.draft;
  }

  function autoCalibrateSession(session, draft) {
    let leveledUp = 0;
    session.exercises.forEach((ex) => {
      const rows = (draft.exercises && draft.exercises[ex.id]) || [];
      const valid = rows
        .map((row) => ({ w: parseFloat(row.w), r: parseInt(row.r, 10), done: Boolean(row.done) }))
        .filter((row) => Number.isFinite(row.w) && Number.isFinite(row.r) && row.r > 0);
      if (valid.length === 0) return;

      const prev = state.calibration[ex.id] || { weight: ex.defaultW, targetReps: ex.minReps, missedStreak: 0 };
      const topWeight = Math.max(...valid.map((v) => v.w));
      const allHitMax = valid.length >= ex.sets && valid.every((v) => v.r >= ex.maxReps && v.w >= topWeight);
      const allHitMin = valid.every((v) => v.r >= ex.minReps);
      const avgReps = Math.round(valid.reduce((sum, v) => sum + v.r, 0) / valid.length);

      if (allHitMax) {
        const nextW = roundToStep(topWeight + ex.step, ex.step);
        state.calibration[ex.id] = {
          weight: nextW,
          targetReps: ex.minReps,
          status: "up",
          hint: `Auto-calibrated +${ex.step} kg → hit ${nextW} ${ex.unit} × ${ex.minReps}+`,
          missedStreak: 0
        };
        leveledUp += 1;
      } else if (allHitMin) {
        const nextTarget = Math.min(ex.maxReps, avgReps + 1);
        state.calibration[ex.id] = {
          weight: topWeight,
          targetReps: nextTarget,
          status: "push",
          hint: `Hold ${topWeight} ${ex.unit} → push toward ${nextTarget} reps`,
          missedStreak: 0
        };
      } else {
        const streak = (prev.missedStreak || 0) + 1;
        if (streak >= 2 && topWeight > ex.step) {
          const resetW = roundToStep(topWeight - ex.step, ex.step);
          state.calibration[ex.id] = {
            weight: resetW,
            targetReps: ex.minReps,
            status: "hold",
            hint: `Reset to ${resetW} ${ex.unit} to rebuild clean reps`,
            missedStreak: 0
          };
        } else {
          state.calibration[ex.id] = {
            weight: topWeight,
            targetReps: ex.minReps,
            status: "hold",
            hint: `Stabilize ${topWeight} ${ex.unit} — reach ${ex.minReps} clean reps/set`,
            missedStreak: streak
          };
        }
      }
    });
    return leveledUp;
  }

  function startRestTimer(seconds) {
    state.timerEndAt = Date.now() + seconds * 1000;
    saveState();
    updateTimerUI();
    if (!timerInterval) timerInterval = setInterval(updateTimerUI, 500);
  }

  function clearRestTimer() {
    state.timerEndAt = null;
    saveState();
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    const pill = document.getElementById("timer-pill");
    if (pill) pill.classList.add("hidden");
  }

  function updateTimerUI() {
    const pill = document.getElementById("timer-pill");
    const disp = document.getElementById("timer-display");
    if (!pill || !disp) return;
    if (!state.timerEndAt) {
      pill.classList.add("hidden");
      return;
    }
    const remainingMs = state.timerEndAt - Date.now();
    if (remainingMs <= 0) {
      clearRestTimer();
      if (navigator.vibrate) navigator.vibrate([180, 90, 180]);
      showToast("Rest complete — next set!");
      return;
    }
    const totalSec = Math.ceil(remainingMs / 1000);
    disp.textContent = `${Math.floor(totalSec / 60)}:${String(totalSec % 60).padStart(2, "0")}`;
    pill.classList.remove("hidden");
  }

  function renderHeader() {
    const sub = document.getElementById("header-subtitle");
    if (sub) sub.textContent = `${formatReadableDate(todayISO())} · Queue: ${PROGRAM[state.nextSessionIndex].shortCode}`;
  }

  function renderLookahead() {
    const strip = document.getElementById("lookahead-strip");
    if (!strip) return;
    strip.innerHTML = "";
    const today = todayISO();
    const trainedToday = state.history.some((h) => h.date === today);
    let queuePtr = state.nextSessionIndex;
    for (let i = 0; i < 7; i++) {
      const iso = todayISO(i);
      const dow = parseISO(iso).getDay();
      const isRest = state.preferredRestDays.includes(dow);
      let label = "Rest";
      let restClass = "is-rest";
      if (i === 0 && trainedToday) {
        label = "Done";
        restClass = "";
      } else if (i === 0 && state.selectedSessionIndex !== null) {
        label = PROGRAM[state.selectedSessionIndex].shortCode;
        restClass = "";
        queuePtr = (state.selectedSessionIndex + 1) % PROGRAM.length;
      } else if (!isRest) {
        label = PROGRAM[queuePtr].shortCode;
        queuePtr = (queuePtr + 1) % PROGRAM.length;
        restClass = "";
      }
      const chip = document.createElement("div");
      chip.className = `day-chip ${i === 0 ? "is-today" : ""} ${restClass}`;
      chip.innerHTML = `<span class="day-chip-dow">${i === 0 ? "Today" : DOW_SHORT[dow]}</span><span class="day-chip-code">${label}</span>`;
      strip.appendChild(chip);
    }
  }

  function renderWorkoutTab() {
    const session = getActiveSession();
    const draft = ensureDraftForSession(session);
    const today = todayISO();

    const switcher = document.getElementById("session-switcher");
    switcher.innerHTML = PROGRAM.map((s, idx) => {
      const tag = idx === state.nextSessionIndex ? " (Up Next)" : "";
      return `<option value="${idx}" ${idx === getActiveSessionIndex() ? "selected" : ""}>${s.shortCode}${tag}</option>`;
    }).join("");

    document.getElementById("next-badge").textContent =
      getActiveSessionIndex() === state.nextSessionIndex ? "AUTO UP NEXT" : "MANUAL SWAP";
    document.getElementById("session-title").textContent = session.title;
    document.getElementById("session-focus").textContent = session.focus;

    const last = state.history[state.history.length - 1];
    const hintEl = document.getElementById("session-hint");
    const comebackEl = document.getElementById("comeback-banner");
    const recoveryEl = document.getElementById("recovery-banner");
    comebackEl.classList.add("hidden");
    recoveryEl.classList.add("hidden");

    if (!last) {
      hintEl.textContent = "Calibrated from your previous strength log. Complete this session to auto-advance to Pull A.";
    } else {
      const gap = daysBetween(last.date, today);
      const nextAfter = PROGRAM[(getActiveSessionIndex() + 1) % PROGRAM.length].shortCode;
      if (gap === 0) hintEl.textContent = `Logged ${last.shortCode} today. Queue: ${session.shortCode} → ${nextAfter}.`;
      else if (gap === 1) hintEl.textContent = `Last session: ${last.shortCode} yesterday. After today comes ${nextAfter}.`;
      else hintEl.textContent = `Last session: ${last.shortCode} (${gap} days ago). Missed days never break the plan — ${session.shortCode} waited for you, then ${nextAfter}.`;
      if (gap >= 14) {
        comebackEl.textContent = `Welcome back (${gap} days off): Ease joints back in by knocking ~10% off working weights for today.`;
        comebackEl.classList.remove("hidden");
      }
      const recent7 = state.history.filter((h) => daysBetween(h.date, today) <= 6).length;
      const last3Dates = new Set(state.history.slice(-3).map((h) => h.date));
      const threeStraight = last3Dates.has(todayISO(-1)) && last3Dates.has(todayISO(-2)) && last3Dates.has(todayISO(-3));
      if ((threeStraight || recent7 >= 5) && gap > 0) {
        recoveryEl.textContent = `Recovery hint: ${recent7} sessions in 7 days. A rest day (10k steps + sleep) keeps lifts climbing.`;
        recoveryEl.classList.remove("hidden");
      }
    }

    renderLookahead();

    const list = document.getElementById("exercise-list");
    list.innerHTML = "";
    session.exercises.forEach((ex, exIdx) => {
      const cal = state.calibration[ex.id] || { weight: ex.defaultW, targetReps: ex.minReps, status: "push", hint: "" };
      const rows = draft.exercises[ex.id] || [];
      const card = document.createElement("article");
      card.className = "card ex-card";

      let warmupHTML = "";
      if (ex.compound && exIdx === 0 && cal.weight > 0) {
        const w50 = roundToStep(cal.weight * 0.5, ex.step);
        const w75 = roundToStep(cal.weight * 0.75, ex.step);
        warmupHTML = `<div class="warmup-note">Auto warm-up before working sets: <strong>${w50} ${ex.unit} × 8</strong>, then <strong>${w75} ${ex.unit} × 5</strong>.</div>`;
      }

      const setsHTML = rows.map((row, sIdx) => `
        <div class="set-row ${row.done ? "done" : ""}">
          <span class="set-num">S${sIdx + 1}</span>
          <div class="num-input-wrap">
            <input type="number" inputmode="decimal" step="0.5" min="0" data-ex="${ex.id}" data-set="${sIdx}" data-field="w" value="${row.w}" />
            <span class="unit-tag">kg</span>
          </div>
          <div class="num-input-wrap">
            <input type="number" inputmode="numeric" min="0" max="50" data-ex="${ex.id}" data-set="${sIdx}" data-field="r" value="${row.r}" />
            <span class="unit-tag">rep</span>
          </div>
          <button type="button" class="btn-set-log ${row.done ? "logged" : ""}" data-log-ex="${ex.id}" data-log-set="${sIdx}" data-rest="${ex.restSec}">
            ${row.done ? "Done" : "Log"}
          </button>
        </div>
      `).join("");

      card.innerHTML = `
        <div class="ex-header">
          <div>
            <h3 class="ex-name">${ex.name}</h3>
            <div class="ex-meta">${ex.sets} working sets · ${ex.minReps}–${ex.maxReps} reps · Rest ${Math.floor(ex.restSec / 60)}m ${ex.restSec % 60 ? (ex.restSec % 60) + "s" : ""} · ${ex.unit}</div>
          </div>
        </div>
        <div class="ex-hint ${cal.status}">${cal.hint}</div>
        ${warmupHTML}
        <div class="sets-table">${setsHTML}</div>
      `;
      list.appendChild(card);
    });

    document.getElementById("cardio-prescription").textContent = session.cardio;
    document.getElementById("input-cardio-min").value = draft.cardioMin || "";
    document.getElementById("input-steps").value = draft.steps || "";
  }

  function renderTodayTab() {
    const today = todayISO();
    const dow = parseISO(today).getDay();
    document.getElementById("today-date-heading").textContent = `Today · ${formatReadableDate(today)}`;

    const dueContainer = document.getElementById("today-due-text");
    const items = [];
    const beardElapsed = daysBetween(state.grooming.lastBeardTrim, today);
    const beardLeft = state.grooming.beardInterval - beardElapsed;
    if (beardLeft <= 0) {
      items.push(`<div class="due-item urgent"><p><strong>Beard &amp; Neckline Trim due today</strong> (${beardElapsed} days since last trim).</p><button class="btn-link" data-groom="beard" type="button">Mark beard trimmed today</button></div>`);
    } else if (beardLeft === 1) {
      items.push(`<div class="due-item"><p><strong>Heads up:</strong> Beard &amp; neckline trim is due tomorrow.</p></div>`);
    }

    const hairElapsed = daysBetween(state.grooming.lastHaircut, today);
    const hairLeft = state.grooming.haircutInterval - hairElapsed;
    if (hairLeft <= 0) {
      items.push(`<div class="due-item urgent"><p><strong>Haircut due</strong> (${hairElapsed} days since last cut).</p><button class="btn-link" data-groom="haircut" type="button">Mark haircut done today</button></div>`);
    } else if (hairLeft <= 2) {
      items.push(`<div class="due-item"><p><strong>Haircut coming up:</strong> Due in ${hairLeft} day${hairLeft === 1 ? "" : "s"}.</p></div>`);
    }

    if ([1, 3, 5].includes(dow)) {
      items.push(`<div class="due-item"><p><strong>Hair wash day:</strong> Massage shampoo gently into your scalp and condition lengths.</p></div>`);
    } else {
      items.push(`<div class="due-item"><p><strong>Hair care today:</strong> Skip shampoo — rinse thoroughly with lukewarm or cool water.</p></div>`);
    }
    if (dow === 3 || dow === 0) {
      items.push(`<div class="due-item"><p><strong>Exfoliation night:</strong> Gentle salicylic wash or chemical exfoliant, then moisturize.</p></div>`);
    }
    if (dow === 0) {
      items.push(`<div class="due-item urgent"><p><strong>Sunday clean reset:</strong> Fresh pillowcase, trim nails short and neat, protect sleep.</p></div>`);
    }
    dueContainer.innerHTML = items.join("");

    const isCoreDay = [1, 2, 4, 5].includes(dow);
    document.getElementById("today-core-text").innerHTML = `
      <p><strong>${isCoreDay ? "Scheduled today (4×/week home session):" : "Optional recovery day:"}</strong></p>
      <p>1. <strong>Hollow Body Hold:</strong> 3 × 20–40 sec · 2. <strong>Slow Reverse Crunches:</strong> 3 × 10–12 · 3. <strong>Side Plank:</strong> 3 × 30–45 sec/side · 4. <strong>Glute Bridge March:</strong> 3 × 12 · 5. <strong>Prone Y-T-W Raises:</strong> 3 × 8 · 6. <strong>Wall Angels:</strong> 2 × 10.</p>
    `;

    const nextBeard = addDaysISO(state.grooming.lastBeardTrim, state.grooming.beardInterval);
    const nextHair = addDaysISO(state.grooming.lastHaircut, state.grooming.haircutInterval);
    document.getElementById("upcoming-grooming-text").innerHTML = `
      <p><strong>Next beard trim:</strong> ${formatReadableDate(nextBeard)} · <button class="btn-link" data-groom="beard" type="button">Reset to today</button></p>
      <p><strong>Next haircut:</strong> ${formatReadableDate(nextHair)} · <button class="btn-link" data-groom="haircut" type="button">Reset to today</button></p>
      <p><strong>Cadence:</strong> Shampoo Mon/Wed/Fri · Exfoliate Wed/Sun · Pillowcase &amp; nails Sundays.</p>
    `;
  }

  function renderWeightChart() {
    const wrap = document.getElementById("weight-chart-wrap");
    const pts = state.weights.slice(-20);
    if (!pts.length) {
      wrap.innerHTML = `<span class="muted">Log your weight to start your trend line.</span>`;
      return;
    }
    const w = 320, h = 130, padX = 28, padY = 20;
    const kgs = pts.map((p) => p.kg);
    const minKg = Math.min(...kgs) - 0.8;
    const span = Math.max(1, Math.max(...kgs) + 0.8 - minKg);
    const coords = pts.map((p, idx) => ({
      x: pts.length === 1 ? w / 2 : padX + (idx / (pts.length - 1)) * (w - padX * 2),
      y: h - padY - ((p.kg - minKg) / span) * (h - padY * 2),
      kg: p.kg
    }));
    const polyline = coords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(" ");
    const dots = coords.map((c) => `<circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="3.8" fill="#22c55e" />`).join("");
    const first = coords[0], last = coords[coords.length - 1];
    wrap.innerHTML = `
      <svg viewBox="0 0 ${w} ${h}" width="100%" height="130" role="img" aria-label="Weight trend chart">
        <line x1="${padX}" y1="${h - padY}" x2="${w - padX}" y2="${h - padY}" stroke="#263045" stroke-width="1" />
        ${coords.length > 1 ? `<polyline fill="none" stroke="#22c55e" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" points="${polyline}" />` : ""}
        ${dots}
        <text x="${first.x}" y="${Math.max(12, first.y - 8)}" fill="#93a1b8" font-size="10" text-anchor="middle">${first.kg.toFixed(1)} kg</text>
        ${coords.length > 1 ? `<text x="${last.x}" y="${Math.max(12, last.y - 8)}" fill="#eef2f8" font-size="11" font-weight="700" text-anchor="middle">${last.kg.toFixed(1)} kg</text>` : ""}
      </svg>
    `;
  }

  function renderProgressTab() {
    const today = todayISO();
    const recent7 = state.history.filter((h) => daysBetween(h.date, today) <= 6).length;
    const latestW = state.weights[state.weights.length - 1];
    document.getElementById("stat-total").textContent = String(state.history.length);
    document.getElementById("stat-week").textContent = `${recent7} / 5`;
    document.getElementById("stat-weight").textContent = latestW ? `${latestW.kg.toFixed(1)} kg` : "—";
    renderWeightChart();

    document.getElementById("rest-day-picker").innerHTML = DOW_SHORT.map((name, idx) => {
      const isRest = state.preferredRestDays.includes(idx);
      return `<button type="button" class="day-toggle ${isRest ? "rest-on" : ""}" data-rest-dow="${idx}">${name}</button>`;
    }).join("");

    const histEl = document.getElementById("history-list");
    const undoBtn = document.getElementById("btn-undo-last");
    if (!state.history.length) {
      undoBtn.classList.add("hidden");
      histEl.innerHTML = `<p class="muted">No completed sessions yet.</p>`;
    } else {
      undoBtn.classList.remove("hidden");
      histEl.innerHTML = state.history.slice(-10).reverse().map((h) => {
        const extras = [];
        if (h.cardioMin) extras.push(`${h.cardioMin}m cardio`);
        if (h.steps) extras.push(`${Number(h.steps).toLocaleString()} steps`);
        if (h.leveledUp > 0) extras.push(`${h.leveledUp} lift(s) calibrated up`);
        return `<div class="hist-item"><div class="hist-top"><span>${h.shortCode}</span><span>${formatReadableDate(h.date)}</span></div><div class="hist-sub">${extras.join(" · ") || "Completed"}</div></div>`;
      }).join("");
    }
  }

  function renderAll() {
    renderHeader();
    renderWorkoutTab();
    renderTodayTab();
    renderProgressTab();
    updateTimerUI();
  }

  function bindEvents() {
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.tab;
        document.querySelectorAll(".nav-btn").forEach((b) => b.classList.toggle("active", b === btn));
        document.querySelectorAll(".view").forEach((v) => v.classList.toggle("active", v.id === `view-${target}`));
        window.scrollTo({ top: 0, behavior: "instant" });
      });
    });

    document.getElementById("session-switcher").addEventListener("change", (e) => {
      const idx = parseInt(e.target.value, 10);
      if (Number.isInteger(idx) && idx >= 0 && idx < PROGRAM.length) {
        state.selectedSessionIndex = idx === state.nextSessionIndex ? null : idx;
        state.draft = null;
        saveState();
        renderWorkoutTab();
      }
    });

    document.getElementById("exercise-list").addEventListener("input", (e) => {
      const inp = e.target;
      if (!inp.dataset || !inp.dataset.ex) return;
      const draft = ensureDraftForSession(getActiveSession());
      const row = draft.exercises[inp.dataset.ex]?.[parseInt(inp.dataset.set, 10)];
      if (row) {
        row[inp.dataset.field] = inp.value;
        saveState();
      }
    });

    document.getElementById("exercise-list").addEventListener("click", (e) => {
      const btn = e.target.closest(".btn-set-log");
      if (!btn) return;
      const draft = ensureDraftForSession(getActiveSession());
      const row = draft.exercises[btn.dataset.logEx]?.[parseInt(btn.dataset.logSet, 10)];
      if (!row) return;
      row.done = !row.done;
      saveState();
      btn.classList.toggle("logged", row.done);
      btn.textContent = row.done ? "Done" : "Log";
      btn.closest(".set-row").classList.toggle("done", row.done);
      if (row.done) startRestTimer(parseInt(btn.dataset.rest, 10) || 90);
    });

    ["input-cardio-min", "input-steps"].forEach((id) => {
      document.getElementById(id).addEventListener("input", (e) => {
        const draft = ensureDraftForSession(getActiveSession());
        if (id === "input-cardio-min") draft.cardioMin = e.target.value;
        else draft.steps = e.target.value;
        saveState();
      });
    });

    document.getElementById("timer-pill").addEventListener("click", clearRestTimer);

    document.getElementById("btn-finish-workout").addEventListener("click", () => {
      const idx = getActiveSessionIndex();
      const session = PROGRAM[idx];
      const draft = ensureDraftForSession(session);
      const prevCal = JSON.parse(JSON.stringify(state.calibration));
      const prevNextIdx = state.nextSessionIndex;
      const leveledUp = autoCalibrateSession(session, draft);
      state.history.push({
        id: `${Date.now()}`,
        date: todayISO(),
        sessionId: session.id,
        shortCode: session.shortCode,
        title: session.title,
        exercises: JSON.parse(JSON.stringify(draft.exercises)),
        cardioMin: draft.cardioMin || "",
        steps: draft.steps || "",
        leveledUp,
        _undoCalibration: prevCal,
        _undoNextIndex: prevNextIdx
      });
      state.nextSessionIndex = (idx + 1) % PROGRAM.length;
      state.selectedSessionIndex = null;
      state.draft = null;
      clearRestTimer();
      saveState();
      renderAll();
      showToast(leveledUp > 0 ? `Saved! ${leveledUp} lift(s) calibrated up.` : `Saved ${session.shortCode}!`);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    document.getElementById("btn-clear-draft").addEventListener("click", () => {
      state.draft = null;
      clearRestTimer();
      saveState();
      renderWorkoutTab();
      showToast("Reset today's inputs.");
    });

    document.getElementById("view-today").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-groom]");
      if (!btn) return;
      if (btn.dataset.groom === "beard") {
        state.grooming.lastBeardTrim = todayISO();
        showToast("Beard trim logged (6-day cycle).");
      } else {
        state.grooming.lastHaircut = todayISO();
        showToast("Haircut logged (25-day cycle).");
      }
      saveState();
      renderTodayTab();
    });

    document.getElementById("btn-log-weight").addEventListener("click", () => {
      const inp = document.getElementById("input-bodyweight");
      const val = parseFloat(inp.value);
      if (!Number.isFinite(val) || val < 40 || val > 250) {
        showToast("Enter a valid weight in kg.");
        return;
      }
      const today = todayISO();
      const existing = state.weights.find((w) => w.date === today);
      if (existing) existing.kg = val;
      else state.weights.push({ date: today, kg: val });
      state.weights.sort((a, b) => a.date.localeCompare(b.date));
      inp.value = "";
      saveState();
      renderProgressTab();
      showToast(`Weight logged: ${val.toFixed(1)} kg`);
    });

    document.getElementById("rest-day-picker").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-rest-dow]");
      if (!btn) return;
      const dow = parseInt(btn.dataset.restDow, 10);
      if (state.preferredRestDays.includes(dow)) {
        state.preferredRestDays = state.preferredRestDays.filter((d) => d !== dow);
      } else if (state.preferredRestDays.length < 4) {
        state.preferredRestDays.push(dow);
      } else {
        showToast("Keep at least 3 training days active.");
        return;
      }
      saveState();
      renderLookahead();
      renderProgressTab();
    });

    document.getElementById("btn-undo-last").addEventListener("click", () => {
      const last = state.history.pop();
      if (!last) return;
      if (last._undoCalibration) state.calibration = last._undoCalibration;
      if (Number.isInteger(last._undoNextIndex)) state.nextSessionIndex = last._undoNextIndex;
      state.selectedSessionIndex = null;
      state.draft = null;
      saveState();
      renderAll();
      showToast(`Undid ${last.shortCode}.`);
    });

    document.getElementById("btn-export-json").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `iron-routine-backup-${todayISO()}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast("JSON backup downloaded.");
    });

    document.getElementById("input-import-json").addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (parsed && parsed.schemaVersion === SCHEMA_VERSION) {
            state = sanitizeState(parsed);
            saveState();
            renderAll();
            showToast("Backup restored!");
          } else {
            showToast("Unrecognized JSON backup.");
          }
        } catch (_) {
          showToast("Invalid JSON file.");
        }
        e.target.value = "";
      };
      reader.readAsText(file);
    });

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) {
        updateTimerUI();
        renderHeader();
        renderTodayTab();
      }
    });
  }

  bindEvents();
  renderAll();
  if (state.timerEndAt) timerInterval = setInterval(updateTimerUI, 500);
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }
})();
