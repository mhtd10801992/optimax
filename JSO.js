// Simulated KPI values — replace with real data or API calls
const kpiData = {
  cycleTime: "45 sec",
  oee: "89%",
  inventory: "6.2",
  defectRate: "1.4%"
};

document.getElementById("cycleTime").textContent = kpiData.cycleTime;
document.getElementById("oee").textContent = kpiData.oee;
document.getElementById("inventory").textContent = kpiData.inventory;
document.getElementById("defectRate").textContent = kpiData.defectRate;
