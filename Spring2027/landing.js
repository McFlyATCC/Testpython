const WEEKS = [
  { week: 1, opens: "2027-01-11", due: "2027-01-17", title: "First Light", role: "Setup and first scripts", mission: "Install your tools, push to GitHub, and write Python that runs." },
  { week: 2, opens: "2027-01-18", due: "2027-01-24", title: "Data Core", role: "Fundamentals, files and JSON", mission: "Types, conversions, files, JSON, and code split into modules." },
  { week: 3, opens: "2027-01-25", due: "2027-01-31", title: "Sort and Scan", role: "Organizer and log scanner", mission: "Sort a messy folder, then turn raw log lines into counts." },
  { week: 4, opens: "2027-02-01", due: "2027-02-07", title: "Config Control", role: "Config planner and feed aggregator", mission: "Let JSON drive your code, then merge feeds that disagree." },
  { week: 5, opens: "2027-02-08", due: "2027-02-14", title: "Roll Call", role: "Inventory tracker and permissions auditor", mission: "Score an inventory by risk, then audit who belongs where." },
  { week: 6, opens: "2027-02-15", due: "2027-02-21", title: "Steady State", role: "Drift checker and refactor", mission: "Compare nested data, then clean up and test messy code." },
  { week: 7, opens: "2027-02-22", due: "2027-02-28", title: "Blueprint to Build", role: "Capstone proposal and MVP", mission: "Scope a small tool, design its data, and get a first version running." },
  { week: 8, opens: "2027-03-01", early: "2027-02-21", due: "2027-03-05", title: "Ship It", role: "Capstone hardening and demo", mission: "Test it, document it, demo it, hand it in." }
];
const CARD_TONES = ["#63d5ff", "#5de8d2", "#86d54f", "#ffe26a", "#ffb85c", "#ff7b8e", "#b595ff"];

function formatDate(iso) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
}

function missionsDone(week) {
  try {
    const saved = JSON.parse(localStorage.getItem(`cvnp2646_s27_w${week}`) || "{}");
    return (saved.completedMissions || []).length;
  } catch (error) {
    return 0;
  }
}

function add(parent, tag, className, text) {
  const el = document.createElement(tag);
  el.className = className;
  el.textContent = text;
  parent.appendChild(el);
  return el;
}

const now = new Date();
const current = WEEKS.find((w) => now >= new Date(`${w.opens}T00:00:00`) && now <= new Date(`${w.due}T23:59:59`));
const grid = document.getElementById("week-grid");

WEEKS.forEach((item, index) => {
  const card = add(grid, "article", "week-card" + (item === current ? " is-current" : ""), "");
  card.style.setProperty("--delay", `${index * 70}ms`);
  card.style.setProperty("--tone", CARD_TONES[index % CARD_TONES.length]);
  const done = missionsDone(item.week);
  add(card, "p", "week-number", `WEEK ${item.week}${item === current ? " // THIS WEEK" : ""}${done ? ` // ${done} done` : ""}`);
  add(card, "h3", "week-title", `Operation: ${item.title}`);
  add(card, "p", "week-role", item.role);
  add(card, "p", "week-mission", item.mission);
  add(card, "p", "week-due", `Opens ${formatDate(item.opens)}${item.early ? ` (early access ${formatDate(item.early)})` : ""}. Due ${formatDate(item.due)}.`);
  add(card, "a", "week-link", `Open Week ${item.week}`).href = `Week${item.week}/index.html`;
});

if (current) {
  const cta = document.querySelector(".hero-cta");
  cta.href = `Week${current.week}/index.html`;
  cta.textContent = `Continue with Week ${current.week}`;
}
