const $ = (id) => document.getElementById(id);
const DEFAULT_REPORT = {
  total_questions_evaluated: 110,
  correct_answers: 89,
  incorrect_answers: 21,
  accuracy_percentage: 80.91
};
const STORAGE_KEY = "visionbench_demo_runs_v1";

function getRuns() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); }
  catch { return []; }
}
function saveRuns(runs) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(runs)); }
  catch { setFeedback("Browser storage is unavailable. You can still use the dashboard during this session."); }
}
function currentReport() {
  const runs = getRuns();
  return runs.length ? runs[0] : DEFAULT_REPORT;
}
function showReport(report) {
  const total = Number(report.total_questions_evaluated || 0);
  const correct = Number(report.correct_answers || 0);
  const incorrect = Number(report.incorrect_answers || 0);
  const accuracy = Number(report.accuracy_percentage || 0);
  $("totalMetric").textContent = total.toLocaleString("en-IN");
  $("accuracyMetric").textContent = accuracy.toFixed(2) + "%";
  $("correctMetric").textContent = correct.toLocaleString("en-IN");
  $("incorrectMetric").textContent = incorrect.toLocaleString("en-IN");
  $("donutText").textContent = accuracy.toFixed(2) + "%";
  $("correctLegend").textContent = correct;
  $("incorrectLegend").textContent = incorrect;
  const safe = Math.max(0, Math.min(100, accuracy));
  $("donut").style.background = `conic-gradient(#54866d 0 ${safe}%, #e7ecf0 ${safe}% 100%)`;
}
function setFeedback(message) { $("feedback").textContent = message; }
function renderHistory() {
  const runs = getRuns();
  const body = $("historyBody");
  body.innerHTML = "";
  $("emptyHistory").hidden = runs.length > 0;
  runs.forEach((run, index) => {
    const tr = document.createElement("tr");
    const values = [
      `VB-${String(runs.length - index).padStart(3, "0")}`,
      "Local demo",
      run.total_questions_evaluated,
      Number(run.accuracy_percentage).toFixed(2) + "%",
      run.created_at,
      "Demo"
    ];
    values.forEach((value, cellIndex) => {
      const td = document.createElement("td");
      if (cellIndex === 5) {
        const pill = document.createElement("span");
        pill.className = "status-pill";
        pill.textContent = value;
        td.appendChild(pill);
      } else td.textContent = value;
      tr.appendChild(td);
    });
    body.appendChild(tr);
  });
}
function refreshDashboard() {
  showReport(currentReport());
  renderHistory();
  $("storageStatus").textContent = "Browser storage available";
  setFeedback("Dashboard refreshed.");
}
function runSampleTest() {
  // This is a labelled demo record, not a real model inference.
  const demo = {
    total_questions_evaluated: 110,
    correct_answers: 89,
    incorrect_answers: 21,
    accuracy_percentage: 80.91,
    created_at: new Date().toLocaleString("en-IN")
  };
  const runs = getRuns();
  runs.unshift(demo);
  saveRuns(runs.slice(0, 20));
  refreshDashboard();
  setFeedback("Sample demo run saved in this browser. No AI model or API was called.");
  document.querySelector("#evaluations").scrollIntoView({behavior:"smooth"});
}
function downloadReport() {
  const report = {
    project: "VisionBench AI",
    report_type: "Local dashboard report",
    generated_at: new Date().toISOString(),
    latest_result: currentReport(),
    saved_demo_runs: getRuns(),
    note: "Sample/demo data only. This file does not represent a live external AI model evaluation."
  };
  const blob = new Blob([JSON.stringify(report, null, 2)], {type:"application/json"});
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "visionbench-report.json";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  setFeedback("Report download started.");
}
function clearRuns() {
  if (!confirm("Clear all sample runs saved in this browser?")) return;
  localStorage.removeItem(STORAGE_KEY);
  refreshDashboard();
  setFeedback("Saved demo runs cleared. The original sample report remains visible.");
}

$("currentDate").textContent = new Date().toLocaleDateString("en-IN", {day:"numeric", month:"short", year:"numeric"});
$("runTestBtn").addEventListener("click", runSampleTest);
$("refreshBtn").addEventListener("click", refreshDashboard);
$("downloadBtn").addEventListener("click", downloadReport);
$("clearBtn").addEventListener("click", clearRuns);
$("menuBtn").addEventListener("click", () => $("sidebar").classList.toggle("open"));

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".nav-link").forEach(item => item.classList.remove("active"));
    link.classList.add("active");
    $("sidebar").classList.remove("open");
  });
});
refreshDashboard();
