"use strict";
const form = document.getElementById("intake");
const out = document.getElementById("out");
const dl = document.getElementById("download");
let last = null;

const val = (id) => document.getElementById(id).value.trim();

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const payload = {
    schema: "optionclaw.research-intake",
    version: "1.0.0",
    reviewed_at: new Date().toISOString(),
    symbol: val("symbol").toUpperCase(),
    strategy: val("strategy"),
    spot: num("spot"),
    support: num("support"),
    resistance: num("resistance"),
    trend: val("trend"),
    posture: val("posture"),
    events: val("events"),
    notes: val("notes"),
    confirmation: "manual",
  };
  last = payload;
  out.textContent = JSON.stringify(payload, null, 2);
  dl.disabled = false;
});

function num(id) {
  const v = val(id);
  return v === "" ? null : Number(v);
}

dl.addEventListener("click", () => {
  if (!last) return;
  const blob = new Blob([JSON.stringify(last, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = (last.symbol || "intake") + "-intake.json";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
});
