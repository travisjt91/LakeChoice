const BRAND = "LakeChoice";

// ─── Time bands ───────────────────────────────────────────────────────────────
const timeBands = {
  morning:   { label: "6–12", start: 6,  end: 12, vibe: "Morning glass" },
  afternoon: { label: "12–5", start: 12, end: 17, vibe: "Midday run" },
  evening:   { label: "5–8",  start: 17, end: 20, vibe: "Evening set" }
};

// ─── Lakes ────────────────────────────────────────────────────────────────────
const lakes = [
  {
    name: "Deer Creek", area: "wasatch", areaLabel: "Salt Lake / Wasatch",
    lat: 40.405, lon: -111.525,
    level: "79% full", levelScore: 86, baseWaterF: 68, crowd: 62,
    ramp: "Open", quality: "Clear",
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1400&q=70",
    map: "https://www.google.com/maps/search/?api=1&query=Deer+Creek+Reservoir+Utah",
    conditionUrl: "https://stateparks.utah.gov/parks/deer-creek/current-conditions/",
    cameras: [
      { label: "State Park", url: "https://stateparks.utah.gov/parks/deer-creek/current-conditions/", type: "secondary" },
      { label: "UDOT cams",  url: "https://prod-ut.ibi511.com/cctv", type: "secondary" }
    ],
    parking: { cameraUrl: "https://myearthcam.com/lakemonster/ulspparking", cameraAvailable: false },
    note: "Fast drive from the Wasatch Front. Great if the canyon wind behaves."
  },
  {
    name: "Jordanelle", area: "wasatch", areaLabel: "Salt Lake / Wasatch",
    lat: 40.620, lon: -111.425,
    level: "77% full", levelScore: 84, baseWaterF: 68, crowd: 56,
    ramp: "Open", quality: "Clear",
    image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1400&q=70",
    map: "https://www.google.com/maps/search/?api=1&query=Jordanelle+Reservoir+Utah",
    conditionUrl: "https://stateparks.utah.gov/parks/jordanelle/current-conditions/",
    cameras: [
      { label: "Park webcams", url: "https://stateparks.utah.gov/parks/jordanelle/current-conditions/", type: "primary" },
      { label: "UtahCams",    url: "https://utahcams.com/jordanelle-state-park-webcams/", type: "secondary" },
      { label: "UDOT cams",   url: "https://prod-ut.ibi511.com/cctv", type: "secondary" }
    ],
    parking: { cameraUrl: null, cameraAvailable: false },
    note: "Good all-around option with official park webcam references."
  },
  {
    name: "Utah Lake", area: "wasatch", areaLabel: "Salt Lake / Wasatch",
    lat: 40.235, lon: -111.735,
    level: "Normal", levelScore: 88, baseWaterF: 74, crowd: 48,
    ramp: "Open", quality: "Watch algae",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=70",
    map: "https://www.google.com/maps/search/?api=1&query=Utah+Lake+State+Park",
    conditionUrl: "https://stateparks.utah.gov/parks/utah-lake/current-conditions/",
    cameras: [
      { label: "North marina", url: "https://www.myearthcam.com/lakemonster/ulspmarinanorth", type: "primary" },
      { label: "South marina", url: "https://www.myearthcam.com/lakemonster/ulspmarinasouth", type: "primary" },
      { label: "Parking",      url: "https://myearthcam.com/lakemonster/ulspparking", type: "primary" },
      { label: "State Park",   url: "https://stateparks.utah.gov/parks/utah-lake/current-conditions/", type: "secondary" }
    ],
    parking: { cameraUrl: "https://myearthcam.com/lakemonster/ulspparking", cameraAvailable: false },
    note: "Warm and close. Wind and algae matter more here than scenery."
  },
  {
    name: "Pineview", area: "north", areaLabel: "North Utah",
    lat: 41.255, lon: -111.825,
    level: "Normal", levelScore: 88, baseWaterF: 71, crowd: 70,
    ramp: "Busy", quality: "Clear",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=70",
    map: "https://www.google.com/maps/search/?api=1&query=Pineview+Reservoir+Utah",
    conditionUrl: "https://www.visitogden.com/blog/how-to-pineview/",
    cameras: [
      { label: "Yacht cam",  url: "https://ogdenpineviewyachtclub.com/live-web-cam/", type: "primary" },
      { label: "Wind cams",  url: "https://www.windfinder.com/webcams/pineview_reservoir", type: "secondary" },
      { label: "UDOT cams",  url: "https://prod-ut.ibi511.com/cctv", type: "secondary" }
    ],
    parking: { cameraUrl: null, cameraAvailable: false },
    note: "Awesome when calm. Crowds can knock it down fast."
  },
  {
    name: "Bear Lake", area: "bear", areaLabel: "Bear Lake",
    lat: 41.950, lon: -111.330,
    level: "Normal", levelScore: 90, baseWaterF: 66, crowd: 58,
    ramp: "Open", quality: "Clear",
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1400&q=70",
    map: "https://www.google.com/maps/search/?api=1&query=Bear+Lake+State+Park+Utah",
    conditionUrl: "https://stateparks.utah.gov/parks/bear-lake/",
    cameras: [
      { label: "Lake cams",  url: "https://bearlakervpark.com/bear-lake-web-cams-2/", type: "primary" },
      { label: "Conditions", url: "https://bearlakewatch.org/current-conditions/", type: "secondary" },
      { label: "UDOT cams",  url: "https://prod-ut.ibi511.com/cctv", type: "secondary" }
    ],
    parking: { cameraUrl: null, cameraAvailable: false },
    note: "Beautiful water. Colder and more wind-sensitive than local reservoirs."
  },
  {
    name: "Sand Hollow", area: "stgeorge", areaLabel: "St. George",
    lat: 37.120, lon: -113.380,
    level: "80% full", levelScore: 88, baseWaterF: 76, crowd: 64,
    ramp: "Open", quality: "Algae watch",
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1400&q=70",
    map: "https://www.google.com/maps/search/?api=1&query=Sand+Hollow+State+Park",
    conditionUrl: "https://stateparks.utah.gov/parks/sand-hollow/",
    cameras: [
      { label: "State Park", url: "https://stateparks.utah.gov/parks/sand-hollow/", type: "secondary" },
      { label: "UDOT cams",  url: "https://prod-ut.ibi511.com/cctv", type: "secondary" }
    ],
    parking: { cameraUrl: null, cameraAvailable: false },
    note: "Warm water. Great winter/spring option, but not a casual SLC drive."
  },
  {
    name: "Quail Creek", area: "stgeorge", areaLabel: "St. George",
    lat: 37.190, lon: -113.400,
    level: "Normal", levelScore: 88, baseWaterF: 75, crowd: 52,
    ramp: "Open", quality: "Clear",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=70",
    map: "https://www.google.com/maps/search/?api=1&query=Quail+Creek+State+Park",
    conditionUrl: "https://stateparks.utah.gov/parks/quail-creek/",
    cameras: [
      { label: "State Park", url: "https://stateparks.utah.gov/parks/quail-creek/", type: "secondary" },
      { label: "UDOT cams",  url: "https://prod-ut.ibi511.com/cctv", type: "secondary" }
    ],
    parking: { cameraUrl: null, cameraAvailable: false },
    note: "Warm and manageable. Smaller-water feel."
  },
  {
    name: "Flaming Gorge", area: "gorge", areaLabel: "Flaming Gorge",
    lat: 40.910, lon: -109.420,
    level: "Normal", levelScore: 90, baseWaterF: 64, crowd: 45,
    ramp: "Open", quality: "Clear",
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1400&q=70",
    map: "https://www.google.com/maps/search/?api=1&query=Flaming+Gorge+Reservoir",
    conditionUrl: "https://flaminggorgecountry.com/Flaming-Gorge-Reservoir",
    cameras: [
      { label: "Gorge cams", url: "https://flaminggorgewebcams.com/", type: "primary" },
      { label: "UDOT cams",  url: "https://prod-ut.ibi511.com/cctv", type: "secondary" }
    ],
    parking: { cameraUrl: null, cameraAvailable: false },
    note: "Fishing powerhouse. Big, cold, remote water."
  }
];

// ─── Scoring weights ──────────────────────────────────────────────────────────
const weights = {
  wakesurfing:  { wind: .35, waterCondition: .25, waterTemp: .15, crowd: .15, level: .10 },
  wakeboarding: { wind: .40, waterCondition: .30, crowd: .15, waterTemp: .05, level: .10 },
  skiing:       { wind: .50, waterCondition: .25, crowd: .15, level: .10 },
  swimming:     { waterTemp: .35, airTemp: .25, waterQuality: .25, wind: .10, crowd: .05 },
  fishing:      { waterTemp: .25, timeOfDay: .25, wind: .20, level: .20, crowd: .10 }
};

const activityLabels = {
  wakesurfing: "surf", wakeboarding: "wakeboard",
  skiing: "ski", swimming: "swim", fishing: "fish"
};

// ─── Verdict system ───────────────────────────────────────────────────────────
function verdict(score) {
  if (score >= 85) return { label: "Perfect",  cls: "verdict--perfect"  };
  if (score >= 70) return { label: "Good",     cls: "verdict--good"     };
  if (score >= 55) return { label: "Okay",     cls: "verdict--okay"     };
  return              { label: "Marginal", cls: "verdict--marginal" };
}

// ─── Community reports (localStorage, no account) ────────────────────────────
const REPORT_TTL = {
  parking: 2 * 60 * 60 * 1000,
  ramp:    1 * 60 * 60 * 1000,
  water:   2 * 60 * 60 * 1000,
  algae:   7 * 24 * 60 * 60 * 1000
};

function reportKey(lakeName, type) {
  return `lc_report_${lakeName.replace(/\s/g,"_")}_${type}`;
}

function saveReport(lakeName, type, value) {
  const payload = { value, ts: Date.now() };
  try { localStorage.setItem(reportKey(lakeName, type), JSON.stringify(payload)); } catch(e) {}
}

function loadReport(lakeName, type) {
  try {
    const raw = localStorage.getItem(reportKey(lakeName, type));
    if (!raw) return null;
    const { value, ts } = JSON.parse(raw);
    if (Date.now() - ts > REPORT_TTL[type]) { localStorage.removeItem(reportKey(lakeName, type)); return null; }
    const ageMin = Math.round((Date.now() - ts) / 60000);
    return { value, ageMin };
  } catch(e) { return null; }
}

function freshness(ageMin) {
  if (ageMin < 5)  return "just now";
  if (ageMin < 60) return `${ageMin}m ago`;
  return `${Math.round(ageMin / 60)}h ago`;
}

// ─── Push notifications ───────────────────────────────────────────────────────
const NOTIF_PREFS_KEY = "lc_notif_prefs";
const NOTIF_SENT_KEY  = "lc_notif_sent";

function getNotifPrefs() {
  try { return JSON.parse(localStorage.getItem(NOTIF_PREFS_KEY) || "{}"); } catch(e) { return {}; }
}

function saveNotifPrefs(prefs) {
  try { localStorage.setItem(NOTIF_PREFS_KEY, JSON.stringify(prefs)); } catch(e) {}
}

function getSentLog() {
  try { return JSON.parse(localStorage.getItem(NOTIF_SENT_KEY) || "{}"); } catch(e) { return {}; }
}

function markSent(lakeName) {
  const log = getSentLog();
  log[lakeName] = Date.now();
  try { localStorage.setItem(NOTIF_SENT_KEY, JSON.stringify(log)); } catch(e) {}
}

function canSendAgain(lakeName) {
  const log = getSentLog();
  const last = log[lakeName];
  if (!last) return true;
  // Only re-notify after 3 hours so we don't spam
  return Date.now() - last > 3 * 60 * 60 * 1000;
}

async function requestNotifPermission() {
  if (!("Notification" in window)) return "unsupported";
  if (Notification.permission === "granted") return "granted";
  if (Notification.permission === "denied") return "denied";
  const result = await Notification.requestPermission();
  return result;
}

function sendGlassAlert(lake, wind, score) {
  if (!canSendAgain(lake.name)) return;
  if (Notification.permission !== "granted") return;
  const n = new Notification(`🟢 ${lake.name} is glass right now`, {
    body: `Wind: ${round(wind, 1)} mph · Score: ${score} · Tap to open LakeChoice`,
    icon: "/favicon.ico",
    tag: `lakechoice-glass-${lake.name}`
  });
  n.onclick = () => { window.focus(); n.close(); };
  markSent(lake.name);
}

function checkGlassAlerts(ranked) {
  const prefs = getNotifPrefs();
  if (Notification.permission !== "granted") return;
  ranked.forEach(d => {
    const lakeName = d.lake.name;
    if (!prefs[lakeName]) return;
    const wind = d.result.window.avgWind;
    const score = d.result.score.total;
    const isGlass = wind <= 4 && score >= 75;
    if (isGlass) sendGlassAlert(d.lake, wind, score);
  });
}

// ─── App state ────────────────────────────────────────────────────────────────
let appState = {
  area: "wasatch", activity: "wakesurfing",
  timeframe: "now", band: "all", data: []
};

const $ = s => document.querySelector(s);
const template = $("#lakeCardTemplate");

// ─── Math helpers ─────────────────────────────────────────────────────────────
function clamp(n, min = 0, max = 100) { return Math.max(min, Math.min(max, n)); }
function cToF(c) { return c * 9 / 5 + 32; }
function round(n, digits = 0) { return Number(n || 0).toFixed(digits); }

function todayISO(offsetDays = 0) {
  const d = new Date(); d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}

function milesBetween(lat1, lon1, lat2, lon2) {
  const R = 3958.8, toRad = d => d * Math.PI / 180;
  const dLat = toRad(lat2 - lat1), dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat/2)**2 + Math.cos(toRad(lat1))*Math.cos(toRad(lat2))*Math.sin(dLon/2)**2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
}

// ─── API fetchers ─────────────────────────────────────────────────────────────
async function fetchWeather(lake) {
  const url = new URL("https://api.open-meteo.com/v1/forecast");
  url.search = new URLSearchParams({
    latitude: lake.lat, longitude: lake.lon,
    current: "temperature_2m,wind_speed_10m,wind_gusts_10m",
    hourly: "temperature_2m,wind_speed_10m,wind_gusts_10m,precipitation_probability",
    forecast_days: "2", temperature_unit: "fahrenheit",
    wind_speed_unit: "mph", timezone: "auto"
  }).toString();
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Open-Meteo failed for ${lake.name}`);
  return res.json();
}

async function fetchUSGSWaterTemps() {
  const url = "https://waterservices.usgs.gov/nwis/iv/?format=json&stateCd=UT&parameterCd=00010&siteStatus=active";
  try {
    const res = await fetch(url);
    if (!res.ok) return [];
    const json = await res.json();
    return (json?.value?.timeSeries || []).map(s => {
      const info = s.sourceInfo || {}, loc = info.geoLocation?.geogLocation || {};
      const values = s.values?.[0]?.value || [], latest = values[values.length - 1];
      if (!latest || loc.latitude == null || loc.longitude == null) return null;
      return {
        lat: Number(loc.latitude), lon: Number(loc.longitude),
        valueF: cToF(Number(latest.value)), dateTime: latest.dateTime,
        siteName: info.siteName, siteCode: info.siteCode?.[0]?.value
      };
    }).filter(Boolean);
  } catch { return []; }
}

function nearestUSGS(lake, stations) {
  const candidates = stations
    .map(s => ({ ...s, distance: milesBetween(lake.lat, lake.lon, s.lat, s.lon) }))
    .sort((a, b) => a.distance - b.distance);
  return candidates.find(c => c.distance < 18) || null;
}

// ─── Weather processing ───────────────────────────────────────────────────────
function selectHours(weather, bandKey, timeframe) {
  const targetDate = timeframe === "tomorrow" ? todayISO(1) : todayISO(0);
  const band = timeBands[bandKey];
  const hours = weather?.hourly?.time || [];
  const temps = weather?.hourly?.temperature_2m || [];
  const winds = weather?.hourly?.wind_speed_10m || [];
  const gusts = weather?.hourly?.wind_gusts_10m || [];
  const precip = weather?.hourly?.precipitation_probability || [];

  let selected = hours.map((time, i) => ({
    time, hour: Number(time.slice(11, 13)),
    temp: temps[i], wind: winds[i], gust: gusts[i], precip: precip[i]
  })).filter(h => h.time.startsWith(targetDate) && h.hour >= band.start && h.hour < band.end);

  if (!selected.length && weather?.current) {
    selected = [{ time: "current", hour: new Date().getHours(),
      temp: weather.current.temperature_2m,
      wind: weather.current.wind_speed_10m,
      gust: weather.current.wind_gusts_10m, precip: null }];
  }
  return summarizeHours(selected, bandKey);
}

function summarizeHours(selected, bandKey) {
  const nums = arr => arr.filter(n => typeof n === "number" && !Number.isNaN(n));
  const avg  = arr => { const c = nums(arr); return c.reduce((a,b)=>a+b,0) / Math.max(1,c.length); };
  return {
    band: bandKey, label: timeBands[bandKey].label,
    avgTemp: avg(selected.map(h => h.temp)),
    avgWind: avg(selected.map(h => h.wind)),
    maxWind: Math.max(0, ...nums(selected.map(h => h.wind))),
    maxGust: Math.max(0, ...nums(selected.map(h => h.gust))),
    precip: avg(selected.map(h => h.precip || 0)),
    hours: selected
  };
}

function fallbackWindow(key) {
  const wind = key === "morning" ? 5 : key === "afternoon" ? 11 : 7;
  const temp = key === "morning" ? 72 : key === "afternoon" ? 84 : 78;
  return { band: key, label: timeBands[key].label, avgTemp: temp, avgWind: wind,
    maxWind: wind+2, maxGust: wind+5, precip: 0, hours: [] };
}

// ─── Scoring ──────────────────────────────────────────────────────────────────
function scoreWind(avgWind, activity) {
  const ideal   = activity === "swimming" ? 7 : activity === "fishing" ? 10 : 4;
  const penalty = activity === "skiing" ? 9 : activity === "wakeboarding" ? 8 : activity === "wakesurfing" ? 7 : 5;
  return clamp(100 - Math.max(0, avgWind - ideal) * penalty - Math.max(0, ideal - avgWind) * .7);
}
function scoreWaterCondition(avgWind) {
  if (avgWind <= 4)  return 100;
  if (avgWind <= 7)  return 88;
  if (avgWind <= 11) return 66;
  if (avgWind <= 16) return 42;
  return 20;
}
function waterTempScore(tempF, activity) {
  if (activity === "swimming") return clamp((tempF - 58) * 4.2);
  if (["wakesurfing","wakeboarding","skiing"].includes(activity)) return clamp((tempF - 55) * 3.2);
  return clamp(100 - Math.abs(tempF - 62) * 3);
}
function airTempScore(tempF)   { return clamp(100 - Math.abs(tempF - 82) * 2.2); }
function crowdScore(crowd)     { return clamp(100 - crowd); }
function waterQualityScore(lake) { return lake.quality.toLowerCase().includes("algae") ? 66 : 92; }
function timeOfDayScore(band)  { return band === "morning" ? 96 : band === "evening" ? 84 : 76; }

function scoreBand(lakeData, bandWindow) {
  const { lake, waterTempF } = lakeData;
  const activity = appState.activity;
  const w = weights[activity];
  const components = {
    wind: scoreWind(bandWindow.avgWind, activity),
    waterCondition: scoreWaterCondition(bandWindow.avgWind),
    waterTemp: waterTempScore(waterTempF, activity),
    airTemp: airTempScore(bandWindow.avgTemp),
    waterQuality: waterQualityScore(lake),
    crowd: crowdScore(lake.crowd),
    level: lake.levelScore,
    timeOfDay: timeOfDayScore(bandWindow.band)
  };
  let total = 0;
  Object.entries(w).forEach(([key, weight]) => { total += components[key] * weight; });
  return { total: Math.round(clamp(total)), components };
}

function waterConditionLabel(wind) {
  if (wind <= 4)  return "Glass";
  if (wind <= 7)  return "Ripple";
  if (wind <= 11) return "Light chop";
  if (wind <= 16) return "Choppy";
  return "Rough";
}

function sourceConfidence(avgWind, timeframe) {
  if (timeframe === "tomorrow") return avgWind >= 12 ? "Low" : "Medium";
  if (avgWind <= 5)  return "Good";
  if (avgWind >= 12) return "Low";
  return "Medium";
}

function bestBandForLake(d) {
  const scored = Object.keys(timeBands).map(key => ({ key, window: d.windows[key], score: scoreBand(d, d.windows[key]) }));
  return scored.sort((a,b) => b.score.total - a.score.total)[0];
}

function selectedResult(d) {
  if (appState.band === "all") return bestBandForLake(d);
  const window = d.windows[appState.band];
  return { key: appState.band, window, score: scoreBand(d, window) };
}

function primaryReason(d, result) {
  const activity = appState.activity, wind = result.window.avgWind;
  const condition = waterConditionLabel(wind).toLowerCase();
  if (["wakesurfing","wakeboarding","skiing"].includes(activity)) {
    if (wind <= 5) return `${timeBands[result.key].label}: glassy ${round(wind,1)} mph wind`;
    return `${timeBands[result.key].label}: ${condition}, ${round(wind,1)} mph wind`;
  }
  if (activity === "swimming") return `${round(d.waterTempF)}° water • ${round(result.window.avgTemp)}° air`;
  return `${timeBands[result.key].label}: ${round(wind,1)} mph wind • ${round(d.waterTempF)}° water`;
}

function filteredLakeData() {
  const data = appState.area === "all" ? appState.data : appState.data.filter(d => d.lake.area === appState.area);
  return data.length ? data : appState.data;
}

// ─── Parking tile ─────────────────────────────────────────────────────────────
function parkingTile(lake) {
  const p = lake.parking;
  if (p && p.cameraAvailable) {
    return `<div class="metric metric--parking"><span>Trailer parking</span><strong>—</strong></div>`;
  }
  const note = p && p.cameraUrl ? "Camera identified · AI analysis coming soon" : "Community reports · AI camera coming soon";
  return `<div class="metric metric--parking metric--coming-soon">
    <span>Trailer parking</span>
    <strong class="coming-soon-badge">Coming soon</strong>
    <em class="coming-soon-note">${note}</em>
  </div>`;
}

// ─── Community report panel ───────────────────────────────────────────────────
function communityReportHTML(lakeName) {
  const parking = loadReport(lakeName, "parking");
  const ramp    = loadReport(lakeName, "ramp");
  const water   = loadReport(lakeName, "water");
  const algae   = loadReport(lakeName, "algae");

  function badge(report) {
    if (!report) return `<span class="report-badge report-badge--none">No report</span>`;
    return `<span class="report-badge report-badge--live">${report.value} <em>${freshness(report.ageMin)}</em></span>`;
  }

  return `<div class="community-panel">
    <p class="community-title">📍 Community reports <span class="community-sub">· no login needed</span></p>

    <div class="report-row">
      <div class="report-label">Parking</div>
      <div class="report-status">${badge(parking)}</div>
      <div class="report-btns">
        ${["Empty","Available","Filling","Nearly full","Full"].map(v =>
          `<button class="report-btn" data-lake="${lakeName}" data-type="parking" data-value="${v}">${v}</button>`
        ).join("")}
      </div>
    </div>

    <div class="report-row">
      <div class="report-label">Ramp wait</div>
      <div class="report-status">${badge(ramp)}</div>
      <div class="report-btns">
        ${["None","Short","Moderate","Long"].map(v =>
          `<button class="report-btn" data-lake="${lakeName}" data-type="ramp" data-value="${v}">${v}</button>`
        ).join("")}
      </div>
    </div>

    <div class="report-row">
      <div class="report-label">Surface</div>
      <div class="report-status">${badge(water)}</div>
      <div class="report-btns">
        ${["Glass","Light chop","Choppy","Rough"].map(v =>
          `<button class="report-btn" data-lake="${lakeName}" data-type="water" data-value="${v}">${v}</button>`
        ).join("")}
      </div>
    </div>

    <div class="report-row">
      <div class="report-label">Algae</div>
      <div class="report-status">${badge(algae)}</div>
      <div class="report-btns">
        ${["None","Visible","Heavy"].map(v =>
          `<button class="report-btn" data-lake="${lakeName}" data-type="algae" data-value="${v}">${v}</button>`
        ).join("")}
      </div>
    </div>
  </div>`;
}

// ─── Notifications panel ──────────────────────────────────────────────────────
function notifPanelHTML(lakeName) {
  const prefs = getNotifPrefs();
  const enabled = !!prefs[lakeName];
  const supported = "Notification" in window;
  const permission = supported ? Notification.permission : "unsupported";

  if (!supported) return `<div class="notif-panel notif-panel--unsupported">Push notifications not supported in this browser.</div>`;

  return `<div class="notif-panel">
    <div class="notif-row">
      <div class="notif-info">
        <span class="notif-title">🟢 Glass alert</span>
        <span class="notif-sub">Notify me when this lake is glass (≤4 mph)</span>
      </div>
      <button class="notif-toggle ${enabled ? "notif-toggle--on" : ""}"
        data-lake="${lakeName}"
        data-permission="${permission}">
        ${enabled ? "On" : "Off"}
      </button>
    </div>
    ${permission === "denied" ? `<p class="notif-warning">Notifications blocked in browser settings. Enable them to use glass alerts.</p>` : ""}
  </div>`;
}

// ─── Render ───────────────────────────────────────────────────────────────────
function render() {
  const ranked = filteredLakeData()
    .map(d => ({ ...d, result: selectedResult(d) }))
    .sort((a,b) => b.result.score.total - a.result.score.total);

  const winner = ranked[0];
  const dayLabel  = appState.timeframe === "tomorrow" ? "Tomorrow" : "Right now";
  const bandLabel = appState.band === "all" ? "best window" : timeBands[appState.band].label;
  const v = winner ? verdict(winner.result.score.total) : null;

  $("#summary").innerHTML = `
    <div class="summary-card">
      <p class="label">${dayLabel} · ${bandLabel} · ${activityLabels[appState.activity]}</p>
      <h2>${winner ? winner.lake.name : "No lakes"}</h2>
      ${v ? `<span class="verdict-chip ${v.cls}">${v.label}</span>` : ""}
      <p>${winner ? primaryReason(winner, winner.result) : "Pick another area."}</p>
    </div>`;

  const rankings = $("#rankings");
  rankings.innerHTML = "";
  ranked.forEach((d, i) => rankings.appendChild(renderLakeCard(d, i + 1)));

  // Check glass alerts after render (data is now loaded)
  checkGlassAlerts(ranked);
}

function renderLakeCard(d, rank) {
  const node = template.content.cloneNode(true);
  const result = d.result, bestKey = result.key;
  const score = result.score.total, w = result.window, lake = d.lake;
  const v = verdict(score);

  node.querySelector(".lake-photo").style.backgroundImage = `url('${lake.image}')`;
  node.querySelector(".card-rank").textContent = rank === 1 ? "🥇 Top pick" : rank === 2 ? "🥈 Runner up" : rank === 3 ? "🥉 Third" : `#${rank}`;
  node.querySelector(".score").textContent = score;
  node.querySelector(".score-orb").classList.add(v.cls);
  node.querySelector(".area-label").textContent = lake.areaLabel;
  node.querySelector(".lake-name").textContent = lake.name;
  node.querySelector(".map-link").href = lake.map;

  // Verdict chip under lake name
  const verdictEl = node.querySelector(".verdict-inline");
  if (verdictEl) { verdictEl.textContent = v.label; verdictEl.className = `verdict-inline ${v.cls}`; }

  // One-liner: collapsed by default, show on expand
  node.querySelector(".one-liner").textContent = primaryReason(d, result);

  // Window strip
  node.querySelector(".window-strip").innerHTML = Object.keys(timeBands).map(key => {
    const bw = d.windows[key], s = scoreBand(d, bw).total;
    return `<div class="window-card ${key === bestKey ? "best" : ""}">
      <span>${timeBands[key].label}</span>
      <strong>${s}</strong>
      <em>${waterConditionLabel(bw.avgWind)} · ${round(bw.avgWind,1)} mph</em>
    </div>`;
  }).join("");

  // Metrics (hidden by default, shown when expanded)
  const metrics = [
    ["Wind",     `${round(w.avgWind,1)} mph`],
    ["Water",    `${round(d.waterTempF,0)}°`],
    ["Surface",  waterConditionLabel(w.avgWind)],
    ["Ramp",     lake.ramp],
    ["Gusts",    `${round(w.maxGust,0)} mph`],
    ["Level",    lake.level],
    ["Quality",  lake.quality],
    ["Forecast", sourceConfidence(w.avgWind, appState.timeframe)]
  ];
  node.querySelector(".metrics").innerHTML =
    metrics.map(([l, val]) => `<div class="metric"><span>${l}</span><strong>${val}</strong></div>`).join("") +
    parkingTile(lake);

  // Details toggle (data vs ranking)
  const detailsToggle = node.querySelector(".details-toggle");
  const detailsPanel  = node.querySelector(".details-panel");
  if (detailsToggle && detailsPanel) {
    detailsToggle.addEventListener("click", () => {
      const open = detailsPanel.classList.toggle("details-panel--open");
      detailsToggle.textContent = open ? "Hide details ↑" : "Details ↓";
    });
  }

  // Camera strip
  node.querySelector(".camera-strip").innerHTML = lake.cameras.map(cam =>
    `<a class="camera-link ${cam.type === "secondary" ? "secondary" : ""}" href="${cam.url}" target="_blank" rel="noopener">📷 ${cam.label}</a>`
  ).join("");

  // Community reports
  const reportEl = node.querySelector(".community-report-wrap");
  if (reportEl) reportEl.innerHTML = communityReportHTML(lake.name);

  // Notifications panel
  const notifEl = node.querySelector(".notif-wrap");
  if (notifEl) notifEl.innerHTML = notifPanelHTML(lake.name);

  // Sources
  const waterSource = d.usgs
    ? `USGS ${d.usgs.siteCode} · ${round(d.usgs.distance,1)} mi · ${new Date(d.usgs.dateTime).toLocaleDateString()}`
    : "Estimate seed · mark stale after 7 days";
  const weightSummary = Object.entries(weights[appState.activity])
    .map(([key, wt]) => `${labelize(key)} ${Math.round(wt*100)}%`).join(" · ");

  node.querySelector(".sources").innerHTML = `<ul>
    <li><strong>Wind:</strong> Open-Meteo forecast. Wind over reservoirs can miss because canyons, storms, and thermal shifts move fast.</li>
    <li><strong>Water:</strong> ${waterSource}</li>
    <li><strong>Cameras:</strong> official/third-party public links; not owned by ${BRAND}.</li>
    <li><strong>Score:</strong> ${weightSummary}</li>
    <li><strong>Local status:</strong> <a href="${lake.conditionUrl}" target="_blank" rel="noopener">official conditions</a></li>
  </ul>`;

  return node;
}

function labelize(key) {
  return key.replace(/([A-Z])/g," $1").replace(/^./, c => c.toUpperCase());
}

// ─── Event delegation for report buttons + notif toggle ──────────────────────
document.addEventListener("click", async e => {
  // Community report button
  const btn = e.target.closest(".report-btn");
  if (btn) {
    const { lake, type, value } = btn.dataset;
    saveReport(lake, type, value);
    // Re-render just this card's community panel
    document.querySelectorAll(".community-report-wrap").forEach(wrap => {
      const cardLake = wrap.closest(".lake-card")?.dataset?.lakeName;
      if (cardLake === lake) wrap.innerHTML = communityReportHTML(lake);
    });
    btn.classList.add("report-btn--sent");
    setTimeout(() => btn.classList.remove("report-btn--sent"), 1200);
    return;
  }

  // Notification toggle
  const notifBtn = e.target.closest(".notif-toggle");
  if (notifBtn) {
    const lakeName = notifBtn.dataset.lake;
    const prefs = getNotifPrefs();
    const currentlyOn = !!prefs[lakeName];

    if (currentlyOn) {
      // Turn off
      delete prefs[lakeName];
      saveNotifPrefs(prefs);
      notifBtn.textContent = "Off";
      notifBtn.classList.remove("notif-toggle--on");
    } else {
      // Request permission then turn on
      const perm = await requestNotifPermission();
      if (perm === "granted") {
        prefs[lakeName] = true;
        saveNotifPrefs(prefs);
        notifBtn.textContent = "On";
        notifBtn.classList.add("notif-toggle--on");
        // Send a test welcome notif
        new Notification(`✅ Glass alerts on for ${lakeName}`, {
          body: "We'll notify you when conditions hit glass (≤4 mph wind).",
          tag: `lakechoice-setup-${lakeName}`
        });
      } else {
        // Update panel to show blocked warning
        const wrap = notifBtn.closest(".notif-wrap");
        if (wrap) wrap.innerHTML = notifPanelHTML(lakeName);
      }
    }
    return;
  }
});

// ─── Load + refresh ───────────────────────────────────────────────────────────
async function loadData() {
  $("#lastUpdated").textContent = "Fetching wind + water…";
  const weatherResults = await Promise.allSettled(lakes.map(fetchWeather));
  const usgsStations   = await fetchUSGSWaterTemps();

  appState.data = lakes.map((lake, i) => {
    const weather = weatherResults[i].status === "fulfilled" ? weatherResults[i].value : null;
    const usgs    = nearestUSGS(lake, usgsStations);
    const windows = Object.fromEntries(Object.keys(timeBands).map(key =>
      [key, weather ? selectHours(weather, key, appState.timeframe) : fallbackWindow(key)]
    ));
    const waterTempF = usgs?.valueF || lake.baseWaterF;
    return { lake, weather, windows, usgs, waterTempF };
  });

  const stamp = new Date().toLocaleString([], { month:"short", day:"numeric", hour:"numeric", minute:"2-digit" });
  $("#lastUpdated").textContent = `Updated ${stamp} · wind by Open-Meteo`;
  render();
}

function refreshWindowsForTimeframe() {
  appState.data = appState.data.map(d => ({
    ...d,
    windows: Object.fromEntries(Object.keys(timeBands).map(key =>
      [key, d.weather ? selectHours(d.weather, key, appState.timeframe) : d.windows[key]]
    ))
  }));
}

// ─── UI bindings ──────────────────────────────────────────────────────────────
function bindUI() {
  $("#areaSelect").addEventListener("change",    e => { appState.area = e.target.value; render(); });
  $("#activitySelect").addEventListener("change", e => { appState.activity = e.target.value; render(); });

  document.querySelectorAll(".toggle").forEach(btn => btn.addEventListener("click", () => {
    document.querySelectorAll(".toggle").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    appState.timeframe = btn.dataset.timeframe;
    refreshWindowsForTimeframe();
    render();
  }));

  document.querySelectorAll(".chip").forEach(btn => btn.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    appState.band = btn.dataset.band;
    render();
  }));
}

bindUI();
loadData().catch(err => {
  console.error(err);
  $("#lastUpdated").textContent = "Live API failed · demo mode";
  appState.data = lakes.map(lake => ({
    lake, weather: null,
    windows: Object.fromEntries(Object.keys(timeBands).map(key => [key, fallbackWindow(key)])),
    usgs: null, waterTempF: lake.baseWaterF
  }));
  render();
});
