import { useState, useCallback } from "react";

const VERTICALS = {
  healthcare: {
    label: "Home Healthcare",
    verticalTag: "Home_Healthcare",
    staffLabel: "Caregiver Count",
    staffField: "Employee Count (caregivers)",
    systemLabel: "EVV/EHR System",
    systemOptions: ["WellSky", "Axxess", "HCHB", "AlayaCare", "CareVoyant", "AxisCare", "Other"],
    painTypes: ["Caregiver turnover/retention", "Travel waste/routing inefficiency", "Administrative burden", "EVV compliance complexity", "Scheduling chaos (general)"],
    revenuePerUnit: "$80K–$120K per caregiver",
    demoChecklist: [
      "Caregiver count validated (5–40)",
      "EVV/EHR system identified",
      "10+ admin hours/week confirmed",
      "Coordination pain documented (verbatim quote)",
      "Decision-maker confirmed attending",
      "Budget signal = Positive or Tentative",
      "ACV Projection logged",
      "CRM required fields 100% complete",
    ],
    criteria: [
      { id: "scale", name: "Scale & Scheduling Complexity", weight: 25, options: [
        { score: 5, label: "15–40 caregivers + recurring + ad hoc + frequent reshuffling" },
        { score: 4, label: "10–14 caregivers + moderate reshuffling" },
        { score: 3, label: "6–9 caregivers + limited dynamic scheduling" },
        { score: 2, label: "4–5 caregivers" },
        { score: 1, label: "≤3 caregivers" },
      ]},
      { id: "admin", name: "Administrative Burden", weight: 25, rule: "If not quantified → cap at 3", options: [
        { score: 5, label: "15+ hours/week manual scheduling" },
        { score: 4, label: "10–15 hours/week" },
        { score: 3, label: "6–9 hours/week" },
        { score: 2, label: "Occasional friction only" },
        { score: 1, label: "No strain reported" },
      ]},
      { id: "travel", name: "Travel & Routing Waste", weight: 15, options: [
        { score: 5, label: "High mileage + dense geography inefficiency" },
        { score: 4, label: "Clear inefficiency acknowledged" },
        { score: 3, label: "Mild inefficiency" },
        { score: 2, label: "Claims optimization already handled" },
        { score: 1, label: "No issue" },
      ]},
      { id: "budget", name: "Budget & Financial Flexibility", weight: 20, rule: "If budget ≤2 → overall score capped at 4.0", options: [
        { score: 5, label: "Budget discussed + positive signal" },
        { score: 4, label: "Tentative but open" },
        { score: 3, label: "Unknown / not discussed" },
        { score: 2, label: "Resistant language" },
        { score: 1, label: "Explicit no budget" },
      ]},
      { id: "decision", name: "Decision-Maker Access", weight: 15, rule: "If ≤2 → cannot advance beyond Snapshot", options: [
        { score: 5, label: "Owner on call" },
        { score: 4, label: "Ops leader with budget authority" },
        { score: 3, label: "Escalation path secured" },
        { score: 2, label: "Dispatcher only" },
        { score: 1, label: "No escalation path" },
      ]},
    ],
    acvRanges: ["$10K–$15K", "$15K–$25K", "$25K–$40K"],
    suppressionTypes: ["Billable hours lost per caregiver (3–5 hrs/week)", "Admin hours weekly (10–20+ hrs)", "Overtime imbalance", "Travel inefficiency / mileage waste", "Caregiver turnover cost"],
  },
  hvac: {
    label: "HVAC",
    verticalTag: "HVAC",
    staffLabel: "Technician Count",
    staffField: "Technician Count",
    systemLabel: "Current FSM Platform",
    systemOptions: ["ServiceTitan", "Housecall Pro", "Jobber", "FieldPulse", "FieldEdge", "Manual/Spreadsheet", "Whiteboard/Tribal knowledge"],
    dispatchMethods: ["Fully manual (whiteboard/spreadsheet)", "Semi-manual (FSM used, routes by hand)", "Automated (algorithmic routing)"],
    certOptions: ["EPA 608 Type constraints", "NATE specialties", "Manufacturer-specific requirements", "Residential/Commercial mixed fleet"],
    revenuePerUnit: "$250K–$450K per tech",
    demoChecklist: [
      "Technician count validated (5–40)",
      "FSM platform identified",
      "Dispatch method documented",
      "Certification complexity noted",
      "Revenue per tech estimated ($250K–$450K)",
      "Decision-maker confirmed attending",
      "Budget signal = Positive or Tentative",
      "ACV Projection logged",
      "CRM required fields 100% complete",
    ],
    criteria: [
      { id: "scale", name: "Scale & Dispatch Volume", weight: 25, options: [
        { score: 5, label: "20–50 techs + 40+ daily jobs + multi-zone" },
        { score: 4, label: "10–19 techs + 30+ jobs + geographic spread" },
        { score: 3, label: "5–9 techs + moderate volume" },
        { score: 2, label: "3–4 techs" },
        { score: 1, label: "≤2 techs or solo operator" },
      ]},
      { id: "admin", name: "Coordination & Admin Burden", weight: 25, rule: "If not quantified → cap at 3", options: [
        { score: 5, label: "15+ hours/week on scheduling + dispatch" },
        { score: 4, label: "10–15 hours/week" },
        { score: 3, label: "6–9 hours/week" },
        { score: 2, label: "Occasional friction only" },
        { score: 1, label: "No strain reported" },
      ]},
      { id: "travel", name: "Route Inefficiency & Skill Matching", weight: 15, options: [
        { score: 5, label: "Major route waste + cert/skill mismatches frequent" },
        { score: 4, label: "Clear routing or assignment inefficiency" },
        { score: 3, label: "Mild inefficiency acknowledged" },
        { score: 2, label: "Claims routes are optimized" },
        { score: 1, label: "No issue / static routes" },
      ]},
      { id: "budget", name: "Budget & Financial Flexibility", weight: 20, rule: "If budget ≤2 → overall score capped at 4.0", options: [
        { score: 5, label: "Budget discussed + positive signal" },
        { score: 4, label: "Tentative but open" },
        { score: 3, label: "Unknown / not discussed" },
        { score: 2, label: "Resistant language" },
        { score: 1, label: "Explicit no budget" },
      ]},
      { id: "decision", name: "Decision-Maker Access", weight: 15, rule: "If ≤2 → cannot advance beyond Snapshot", options: [
        { score: 5, label: "Owner / GM on call" },
        { score: 4, label: "Ops manager with authority" },
        { score: 3, label: "Escalation path secured" },
        { score: 2, label: "Dispatcher / office manager only" },
        { score: 1, label: "No escalation path" },
      ]},
    ],
    acvRanges: ["$10K–$15K", "$15K–$25K", "$25K–$40K", "$40K+"],
    suppressionTypes: ["Revenue per technician gap", "Dispatcher bottleneck / single point of failure", "Overtime from route inefficiency", "Skill mismatch rework cost", "Scheduling admin hours (10–20+/week)"],
  },
  petservices: {
    label: "Pet Services (SBC)",
    verticalTag: "Pet_Services",
    staffLabel: "Walker/Sitter/Staff Count",
    staffField: "Employee Count",
    systemLabel: "Core Platform",
    systemOptions: ["Time To Pet", "PPC", "Gingr", "Precise Petcare", "Leash Time", "Spreadsheet/Manual", "Other"],
    industries: ["Pet Services", "Home Services", "Facility-Based Pet Care", "Pet Grooming"],
    demoChecklist: [
      "Team size confirmed (multi-staff)",
      "Scheduling complexity acknowledged",
      "Admin burden quantified (hours/week)",
      "Coordination pain documented (verbatim)",
      "Owner/operator confirmed on call",
      "Budget signal = Positive or Tentative",
      "ACV Projection logged",
      "A→B + Blocker captured in thread",
    ],
    criteria: [
      { id: "scale", name: "Scale & Scheduling Complexity", weight: 25, options: [
        { score: 5, label: "Multi-staff team + high daily visits + multiple neighborhoods + multiple service types" },
        { score: 4, label: "Growing team (6–15) + wide coverage + visible scheduling strain" },
        { score: 3, label: "Small team (3–5) + moderate visit volume + some spread" },
        { score: 2, label: "1–2 walkers/sitters + limited area" },
        { score: 1, label: "Solo operator, no team coordination" },
      ]},
      { id: "admin", name: "Admin & Coordination Burden", weight: 25, rule: "If not quantified → cap at 3", options: [
        { score: 5, label: "Owner mentions late nights / admin days / schedule rebuilds daily" },
        { score: 4, label: "Significant rework from cancellations, callouts, last-minute requests" },
        { score: 3, label: "Moderate admin time acknowledged but not quantified" },
        { score: 2, label: "Occasional friction, mostly managed" },
        { score: 1, label: "No admin strain" },
      ]},
      { id: "travel", name: "Routing & Coverage Waste", weight: 15, options: [
        { score: 5, label: "Multiple neighborhoods + high daily volume + route overlap visible" },
        { score: 4, label: "Wide coverage area + manual route planning acknowledged" },
        { score: 3, label: "Some geographic spread but manageable" },
        { score: 2, label: "Tight service area, minimal routing concern" },
        { score: 1, label: "Single neighborhood / no routing complexity" },
      ]},
      { id: "budget", name: "Budget & Financial Signal", weight: 20, rule: "If budget ≤2 → overall score capped at 4.0", options: [
        { score: 5, label: "Budget discussed + positive signal or margin pressure acknowledged" },
        { score: 4, label: "Open to exploring" },
        { score: 3, label: "Unknown / not yet discussed" },
        { score: 2, label: "Resistant language" },
        { score: 1, label: "Explicit no budget / no interest" },
      ]},
      { id: "decision", name: "Decision-Maker Access", weight: 15, rule: "SBC usually reaches owners directly", options: [
        { score: 5, label: "Owner — DM'ing them directly" },
        { score: 4, label: "Owner confirmed via referral" },
        { score: 3, label: "Ops manager / team lead" },
        { score: 2, label: "Staff member, no path to owner" },
        { score: 1, label: "No escalation path" },
      ]},
    ],
    acvRanges: ["$5K–$10K", "$10K–$15K", "$15K–$25K"],
    suppressionTypes: ["Schedule instability from cancellations / callouts", "Admin time ballooning as team grows", "Margin compression — complexity faster than capacity", "Route inefficiency across neighborhoods", "Platform limitations (TTP / PPC / Gingr)", "Owner burnout — managing daily coordination"],
  },
};

const REVENUE_BANDS_FIELD = [
  { v: "<$1.5M", l: "<$1.5M (Disqualify)", c: "#dc2626" },
  { v: "$1.5M–$3M", l: "$1.5M–$3M (Tier 2)", c: "#d97706" },
  { v: "$3M–$10M", l: "$3M–$10M (Tier 1)", c: "#059669" },
  { v: "$10M–$30M", l: "$10M–$30M (Tier 1)", c: "#059669" },
  { v: "$30M+", l: "$30M+ (Enterprise)", c: "#7c6bf0" },
];
const PET_REV = [{ v: "<$500K", l: "<$500K" }, { v: "$500K–$1.5M", l: "$500K–$1.5M" }, { v: "$1.5M+", l: "$1.5M+" }];
const PET_TIERS = [
  { v: "Tier 1", l: "Tier 1: CalioPro ICP (10+ staff, $500K+, multi-service)" },
  { v: "Tier 2", l: "Tier 2: CalioPro Lite (3–10 staff)" },
  { v: "Tier 3", l: "Tier 3: General Pet (industry fit)" },
];
const BUDGET_SIGS = [
  { v: "Positive", l: "Positive — stated budget/willingness", c: "#059669" },
  { v: "Tentative", l: "Tentative — hesitant but open", c: "#d97706" },
  { v: "Unknown", l: "Unknown — not discussed", c: "#6b7280" },
  { v: "Negative", l: "Negative — explicit constraints", c: "#dc2626" },
];
const ROT_STATUS = [
  { v: "Active_Rotation", l: "Active Rotation" },
  { v: "Validated_Reserve", l: "Validated Reserve" },
  { v: "Enrichment_Needed", l: "Enrichment Needed" },
  { v: "Exhausted", l: "Exhausted (15+ touches)" },
];
const SBC_CH = ["Instagram DM", "Facebook DM", "IG Story Reply", "FB Group", "LinkedIn"];

export default function ICPScorer() {
  const [vert, setVert] = useState("healthcare");
  const [scores, setScores] = useState({});
  const [co, setCo] = useState(""); const [dom, setDom] = useState(""); const [cn, setCn] = useState(""); const [ct, setCt] = useState("");
  const [staff, setStaff] = useState(""); const [sys, setSys] = useState(""); const [adm, setAdm] = useState("");
  const [fh, setFh] = useState(""); const [ps, setPs] = useState("");
  const [rb, setRb] = useState(""); const [bs, setBs] = useState(""); const [acv, setAcv] = useState(""); const [rot, setRot] = useState("");
  const [pain, setPain] = useState(""); const [supp, setSupp] = useState([]);
  const [disp, setDisp] = useState(""); const [certs, setCerts] = useState([]); const [jpd, setJpd] = useState("");
  const [pInd, setPInd] = useState(""); const [pTier, setPTier] = useState(""); const [sbcCh, setSbcCh] = useState(""); const [sbcM, setSbcM] = useState("");
  const [copied, setCopied] = useState(false); const [tab, setTab] = useState("score");

  const cfg = VERTICALS[vert];
  const setSc = (id, v) => setScores(p => ({ ...p, [id]: v }));
  const togS = t => setSupp(p => p.includes(t) ? p.filter(x => x !== t) : [...p, t]);
  const togC = c => setCerts(p => p.includes(c) ? p.filter(x => x !== c) : [...p, c]);

  const icpScore = useCallback(() => {
    const f = cfg.criteria.filter(c => scores[c.id] !== undefined);
    if (!f.length) return null;
    let ws = 0, wt = 0;
    f.forEach(c => { ws += scores[c.id] * c.weight; wt += c.weight; });
    let r = ws / wt;
    if (scores.budget <= 2 && r > 4.0) r = 4.0;
    return Math.round(r * 10) / 10;
  }, [scores, cfg])();

  const sColor = s => {
    if (s === null) return { bg: "#1a1a2e", t: "#6b7280" };
    if (s >= 4.5) return { bg: "#059669", t: "#fff" };
    if (s >= 4.0) return { bg: "#2563eb", t: "#fff" };
    if (s >= 3.8) return { bg: "#7c6bf0", t: "#fff" };
    if (s >= 3.5) return { bg: "#d97706", t: "#fff" };
    return { bg: "#dc2626", t: "#fff" };
  };
  const sLabel = s => s === null ? "NOT SCORED" : s >= 4.5 ? "IDEAL" : s >= 4.0 ? "STRONG" : s >= 3.8 ? "ACCEPTABLE" : s >= 3.5 ? "BORDERLINE" : "DO NOT BOOK";
  const sDecision = s => s === null ? "" : s >= 4.5 ? "Book immediately. Ideal fit. Founder priority." : s >= 4.0 ? "Book Snapshot Review. Strong fit." : s >= 3.8 ? "Acceptable — book. Double-check all criteria." : s >= 3.5 ? "BORDERLINE — Austin/Mike approval required." : "DO NOT BOOK. Disqualify cleanly.";
  const sProb = s => s === null ? "" : s >= 4.5 ? "~50%" : s >= 4.0 ? "~35%" : s >= 3.8 ? "~20–35%" : s >= 3.5 ? "~20%" : "0–5%";
  const bSig = () => scores.budget === 5 ? "Positive" : scores.budget === 4 ? "Tentative" : scores.budget === 3 ? "Unknown" : scores.budget <= 2 ? "Negative" : bs || "Unknown";

  const hs = []; const ws = [];
  if (scores.scale <= 1) hs.push("🛑 Scale too small — Disqualify");
  if (scores.admin <= 1) hs.push("🛑 No scheduling strain — Disqualify");
  if (scores.decision <= 1) hs.push("🛑 No owner access — Cannot book");
  if (scores.budget <= 1) hs.push("🛑 Budget Negative — Requires Joe/Ian override");
  if (icpScore !== null && icpScore < 3.8) hs.push("🛑 ICP < 3.8 — Austin/Mike approval needed");
  if (scores.decision <= 2 && scores.decision > 0) ws.push("⚠ Decision-maker ≤2 — Cannot advance past Snapshot");
  if (scores.budget <= 2 && scores.budget > 0) ws.push("⚠ Budget ≤2 — Score capped at 4.0. Negative requires Joe/Ian override");
  if (scores.admin <= 3 && scores.admin > 0) ws.push("⚠ Admin not strongly quantified — must surface hours");
  if (icpScore >= 3.5 && icpScore < 3.8) ws.push("⚠ BORDERLINE — Austin/Mike approval required");
  if (rb === "<$1.5M" && vert !== "petservices") ws.push("⚠ Revenue < $1.5M — Below threshold");

  const dc = cfg.demoChecklist || [];
  const ds = dc.map(item => {
    if (item.includes("count validated") && staff && parseInt(staff) >= 5) return true;
    if (item.includes("Team size") && staff && parseInt(staff) >= 3) return true;
    if (item.includes("EVV/EHR") && sys) return true;
    if (item.includes("FSM platform") && sys) return true;
    if (item.includes("admin") && adm && parseInt(adm) >= 10) return true;
    if (item.includes("Admin burden") && adm) return true;
    if (item.includes("pain documented") && ps.length > 10) return true;
    if (item.includes("Coordination pain") && ps.length > 10) return true;
    if (item.includes("Decision-maker") && scores.decision >= 3) return true;
    if (item.includes("Owner/operator") && scores.decision >= 4) return true;
    if (item.includes("Budget signal") && scores.budget >= 3) return true;
    if (item.includes("ACV") && acv) return true;
    if (item.includes("CRM required") && co && staff && sys) return true;
    if (item.includes("Scheduling complexity") && scores.scale >= 3) return true;
    if (item.includes("Dispatch method") && disp) return true;
    if (item.includes("Certification") && (certs.length > 0 || vert !== "hvac")) return true;
    if (item.includes("Revenue per tech") && rb) return true;
    if (item.includes("A→B") && ps.length > 20) return true;
    return false;
  });
  const dPass = ds.filter(Boolean).length;
  const dReady = dc.length > 0 && (dc.length - dPass) < 2;

  const genNote = () => {
    const lines = [
      "=== PIXELUM ICP QUALIFICATION ===",
      `ICP Score: ${icpScore || "N/A"} / 5.0 — ${sLabel(icpScore)}`,
      `Close Probability: ${sProb(icpScore)}`,
      `Booking Decision: ${sDecision(icpScore)}`,
      "",
      "--- COMPANY RECORD ---",
      `Company Name: ${co || "[Required]"}`,
      `Company Domain: ${dom || "[Required]"}`,
      `Vertical Tag: ${cfg.verticalTag}`,
      `Revenue Band: ${rb || "[Required]"}`,
      `Company Owner: [Your Name]`,
      `Rotation Status: ${rot || "[Set based on completeness]"}`,
    ];
    if (vert === "petservices") {
      lines.push(`Industry: ${pInd || "[Required]"}`);
      lines.push(`ICP Tier: ${pTier || "[Required]"}`);
      lines.push(`Source: ${sbcCh || "SBC"} | Mode: ${sbcM || "[A or B]"}`);
    }
    lines.push("", "--- STAFF & SYSTEM ---");
    lines.push(`${cfg.staffField}: ${staff || "[Required]"}`);
    lines.push(`${cfg.systemLabel}: ${sys || "[Required]"}`);
    lines.push(`Admin Hours Weekly: ${adm || "[Must quantify]"}`);
    if (vert === "hvac") {
      lines.push(`Dispatch Method: ${disp || "[Required]"}`);
      lines.push(`Cert Complexity: ${certs.length ? certs.join(", ") : "[Check if applicable]"}`);
      if (jpd) lines.push(`Avg Jobs/Day/Tech: ${jpd}`);
    }
    lines.push("", "--- QUALIFICATION ---");
    lines.push(`ICP Score: ${icpScore || "[Score all 5]"}`);
    lines.push(`Budget Signal: ${bSig()}`);
    lines.push(`ACV Projection: ${acv || "[Required]"}`);
    if (pain) lines.push(`Primary Pain: ${pain}`);
    lines.push(`Decision-Maker: ${scores.decision >= 4 ? "Confirmed" : scores.decision >= 3 ? "Escalation secured" : scores.decision >= 2 ? "Dispatcher only — escalate" : "[Not confirmed]"}`);
    lines.push("", "--- SCORING BREAKDOWN ---");
    cfg.criteria.forEach(c => {
      const s = scores[c.id]; const o = s !== undefined ? c.options.find(x => x.score === s) : null;
      lines.push(`${c.name} (${c.weight}%): ${s || "-"}/5${o ? " — " + o.label : ""}`);
    });
    lines.push("", "--- FRICTION HYPOTHESIS ---", fh || "[Required before first touch]");
    lines.push("", "--- PAIN SUMMARY (verbatim) ---", ps || "[Required before Stage 1]");
    if (supp.length) { lines.push("", "--- SUPPRESSION INDICATORS ---"); supp.forEach(t => lines.push("• " + t)); }
    if (hs.length) { lines.push("", "--- HARD STOPS ---"); hs.forEach(h => lines.push(h)); }
    if (ws.length) { lines.push("", "--- WARNINGS ---"); ws.forEach(w => lines.push(w)); }
    if (icpScore !== null && icpScore < 3.5) { lines.push("", "--- DISQUALIFICATION ---"); lines.push("\"Based on what you've described, your scheduling complexity doesn't appear to be at a level where optimization would create measurable impact right now.\""); }
    lines.push("", `--- PRE-DEMO VALIDATION (${dPass}/${dc.length}) ---`);
    dc.forEach((item, i) => lines.push(`${ds[i] ? "✅" : "❌"} ${item}`));
    return lines.join("\n");
  };

  const copy = () => { navigator.clipboard.writeText(genNote()).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2500); }); };
  const reset = () => { setScores({}); setCo(""); setDom(""); setCn(""); setCt(""); setStaff(""); setSys(""); setAdm(""); setFh(""); setPs(""); setRb(""); setBs(""); setAcv(""); setRot(""); setPain(""); setSupp([]); setDisp(""); setCerts([]); setJpd(""); setPInd(""); setPTier(""); setSbcCh(""); setSbcM(""); };

  const sc = sColor(icpScore);
  const fc = cfg.criteria.filter(c => scores[c.id] !== undefined).length;
  const I = { width: "100%", padding: "7px 10px", borderRadius: "6px", border: "1px solid #2a2a4a", background: "#0c0c1d", color: "#e2e2f0", fontSize: "13px", outline: "none", boxSizing: "border-box", fontFamily: "inherit" };
  const L = { fontSize: "10px", color: "#8888aa", fontWeight: 600, display: "block", marginBottom: "3px" };
  const chip = (a) => ({ padding: "5px 10px", borderRadius: "6px", border: a ? "1px solid #7c6bf0" : "1px solid #2a2a4a", background: a ? "#1a1040" : "transparent", color: a ? "#c4b5fd" : "#6b7280", fontSize: "11px", fontWeight: 600, cursor: "pointer" });
  const sec = { background: "#111128", border: "1px solid #1e1e3a", borderRadius: "10px", padding: "14px 16px", marginBottom: "10px" };
  const stl = c => ({ fontSize: "10px", fontWeight: 700, letterSpacing: "2px", color: c || "#7c6bf0", marginBottom: "8px" });

  return (
    <div style={{ fontFamily: "'IBM Plex Sans','Segoe UI',sans-serif", background: "#0c0c1d", color: "#e2e2f0", minHeight: "100vh" }}>
      <div style={{ background: "linear-gradient(135deg,#1a1040,#0c0c1d)", borderBottom: "1px solid #2a2a4a", padding: "16px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "10px" }}>
        <div>
          <div style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "3px", color: "#7c6bf0" }}>PIXELUM</div>
          <div style={{ fontSize: "18px", fontWeight: 700, color: "#fff" }}>ICP Scorer + HubSpot Logger</div>
          <div style={{ fontSize: "11px", color: "#8888aa" }}>Score → Validate → Copy to HubSpot</div>
        </div>
        <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
          <div style={{ background: sc.bg, color: sc.t, borderRadius: "10px", padding: "8px 18px", textAlign: "center", minWidth: "90px", boxShadow: icpScore !== null ? `0 0 16px ${sc.bg}44` : "none" }}>
            <div style={{ fontSize: "24px", fontWeight: 800, lineHeight: 1 }}>{icpScore !== null ? icpScore.toFixed(1) : "—"}</div>
            <div style={{ fontSize: "9px", fontWeight: 700, letterSpacing: "1px", marginTop: "2px" }}>{sLabel(icpScore)}</div>
          </div>
          {icpScore !== null && <div style={{ fontSize: "10px", color: "#8888aa", lineHeight: 1.4, textAlign: "center" }}><div>Close: {sProb(icpScore)}</div><div style={{ color: dReady ? "#34d399" : "#fbbf24" }}>Demo: {dPass}/{dc.length}</div></div>}
        </div>
      </div>

      <div style={{ maxWidth: "960px", margin: "0 auto", padding: "16px 16px 60px" }}>
        <div style={{ display: "flex", gap: "5px", marginBottom: "10px", flexWrap: "wrap" }}>
          {Object.entries(VERTICALS).map(([k, v]) => (<button key={k} onClick={() => { setVert(k); setScores({}); setSupp([]); setCerts([]); }} style={{ padding: "7px 14px", borderRadius: "7px", border: vert === k ? "2px solid #7c6bf0" : "1px solid #2a2a4a", background: vert === k ? "#1a1040" : "#111128", color: vert === k ? "#c4b5fd" : "#6b7280", fontSize: "12px", fontWeight: 600, cursor: "pointer" }}>{v.label}</button>))}
        </div>

        <div style={{ display: "flex", gap: "5px", marginBottom: "10px", flexWrap: "wrap", alignItems: "center" }}>
          {[{l:"4.5–5.0 Ideal",b:"#059669"},{l:"4.0–4.4 Strong",b:"#2563eb"},{l:"3.8–3.9 OK",b:"#7c6bf0"},{l:"3.5–3.7 Border",b:"#d97706"},{l:"<3.5 No",b:"#dc2626"}].map(t=><span key={t.l} style={{display:"inline-flex",alignItems:"center",gap:"3px",fontSize:"9px",fontWeight:700,color:"#8888aa"}}><span style={{width:"6px",height:"6px",borderRadius:"50%",background:t.b,display:"inline-block"}}/>{t.l}</span>)}
          <span style={{fontSize:"9px",color:"#555577"}}>| Target: ≥4.2</span>
        </div>

        <div style={{ display: "flex", gap: "3px", marginBottom: "14px" }}>
          {[{id:"score",l:"Score"},{id:"hubspot",l:"HubSpot Fields"},{id:"checklist",l:`Demo Check (${dPass}/${dc.length})`}].map(t=><button key={t.id} onClick={()=>setTab(t.id)} style={{padding:"6px 14px",borderRadius:"6px",border:"none",background:tab===t.id?"#2a2a5a":"transparent",color:tab===t.id?"#c4b5fd":"#6b7280",fontSize:"11px",fontWeight:600,cursor:"pointer"}}>{t.l}</button>)}
        </div>

        {tab === "score" && (<>
          <div style={sec}>
            <div style={stl()}>PROSPECT + COMPANY</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"8px"}}>
              <div><label style={L}>Company Name</label><input value={co} onChange={e=>setCo(e.target.value)} style={I} placeholder="Official name"/></div>
              <div><label style={L}>Domain (no www)</label><input value={dom} onChange={e=>setDom(e.target.value)} style={I} placeholder="example.com"/></div>
              <div><label style={L}>Contact Name</label><input value={cn} onChange={e=>setCn(e.target.value)} style={I} placeholder="First Last"/></div>
              <div><label style={L}>Title</label><input value={ct} onChange={e=>setCt(e.target.value)} style={I} placeholder="Owner, Admin, Director"/></div>
              <div><label style={L}>{cfg.staffLabel}</label><input value={staff} onChange={e=>setStaff(e.target.value)} style={I} placeholder="Number"/></div>
              <div><label style={L}>{cfg.systemLabel}</label><div style={{display:"flex",gap:"3px",flexWrap:"wrap"}}>{cfg.systemOptions.map(s=><button key={s} onClick={()=>setSys(s)} style={chip(sys===s)}>{s}</button>)}</div></div>
              <div><label style={L}>Admin Hours/Week</label><input value={adm} onChange={e=>setAdm(e.target.value)} style={I} placeholder="Weekly hours"/></div>
              <div><label style={L}>Revenue Band</label><div style={{display:"flex",gap:"3px",flexWrap:"wrap"}}>{(vert==="petservices"?PET_REV:REVENUE_BANDS_FIELD).map(r=><button key={r.v} onClick={()=>setRb(r.v)} style={chip(rb===r.v)}>{r.l}</button>)}</div></div>
            </div>
            {vert==="hvac"&&<div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"8px",marginTop:"8px"}}>
              <div><label style={L}>Dispatch Method</label><div style={{display:"flex",gap:"3px",flexWrap:"wrap"}}>{cfg.dispatchMethods.map(d=><button key={d} onClick={()=>setDisp(d)} style={chip(disp===d)}>{d}</button>)}</div></div>
              <div><label style={L}>Cert Complexity</label><div style={{display:"flex",gap:"3px",flexWrap:"wrap"}}>{cfg.certOptions.map(c=><button key={c} onClick={()=>togC(c)} style={chip(certs.includes(c))}>{c}</button>)}</div></div>
              <div><label style={L}>Avg Jobs/Day/Tech</label><input value={jpd} onChange={e=>setJpd(e.target.value)} style={I} placeholder="3-5 typical"/></div>
            </div>}
            {vert==="petservices"&&<div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"8px",marginTop:"8px"}}>
              <div><label style={L}>Industry</label><div style={{display:"flex",gap:"3px",flexWrap:"wrap"}}>{cfg.industries.map(i=><button key={i} onClick={()=>setPInd(i)} style={chip(pInd===i)}>{i}</button>)}</div></div>
              <div><label style={L}>ICP Tier</label><div style={{display:"flex",flexDirection:"column",gap:"2px"}}>{PET_TIERS.map(t=><button key={t.v} onClick={()=>setPTier(t.v)} style={{...chip(pTier===t.v),textAlign:"left"}}>{t.l}</button>)}</div></div>
              <div><label style={L}>SBC Channel</label><div style={{display:"flex",gap:"3px",flexWrap:"wrap"}}>{SBC_CH.map(c=><button key={c} onClick={()=>setSbcCh(c)} style={chip(sbcCh===c)}>{c}</button>)}</div></div>
              <div><label style={L}>SBC Mode</label><div style={{display:"flex",gap:"3px"}}>{["Mode A — Discovery","Mode B — Conversion"].map(m=><button key={m} onClick={()=>setSbcM(m)} style={chip(sbcM===m)}>{m}</button>)}</div></div>
            </div>}
            <div style={{marginTop:"8px"}}><label style={L}>ACV Projection</label><div style={{display:"flex",gap:"3px",flexWrap:"wrap"}}>{cfg.acvRanges.map(r=><button key={r} onClick={()=>setAcv(r)} style={chip(acv===r)}>{r}</button>)}</div></div>
            <div style={{marginTop:"8px"}}><label style={L}>Rotation Status</label><div style={{display:"flex",gap:"3px",flexWrap:"wrap"}}>{ROT_STATUS.map(r=><button key={r.v} onClick={()=>setRot(r.v)} style={chip(rot===r.v)}>{r.l}</button>)}</div></div>
          </div>

          <div style={stl()}>SCORING ({fc}/{cfg.criteria.length})</div>
          {cfg.criteria.map(c=>{const sel=scores[c.id];return(
            <div key={c.id} style={{...sec,borderColor:sel!==undefined?"#2a2a5a":"#1e1e3a"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"6px"}}>
                <div><span style={{fontSize:"13px",fontWeight:700,color:"#e2e2f0"}}>{c.name}</span><span style={{fontSize:"10px",color:"#6b7280",marginLeft:"5px"}}>({c.weight}%)</span></div>
                {sel!==undefined&&<span style={{background:sel>=4?"#059669":sel>=3?"#d97706":"#dc2626",color:"#fff",borderRadius:"5px",padding:"1px 7px",fontSize:"11px",fontWeight:700}}>{sel}/5</span>}
              </div>
              {c.options.map(o=><button key={o.score} onClick={()=>setSc(c.id,o.score)} style={{display:"flex",alignItems:"center",gap:"7px",padding:"5px 8px",borderRadius:"5px",border:"none",background:sel===o.score?"#1a1040":"transparent",color:sel===o.score?"#c4b5fd":"#8888aa",fontSize:"12px",cursor:"pointer",textAlign:"left",width:"100%"}}><span style={{width:"18px",height:"18px",borderRadius:"50%",border:sel===o.score?"2px solid #7c6bf0":"1px solid #3a3a5a",background:sel===o.score?"#7c6bf0":"transparent",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"10px",fontWeight:700,color:sel===o.score?"#fff":"#6b7280",flexShrink:0}}>{o.score}</span>{o.label}</button>)}
              {c.rule&&<div style={{fontSize:"10px",color:"#d97706",marginTop:"5px",padding:"2px 7px",background:"#1a1500",borderRadius:"3px",display:"inline-block"}}>{c.rule}</div>}
            </div>
          );})}

          <div style={sec}>
            <div style={stl()}>SUPPRESSION INDICATORS</div>
            {cfg.suppressionTypes.map(t=><button key={t} onClick={()=>togS(t)} style={{display:"flex",alignItems:"center",gap:"7px",padding:"4px 8px",borderRadius:"5px",border:"none",background:supp.includes(t)?"#0a2a1a":"transparent",color:supp.includes(t)?"#34d399":"#8888aa",fontSize:"12px",cursor:"pointer",textAlign:"left",width:"100%"}}><span style={{width:"14px",height:"14px",borderRadius:"3px",border:supp.includes(t)?"1px solid #34d399":"1px solid #3a3a5a",background:supp.includes(t)?"#059669":"transparent",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"9px",color:"#fff",flexShrink:0}}>{supp.includes(t)&&"✓"}</span>{t}</button>)}
          </div>

          {cfg.painTypes&&<div style={sec}><div style={stl()}>PRIMARY PAIN TYPE</div><div style={{display:"flex",gap:"3px",flexWrap:"wrap"}}>{cfg.painTypes.map(p=><button key={p} onClick={()=>setPain(p)} style={chip(pain===p)}>{p}</button>)}</div></div>}

          <div style={sec}><div style={stl()}>FRICTION HYPOTHESIS (before first touch)</div><textarea value={fh} onChange={e=>setFh(e.target.value)} rows={2} style={{...I,resize:"vertical"}} placeholder='"High turnover on Indeed, likely scheduling-driven. Manual route planning suggests 15+ admin hrs/week."'/></div>
          <div style={sec}><div style={stl()}>PAIN SUMMARY (prospect's own words)</div><textarea value={ps} onChange={e=>setPs(e.target.value)} rows={2} style={{...I,resize:"vertical"}} placeholder='"Our scheduler spends 4 hours daily on manual rebuilds..."'/></div>
        </>)}

        {tab==="hubspot"&&<div style={{...sec,background:"#0a0a18"}}><div style={stl()}>HUBSPOT NOTE PREVIEW</div><pre style={{fontSize:"11px",color:"#8888aa",whiteSpace:"pre-wrap",wordBreak:"break-word",fontFamily:"'IBM Plex Mono',monospace",lineHeight:1.5,margin:0}}>{genNote()}</pre></div>}

        {tab==="checklist"&&<div style={sec}>
          <div style={stl(dReady?"#34d399":"#fbbf24")}>PRE-DEMO VALIDATION — {dReady?"READY TO BOOK":`${dc.length-dPass} ITEMS REMAINING`}</div>
          {dc.map((item,i)=><div key={i} style={{display:"flex",alignItems:"center",gap:"8px",padding:"6px 0",borderBottom:i<dc.length-1?"1px solid #1e1e3a":"none"}}><span style={{fontSize:"14px"}}>{ds[i]?"✅":"❌"}</span><span style={{fontSize:"12px",color:ds[i]?"#e2e2f0":"#fbbf24"}}>{item}</span></div>)}
          {!dReady&&<div style={{marginTop:"10px",padding:"8px 12px",background:"#1a1500",borderRadius:"6px",fontSize:"11px",color:"#fbbf24",fontWeight:600}}>⚠ 2+ items unchecked — Demo paused. Austin/Ryan must approve stage movement.</div>}
        </div>}

        {hs.length>0&&<div style={{background:"#1a0a0a",border:"2px solid #dc2626",borderRadius:"8px",padding:"10px 14px",marginBottom:"8px"}}><div style={{fontSize:"10px",fontWeight:700,letterSpacing:"2px",color:"#dc2626",marginBottom:"4px"}}>HARD STOP</div>{hs.map((w,i)=><div key={i} style={{fontSize:"12px",color:"#fca5a5",fontWeight:600,marginBottom:3}}>{w}</div>)}</div>}
        {ws.length>0&&<div style={{background:"#1a1500",border:"1px solid #3a2a00",borderRadius:"8px",padding:"10px 14px",marginBottom:"8px"}}>{ws.map((w,i)=><div key={i} style={{fontSize:"12px",color:"#fbbf24",marginBottom:3}}>{w}</div>)}</div>}

        {icpScore!==null&&<div style={{background:`${sc.bg}15`,border:`1px solid ${sc.bg}40`,borderRadius:"10px",padding:"14px",marginBottom:"10px"}}>
          <div style={{fontSize:"10px",fontWeight:700,letterSpacing:"2px",color:sc.bg,marginBottom:"4px"}}>BOOKING DECISION</div>
          <div style={{fontSize:"13px",color:"#e2e2f0",lineHeight:1.5}}>{sDecision(icpScore)}</div>
          <div style={{fontSize:"10px",color:"#8888aa",marginTop:"5px"}}>Close: {sProb(icpScore)} | Demo: {dPass}/{dc.length} {dReady?"✅":"❌"}</div>
        </div>}

        <div style={{display:"flex",gap:"6px",flexWrap:"wrap"}}>
          <button onClick={copy} disabled={icpScore===null} style={{flex:1,minWidth:"180px",padding:"11px 18px",borderRadius:"8px",border:"none",background:icpScore!==null?"linear-gradient(135deg,#7c6bf0,#5b4fc4)":"#2a2a4a",color:icpScore!==null?"#fff":"#555",fontSize:"13px",fontWeight:700,cursor:icpScore!==null?"pointer":"default"}}>{copied?"✓ Copied — Paste into HubSpot":"Copy Full HubSpot Note"}</button>
          <button onClick={reset} style={{padding:"11px 18px",borderRadius:"8px",border:"1px solid #2a2a4a",background:"transparent",color:"#6b7280",fontSize:"13px",fontWeight:600,cursor:"pointer"}}>Reset</button>
        </div>
      </div>
    </div>
  );
}
