(() => {
  "use strict";

  const STORAGE_KEY = "ironRoutine_v3_state";
  const BACKUP_KEY = "ironRoutine_v3_backup";
  const LEGACY_V2_KEY = "ironRoutine_v2_state";
  const LEGACY_V2_BACKUP = "ironRoutine_v2_backup";
  const SCHEMA_VERSION = 3;
  const RETRO_WINDOW_DAYS = 3;
  const MAT_WEEKDAYS = [1, 3, 5]; // Mon, Wed, Fri
  const DOW_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  const DEFAULT_PROGRAM = [
  {
    "id": "push_a",
    "weekday": 1,
    "shortCode": "Push A",
    "title": "Push A — Bench, Incline & Triceps",
    "focus": "Horizontal press, side delts & triceps",
    "cardio": "20–25 min moderate bike or treadmill walk · 8,000–10,000 daily steps.",
    "cardioMin": 20,
    "cardioMax": 25,
    "stepsMin": 8000,
    "stepsMax": 10000,
    "shortCount": 3,
    "exercises": [
      {
        "id": "push_a__smith_bench_press",
        "name": "Smith bench press",
        "sets": 3,
        "minReps": 6,
        "maxReps": 8,
        "perSide": false,
        "restSec": 150,
        "defaultW": 7.5,
        "unit": "kg/side",
        "step": 1.25,
        "compound": true,
        "cue": "Set safeties first. Feet planted, lower under control.",
        "pumpNote": ""
      },
      {
        "id": "push_a__incline_db_press",
        "name": "Incline DB press",
        "sets": 2,
        "minReps": 8,
        "maxReps": 12,
        "perSide": false,
        "restSec": 120,
        "defaultW": 10.0,
        "unit": "kg/hand",
        "step": 1.25,
        "compound": false,
        "cue": "Low incline. Keep wrists stacked over elbows.",
        "pumpNote": ""
      },
      {
        "id": "push_a__db_lateral_raise",
        "name": "DB lateral raise",
        "sets": 3,
        "minReps": 12,
        "maxReps": 20,
        "perSide": false,
        "restSec": 75,
        "defaultW": 5.0,
        "unit": "kg/hand",
        "step": 1.25,
        "compound": false,
        "cue": "Raise without swinging. Use 0.5 kg micro-jumps per hand if available.",
        "pumpNote": ""
      },
      {
        "id": "push_a__rope_triceps_pushdown",
        "name": "Rope triceps pushdown",
        "sets": 2,
        "minReps": 10,
        "maxReps": 15,
        "perSide": false,
        "restSec": 75,
        "defaultW": 35.0,
        "unit": "kg",
        "step": 2.5,
        "compound": false,
        "cue": "Hold upper arms still, wrists straight.",
        "pumpNote": "Last set pump: 12–15 smooth reps (2 RIR). Skip if tired."
      },
      {
        "id": "push_a__overhead_cable_triceps_extension",
        "name": "Overhead cable triceps extension",
        "sets": 2,
        "minReps": 10,
        "maxReps": 15,
        "perSide": false,
        "restSec": 75,
        "defaultW": 15.0,
        "unit": "kg",
        "step": 2.5,
        "compound": false,
        "cue": "Keep ribs down. Switch to pain-free pushdowns if shoulders object.",
        "pumpNote": ""
      }
    ]
  },
  {
    "id": "pull_a",
    "weekday": 2,
    "shortCode": "Pull A",
    "title": "Pull A — Width, Back & Biceps",
    "focus": "Lats, mid-back, rear delts & arm flexors",
    "cardio": "20–25 min moderate bike or treadmill walk · 8,000–10,000 daily steps.",
    "cardioMin": 20,
    "cardioMax": 25,
    "stepsMin": 8000,
    "stepsMax": 10000,
    "shortCount": 3,
    "exercises": [
      {
        "id": "pull_a__wide_grip_lat_pulldown",
        "name": "Wide-grip lat pulldown",
        "sets": 3,
        "minReps": 8,
        "maxReps": 12,
        "perSide": false,
        "restSec": 120,
        "defaultW": 40.0,
        "unit": "kg",
        "step": 2.5,
        "compound": true,
        "cue": "Grip just outside shoulder width. Pull in front with 2–3 RIR.",
        "pumpNote": ""
      },
      {
        "id": "pull_a__seated_cable_row",
        "name": "Seated cable row",
        "sets": 3,
        "minReps": 10,
        "maxReps": 12,
        "perSide": false,
        "restSec": 120,
        "defaultW": 40.0,
        "unit": "kg",
        "step": 2.5,
        "compound": false,
        "cue": "Keep torso steady and draw handle to lower ribs.",
        "pumpNote": ""
      },
      {
        "id": "pull_a__reverse_pec_deck",
        "name": "Reverse pec deck",
        "sets": 3,
        "minReps": 12,
        "maxReps": 18,
        "perSide": false,
        "restSec": 75,
        "defaultW": 25.0,
        "unit": "kg",
        "step": 2.5,
        "compound": false,
        "cue": "Chest on pad, arms slightly bent.",
        "pumpNote": ""
      },
      {
        "id": "pull_a__incline_db_curl",
        "name": "Incline DB curl",
        "sets": 2,
        "minReps": 10,
        "maxReps": 15,
        "perSide": false,
        "restSec": 75,
        "defaultW": 7.5,
        "unit": "kg/hand",
        "step": 1.25,
        "compound": false,
        "cue": "Keep elbows still and lower slowly.",
        "pumpNote": ""
      },
      {
        "id": "pull_a__db_hammer_curl",
        "name": "DB hammer curl",
        "sets": 2,
        "minReps": 10,
        "maxReps": 15,
        "perSide": false,
        "restSec": 75,
        "defaultW": 10.0,
        "unit": "kg/hand",
        "step": 1.25,
        "compound": false,
        "cue": "Palms facing in, elbows still. Avoid swinging.",
        "pumpNote": "Last set pump: 12–15 controlled reps (2 RIR)."
      }
    ]
  },
  {
    "id": "legs_a",
    "weekday": 3,
    "shortCode": "Legs A",
    "title": "Legs A — Quads, Split Squat & Calves",
    "focus": "Quad strength, unilateral balance, hamstrings & calves",
    "cardio": "15 min easy stationary bike · 8,000–10,000 daily steps.",
    "cardioMin": 15,
    "cardioMax": 15,
    "stepsMin": 8000,
    "stepsMax": 10000,
    "shortCount": 3,
    "exercises": [
      {
        "id": "legs_a__45_degree_leg_press",
        "name": "45-degree leg press",
        "sets": 3,
        "minReps": 8,
        "maxReps": 12,
        "perSide": false,
        "restSec": 150,
        "defaultW": 65.0,
        "unit": "kg",
        "step": 5.0,
        "compound": true,
        "cue": "Heels down; stop before pelvis rolls off the pad.",
        "pumpNote": ""
      },
      {
        "id": "legs_a__db_bulgarian_split_squat",
        "name": "DB Bulgarian split squat",
        "sets": 2,
        "minReps": 8,
        "maxReps": 10,
        "perSide": true,
        "restSec": 120,
        "defaultW": 5.0,
        "unit": "kg/hand",
        "step": 1.25,
        "compound": false,
        "cue": "Practise unloaded or with support if unsteady. Rest after both sides.",
        "pumpNote": ""
      },
      {
        "id": "legs_a__leg_curl_machine",
        "name": "Leg curl machine",
        "sets": 3,
        "minReps": 10,
        "maxReps": 15,
        "perSide": false,
        "restSec": 90,
        "defaultW": 65.0,
        "unit": "kg",
        "step": 5.0,
        "compound": false,
        "cue": "Use the same machine each week and keep hips down.",
        "pumpNote": ""
      },
      {
        "id": "legs_a__leg_extension",
        "name": "Leg extension",
        "sets": 2,
        "minReps": 12,
        "maxReps": 15,
        "perSide": false,
        "restSec": 90,
        "defaultW": 45.0,
        "unit": "kg",
        "step": 2.5,
        "compound": false,
        "cue": "Align knees with pivot. Stay in a comfortable, pain-free range.",
        "pumpNote": ""
      },
      {
        "id": "legs_a__calf_raise_machine",
        "name": "Calf raise machine",
        "sets": 3,
        "minReps": 12,
        "maxReps": 20,
        "perSide": false,
        "restSec": 75,
        "defaultW": 17.5,
        "unit": "kg",
        "step": 2.5,
        "compound": false,
        "cue": "Pause briefly at both ends; avoid bouncing.",
        "pumpNote": "Last set pump: 15–20 reps (2 RIR). Skip high end if ankles feel irritated."
      }
    ]
  },
  {
    "id": "push_b",
    "weekday": 4,
    "shortCode": "Push B",
    "title": "Push B — Overhead, Chest & Pump",
    "focus": "Vertical press, chest stretch, delts & triceps",
    "cardio": "20–25 min moderate bike or treadmill walk · 8,000–10,000 daily steps.",
    "cardioMin": 20,
    "cardioMax": 25,
    "stepsMin": 8000,
    "stepsMax": 10000,
    "shortCount": 3,
    "exercises": [
      {
        "id": "push_b__seated_db_overhead_press",
        "name": "Seated DB overhead press",
        "sets": 3,
        "minReps": 8,
        "maxReps": 10,
        "perSide": false,
        "restSec": 150,
        "defaultW": 10.0,
        "unit": "kg/hand",
        "step": 1.25,
        "compound": true,
        "cue": "Support your back with a comfortable grip. Avoid arching.",
        "pumpNote": ""
      },
      {
        "id": "push_b__flat_machine_chest_press",
        "name": "Flat machine chest press",
        "sets": 3,
        "minReps": 8,
        "maxReps": 12,
        "perSide": false,
        "restSec": 120,
        "defaultW": 7.5,
        "unit": "kg/side",
        "step": 1.25,
        "compound": false,
        "cue": "Handles near mid-chest; keep shoulders comfortable.",
        "pumpNote": "8-wk swap option: Flat DB press."
      },
      {
        "id": "push_b__pec_deck",
        "name": "Pec deck",
        "sets": 2,
        "minReps": 12,
        "maxReps": 15,
        "perSide": false,
        "restSec": 75,
        "defaultW": 25.0,
        "unit": "kg",
        "step": 2.5,
        "compound": false,
        "cue": "Stop before feeling strain at the front of the shoulder.",
        "pumpNote": "8-wk swap option: Cable chest fly."
      },
      {
        "id": "push_b__db_lateral_raise",
        "name": "DB lateral raise",
        "sets": 3,
        "minReps": 12,
        "maxReps": 20,
        "perSide": false,
        "restSec": 75,
        "defaultW": 5.0,
        "unit": "kg/hand",
        "step": 1.25,
        "compound": false,
        "cue": "Raise without swinging. Use 0.5 kg micro-jumps if available.",
        "pumpNote": "Last set pump: 15–20 smooth reps (2 RIR). 8-wk swap: Lateral raise machine."
      },
      {
        "id": "push_b__overhead_cable_triceps_extension",
        "name": "Overhead cable triceps extension",
        "sets": 2,
        "minReps": 10,
        "maxReps": 15,
        "perSide": false,
        "restSec": 75,
        "defaultW": 15.0,
        "unit": "kg",
        "step": 2.5,
        "compound": false,
        "cue": "Choose a comfortable stretch and keep trunk steady.",
        "pumpNote": "8-wk swap option: Rope or angled attachment."
      },
      {
        "id": "push_b__rope_triceps_pushdown",
        "name": "Rope triceps pushdown",
        "sets": 2,
        "minReps": 12,
        "maxReps": 20,
        "perSide": false,
        "restSec": 75,
        "defaultW": 30.0,
        "unit": "kg",
        "step": 2.5,
        "compound": false,
        "cue": "Start lighter for higher reps, elbows still. Same load on both sets.",
        "pumpNote": "Last set pump: 15–20 clean reps (2 RIR)."
      }
    ]
  },
  {
    "id": "pull_b",
    "weekday": 5,
    "shortCode": "Pull B",
    "title": "Pull B — Row, Thickness & Forearms",
    "focus": "Upper back thickness, lats, rear delts & forearms",
    "cardio": "20–25 min moderate bike or treadmill walk · 8,000–10,000 daily steps.",
    "cardioMin": 20,
    "cardioMax": 25,
    "stepsMin": 8000,
    "stepsMax": 10000,
    "shortCount": 3,
    "exercises": [
      {
        "id": "pull_b__chest_supported_row",
        "name": "Chest-supported row",
        "sets": 3,
        "minReps": 8,
        "maxReps": 12,
        "perSide": false,
        "restSec": 120,
        "defaultW": 12.5,
        "unit": "kg/side",
        "step": 1.25,
        "compound": true,
        "cue": "Chest on pad. Pull toward ribs without shrugging.",
        "pumpNote": ""
      },
      {
        "id": "pull_b__v_bar_lat_pulldown",
        "name": "V-bar lat pulldown",
        "sets": 3,
        "minReps": 8,
        "maxReps": 12,
        "perSide": false,
        "restSec": 120,
        "defaultW": 40.0,
        "unit": "kg",
        "step": 2.5,
        "compound": false,
        "cue": "Pull elbows down without rocking back.",
        "pumpNote": ""
      },
      {
        "id": "pull_b__reverse_pec_deck",
        "name": "Reverse pec deck",
        "sets": 2,
        "minReps": 12,
        "maxReps": 18,
        "perSide": false,
        "restSec": 75,
        "defaultW": 25.0,
        "unit": "kg",
        "step": 2.5,
        "compound": false,
        "cue": "Control the return; stop before shoulders roll forward.",
        "pumpNote": "8-wk swap option: Reverse cable fly."
      },
      {
        "id": "pull_b__straight_bar_cable_curl",
        "name": "Straight-bar cable curl",
        "sets": 2,
        "minReps": 12,
        "maxReps": 15,
        "perSide": false,
        "restSec": 75,
        "defaultW": 10.0,
        "unit": "kg",
        "step": 2.5,
        "compound": false,
        "cue": "Trial load, keep wrists straight.",
        "pumpNote": "Last set pump: 12–15 smooth reps (2 RIR). 8-wk swap: Machine preacher curl."
      },
      {
        "id": "pull_b__reverse_cable_curl",
        "name": "Reverse cable curl",
        "sets": 2,
        "minReps": 12,
        "maxReps": 18,
        "perSide": false,
        "restSec": 75,
        "defaultW": 7.5,
        "unit": "kg",
        "step": 2.5,
        "compound": false,
        "cue": "Overhand grip, straight wrists. Do 1 set if grip limits Saturday RDLs.",
        "pumpNote": "Last set pump: 12–18 strict reps (2 RIR)."
      }
    ]
  },
  {
    "id": "legs_b",
    "weekday": 6,
    "shortCode": "Legs B",
    "title": "Legs B — Hinge, Glutes & Posterior Chain",
    "focus": "Hip hinge, glutes, hamstrings & calves",
    "cardio": "15 min easy stationary bike · 8,000–10,000 daily steps.",
    "cardioMin": 15,
    "cardioMax": 15,
    "stepsMin": 8000,
    "stepsMax": 10000,
    "shortCount": 2,
    "exercises": [
      {
        "id": "legs_b__db_romanian_deadlift",
        "name": "DB Romanian deadlift",
        "sets": 3,
        "minReps": 8,
        "maxReps": 12,
        "perSide": false,
        "restSec": 150,
        "defaultW": 15.0,
        "unit": "kg/hand",
        "step": 1.25,
        "compound": true,
        "cue": "Push hips back with soft knees. Stop before back rounds.",
        "pumpNote": ""
      },
      {
        "id": "legs_b__high_foot_leg_press",
        "name": "High-foot leg press",
        "sets": 3,
        "minReps": 10,
        "maxReps": 12,
        "perSide": false,
        "restSec": 150,
        "defaultW": 60.0,
        "unit": "kg",
        "step": 5.0,
        "compound": false,
        "cue": "Keep each foot flat on the platform. Stop before hips lift.",
        "pumpNote": ""
      },
      {
        "id": "legs_b__leg_curl_machine",
        "name": "Leg curl machine",
        "sets": 2,
        "minReps": 10,
        "maxReps": 15,
        "perSide": false,
        "restSec": 90,
        "defaultW": 65.0,
        "unit": "kg",
        "step": 5.0,
        "compound": false,
        "cue": "Keep hips on the pad and lower slowly.",
        "pumpNote": "8-wk swap option: Alternate seated/lying leg curl."
      },
      {
        "id": "legs_b__hip_abduction_machine",
        "name": "Hip abduction machine",
        "sets": 2,
        "minReps": 12,
        "maxReps": 20,
        "perSide": false,
        "restSec": 75,
        "defaultW": 20.0,
        "unit": "kg",
        "step": 2.5,
        "compound": false,
        "cue": "Trial load. Keep pelvis steady and range comfortable.",
        "pumpNote": ""
      },
      {
        "id": "legs_b__calf_raise_machine",
        "name": "Calf raise machine",
        "sets": 3,
        "minReps": 12,
        "maxReps": 20,
        "perSide": false,
        "restSec": 75,
        "defaultW": 17.5,
        "unit": "kg",
        "step": 2.5,
        "compound": false,
        "cue": "Steady range of motion with no bouncing.",
        "pumpNote": "Last set pump: 15–20 reps (2 RIR)."
      }
    ]
  }
];

  const DEFAULT_MAT_ROUTINE = [
  {
    "id": "supine_chin_nod",
    "name": "Supine chin nod",
    "rounds": 2,
    "target": "5 reps · 5s hold",
    "workSec": 40,
    "switchSec": 20,
    "cue": "Gently nod with head supported. Unweighted only. Stop if dizzy or in pain."
  },
  {
    "id": "dead_bug_heel_slide",
    "name": "Dead bug heel slide",
    "rounds": 2,
    "target": "4–5 reps/side",
    "workSec": 40,
    "switchSec": 20,
    "cue": "Lie on back, knees bent. Slide one heel away without arching. Progress to bent-knee heel taps when steady."
  },
  {
    "id": "glute_bridge",
    "name": "Glute bridge",
    "rounds": 2,
    "target": "8–10 reps",
    "workSec": 40,
    "switchSec": 20,
    "cue": "Press through feet until hips align with shoulders and knees. Progress to a 2s pause at top."
  },
  {
    "id": "bent_knee_side_plank",
    "name": "Bent-knee side plank",
    "rounds": 2,
    "target": "10–15s hold/side",
    "workSec": 40,
    "switchSec": 20,
    "cue": "Forearm and bent knees; do both sides within 40s. Progress to short full side plank when ready."
  },
  {
    "id": "bird_dog",
    "name": "Bird dog",
    "rounds": 2,
    "target": "3–4 reps/side · 2s hold",
    "workSec": 40,
    "switchSec": 20,
    "cue": "Reach opposite limbs from hands & knees, pause 2s, keep pelvis level. Folded towel under knees if needed."
  },
  {
    "id": "side_lying_open_book",
    "name": "Side-lying open book",
    "rounds": 2,
    "target": "3–4 reps/side",
    "workSec": 40,
    "switchSec": 20,
    "cue": "Stack knees and gently rotate top arm and chest while keeping knees together."
  }
];

  /* -------------------- Local Date Helpers (Zero UTC Drift) -------------------- */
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

  function addDaysISO(iso, days) {
    const d = parseISO(iso) || new Date();
    d.setDate(d.getDate() + days);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function formatReadableDate(iso) {
    const d = parseISO(iso);
    if (!d) return iso || "";
    return `${DOW_SHORT[d.getDay()]}, ${MONTHS[d.getMonth()]} ${d.getDate()}`;
  }

  function getDow(iso) {
    const d = parseISO(iso);
    return d ? d.getDay() : new Date().getDay();
  }

  function isEditableDate(iso) {
    const diff = daysBetween(iso, todayISO());
    return diff >= 0 && diff <= RETRO_WINDOW_DAYS;
  }

  function roundToStep(val, step = 2.5) {
    const s = step > 0 ? step : 2.5;
    return Math.max(0, Math.round(val / s) * s);
  }

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function defaultPlanStart() {
    const today = todayISO();
    return today <= "2026-12-31" ? "2026-12-31" : today;
  }

  /* -------------------- Default State & Migration -------------------- */
  function buildDefaultState() {
    const today = todayISO();
    return {
      schemaVersion: SCHEMA_VERSION,
      planStartDate: defaultPlanStart(),
      scheduleMode: "weekday", // "weekday" (CSV default) or "rolling"
      busyWeekMode: false,
      lighterWeekMode: false,
      rampInAuto: true, // Auto 2-set cap during Days 1-14
      rollingQueueIndex: 0,
      returnProtocol: null, // { activeUntil, loadFactor, maxSets, gapDays }
      dismissedGapForDate: null,
      program: clone(DEFAULT_PROGRAM),
      history: [], // Gym session logs: { id, date, savedAt, sessionId, shortCode, title, exercises, cardioMin, steps, isLighter, isReturn, isShort }
      restLogs: {}, // { [iso]: { steps } }
      matLogs: {}, // { [iso]: true }
      skippedDates: {}, // { [iso]: true }
      weights: [{ date: today, kg: 119.0 }],
      grooming: {
        lastBeardTrim: addDaysISO(today, -5),
        beardInterval: 6,
        lastHaircut: addDaysISO(today, -20),
        haircutInterval: 25
      },
      drafts: {}, // { [date__sessionId]: { exercises, cardioMin, steps } }
      timerEndAt: null,
      lastBackupAt: null
    };
  }

  function sanitizeProgram(rawProg) {
    if (!Array.isArray(rawProg) || rawProg.length === 0) return clone(DEFAULT_PROGRAM);
    const cleaned = [];
    rawProg.forEach((s, idx) => {
      if (!s || typeof s !== "object" || !Array.isArray(s.exercises)) return;
      const fallback = DEFAULT_PROGRAM[idx] || DEFAULT_PROGRAM[0];
      const exercises = s.exercises
        .filter((ex) => ex && typeof ex === "object" && typeof ex.name === "string" && ex.name.trim())
        .map((ex, eIdx) => ({
          id: typeof ex.id === "string" && ex.id ? ex.id : `${s.id || "s" + idx}__ex_${eIdx}`,
          name: ex.name.trim(),
          sets: Math.max(1, Math.min(8, parseInt(ex.sets, 10) || 2)),
          minReps: Math.max(1, Math.min(50, parseInt(ex.minReps, 10) || 8)),
          maxReps: Math.max(1, Math.min(50, parseInt(ex.maxReps, 10) || 12)),
          perSide: Boolean(ex.perSide),
          restSec: Math.max(15, Math.min(360, parseInt(ex.restSec, 10) || 90)),
          defaultW: Number.isFinite(Number(ex.defaultW)) ? Math.max(0, Number(ex.defaultW)) : 10,
          unit: ["kg", "kg/hand", "kg/side"].includes(ex.unit) ? ex.unit : "kg",
          step: Number.isFinite(Number(ex.step)) && Number(ex.step) > 0 ? Number(ex.step) : 2.5,
          compound: Boolean(ex.compound),
          cue: typeof ex.cue === "string" ? ex.cue : "",
          pumpNote: typeof ex.pumpNote === "string" ? ex.pumpNote : ""
        }));
      if (exercises.length === 0) return;
      cleaned.push({
        id: typeof s.id === "string" && s.id ? s.id : fallback.id,
        weekday: Number.isInteger(s.weekday) && s.weekday >= 0 && s.weekday <= 6 ? s.weekday : fallback.weekday,
        shortCode: typeof s.shortCode === "string" && s.shortCode ? s.shortCode : fallback.shortCode,
        title: typeof s.title === "string" && s.title ? s.title : fallback.title,
        focus: typeof s.focus === "string" ? s.focus : fallback.focus,
        cardio: typeof s.cardio === "string" ? s.cardio : fallback.cardio,
        cardioMin: Number.isFinite(Number(s.cardioMin)) ? Number(s.cardioMin) : fallback.cardioMin,
        cardioMax: Number.isFinite(Number(s.cardioMax)) ? Number(s.cardioMax) : fallback.cardioMax,
        stepsMin: Number.isFinite(Number(s.stepsMin)) ? Number(s.stepsMin) : 8000,
        stepsMax: Number.isFinite(Number(s.stepsMax)) ? Number(s.stepsMax) : 10000,
        shortCount: Number.isInteger(s.shortCount) ? s.shortCount : (s.id === "legs_b" ? 2 : 3),
        exercises
      });
    });
    return cleaned.length > 0 ? cleaned : clone(DEFAULT_PROGRAM);
  }

  function migrateFromV2(v2) {
    const base = buildDefaultState();
    if (!v2 || typeof v2 !== "object") return base;
    if (Array.isArray(v2.weights) && v2.weights.length > 0) {
      base.weights = v2.weights
        .filter((w) => w && typeof w.date === "string" && Number.isFinite(Number(w.kg)))
        .map((w) => ({ date: w.date, kg: Number(w.kg) }))
        .sort((a, b) => a.date.localeCompare(b.date));
    }
    if (v2.grooming && typeof v2.grooming === "object") {
      base.grooming = {
        lastBeardTrim: parseISO(v2.grooming.lastBeardTrim) ? v2.grooming.lastBeardTrim : base.grooming.lastBeardTrim,
        beardInterval: Number(v2.grooming.beardInterval) || 6,
        lastHaircut: parseISO(v2.grooming.lastHaircut) ? v2.grooming.lastHaircut : base.grooming.lastHaircut,
        haircutInterval: Number(v2.grooming.haircutInterval) || 25
      };
    }
    if (Array.isArray(v2.history) && v2.history.length > 0) {
      base.history = v2.history
        .filter((h) => h && typeof h.date === "string" && typeof h.sessionId === "string")
        .map((h) => ({
          id: String(h.id || Date.now()),
          date: h.date,
          savedAt: Number(h.savedAt) || Date.now(),
          sessionId: h.sessionId,
          shortCode: h.shortCode || h.sessionId,
          title: h.title || h.shortCode || "Session",
          exercises: h.exercises && typeof h.exercises === "object" ? h.exercises : {},
          cardioMin: h.cardioMin || "",
          steps: h.steps || "",
          isLighter: false,
          isReturn: false,
          isShort: false
        }));
    }
    return base;
  }

  function sanitizeState(raw) {
    if (!raw || typeof raw !== "object") return buildDefaultState();
    if (raw.schemaVersion === 2) return migrateFromV2(raw);

    const base = buildDefaultState();
    const clean = { ...base };
    if (parseISO(raw.planStartDate)) clean.planStartDate = raw.planStartDate;
    if (["weekday", "rolling"].includes(raw.scheduleMode)) clean.scheduleMode = raw.scheduleMode;
    clean.busyWeekMode = Boolean(raw.busyWeekMode);
    clean.lighterWeekMode = Boolean(raw.lighterWeekMode);
    clean.rampInAuto = raw.rampInAuto !== undefined ? Boolean(raw.rampInAuto) : true;
    clean.program = sanitizeProgram(raw.program);

    if (Number.isInteger(raw.rollingQueueIndex) && raw.rollingQueueIndex >= 0 && raw.rollingQueueIndex < clean.program.length) {
      clean.rollingQueueIndex = raw.rollingQueueIndex;
    }
    if (raw.returnProtocol && typeof raw.returnProtocol === "object" && parseISO(raw.returnProtocol.activeUntil)) {
      clean.returnProtocol = {
        activeUntil: raw.returnProtocol.activeUntil,
        loadFactor: Number(raw.returnProtocol.loadFactor) || 0.85,
        maxSets: Math.max(1, Math.min(3, parseInt(raw.returnProtocol.maxSets, 10) || 2)),
        gapDays: Number(raw.returnProtocol.gapDays) || 7
      };
    }
    if (typeof raw.dismissedGapForDate === "string") clean.dismissedGapForDate = raw.dismissedGapForDate;

    if (Array.isArray(raw.history)) {
      clean.history = raw.history
        .filter((h) => h && typeof h === "object" && parseISO(h.date) && typeof h.sessionId === "string")
        .sort((a, b) => a.date.localeCompare(b.date) || (a.savedAt || 0) - (b.savedAt || 0));
    }
    if (raw.restLogs && typeof raw.restLogs === "object") clean.restLogs = raw.restLogs;
    if (raw.matLogs && typeof raw.matLogs === "object") clean.matLogs = raw.matLogs;
    if (raw.skippedDates && typeof raw.skippedDates === "object") clean.skippedDates = raw.skippedDates;

    if (Array.isArray(raw.weights) && raw.weights.length > 0) {
      clean.weights = raw.weights
        .filter((w) => w && parseISO(w.date) && Number.isFinite(Number(w.kg)))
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
    // Prune drafts older than 3 days
    if (raw.drafts && typeof raw.drafts === "object") {
      Object.keys(raw.drafts).forEach((key) => {
        const iso = key.split("__")[0];
        if (isEditableDate(iso)) clean.drafts[key] = raw.drafts[key];
      });
    }
    if (Number.isFinite(Number(raw.timerEndAt)) && Number(raw.timerEndAt) > Date.now()) {
      clean.timerEndAt = Number(raw.timerEndAt);
    }
    if (typeof raw.lastBackupAt === "string") clean.lastBackupAt = raw.lastBackupAt;
    return clean;
  }

  let storageAvailable = true;
  function loadState() {
    try {
      const primary = localStorage.getItem(STORAGE_KEY);
      if (primary) return sanitizeState(JSON.parse(primary));
      const mirror = localStorage.getItem(BACKUP_KEY);
      if (mirror) return sanitizeState(JSON.parse(mirror));
      const v2 = localStorage.getItem(LEGACY_V2_KEY) || localStorage.getItem(LEGACY_V2_BACKUP);
      if (v2) return migrateFromV2(JSON.parse(v2));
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

  /* -------------------- Runtime UI State -------------------- */
  let state = loadState();
  let selectedDate = todayISO();
  let sessionOverride = null; // null = scheduled for selectedDate, or session.id / "rest"
  let shortTimeMode = false;
  let forceShowMat = false;
  let calibrationMap = {};
  let restTimerInterval = null;
  let matTimerState = null; // { round, drillIdx, phase, phaseEndAt }
  let matTimerInterval = null;
  let toastTimeout = null;
  let editorSessionIdx = 0;

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => el.classList.add("hidden"), 2800);
  }

  /* -------------------- 365-Day Plan Math & Modes -------------------- */
  function getPlanProgress(iso) {
    const diff = daysBetween(state.planStartDate, iso);
    if (diff < 0) {
      return { started: false, daysUntil: Math.abs(diff), dayNum: 0, blockNum: 1, weekInBlock: 1, isRampInWindow: true, isBlockReview: false };
    }
    const dayNum = (diff % 365) + 1;
    const weekNum = Math.floor(diff / 7) + 1;
    const blockNum = Math.floor((weekNum - 1) / 8) + 1;
    const weekInBlock = ((weekNum - 1) % 8) + 1;
    return {
      started: true,
      daysUntil: 0,
      dayNum,
      weekNum,
      blockNum,
      weekInBlock,
      isRampInWindow: diff >= 0 && diff < 14,
      isBlockReview: weekInBlock === 8
    };
  }

  function isReturnProtocolActive(iso) {
    return Boolean(state.returnProtocol && daysBetween(iso, state.returnProtocol.activeUntil) >= 0);
  }

  function isRampInActive(iso) {
    const p = getPlanProgress(iso);
    return state.rampInAuto && p.isRampInWindow;
  }

  /* -------------------- Chronological Double-Progression Calibration -------------------- */
  function recomputeCalibration() {
    const map = {};
    const exLookup = {};
    state.program.forEach((sess) => {
      sess.exercises.forEach((ex) => {
        exLookup[ex.id] = ex;
        map[ex.id] = {
          weight: ex.defaultW,
          lastGoodW: ex.defaultW,
          targetReps: ex.minReps,
          topStreak: 0,
          lastTopW: null,
          prevAvgR: 0,
          stallStreak: 0,
          status: "push",
          hint: `Baseline: ${ex.defaultW} ${ex.unit} × ${ex.minReps}–${ex.maxReps} (2–3 RIR)`
        };
      });
    });

    const ordered = [...state.history].sort((a, b) => a.date.localeCompare(b.date) || (a.savedAt || 0) - (b.savedAt || 0));

    ordered.forEach((entry) => {
      // Lighter weeks and Return Protocol weeks do not penalize earned baseline loads
      if (entry.isLighter || entry.isReturn) return;
      const exMap = entry.exercises || {};
      Object.keys(exMap).forEach((exId) => {
        const ex = exLookup[exId];
        if (!ex) return;
        const rows = Array.isArray(exMap[exId]) ? exMap[exId] : [];
        const valid = rows
          .map((row) => ({ w: parseFloat(row.w), r: parseInt(row.r, 10) }))
          .filter((row) => Number.isFinite(row.w) && Number.isFinite(row.r) && row.r > 0);
        if (valid.length === 0) return;

        const prev = map[exId];
        const topW = Math.max(...valid.map((v) => v.w));
        const avgR = Math.round(valid.reduce((sum, v) => sum + v.r, 0) / valid.length);
        const allHitMin = valid.every((v) => v.r >= ex.minReps);
        const allHitMax = valid.length >= Math.min(ex.sets, 2) && valid.every((v) => v.r >= ex.maxReps && v.w >= topW);

        if (allHitMax && valid.length >= ex.sets) {
          const streak = prev.lastTopW === topW ? prev.topStreak + 1 : 1;
          if (streak >= 2) {
            const nextW = roundToStep(topW + ex.step, ex.step);
            map[exId] = {
              weight: nextW,
              lastGoodW: topW,
              targetReps: ex.minReps,
              topStreak: 0,
              lastTopW: null,
              prevAvgR: 0,
              stallStreak: 0,
              status: "up",
              hint: `Hit top twice! Step up +${ex.step} → ${nextW} ${ex.unit} × ${ex.minReps}+`
            };
          } else {
            map[exId] = {
              weight: topW,
              lastGoodW: topW,
              targetReps: ex.maxReps,
              topStreak: 1,
              lastTopW: topW,
              prevAvgR: avgR,
              stallStreak: 0,
              status: "ready",
              hint: `1/2 top hits at ${topW} ${ex.unit} — hit ${ex.maxReps} once more to increase`
            };
          }
        } else if (allHitMin) {
          const stalled = topW <= prev.weight && avgR <= prev.prevAvgR && prev.prevAvgR > 0;
          const stallStreak = stalled ? prev.stallStreak + 1 : 0;
          if (stallStreak >= 3 && topW > ex.step) {
            const resetW = Math.max(ex.step, roundToStep(topW * 0.95, ex.step));
            map[exId] = {
              weight: resetW,
              lastGoodW: resetW,
              targetReps: ex.minReps,
              topStreak: 0,
              lastTopW: null,
              prevAvgR: 0,
              stallStreak: 0,
              status: "hold",
              hint: `Stalled 3 sessions — trim ~5% to ${resetW} ${ex.unit} & rebuild`
            };
          } else {
            const nextTarget = Math.min(ex.maxReps, avgR + 1);
            map[exId] = {
              weight: topW,
              lastGoodW: topW,
              targetReps: nextTarget,
              topStreak: 0,
              lastTopW: null,
              prevAvgR: avgR,
              stallStreak,
              status: "push",
              hint: `Hold ${topW} ${ex.unit} → build toward ${nextTarget} reps (2–3 RIR)`
            };
          }
        } else {
          const fallbackW = prev.lastGoodW < topW ? prev.lastGoodW : Math.max(0, roundToStep(topW - ex.step, ex.step));
          map[exId] = {
            weight: fallbackW,
            lastGoodW: fallbackW,
            targetReps: ex.minReps,
            topStreak: 0,
            lastTopW: null,
            prevAvgR: 0,
            stallStreak: prev.stallStreak + 1,
            status: "hold",
            hint: `Missed min reps — return to comfortable ${fallbackW} ${ex.unit} × ${ex.minReps}+`
          };
        }
      });
    });

    calibrationMap = map;
  }

  /* -------------------- Date-Driven Schedule Engine -------------------- */
  function getHistoryForDate(iso) {
    return state.history.find((h) => h.date === iso) || null;
  }

  function getScheduledSessionForDate(iso) {
    const existing = getHistoryForDate(iso);
    if (existing) {
      return state.program.find((s) => s.id === existing.sessionId) || state.program[0];
    }

    const dow = getDow(iso);
    if (dow === 0) return null; // Keep Sunday free

    if (state.busyWeekMode) {
      // Spread Push, Pull, Legs over Mon/Wed/Fri and alternate A & B weeks
      if (![1, 3, 5].includes(dow)) return null;
      const diff = Math.max(0, daysBetween(state.planStartDate, iso));
      const isBWeek = Math.floor(diff / 7) % 2 === 1;
      const slot = dow === 1 ? 0 : dow === 3 ? 1 : 2;
      const idx = (isBWeek ? 3 : 0) + slot;
      return state.program[idx] || state.program[0];
    }

    if (state.scheduleMode === "rolling") {
      // Count training days forward from today for future dates
      const today = todayISO();
      const delta = daysBetween(today, iso);
      if (delta === 0) {
        return state.program[state.rollingQueueIndex % state.program.length];
      }
      if (delta > 0) {
        let ptr = state.rollingQueueIndex;
        const trainedToday = Boolean(getHistoryForDate(today));
        if (trainedToday) ptr = (ptr + 1) % state.program.length;
        for (let i = 1; i <= delta; i++) {
          const dIso = addDaysISO(today, i);
          if (getDow(dIso) !== 0) {
            if (i === delta) return state.program[ptr % state.program.length];
            ptr = (ptr + 1) % state.program.length;
          }
        }
        return null;
      }
    }

    // Default: Weekday Anchor (Mon=Push A ... Sat=Legs B)
    const match = state.program.find((s) => s.weekday === dow);
    return match || state.program[(dow - 1) % state.program.length];
  }

  function getActiveSessionForSelectedDate() {
    if (sessionOverride === "rest") return null;
    if (sessionOverride) {
      return state.program.find((s) => s.id === sessionOverride) || getScheduledSessionForDate(selectedDate);
    }
    return getScheduledSessionForDate(selectedDate);
  }

  function getEffectiveExerciseConfig(ex, iso) {
    const cal = calibrationMap[ex.id] || { weight: ex.defaultW, targetReps: ex.minReps, status: "push", hint: "" };
    let sets = ex.sets;
    let weight = cal.weight;
    let targetReps = cal.targetReps;
    let notePrefix = "";

    if (isReturnProtocolActive(iso)) {
      sets = Math.min(sets, state.returnProtocol.maxSets);
      weight = roundToStep(cal.weight * state.returnProtocol.loadFactor, ex.step);
      targetReps = ex.minReps;
      notePrefix = `Return (${Math.round(state.returnProtocol.loadFactor * 100)}% · 3–4 RIR): `;
    } else if (state.lighterWeekMode) {
      sets = Math.max(1, sets - 1);
      weight = roundToStep(cal.weight * 0.925, ex.step);
      targetReps = ex.minReps;
      notePrefix = "Lighter week (-7.5% · 4 RIR): ";
    } else if (isRampInActive(iso)) {
      sets = Math.min(sets, 2);
      notePrefix = "Weeks 1–2 ramp-in (2 sets · 3–4 RIR): ";
    }

    if (shortTimeMode) {
      sets = Math.min(sets, 2);
    }

    return {
      sets,
      weight,
      targetReps,
      status: cal.status,
      hint: notePrefix ? `${notePrefix}${weight} ${ex.unit} × ${targetReps}–${ex.maxReps}` : cal.hint
    };
  }

  /* -------------------- Pending Grace Window & Tiered Missed-Day Analysis -------------------- */
  function getPendingUnloggedDays() {
    const today = todayISO();
    const pending = [];
    for (let offset = 1; offset <= RETRO_WINDOW_DAYS; offset++) {
      const iso = todayISO(-offset);
      if (daysBetween(state.planStartDate, iso) < 0 && state.history.length === 0) continue;
      if (getHistoryForDate(iso) || state.skippedDates[iso] || state.restLogs[iso]) continue;
      const sched = getScheduledSessionForDate(iso);
      if (sched) pending.push({ iso, offset, session: sched });
    }
    return pending;
  }

  function analyzeMissedGap() {
    const today = todayISO();
    const pending = getPendingUnloggedDays();
    const last = state.history.length > 0 ? state.history[state.history.length - 1] : null;
    if (!last) {
      // Check explicitly skipped days even before first log
      const skippedCount = [1, 2, 3].filter((o) => state.skippedDates[todayISO(-o)]).length;
      if (skippedCount === 1) return { tier: 1, gapDays: 1, missedSessions: 1 };
      if (skippedCount >= 2) return { tier: 2, gapDays: skippedCount, missedSessions: skippedCount };
      return null;
    }

    const gapDays = daysBetween(last.date, today);
    if (gapDays <= 1) return null;

    // If all missing days are still inside the 3-day unlogged grace window (and not skipped), pause rescheduling
    let confirmedMissedTrainingDays = 0;
    for (let i = 1; i < gapDays; i++) {
      const iso = addDaysISO(last.date, i);
      if (getDow(iso) === 0) continue;
      const inGrace = isEditableDate(iso);
      const isSkipped = Boolean(state.skippedDates[iso]);
      if (!inGrace || isSkipped) confirmedMissedTrainingDays += 1;
    }

    if (gapDays >= 21) return { tier: 3, subTier: "3w", gapDays, loadFactor: 0.80, maxSets: 2, missedSessions: confirmedMissedTrainingDays };
    if (gapDays >= 14) return { tier: 3, subTier: "2w", gapDays, loadFactor: 0.85, maxSets: 2, missedSessions: confirmedMissedTrainingDays };
    if (gapDays >= 7) return { tier: 3, subTier: "1w", gapDays, loadFactor: 0.90, maxSets: 2, missedSessions: confirmedMissedTrainingDays };
    if (confirmedMissedTrainingDays >= 2) return { tier: 2, gapDays, missedSessions: confirmedMissedTrainingDays };
    if (confirmedMissedTrainingDays === 1) return { tier: 1, gapDays, missedSessions: 1 };
    if (pending.length === 0 && gapDays >= 3) return { tier: 2, gapDays, missedSessions: 2 };
    return null;
  }

  /* -------------------- Draft Management -------------------- */
  function draftKey(iso, sessionId) {
    return `${iso}__${sessionId}`;
  }

  function ensureDraft(iso, session) {
    const key = draftKey(iso, session.id);
    if (state.drafts[key]) return state.drafts[key];

    const existing = getHistoryForDate(iso);
    if (existing && existing.sessionId === session.id) {
      const copy = {
        exercises: clone(existing.exercises || {}),
        cardioMin: existing.cardioMin || "",
        steps: existing.steps || ""
      };
      // Ensure every current exercise has rows
      session.exercises.forEach((ex) => {
        const eff = getEffectiveExerciseConfig(ex, iso);
        if (!Array.isArray(copy.exercises[ex.id]) || copy.exercises[ex.id].length === 0) {
          copy.exercises[ex.id] = Array.from({ length: eff.sets }, () => ({
            w: String(eff.weight),
            r: String(eff.targetReps),
            done: false
          }));
        }
      });
      state.drafts[key] = copy;
      return copy;
    }

    const exercises = {};
    session.exercises.forEach((ex) => {
      const eff = getEffectiveExerciseConfig(ex, iso);
      exercises[ex.id] = Array.from({ length: eff.sets }, () => ({
        w: String(eff.weight),
        r: String(eff.targetReps),
        done: false
      }));
    });
    state.drafts[key] = { exercises, cardioMin: "", steps: "" };
    saveState();
    return state.drafts[key];
  }

  function syncDraftSetCounts(iso, session, draft) {
    session.exercises.forEach((ex) => {
      const eff = getEffectiveExerciseConfig(ex, iso);
      const current = draft.exercises[ex.id] || [];
      if (current.length < eff.sets) {
        while (current.length < eff.sets) {
          current.push({ w: String(eff.weight), r: String(eff.targetReps), done: false });
        }
      }
      draft.exercises[ex.id] = current;
    });
  }

  /* -------------------- Wall-Clock Rest Timer -------------------- */
  function startRestTimer(seconds) {
    stopMatTimer(false);
    state.timerEndAt = Date.now() + seconds * 1000;
    saveState();
    updateTimerUI();
    if (!restTimerInterval) restTimerInterval = setInterval(updateTimerUI, 400);
  }

  function clearRestTimer() {
    state.timerEndAt = null;
    saveState();
    if (restTimerInterval) {
      clearInterval(restTimerInterval);
      restTimerInterval = null;
    }
    updateTimerUI();
  }

  function updateTimerUI() {
    const pill = document.getElementById("timer-pill");
    const labelEl = document.getElementById("timer-label");
    const disp = document.getElementById("timer-display");
    if (!pill || !disp) return;

    if (matTimerState) return; // Mat timer owns the pill when active

    if (!state.timerEndAt) {
      pill.classList.add("hidden");
      return;
    }
    const remainingMs = state.timerEndAt - Date.now();
    if (remainingMs <= 0) {
      clearRestTimer();
      if (navigator.vibrate) navigator.vibrate([180, 90, 180]);
      showToast("Rest complete — hit your next set!");
      return;
    }
    const totalSec = Math.ceil(remainingMs / 1000);
    labelEl.textContent = "REST";
    disp.textContent = `${Math.floor(totalSec / 60)}:${String(totalSec % 60).padStart(2, "0")}`;
    pill.classList.remove("hidden");
  }

  /* -------------------- Guided 12-Min Mat Interval Timer (40s / 20s) -------------------- */
  function startMatTimer() {
    clearRestTimer();
    matTimerState = {
      round: 1,
      drillIdx: 0,
      phase: "work",
      phaseEndAt: Date.now() + DEFAULT_MAT_ROUTINE[0].workSec * 1000
    };
    tickMatTimer();
    if (!matTimerInterval) matTimerInterval = setInterval(tickMatTimer, 300);
    showToast("Mat timer started — 40s work / 20s switch");
  }

  function stopMatTimer(notify = true) {
    matTimerState = null;
    if (matTimerInterval) {
      clearInterval(matTimerInterval);
      matTimerInterval = null;
    }
    const bar = document.getElementById("mat-timer-bar");
    if (bar) bar.classList.add("hidden");
    const pill = document.getElementById("timer-pill");
    if (pill && !state.timerEndAt) pill.classList.add("hidden");
    document.querySelectorAll(".mat-item.active-drill").forEach((el) => el.classList.remove("active-drill"));
    if (notify) showToast("Mat timer stopped.");
  }

  function tickMatTimer() {
    if (!matTimerState) return;
    const now = Date.now();
    const drill = DEFAULT_MAT_ROUTINE[matTimerState.drillIdx];

    if (now >= matTimerState.phaseEndAt) {
      if (navigator.vibrate) navigator.vibrate([140, 70, 140]);
      if (matTimerState.phase === "work") {
        // Check if very last drill of round 2
        if (matTimerState.round === 2 && matTimerState.drillIdx === DEFAULT_MAT_ROUTINE.length - 1) {
          stopMatTimer(false);
          showToast("12-min Mat Routine complete!");
          return;
        }
        matTimerState.phase = "switch";
        matTimerState.phaseEndAt = now + drill.switchSec * 1000;
      } else {
        matTimerState.drillIdx += 1;
        if (matTimerState.drillIdx >= DEFAULT_MAT_ROUTINE.length) {
          matTimerState.drillIdx = 0;
          matTimerState.round += 1;
        }
        matTimerState.phase = "work";
        matTimerState.phaseEndAt = now + DEFAULT_MAT_ROUTINE[matTimerState.drillIdx].workSec * 1000;
      }
    }

    const activeDrill = DEFAULT_MAT_ROUTINE[matTimerState.drillIdx];
    const nextDrill = DEFAULT_MAT_ROUTINE[(matTimerState.drillIdx + 1) % DEFAULT_MAT_ROUTINE.length];
    const sec = Math.max(0, Math.ceil((matTimerState.phaseEndAt - now) / 1000));
    const clockStr = `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;

    const bar = document.getElementById("mat-timer-bar");
    const phaseEl = document.getElementById("mat-timer-phase");
    const drillEl = document.getElementById("mat-timer-drill");
    const roundEl = document.getElementById("mat-timer-round");
    const clockEl = document.getElementById("mat-timer-clock");

    if (bar) {
      bar.classList.remove("hidden");
      phaseEl.textContent = matTimerState.phase === "work" ? "WORK" : "SWITCH";
      phaseEl.className = `pill ${matTimerState.phase === "work" ? "pill-accent" : "pill-amber"}`;
      drillEl.textContent = matTimerState.phase === "work" ? activeDrill.name : `Next: ${nextDrill.name}`;
      roundEl.textContent = `R${matTimerState.round}/2 · Drill ${matTimerState.drillIdx + 1}/6`;
      clockEl.textContent = clockStr;
    }

    const pill = document.getElementById("timer-pill");
    const labelEl = document.getElementById("timer-label");
    const disp = document.getElementById("timer-display");
    if (pill && disp) {
      labelEl.textContent = matTimerState.phase === "work" ? "MAT" : "SWAP";
      disp.textContent = clockStr;
      pill.classList.remove("hidden");
    }

    document.querySelectorAll(".mat-item").forEach((el, idx) => {
      el.classList.toggle("active-drill", idx === matTimerState.drillIdx && matTimerState.phase === "work");
    });
  }

  /* -------------------- Rendering -------------------- */
  function renderHeader() {
    const sub = document.getElementById("header-subtitle");
    if (!sub) return;
    const prog = getPlanProgress(todayISO());
    const phaseText = prog.started
      ? `Day ${prog.dayNum}/365 · B${prog.blockNum} W${prog.weekInBlock}`
      : `Starts ${formatReadableDate(state.planStartDate)}`;
    sub.textContent = `${formatReadableDate(todayISO())} · ${phaseText}`;
  }

  function renderDateStrip() {
    const strip = document.getElementById("date-strip");
    if (!strip) return;
    const items = [];
    for (let offset = RETRO_WINDOW_DAYS; offset >= 0; offset--) {
      const iso = todayISO(-offset);
      const d = parseISO(iso);
      const rel = offset === 0 ? "Today" : offset === 1 ? "Yesterday" : `-${offset}d`;
      const logged = Boolean(getHistoryForDate(iso) || state.restLogs[iso]);
      const skipped = Boolean(state.skippedDates[iso]);
      const sched = getScheduledSessionForDate(iso);
      let dotClass = "";
      if (logged) dotClass = "done";
      else if (skipped) dotClass = "skipped";
      else if (offset > 0 && sched && (daysBetween(state.planStartDate, iso) >= 0 || state.history.length > 0)) dotClass = "pending";

      items.push(`
        <button type="button" class="date-pill ${iso === selectedDate ? "active" : ""}" data-pick-date="${iso}">
          <span class="date-pill-rel">${rel}</span>
          <span class="date-pill-day">${DOW_SHORT[d.getDay()]} ${d.getDate()}</span>
          <span class="date-pill-dot ${dotClass}"></span>
        </button>
      `);
    }
    strip.innerHTML = items.join("");
  }

  function renderBanners() {
    const today = todayISO();
    const graceEl = document.getElementById("grace-banner");
    const adaptEl = document.getElementById("adaptive-banner");
    const reviewEl = document.getElementById("block-review-banner");
    const backupEl = document.getElementById("backup-banner");

    // 1. 3-Day Pending Grace Banner (shown when viewing Today)
    const pending = getPendingUnloggedDays();
    if (selectedDate === today && pending.length > 0) {
      const recent = pending[0];
      const dayLabel = recent.offset === 1 ? "Yesterday" : formatReadableDate(recent.iso);
      graceEl.innerHTML = `
        <div><strong>${dayLabel} (${recent.session.shortCode}) isn't logged yet.</strong> Log it within the 3-day window or skip cleanly without doubling up.</div>
        <div class="banner-actions">
          <button type="button" class="btn-mini accent" data-grace-log="${recent.iso}">Log ${dayLabel}</button>
          <button type="button" class="btn-mini" data-grace-skip="${recent.iso}">Skip &amp; Adjust</button>
        </div>
      `;
      graceEl.classList.remove("hidden");
    } else {
      graceEl.classList.add("hidden");
    }

    // 2. Tiered Adaptive Rescheduling / Return Protocol Banner
    const gap = analyzeMissedGap();
    if (selectedDate === today && gap && !isReturnProtocolActive(today) && state.dismissedGapForDate !== today) {
      if (gap.tier === 3) {
        const pct = Math.round(gap.loadFactor * 100);
        const reanchorText = gap.subTier === "3w"
          ? " + re-anchor your 365-day timeline &amp; reset overdue grooming timers"
          : "";
        adaptEl.innerHTML = `
          <div><strong>Welcome back (${gap.gapDays} days off):</strong> Apply Return Protocol — ${pct}% load, 2 sets/lift (3–4 RIR) for your first week back${reanchorText}. Earned weights stay protected.</div>
          <div class="banner-actions">
            <button type="button" class="btn-mini accent" data-apply-return="${gap.gapDays}" data-return-factor="${gap.loadFactor}">Apply Return Protocol</button>
            <button type="button" class="btn-mini" data-dismiss-gap="1">Train Normal</button>
          </div>
        `;
        adaptEl.classList.remove("hidden");
      } else if (gap.tier === 2) {
        adaptEl.innerHTML = `
          <div><strong>2+ training days missed:</strong> Resume cleanly with today's session — never double up. Busy week? Switch to 3-Day A/B mode.</div>
          <div class="banner-actions">
            ${!state.busyWeekMode ? `<button type="button" class="btn-mini accent" data-enable-busy="1">Use 3-Day Busy Week</button>` : ""}
            <button type="button" class="btn-mini" data-dismiss-gap="1">Got it</button>
          </div>
        `;
        adaptEl.classList.remove("hidden");
      } else if (gap.tier === 1) {
        const modeDesc = state.scheduleMode === "weekday"
          ? "Stayed on weekday schedule and skipped the missed session — zero double-loading."
          : "Shifted your missed session smoothly to today while keeping Sunday free.";
        adaptEl.innerHTML = `
          <div><strong>1 day missed:</strong> ${modeDesc}</div>
          <div class="banner-actions">
            <button type="button" class="btn-mini" data-dismiss-gap="1">Dismiss</button>
          </div>
        `;
        adaptEl.classList.remove("hidden");
      }
    } else if (isReturnProtocolActive(selectedDate)) {
      adaptEl.innerHTML = `
        <div><strong>Return Protocol active</strong> through ${formatReadableDate(state.returnProtocol.activeUntil)} — ${Math.round(state.returnProtocol.loadFactor * 100)}% load, ${state.returnProtocol.maxSets} sets/lift (3–4 RIR).</div>
      `;
      adaptEl.classList.remove("hidden");
    } else {
      adaptEl.classList.add("hidden");
    }

    // 3. 8-Week Block Review Banner
    const prog = getPlanProgress(selectedDate);
    if (prog.started && prog.isBlockReview) {
      reviewEl.innerHTML = `<strong>Block ${prog.blockNum} Review Week (Week 8):</strong> Compare clean reps, comfort, and recovery. Take a Lighter Week if lifts dipped for 2 sessions, or keep your earned loads and swap 1 accessory in Progress.`;
      reviewEl.classList.remove("hidden");
    } else {
      reviewEl.classList.add("hidden");
    }

    // 4. Quiet 7-Day Backup Reminder
    const needBackup = state.history.length >= 3 && (!state.lastBackupAt || daysBetween(state.lastBackupAt, today) >= 7);
    if (selectedDate === today && needBackup) {
      backupEl.innerHTML = `Reminder: Export a quick JSON backup in <strong>Progress</strong> to protect your logs.`;
      backupEl.classList.remove("hidden");
    } else {
      backupEl.classList.add("hidden");
    }
  }

  function renderLookahead() {
    const strip = document.getElementById("lookahead-strip");
    const labelEl = document.getElementById("lookahead-label");
    if (!strip) return;
    const today = todayISO();
    labelEl.textContent = state.busyWeekMode
      ? "7-Day Roadmap (3-Day Busy Week A/B)"
      : state.scheduleMode === "rolling"
        ? "7-Day Roadmap (Rolling Shift · Sun Free)"
        : "7-Day Roadmap (Mon–Sat PPL · Sun Free)";

    strip.innerHTML = "";
    for (let i = 0; i < 7; i++) {
      const iso = addDaysISO(today, i);
      const dow = getDow(iso);
      const logged = getHistoryForDate(iso);
      const sched = getScheduledSessionForDate(iso);
      let code = "Rest";
      let restCls = "is-rest";
      if (logged) {
        code = "Done";
        restCls = "";
      } else if (sched) {
        code = sched.shortCode;
        restCls = "";
      }
      const chip = document.createElement("div");
      chip.className = `day-chip ${iso === selectedDate ? "is-today" : ""} ${restCls}`;
      chip.innerHTML = `<span class="day-chip-dow">${i === 0 ? "Today" : DOW_SHORT[dow]}</span><span class="day-chip-code">${code}</span>`;
      strip.appendChild(chip);
    }
  }

  function renderTodayWorkout() {
    const session = getActiveSessionForSelectedDate();
    const existingLog = getHistoryForDate(selectedDate);
    const switcher = document.getElementById("session-switcher");

    const schedDefault = getScheduledSessionForDate(selectedDate);
    const options = state.program.map((s) => {
      const isDef = schedDefault && schedDefault.id === s.id;
      return `<option value="${s.id}" ${session && session.id === s.id ? "selected" : ""}>${s.shortCode}${isDef ? " (Plan)" : ""}</option>`;
    });
    options.push(`<option value="rest" ${!session ? "selected" : ""}>Rest Day${!schedDefault ? " (Plan)" : ""}</option>`);
    switcher.innerHTML = options.join("");

    const badge = document.getElementById("session-badge");
    const modeBadge = document.getElementById("mode-badge");
    const loggedBadge = document.getElementById("logged-badge");
    const titleEl = document.getElementById("session-title");
    const focusEl = document.getElementById("session-focus");
    const hintEl = document.getElementById("session-hint");
    const restCard = document.getElementById("rest-day-card");
    const exList = document.getElementById("exercise-list");
    const cardioCard = document.getElementById("cardio-card");
    const finishBar = document.getElementById("finish-bar");
    const quickBar = document.getElementById("quick-mode-bar");

    renderLookahead();

    if (!session) {
      badge.textContent = "REST DAY";
      modeBadge.classList.add("hidden");
      loggedBadge.classList.toggle("hidden", !state.restLogs[selectedDate]);
      titleEl.textContent = `${formatReadableDate(selectedDate)} — Rest & Recovery`;
      focusEl.textContent = state.busyWeekMode ? "Busy Week off-day · stay active with daily steps" : "Keep Sunday free · walk, hydrate, recover";
      hintEl.textContent = "Need to lift today instead? Pick any session from the dropdown above.";
      quickBar.classList.add("hidden");
      restCard.classList.remove("hidden");
      exList.innerHTML = "";
      cardioCard.classList.add("hidden");
      finishBar.classList.add("hidden");
      document.getElementById("input-rest-steps").value = state.restLogs[selectedDate]?.steps || "";
      return;
    }

    restCard.classList.add("hidden");
    quickBar.classList.remove("hidden");
    cardioCard.classList.remove("hidden");
    finishBar.classList.remove("hidden");

    badge.textContent = sessionOverride ? "MANUAL SWAP" : session.shortCode.toUpperCase();
    loggedBadge.classList.toggle("hidden", !existingLog);

    if (isReturnProtocolActive(selectedDate)) {
      modeBadge.textContent = `RETURN ${Math.round(state.returnProtocol.loadFactor * 100)}%`;
      modeBadge.classList.remove("hidden");
    } else if (state.lighterWeekMode) {
      modeBadge.textContent = "LIGHTER WEEK";
      modeBadge.classList.remove("hidden");
    } else if (shortTimeMode) {
      modeBadge.textContent = "SHORT MODE";
      modeBadge.classList.remove("hidden");
    } else if (isRampInActive(selectedDate)) {
      modeBadge.textContent = "WEEKS 1–2 · 2 SETS";
      modeBadge.classList.remove("hidden");
    } else {
      modeBadge.classList.add("hidden");
    }

    titleEl.textContent = session.title;
    focusEl.textContent = session.focus;
    hintEl.textContent = selectedDate === todayISO()
      ? "Log weight & reps per set — tapping Log starts your rest timer automatically."
      : `Retroactive entry for ${formatReadableDate(selectedDate)} (3-day window).`;

    // Quick mode chips
    const btnShort = document.getElementById("btn-toggle-short");
    const btnRamp = document.getElementById("btn-toggle-ramp");
    const btnLighter = document.getElementById("btn-toggle-lighter");
    btnShort.classList.toggle("active", shortTimeMode);
    btnLighter.classList.toggle("active", state.lighterWeekMode);
    const prog = getPlanProgress(selectedDate);
    if (prog.isRampInWindow) {
      btnRamp.classList.remove("hidden");
      btnRamp.classList.toggle("active", state.rampInAuto);
      btnRamp.textContent = state.rampInAuto ? "Weeks 1–2: 2 sets" : "Full sets";
    } else {
      btnRamp.classList.add("hidden");
    }

    const draft = ensureDraft(selectedDate, session);
    syncDraftSetCounts(selectedDate, session, draft);

    const visibleExercises = shortTimeMode
      ? session.exercises.slice(0, session.shortCount || 3)
      : session.exercises;

    exList.innerHTML = "";
    visibleExercises.forEach((ex, exIdx) => {
      const eff = getEffectiveExerciseConfig(ex, selectedDate);
      const rows = (draft.exercises[ex.id] || []).slice(0, eff.sets);
      const card = document.createElement("article");
      card.className = "card ex-card";

      let warmupHTML = "";
      if (ex.compound && exIdx === 0 && eff.weight > 0) {
        const w50 = roundToStep(eff.weight * 0.5, ex.step);
        const w75 = roundToStep(eff.weight * 0.75, ex.step);
        warmupHTML = `<div class="warmup-note">Warm-up: 5 min easy movement + <strong>${w50} ${ex.unit} × 8</strong>, then <strong>${w75} ${ex.unit} × 5</strong>.</div>`;
      }

      const repRangeLabel = `${ex.minReps}–${ex.maxReps} reps${ex.perSide ? "/side" : ""}`;
      const restMin = Math.floor(ex.restSec / 60);
      const restRem = ex.restSec % 60;
      const restLabel = restMin > 0 ? `${restMin}m${restRem ? " " + restRem + "s" : ""}` : `${restRem}s`;

      const setsHTML = rows.map((row, sIdx) => `
        <div class="set-row ${row.done ? "done" : ""}">
          <span class="set-num">S${sIdx + 1}</span>
          <div class="num-input-wrap">
            <input type="number" inputmode="decimal" step="0.25" min="0" data-ex="${ex.id}" data-set="${sIdx}" data-field="w" value="${row.w}" />
            <span class="unit-tag">kg</span>
          </div>
          <div class="num-input-wrap">
            <input type="number" inputmode="numeric" min="0" max="60" data-ex="${ex.id}" data-set="${sIdx}" data-field="r" value="${row.r}" />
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
            <div class="ex-meta">${eff.sets} sets · ${repRangeLabel} · Rest ${restLabel} · ${ex.unit}</div>
          </div>
          ${ex.compound ? `<span class="pill pill-blue">MAIN</span>` : ""}
        </div>
        <div class="ex-hint ${eff.status}">${eff.hint}</div>
        ${ex.cue ? `<div class="ex-cue">${ex.cue}</div>` : ""}
        ${ex.pumpNote ? `<div class="ex-pump">${ex.pumpNote}</div>` : ""}
        ${warmupHTML}
        <div class="sets-table">${setsHTML}</div>
      `;
      exList.appendChild(card);
    });

    document.getElementById("cardio-prescription").textContent = session.cardio;
    document.getElementById("input-cardio-min").value = draft.cardioMin || "";
    document.getElementById("input-steps").value = draft.steps || "";

    const finishBtn = document.getElementById("btn-finish-workout");
    finishBtn.textContent = existingLog
      ? `Update ${session.shortCode} (${formatReadableDate(selectedDate)})`
      : `Complete ${session.shortCode} & Save`;
  }

  function renderMatRoutine() {
    const dow = getDow(selectedDate);
    const isScheduled = MAT_WEEKDAYS.includes(dow);
    const isDone = Boolean(state.matLogs[selectedDate]);

    const badge = document.getElementById("mat-badge");
    const doneBadge = document.getElementById("mat-done-badge");
    const sub = document.getElementById("mat-subtitle");
    const body = document.getElementById("mat-body");
    const expandBtn = document.getElementById("btn-mat-expand");
    const doneBtn = document.getElementById("btn-mat-done");
    const listEl = document.getElementById("mat-list");

    badge.textContent = isScheduled ? "AT HOME · SCHEDULED TODAY" : "AT HOME · OPTIONAL TODAY";
    badge.className = `pill ${isScheduled ? "pill-blue" : "pill-amber"}`;
    doneBadge.classList.toggle("hidden", !isDone);
    sub.textContent = isScheduled
      ? "Mon / Wed / Fri · 2 rounds × 6 drills · 40s work / 20s switch · Unweighted"
      : "Scheduled Mon / Wed / Fri. Rest your core today or expand if you want an extra round.";

    const showBody = isScheduled || forceShowMat || isDone || Boolean(matTimerState);
    body.classList.toggle("hidden", !showBody);
    expandBtn.classList.toggle("hidden", showBody);

    if (showBody) {
      listEl.innerHTML = DEFAULT_MAT_ROUTINE.map((drill, idx) => `
        <div class="mat-item ${matTimerState && matTimerState.drillIdx === idx && matTimerState.phase === "work" ? "active-drill" : ""}">
          <div class="mat-item-top">
            <span>${idx + 1}. ${drill.name}</span>
            <span class="mat-item-target">${drill.rounds}× ${drill.target}</span>
          </div>
          <div class="mat-item-cue">${drill.cue}</div>
        </div>
      `).join("");

      doneBtn.textContent = isDone ? "Mat Routine Logged ✓" : "Mark Mat Done";
      doneBtn.className = `btn ${isDone ? "btn-secondary" : "btn-primary"}`;
    }
  }

  function renderGroomingCard() {
    const iso = selectedDate;
    const dow = getDow(iso);
    document.getElementById("grooming-date-tag").textContent = formatReadableDate(iso);

    const dueContainer = document.getElementById("today-due-text");
    const items = [];

    const beardElapsed = daysBetween(state.grooming.lastBeardTrim, iso);
    const beardLeft = state.grooming.beardInterval - beardElapsed;
    if (beardLeft <= 0) {
      items.push(`<div class="due-item urgent"><p><strong>Beard &amp; Neckline Trim due</strong> (${beardElapsed}d since last trim).</p><button class="btn-link" data-groom="beard" type="button">Mark beard trimmed</button></div>`);
    } else if (beardLeft === 1) {
      items.push(`<div class="due-item"><p><strong>Heads up:</strong> Beard &amp; neckline trim due tomorrow.</p></div>`);
    }

    const hairElapsed = daysBetween(state.grooming.lastHaircut, iso);
    const hairLeft = state.grooming.haircutInterval - hairElapsed;
    if (hairLeft <= 0) {
      items.push(`<div class="due-item urgent"><p><strong>Haircut due</strong> (${hairElapsed}d since last cut).</p><button class="btn-link" data-groom="haircut" type="button">Mark haircut done</button></div>`);
    } else if (hairLeft <= 2) {
      items.push(`<div class="due-item"><p><strong>Haircut coming up:</strong> Due in ${hairLeft} day${hairLeft === 1 ? "" : "s"}.</p></div>`);
    }

    if ([1, 3, 5].includes(dow)) {
      items.push(`<div class="due-item"><p><strong>Hair wash day (M/W/F):</strong> Shampoo scalp gently and condition lengths.</p></div>`);
    } else {
      items.push(`<div class="due-item"><p><strong>Hair care:</strong> Water rinse only today (no shampoo).</p></div>`);
    }
    if (dow === 3 || dow === 0) {
      items.push(`<div class="due-item"><p><strong>Exfoliation night (Wed/Sun):</strong> Gentle salicylic wash or exfoliant, then moisturize.</p></div>`);
    }
    if (dow === 0) {
      items.push(`<div class="due-item urgent"><p><strong>Sunday clean reset:</strong> Fresh pillowcase, trim nails neat, prioritize sleep.</p></div>`);
    }
    dueContainer.innerHTML = items.join("");

    const nextBeard = addDaysISO(state.grooming.lastBeardTrim, state.grooming.beardInterval);
    const nextHair = addDaysISO(state.grooming.lastHaircut, state.grooming.haircutInterval);
    document.getElementById("upcoming-grooming-text").innerHTML = `
      <p><strong>Next beard trim:</strong> ${formatReadableDate(nextBeard)} · <button class="btn-link" data-groom="beard" type="button">Log today</button></p>
      <p><strong>Next haircut:</strong> ${formatReadableDate(nextHair)} · <button class="btn-link" data-groom="haircut" type="button">Log today</button></p>
    `;
  }

  function renderWeightChart() {
    const wrap = document.getElementById("weight-chart-wrap");
    const pts = state.weights.slice(-28);
    if (!pts.length) {
      wrap.innerHTML = `<span class="muted">Log your weight to start your trend line.</span>`;
      return;
    }

    // Compute 7-entry rolling average for smooth trend line
    const avgs = pts.map((_, i) => {
      const slice = pts.slice(Math.max(0, i - 6), i + 1);
      return slice.reduce((sum, x) => sum + x.kg, 0) / slice.length;
    });

    const w = 320, h = 135, padX = 28, padY = 20;
    const allVals = [...pts.map((p) => p.kg), ...avgs];
    const minKg = Math.min(...allVals) - 0.6;
    const span = Math.max(1, Math.max(...allVals) + 0.6 - minKg);

    const toCoord = (val, idx) => ({
      x: pts.length === 1 ? w / 2 : padX + (idx / (pts.length - 1)) * (w - padX * 2),
      y: h - padY - ((val - minKg) / span) * (h - padY * 2)
    });

    const dailyCoords = pts.map((p, i) => ({ ...toCoord(p.kg, i), kg: p.kg }));
    const avgCoords = avgs.map((v, i) => toCoord(v, i));
    const dailyLine = dailyCoords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(" ");
    const avgLine = avgCoords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(" ");
    const dots = dailyCoords.map((c) => `<circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="3.2" fill="#22c55e" />`).join("");
    const first = dailyCoords[0], last = dailyCoords[dailyCoords.length - 1];

    wrap.innerHTML = `
      <svg viewBox="0 0 ${w} ${h}" width="100%" height="135" role="img" aria-label="Body weight trend chart">
        <line x1="${padX}" y1="${h - padY}" x2="${w - padX}" y2="${h - padY}" stroke="#263045" stroke-width="1" />
        ${dailyCoords.length > 1 ? `<polyline fill="none" stroke="rgba(34,197,94,0.45)" stroke-width="1.8" points="${dailyLine}" />` : ""}
        ${avgCoords.length > 1 ? `<polyline fill="none" stroke="#38bdf8" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" points="${avgLine}" />` : ""}
        ${dots}
        <text x="${first.x}" y="${Math.max(12, first.y - 8)}" fill="#93a1b8" font-size="10" text-anchor="middle">${first.kg.toFixed(1)}</text>
        ${dailyCoords.length > 1 ? `<text x="${last.x}" y="${Math.max(12, last.y - 8)}" fill="#eef2f8" font-size="11" font-weight="700" text-anchor="middle">${last.kg.toFixed(1)} kg</text>` : ""}
        <text x="${w - padX}" y="${h - 5}" fill="#38bdf8" font-size="9.5" text-anchor="end">— 7-pt avg</text>
      </svg>
    `;
  }

  function renderProgramEditor() {
    const select = document.getElementById("editor-session-select");
    const list = document.getElementById("editor-list");
    if (!select || !list) return;

    if (editorSessionIdx >= state.program.length) editorSessionIdx = 0;
    select.innerHTML = state.program.map((s, idx) =>
      `<option value="${idx}" ${idx === editorSessionIdx ? "selected" : ""}>${s.shortCode} (${s.exercises.length} lifts)</option>`
    ).join("");

    const session = state.program[editorSessionIdx];
    list.innerHTML = session.exercises.map((ex, idx) => `
      <div class="editor-card" data-ed-idx="${idx}">
        <div class="editor-card-head">
          <strong style="font-size:13px;">Lift #${idx + 1}</strong>
          <button type="button" class="btn-mini" data-ed-del="${idx}">Remove</button>
        </div>
        <div class="ed-field">
          <span>Exercise Name</span>
          <input type="text" data-ed-field="name" value="${ex.name.replace(/"/g, "&quot;")}" />
        </div>
        <div class="editor-grid">
          <label class="ed-field"><span>Sets</span><input type="number" min="1" max="8" data-ed-field="sets" value="${ex.sets}" /></label>
          <label class="ed-field"><span>Min Reps</span><input type="number" min="1" max="50" data-ed-field="minReps" value="${ex.minReps}" /></label>
          <label class="ed-field"><span>Max Reps</span><input type="number" min="1" max="50" data-ed-field="maxReps" value="${ex.maxReps}" /></label>
        </div>
        <div class="editor-grid">
          <label class="ed-field"><span>Start Wt</span><input type="number" step="0.25" min="0" data-ed-field="defaultW" value="${ex.defaultW}" /></label>
          <label class="ed-field"><span>Step</span><input type="number" step="0.25" min="0.25" data-ed-field="step" value="${ex.step}" /></label>
          <label class="ed-field"><span>Rest (s)</span><input type="number" step="5" min="15" max="360" data-ed-field="restSec" value="${ex.restSec}" /></label>
        </div>
        <div class="editor-grid-2">
          <label class="ed-field">
            <span>Unit</span>
            <select data-ed-field="unit">
              <option value="kg" ${ex.unit === "kg" ? "selected" : ""}>kg</option>
              <option value="kg/hand" ${ex.unit === "kg/hand" ? "selected" : ""}>kg/hand</option>
              <option value="kg/side" ${ex.unit === "kg/side" ? "selected" : ""}>kg/side</option>
            </select>
          </label>
          <label class="ed-field">
            <span>Role</span>
            <select data-ed-field="compound">
              <option value="false" ${!ex.compound ? "selected" : ""}>Accessory</option>
              <option value="true" ${ex.compound ? "selected" : ""}>Main Compound</option>
            </select>
          </label>
        </div>
        <div class="ed-field">
          <span>Form Cue</span>
          <input type="text" data-ed-field="cue" value="${(ex.cue || "").replace(/"/g, "&quot;")}" />
        </div>
      </div>
    `).join("");
  }

  function renderProgressTab() {
    const today = todayISO();
    const recent7 = state.history.filter((h) => daysBetween(h.date, today) >= 0 && daysBetween(h.date, today) <= 6).length;
    const weeklyTarget = state.busyWeekMode ? 3 : 6;
    const latestW = state.weights[state.weights.length - 1];
    const last7W = state.weights.slice(-7);
    const avg7W = last7W.length ? last7W.reduce((s, x) => s + x.kg, 0) / last7W.length : null;

    document.getElementById("stat-total").textContent = String(state.history.length);
    document.getElementById("stat-week").textContent = `${recent7} / ${weeklyTarget}`;
    document.getElementById("stat-weight").textContent = latestW
      ? `${latestW.kg.toFixed(1)} (${avg7W.toFixed(1)})`
      : "—";

    renderWeightChart();

    const prog = getPlanProgress(today);
    document.getElementById("roadmap-status").textContent = prog.started
      ? `Day ${prog.dayNum} of 365 · Block ${prog.blockNum}, Week ${prog.weekInBlock} of 8 (8-week reviews preserve earned loads).`
      : `Starts ${formatReadableDate(state.planStartDate)} (in ${prog.daysUntil} day${prog.daysUntil === 1 ? "" : "s"}). Ready to log today.`;

    document.getElementById("input-start-date").value = state.planStartDate;
    document.getElementById("select-schedule-mode").value = state.scheduleMode;

    const btnBusy = document.getElementById("btn-setting-busy");
    btnBusy.textContent = state.busyWeekMode ? "On" : "Off";
    btnBusy.classList.toggle("on", state.busyWeekMode);

    const btnLighter = document.getElementById("btn-setting-lighter");
    btnLighter.textContent = state.lighterWeekMode ? "On" : "Off";
    btnLighter.classList.toggle("on", state.lighterWeekMode);

    const btnRamp = document.getElementById("btn-setting-ramp");
    btnRamp.textContent = state.rampInAuto ? "Auto" : "Off";
    btnRamp.classList.toggle("on", state.rampInAuto);

    const retRow = document.getElementById("return-protocol-row");
    if (isReturnProtocolActive(today)) {
      retRow.classList.remove("hidden");
      document.getElementById("return-protocol-desc").textContent =
        `${Math.round(state.returnProtocol.loadFactor * 100)}% load, ${state.returnProtocol.maxSets} sets/lift until ${formatReadableDate(state.returnProtocol.activeUntil)}.`;
    } else {
      retRow.classList.add("hidden");
    }

    // History list with strict 3-day edit/lock guardrail
    const histEl = document.getElementById("history-list");
    const undoBtn = document.getElementById("btn-undo-last");
    if (!state.history.length) {
      undoBtn.classList.add("hidden");
      histEl.innerHTML = `<p class="muted">No completed gym sessions yet.</p>`;
    } else {
      undoBtn.classList.remove("hidden");
      histEl.innerHTML = [...state.history].reverse().slice(0, 14).map((h) => {
        const editable = isEditableDate(h.date);
        const tags = [];
        if (h.cardioMin) tags.push(`${h.cardioMin}m cardio`);
        if (h.steps) tags.push(`${Number(h.steps).toLocaleString()} steps`);
        if (state.matLogs[h.date]) tags.push("Mat ✓");
        if (h.isLighter) tags.push("Lighter wk");
        if (h.isReturn) tags.push("Return");
        if (h.isShort) tags.push("Short");
        const statusTag = editable
          ? `<button type="button" class="edit-tag" data-edit-date="${h.date}">Edit</button>`
          : `<span class="lock-tag">Locked</span>`;
        return `
          <div class="hist-item">
            <div class="hist-top">
              <span>${h.shortCode} · ${formatReadableDate(h.date)}</span>
              ${statusTag}
            </div>
            <div class="hist-sub">${tags.join(" · ") || "Completed"}</div>
          </div>
        `;
      }).join("");
    }

    document.getElementById("backup-status-text").textContent = state.lastBackupAt
      ? `Last JSON export: ${formatReadableDate(state.lastBackupAt)}. Dual-mirrored localStorage active.`
      : "No JSON backup exported yet. Export periodically so your 365-day log stays portable.";

    renderProgramEditor();
  }

  function renderAll() {
    recomputeCalibration();
    renderHeader();
    renderDateStrip();
    renderBanners();
    renderTodayWorkout();
    renderMatRoutine();
    renderGroomingCard();
    renderProgressTab();
    updateTimerUI();
  }

  /* -------------------- Event Wiring -------------------- */
  function switchTab(tabName) {
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.toggle("active", b.dataset.tab === tabName));
    document.querySelectorAll(".view").forEach((v) => v.classList.toggle("active", v.id === `view-${tabName}`));
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function bindEvents() {
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    // 3-Day Window Date Selector
    document.getElementById("date-strip").addEventListener("click", (e) => {
      const pill = e.target.closest("[data-pick-date]");
      if (!pill) return;
      const iso = pill.dataset.pickDate;
      if (!isEditableDate(iso)) {
        showToast("Locked: only the last 3 days can be logged.");
        return;
      }
      selectedDate = iso;
      sessionOverride = null;
      forceShowMat = false;
      renderAll();
    });

    // Grace & Adaptive Banner Actions
    document.getElementById("grace-banner").addEventListener("click", (e) => {
      const logBtn = e.target.closest("[data-grace-log]");
      if (logBtn) {
        selectedDate = logBtn.dataset.graceLog;
        sessionOverride = null;
        renderAll();
        return;
      }
      const skipBtn = e.target.closest("[data-grace-skip]");
      if (skipBtn) {
        const iso = skipBtn.dataset.graceSkip;
        state.skippedDates[iso] = true;
        saveState();
        renderAll();
        showToast(`Skipped ${formatReadableDate(iso)} — plan adjusted cleanly.`);
      }
    });

    document.getElementById("adaptive-banner").addEventListener("click", (e) => {
      const retBtn = e.target.closest("[data-apply-return]");
      if (retBtn) {
        const gapDays = parseInt(retBtn.dataset.applyReturn, 10) || 7;
        const loadFactor = parseFloat(retBtn.dataset.returnFactor) || 0.85;
        const today = todayISO();
        state.returnProtocol = {
          activeUntil: addDaysISO(today, 6),
          loadFactor,
          maxSets: 2,
          gapDays
        };
        if (gapDays >= 21) {
          // Complete Plan Readjustment: re-anchor timeline forward & clean overdue grooming
          state.planStartDate = today;
          state.grooming.lastBeardTrim = today;
          state.grooming.lastHaircut = addDaysISO(today, -10);
        }
        state.drafts = {};
        state.dismissedGapForDate = today;
        saveState();
        renderAll();
        showToast(gapDays >= 21 ? "Return Protocol active & 365-day plan re-anchored." : "Return Protocol applied for 7 days.");
        return;
      }
      const busyBtn = e.target.closest("[data-enable-busy]");
      if (busyBtn) {
        state.busyWeekMode = true;
        state.dismissedGapForDate = todayISO();
        saveState();
        renderAll();
        showToast("Switched to 3-Day Busy Week (A/B).");
        return;
      }
      if (e.target.closest("[data-dismiss-gap]")) {
        state.dismissedGapForDate = todayISO();
        saveState();
        renderBanners();
      }
    });

    // Session Override Switcher
    document.getElementById("session-switcher").addEventListener("change", (e) => {
      const val = e.target.value;
      const sched = getScheduledSessionForDate(selectedDate);
      if (val === "rest") sessionOverride = !sched ? null : "rest";
      else sessionOverride = sched && sched.id === val ? null : val;
      renderTodayWorkout();
    });

    // Quick Mode Toggles
    document.getElementById("btn-toggle-short").addEventListener("click", () => {
      shortTimeMode = !shortTimeMode;
      renderTodayWorkout();
      showToast(shortTimeMode ? "Short mode: 2 sets of core lifts." : "Full workout restored.");
    });

    document.getElementById("btn-toggle-ramp").addEventListener("click", () => {
      state.rampInAuto = !state.rampInAuto;
      state.drafts = {};
      saveState();
      renderAll();
      showToast(state.rampInAuto ? "Weeks 1–2 ramp-in active (2 sets)." : "Using full program sets.");
    });

    document.getElementById("btn-toggle-lighter").addEventListener("click", () => {
      state.lighterWeekMode = !state.lighterWeekMode;
      state.drafts = {};
      saveState();
      renderAll();
      showToast(state.lighterWeekMode ? "Lighter week on (-1 set, -7.5% load)." : "Normal working loads restored.");
    });

    // Exercise Set Inputs & 1-Tap Log + Rest Timer
    document.getElementById("exercise-list").addEventListener("input", (e) => {
      const inp = e.target;
      if (!inp.dataset || !inp.dataset.ex) return;
      const session = getActiveSessionForSelectedDate();
      if (!session) return;
      const draft = ensureDraft(selectedDate, session);
      const row = draft.exercises[inp.dataset.ex]?.[parseInt(inp.dataset.set, 10)];
      if (row) {
        row[inp.dataset.field] = inp.value;
        saveState();
      }
    });

    document.getElementById("exercise-list").addEventListener("click", (e) => {
      const btn = e.target.closest(".btn-set-log");
      if (!btn) return;
      const session = getActiveSessionForSelectedDate();
      if (!session) return;
      const draft = ensureDraft(selectedDate, session);
      const row = draft.exercises[btn.dataset.logEx]?.[parseInt(btn.dataset.logSet, 10)];
      if (!row) return;
      row.done = !row.done;
      saveState();
      btn.classList.toggle("logged", row.done);
      btn.textContent = row.done ? "Done" : "Log";
      btn.closest(".set-row").classList.toggle("done", row.done);
      if (row.done && selectedDate === todayISO()) {
        startRestTimer(parseInt(btn.dataset.rest, 10) || 90);
      }
    });

    ["input-cardio-min", "input-steps"].forEach((id) => {
      document.getElementById(id).addEventListener("input", (e) => {
        const session = getActiveSessionForSelectedDate();
        if (!session) return;
        const draft = ensureDraft(selectedDate, session);
        if (id === "input-cardio-min") draft.cardioMin = e.target.value;
        else draft.steps = e.target.value;
        saveState();
      });
    });

    document.getElementById("timer-pill").addEventListener("click", () => {
      if (matTimerState) stopMatTimer(true);
      else clearRestTimer();
    });

    // Save Gym Session (enforces 3-day window)
    document.getElementById("btn-finish-workout").addEventListener("click", () => {
      if (!isEditableDate(selectedDate)) {
        showToast("Dates older than 3 days are locked.");
        return;
      }
      const session = getActiveSessionForSelectedDate();
      if (!session) return;
      const draft = ensureDraft(selectedDate, session);

      // Capture only active exercises & effective sets
      const visibleEx = shortTimeMode ? session.exercises.slice(0, session.shortCount || 3) : session.exercises;
      const savedEx = {};
      visibleEx.forEach((ex) => {
        const eff = getEffectiveExerciseConfig(ex, selectedDate);
        savedEx[ex.id] = clone((draft.exercises[ex.id] || []).slice(0, eff.sets));
      });

      const existingIdx = state.history.findIndex((h) => h.date === selectedDate);
      const record = {
        id: existingIdx >= 0 ? state.history[existingIdx].id : String(Date.now()),
        date: selectedDate,
        savedAt: Date.now(),
        sessionId: session.id,
        shortCode: session.shortCode,
        title: session.title,
        exercises: savedEx,
        cardioMin: draft.cardioMin || "",
        steps: draft.steps || "",
        isLighter: state.lighterWeekMode,
        isReturn: isReturnProtocolActive(selectedDate),
        isShort: shortTimeMode
      };

      if (existingIdx >= 0) state.history[existingIdx] = record;
      else state.history.push(record);

      state.history.sort((a, b) => a.date.localeCompare(b.date) || (a.savedAt || 0) - (b.savedAt || 0));
      delete state.skippedDates[selectedDate];
      delete state.drafts[draftKey(selectedDate, session.id)];

      if (state.scheduleMode === "rolling" && selectedDate === todayISO()) {
        const curIdx = state.program.findIndex((s) => s.id === session.id);
        state.rollingQueueIndex = ((curIdx >= 0 ? curIdx : state.rollingQueueIndex) + 1) % state.program.length;
      }

      sessionOverride = null;
      clearRestTimer();
      saveState();
      renderAll();
      showToast(existingIdx >= 0 ? `Updated ${session.shortCode}.` : `Saved ${session.shortCode}!`);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    document.getElementById("btn-clear-draft").addEventListener("click", () => {
      const session = getActiveSessionForSelectedDate();
      if (!session) return;
      delete state.drafts[draftKey(selectedDate, session.id)];
      clearRestTimer();
      saveState();
      renderTodayWorkout();
      showToast("Reset unsaved inputs.");
    });

    // Rest Day Logger
    document.getElementById("btn-log-rest").addEventListener("click", () => {
      if (!isEditableDate(selectedDate)) return;
      const steps = document.getElementById("input-rest-steps").value;
      state.restLogs[selectedDate] = { steps: steps || "" };
      delete state.skippedDates[selectedDate];
      saveState();
      renderAll();
      showToast("Rest day logged.");
    });

    // Mat Routine Actions
    document.getElementById("btn-mat-expand").addEventListener("click", () => {
      forceShowMat = true;
      renderMatRoutine();
    });

    document.getElementById("btn-mat-timer-start").addEventListener("click", startMatTimer);
    document.getElementById("btn-mat-timer-stop").addEventListener("click", () => stopMatTimer(true));

    document.getElementById("btn-mat-done").addEventListener("click", () => {
      if (!isEditableDate(selectedDate)) return;
      if (state.matLogs[selectedDate]) {
        delete state.matLogs[selectedDate];
        showToast("Mat routine unchecked.");
      } else {
        state.matLogs[selectedDate] = true;
        showToast("At-home Mat Routine logged!");
      }
      saveState();
      renderMatRoutine();
      renderProgressTab();
    });

    // Grooming Actions
    document.getElementById("grooming-card").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-groom]");
      if (!btn || !isEditableDate(selectedDate)) return;
      if (btn.dataset.groom === "beard") {
        state.grooming.lastBeardTrim = selectedDate;
        showToast("Beard trim logged (6-day cycle).");
      } else {
        state.grooming.lastHaircut = selectedDate;
        showToast("Haircut logged (25-day cycle).");
      }
      saveState();
      renderGroomingCard();
    });

    // Progress Tab Actions
    document.getElementById("btn-log-weight").addEventListener("click", () => {
      const inp = document.getElementById("input-bodyweight");
      const val = parseFloat(inp.value);
      if (!Number.isFinite(val) || val < 40 || val > 250) {
        showToast("Enter a valid weight in kg.");
        return;
      }
      const targetDate = isEditableDate(selectedDate) ? selectedDate : todayISO();
      const existing = state.weights.find((w) => w.date === targetDate);
      if (existing) existing.kg = val;
      else state.weights.push({ date: targetDate, kg: val });
      state.weights.sort((a, b) => a.date.localeCompare(b.date));
      inp.value = "";
      saveState();
      renderProgressTab();
      showToast(`Weight logged: ${val.toFixed(1)} kg`);
    });

    document.getElementById("input-start-date").addEventListener("change", (e) => {
      if (parseISO(e.target.value)) {
        state.planStartDate = e.target.value;
        saveState();
        renderAll();
        showToast("Plan start date updated.");
      }
    });

    document.getElementById("select-schedule-mode").addEventListener("change", (e) => {
      state.scheduleMode = e.target.value === "rolling" ? "rolling" : "weekday";
      saveState();
      renderAll();
      showToast(`Schedule mode: ${state.scheduleMode === "rolling" ? "Rolling Shift" : "Weekday Anchor"}`);
    });

    document.getElementById("btn-setting-busy").addEventListener("click", () => {
      state.busyWeekMode = !state.busyWeekMode;
      saveState();
      renderAll();
      showToast(state.busyWeekMode ? "Busy Week (3-Day A/B) enabled." : "6-Day PPL restored.");
    });

    document.getElementById("btn-setting-lighter").addEventListener("click", () => {
      state.lighterWeekMode = !state.lighterWeekMode;
      state.drafts = {};
      saveState();
      renderAll();
    });

    document.getElementById("btn-setting-ramp").addEventListener("click", () => {
      state.rampInAuto = !state.rampInAuto;
      state.drafts = {};
      saveState();
      renderAll();
    });

    document.getElementById("btn-clear-return").addEventListener("click", () => {
      state.returnProtocol = null;
      state.drafts = {};
      saveState();
      renderAll();
      showToast("Return Protocol ended.");
    });

    document.getElementById("history-list").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-edit-date]");
      if (!btn) return;
      const iso = btn.dataset.editDate;
      if (!isEditableDate(iso)) {
        showToast("Locked: older than 3 days.");
        return;
      }
      selectedDate = iso;
      sessionOverride = null;
      switchTab("today");
      renderAll();
    });

    document.getElementById("btn-undo-last").addEventListener("click", () => {
      const last = state.history.pop();
      if (!last) return;
      saveState();
      renderAll();
      showToast(`Removed ${last.shortCode} (${formatReadableDate(last.date)}).`);
    });

    // Program Editor
    document.getElementById("editor-session-select").addEventListener("change", (e) => {
      editorSessionIdx = parseInt(e.target.value, 10) || 0;
      renderProgramEditor();
    });

    document.getElementById("btn-editor-add").addEventListener("click", () => {
      const session = state.program[editorSessionIdx];
      session.exercises.push({
        id: `${session.id}__custom_${Date.now()}`,
        name: "New Exercise",
        sets: 3,
        minReps: 8,
        maxReps: 12,
        perSide: false,
        restSec: 90,
        defaultW: 10,
        unit: "kg",
        step: 2.5,
        compound: false,
        cue: "",
        pumpNote: ""
      });
      renderProgramEditor();
    });

    document.getElementById("editor-list").addEventListener("click", (e) => {
      const delBtn = e.target.closest("[data-ed-del]");
      if (!delBtn) return;
      const idx = parseInt(delBtn.dataset.edDel, 10);
      const session = state.program[editorSessionIdx];
      if (session.exercises.length <= 1) {
        showToast("Keep at least 1 lift per session.");
        return;
      }
      session.exercises.splice(idx, 1);
      renderProgramEditor();
    });

    document.getElementById("btn-editor-save").addEventListener("click", () => {
      const session = state.program[editorSessionIdx];
      const cards = document.querySelectorAll("#editor-list .editor-card");
      cards.forEach((card, idx) => {
        const ex = session.exercises[idx];
        if (!ex) return;
        const getVal = (field) => card.querySelector(`[data-ed-field="${field}"]`)?.value;
        ex.name = (getVal("name") || ex.name).trim();
        ex.sets = Math.max(1, Math.min(8, parseInt(getVal("sets"), 10) || ex.sets));
        ex.minReps = Math.max(1, Math.min(50, parseInt(getVal("minReps"), 10) || ex.minReps));
        ex.maxReps = Math.max(ex.minReps, Math.min(50, parseInt(getVal("maxReps"), 10) || ex.maxReps));
        ex.defaultW = Math.max(0, parseFloat(getVal("defaultW")) || 0);
        ex.step = Math.max(0.25, parseFloat(getVal("step")) || 2.5);
        ex.restSec = Math.max(15, Math.min(360, parseInt(getVal("restSec"), 10) || 90));
        ex.unit = getVal("unit") || "kg";
        ex.compound = getVal("compound") === "true";
        ex.cue = (getVal("cue") || "").trim();
      });
      state.drafts = {};
      saveState();
      renderAll();
      showToast(`Saved ${session.shortCode} changes.`);
    });

    document.getElementById("btn-editor-reset").addEventListener("click", () => {
      state.program = clone(DEFAULT_PROGRAM);
      state.drafts = {};
      saveState();
      renderAll();
      showToast("Restored PPL-Ongoing default program.");
    });

    // JSON Backup & Restore
    document.getElementById("btn-export-json").addEventListener("click", () => {
      state.lastBackupAt = todayISO();
      saveState();
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `iron-routine-backup-${todayISO()}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      renderAll();
      showToast("JSON backup downloaded.");
    });

    document.getElementById("input-import-json").addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (parsed && (parsed.schemaVersion === SCHEMA_VERSION || parsed.schemaVersion === 2)) {
            state = sanitizeState(parsed);
            saveState();
            renderAll();
            showToast(parsed.schemaVersion === 2 ? "Migrated v2 backup to v3!" : "Backup restored!");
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
        if (!isEditableDate(selectedDate)) selectedDate = todayISO();
        updateTimerUI();
        renderHeader();
        renderDateStrip();
        renderGroomingCard();
      }
    });
  }

  bindEvents();
  renderAll();
  if (state.timerEndAt) restTimerInterval = setInterval(updateTimerUI, 400);
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }
})();
