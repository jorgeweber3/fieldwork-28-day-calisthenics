const plans = [
  { title: "Ease in", focus: "Strength A", minutes: 22, sets: 2, push: 8, squat: 12, bridge: 12, plank: 20 },
  { title: "Steady steps", focus: "Strength B", minutes: 22, sets: 2, lunge: 8, bird: 8, calf: 12, side: 15 },
  { title: "Move & breathe", focus: "Recovery", minutes: 12 },
  { title: "Find your rhythm", focus: "Strength C", minutes: 24, sets: 2, push: 8, lunge: 8, deadbug: 8, climber: 20 },
  { title: "Repeat with control", focus: "Strength A", minutes: 23, sets: 2, push: 9, squat: 14, bridge: 14, plank: 25 },
  { title: "Reset & stretch", focus: "Mobility", minutes: 12 },
  { title: "Rest day", focus: "Rest", minutes: 5 },
  { title: "Build the base", focus: "Strength B", minutes: 24, sets: 3, lunge: 8, bird: 8, calf: 14, side: 15 },
  { title: "Keep it smooth", focus: "Strength C", minutes: 25, sets: 2, push: 10, lunge: 9, deadbug: 9, climber: 25 },
  { title: "Move & breathe", focus: "Recovery", minutes: 14 },
  { title: "Stronger foundations", focus: "Strength A", minutes: 25, sets: 3, push: 8, squat: 14, bridge: 14, plank: 25 },
  { title: "Balance & control", focus: "Strength B", minutes: 25, sets: 3, lunge: 8, bird: 9, calf: 14, side: 18 },
  { title: "Reset & stretch", focus: "Mobility", minutes: 14 },
  { title: "Rest day", focus: "Rest", minutes: 5 },
  { title: "Work with intent", focus: "Strength C", minutes: 27, sets: 3, push: 8, lunge: 9, deadbug: 9, climber: 25 },
  { title: "Strong and steady", focus: "Strength A", minutes: 27, sets: 3, push: 9, squat: 16, bridge: 16, plank: 30 },
  { title: "Move & breathe", focus: "Recovery", minutes: 15 },
  { title: "Own each rep", focus: "Strength B", minutes: 27, sets: 3, lunge: 9, bird: 10, calf: 16, side: 18 },
  { title: "Stay consistent", focus: "Strength C", minutes: 28, sets: 3, push: 9, lunge: 10, deadbug: 10, climber: 30 },
  { title: "Reset & stretch", focus: "Mobility", minutes: 15 },
  { title: "Rest day", focus: "Rest", minutes: 5 },
  { title: "Confident movement", focus: "Strength A", minutes: 28, sets: 3, push: 10, squat: 18, bridge: 18, plank: 35 },
  { title: "Balance & strength", focus: "Strength B", minutes: 28, sets: 3, lunge: 10, bird: 10, calf: 18, side: 20 },
  { title: "Move & breathe", focus: "Recovery", minutes: 15 },
  { title: "Finish with form", focus: "Strength C", minutes: 29, sets: 3, push: 10, lunge: 10, deadbug: 10, climber: 30 },
  { title: "A little stronger", focus: "Strength A", minutes: 29, sets: 3, push: 10, squat: 18, bridge: 18, plank: 40 },
  { title: "Reset & stretch", focus: "Mobility", minutes: 15 },
  { title: "Recovery & reflect", focus: "Recovery", minutes: 12 }
];

const days = plans.map((plan, index) => ({ ...plan, number: index + 1, week: Math.floor(index / 7) + 1 }));
const storageKey = "fieldwork-28day-progress-v1";
const weightStorageKey = "fieldwork-weight-checkin-v1";
const movementLibrary = {
  push: ["Incline push-ups", "Hands on a stable bench or wall; lower with control."],
  squat: ["Bodyweight squats", "Sit hips back; use a chair target if helpful."],
  bridge: ["Glute bridges", "Pause briefly at the top without arching your back."],
  plank: ["Forearm plank", "Keep a straight line; use knees down if needed."],
  lunge: ["Reverse lunges", "Step back gently; hold a support for balance if needed."],
  bird: ["Bird-dogs", "Reach opposite arm and leg; keep hips level."],
  calf: ["Calf raises", "Use a wall or chair for light balance support."],
  side: ["Side plank", "Do both sides; knees can stay bent."],
  deadbug: ["Dead bugs", "Move opposite arm and leg while keeping your back comfortable."],
  climber: ["Slow mountain climbers", "From an elevated surface or hands-and-knees; move smoothly."]
};

const recoveryExercises = [
  ["Easy walk", "Comfortable pace; nose-breathing effort.", "5–8 min"],
  ["Shoulder circles", "Small, relaxed circles in both directions.", "8 each way"],
  ["Cat-cow", "Move gently through a comfortable range.", "6–8 reps"],
  ["Hip flexor stretch", "Gentle stretch; do both sides without bouncing.", "20 sec / side"]
];
const mobilityExercises = [
  ["Easy walk or march", "Relaxed pace to warm up.", "3 min"],
  ["Shoulder circles", "Small, relaxed circles in both directions.", "8 each way"],
  ["Cat-cow", "Move gently through a comfortable range.", "8 reps"],
  ["Hip flexor stretch", "Gentle stretch; do both sides without bouncing.", "25 sec / side"],
  ["Hamstring stretch", "Keep the knee soft; stretch only to mild tension.", "25 sec / side"]
];
const restExercises = [
  ["Rest", "Take a full rest day; light everyday movement is optional.", "As needed"],
  ["Easy mobility", "If it feels good, take a gentle walk or stretch.", "Optional · 5 min"]
];

const dayList = document.querySelector("#day-list");
const exerciseList = document.querySelector("#exercise-list");
let selectedDay = 1;
let completed = loadProgress();
let installPrompt;

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
    if (!Array.isArray(saved)) return [];
    return [...new Set(saved.filter(value => Number.isInteger(value) && value >= 1 && value <= 28))];
  } catch {
    return [];
  }
}

function saveProgress() {
  localStorage.setItem(storageKey, JSON.stringify(completed));
}

function makeWorkoutExercises(day) {
  if (day.focus === "Recovery") return recoveryExercises;
  if (day.focus === "Mobility") return mobilityExercises;
  if (day.focus === "Rest") return restExercises;

  const rows = [];
  const setCount = day.sets;
  const add = (key, dose, detail) => {
    const [name, instructions] = movementLibrary[key];
    rows.push([name, detail || instructions, dose]);
  };
  if (day.focus === "Strength A") {
    add("push", `${setCount} × ${day.push}`, "Rest 60–90 sec between sets.");
    add("squat", `${setCount} × ${day.squat}`, "Rest 60–90 sec between sets.");
    add("bridge", `${setCount} × ${day.bridge}`, "Rest 45–60 sec between sets.");
    add("plank", `${setCount} × ${day.plank} sec`, "Rest 45–60 sec between sets.");
  } else if (day.focus === "Strength B") {
    add("lunge", `${setCount} × ${day.lunge} / side`, "Rest 60–90 sec between sets.");
    add("bird", `${setCount} × ${day.bird} / side`, "Rest 45–60 sec between sets.");
    add("calf", `${setCount} × ${day.calf}`, "Rest 45–60 sec between sets.");
    add("side", `${setCount} × ${day.side} sec / side`, "Rest 45–60 sec between sets.");
  } else {
    add("push", `${setCount} × ${day.push}`, "Rest 60–90 sec between sets.");
    add("lunge", `${setCount} × ${day.lunge} / side`, "Rest 60–90 sec between sets.");
    add("deadbug", `${setCount} × ${day.deadbug} / side`, "Rest 45–60 sec between sets.");
    add("climber", `${setCount} × ${day.climber} sec`, "Rest 45–60 sec between sets.");
  }
  return rows;
}

function renderDays() {
  dayList.replaceChildren();
  for (const day of days) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `day-button${completed.includes(day.number) ? " is-done" : ""}`;
    button.setAttribute("aria-label", `Day ${day.number}: ${day.focus}${completed.includes(day.number) ? ", completed" : ""}`);
    button.setAttribute("aria-current", String(day.number === selectedDay));
    button.innerHTML = `<span class="day-number">${String(day.number).padStart(2, "0")}</span><span class="day-kind">${day.focus === "Strength A" ? "Strength" : day.focus === "Strength B" ? "Balance" : day.focus === "Strength C" ? "Circuit" : day.focus}</span>`;
    button.addEventListener("click", () => {
      selectedDay = day.number;
      render();
    });
    dayList.append(button);
  }
}

function renderWorkout() {
  const day = days[selectedDay - 1];
  const exercises = makeWorkoutExercises(day);
  document.querySelector("#day-kicker").textContent = `DAY ${String(day.number).padStart(2, "0")} · WEEK ${day.week}`;
  document.querySelector("#day-title").textContent = day.title;
  document.querySelector("#day-summary").textContent = `${day.focus} · ${day.focus === "Rest" ? "Give your body time to recover." : "Warm up for 3–5 minutes before you begin."}`;
  document.querySelector("#day-duration").textContent = day.minutes;
  document.querySelector("#exercise-count").textContent = `${exercises.length} ${exercises.length === 1 ? "movement" : "movements"}`;
  const note = day.focus.startsWith("Strength")
    ? "Warm up 3–5 minutes (brisk walk, easy marching, and comfortable joint circles). Cool down with a few minutes of easy movement."
    : day.focus === "Rest"
      ? "No workout is required today. Rest is part of the plan; skip anything that does not feel comfortable."
      : "Keep everything gentle and conversational. This is a recovery session, not a workout to push through.";
  document.querySelector("#session-note").textContent = note;
  exerciseList.replaceChildren();
  exercises.forEach(([name, detail, dose], index) => {
    const item = document.createElement("li");
    item.className = "exercise-item";
    const number = document.createElement("span");
    number.className = "exercise-index";
    number.textContent = String(index + 1).padStart(2, "0");
    const text = document.createElement("div");
    const title = document.createElement("p");
    title.className = "exercise-name";
    title.textContent = name;
    const hint = document.createElement("p");
    hint.className = "exercise-detail";
    hint.textContent = detail;
    text.append(title, hint);
    const dosage = document.createElement("span");
    dosage.className = "exercise-dose";
    dosage.textContent = dose;
    item.append(number, text, dosage);
    exerciseList.append(item);
  });
  const isComplete = completed.includes(day.number);
  const button = document.querySelector("#complete-button");
  button.classList.toggle("is-complete", isComplete);
  document.querySelector("#complete-icon").textContent = isComplete ? "✓" : "○";
  document.querySelector("#complete-label").textContent = isComplete ? "Day complete — undo" : "Mark day complete";
  button.setAttribute("aria-pressed", String(isComplete));
}

function renderProgress() {
  const count = completed.length;
  const percent = Math.round(count / days.length * 100);
  document.querySelector("#progress-label").textContent = `${count} of 28 days complete`;
  document.querySelector("#progress-percent").textContent = `${percent}%`;
  document.querySelector("#progress-fill").style.width = `${percent}%`;
  const progressBar = document.querySelector("#progress-track");
  progressBar.setAttribute("aria-valuenow", String(count));
}

function loadWeightCheckin() {
  try {
    const saved = JSON.parse(localStorage.getItem(weightStorageKey) || "null");
    if (!saved || typeof saved !== "object") return null;
    const current = Number(saved.current);
    const target = Number(saved.target);
    const unit = saved.unit === "lb" ? "lb" : "kg";
    if (!Number.isFinite(current) || !Number.isFinite(target) || current <= 0 || target <= 0) return null;
    return { current, target, unit };
  } catch {
    return null;
  }
}

function renderWeightCheckin() {
  const saved = loadWeightCheckin();
  const status = document.querySelector("#weight-status");
  if (!saved) {
    status.textContent = "Add your current and target weight to get started.";
    return;
  }
  const difference = Math.abs(saved.current - saved.target);
  status.textContent = difference < 0.05
    ? `You're at your target of ${saved.target.toFixed(1)} ${saved.unit}.`
    : `${difference.toFixed(1)} ${saved.unit} to target · updated on this device only.`;
}

function render() {
  renderDays();
  renderWorkout();
  renderProgress();
  renderWeightCheckin();
}

document.querySelector("#complete-button").addEventListener("click", () => {
  completed = completed.includes(selectedDay)
    ? completed.filter(day => day !== selectedDay)
    : [...completed, selectedDay].sort((a, b) => a - b);
  saveProgress();
  render();
});

document.querySelector("#reset-button").addEventListener("click", () => {
  if (!completed.length || !window.confirm("Clear all saved workout progress on this device?")) return;
  completed = [];
  saveProgress();
  render();
});

const savedWeightCheckin = loadWeightCheckin();
if (savedWeightCheckin) {
  document.querySelector("#current-weight").value = String(savedWeightCheckin.current);
  document.querySelector("#target-weight").value = String(savedWeightCheckin.target);
  document.querySelector("#weight-unit").value = savedWeightCheckin.unit;
}

document.querySelector("#weight-form").addEventListener("submit", event => {
  event.preventDefault();
  const currentInput = document.querySelector("#current-weight");
  const targetInput = document.querySelector("#target-weight");
  const unitInput = document.querySelector("#weight-unit");
  if (!currentInput.reportValidity() || !targetInput.reportValidity()) return;
  const current = Number(currentInput.value);
  const target = Number(targetInput.value);
  if (!Number.isFinite(current) || !Number.isFinite(target) || current <= 0 || target <= 0) {
    document.querySelector("#weight-status").textContent = "Enter a valid weight greater than zero.";
    return;
  }
  localStorage.setItem(weightStorageKey, JSON.stringify({ current, target, unit: unitInput.value }));
  renderWeightCheckin();
});

window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  installPrompt = event;
  document.querySelector("#install-button").hidden = false;
});

document.querySelector("#install-button").addEventListener("click", async () => {
  if (!installPrompt) return;
  installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt = null;
  document.querySelector("#install-button").hidden = true;
});

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(error => {
    console.error("Offline support could not be enabled:", error);
  }));
}

render();
