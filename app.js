const BRAND = "LakeChoice";

const timeBands = {
  morning: { label: "6–12", start: 6, end: 12, vibe: "Morning glass" },
  afternoon: { label: "12–5", start: 12, end: 17, vibe: "Midday run" },
  evening: { label: "5–8", start: 17, end: 20, vibe: "Evening set" }
};

const lakes = [
  {
    name: "Deer Creek",
    area: "wasatch",
    areaLabel: "Salt Lake / Wasatch",
    lat: 40.405,
    lon: -111.525,
    level: "79% full",
    levelScore: 86,
    baseWaterF: 68,
    crowd: 62,
    ramp: "Open",
    quality: "Clear",
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1400&q=70",
    map: "https://www.google.com/maps/search/?api=1&query=Deer+Creek+Reservoir+Utah",
    conditionUrl: "https://stateparks.utah.gov/parks/deer-creek/current-conditions/",
    cameras: [
      { label: "State Park", url: "https://stateparks.utah.gov/parks/deer-creek/current-conditions/", type: "secondary" },
      { label: "UDOT cams", url: "https://prod-ut.ibi511.com/cctv", type: "secondary" }
    ],
    note: "Fast drive from the Wasatch Front. Great if the canyon wind behaves."
  },
  {
    name: "Jordanelle",
    area: "wasatch",
    areaLabel: "Salt Lake / Wasatch",
    lat: 40.620,
    lon: -111.425,
    level: "77% full",
    levelScore: 84,
    baseWaterF: 68,
    crowd: 56,
    ramp: "Open",
    quality: "Clear",
    image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1400&q=70",
    map: "https://www.google.com/maps/search/?api=1&query=Jordanelle+Reservoir+Utah",
    conditionUrl: "https://stateparks.utah.gov/parks/jordanelle/current-conditions/",
    cameras: [
      { label: "Park webcams", url: "https://stateparks.utah.gov/parks/jordanelle/current-conditions/", type: "primary" },
      { label: "UtahCams", url: "https://utahcams.com/jordanelle-state-park-webcams/", type: "secondary" },
      { label: "UDOT cams", url: "https://prod-ut.ibi511.com/cctv", type: "secondary" }
    ],
    note: "Good all-around option with official park webcam references."
  },
  {
    name: "Utah Lake",
    area: "wasatch",
    areaLabel: "Salt Lake / Wasatch",
    lat: 40.235,
    lon: -111.735,
    level: "Normal",
    levelScore: 88,
    baseWaterF: 74,
    crowd: 48,
    ramp: "Open",
    quality: "Watch algae",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=70",
    map: "https://www.google.com/maps/search/?api=1&query=Utah+Lake+State+Park",
    conditionUrl: "https://stateparks.utah.gov/parks/utah-lake/current-conditions/",
    cameras: [
      { label: "North marina", url: "https://www.myearthcam.com/lakemonster/ulspmarinanorth", type: "primary" },
      { label: "South marina", url: "https://www.myearthcam.com/lakemonster/ulspmarinasouth", type: "primary" },
      { label: "Parking", url: "https://myearthcam.com/lakemonster/ulspparking", type: "primary" },
      { label: "State Park", url: "https://stateparks.utah.gov/parks/utah-lake/current-conditions/", type: "secondary" }
    ],
    note: "Warm and close. Wind and algae matter more here than scenery."
  },
  {
    name: "Pineview",
    area: "north",
    areaLabel: "North Utah",
    lat: 41.255,
    lon: -111.825,
    level: "Normal",
    levelScore: 88,
    baseWaterF: 71,
    crowd: 70,
    ramp: "Busy",
    quality: "Clear",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=70",
    map: "https://www.google.com/maps/search/?api=1&query=Pineview+Reservoir+Utah",
    conditionUrl: "https://www.visitogden.com/blog/how-to-pineview/",
    cameras: [
      { label: "Yacht cam", url: "https://ogdenpineviewyachtclub.com/live-web-cam/", type: "primary" },
      { label: "Wind cams", url: "https://www.windfinder.com/webcams/pineview_reservoir", type: "secondary" },
      { label: "UDOT cams", url: "https://prod-ut.ibi511.com/cctv", type: "secondary" }
    ],
    note: "Awesome when calm. Crowds can knock it down fast."
  },
  {
    name: "Bear Lake",
    area: "bear",
    areaLabel: "Bear Lake",
    lat: 41.950,
    lon: -111.330,
    level: "Normal",
    levelScore: 90,
    baseWaterF: 66,
    crowd: 58,
    ramp: "Open",
    quality: "Clear",
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1400&q=70",
    map: "https://www.google.com/maps/search/?api=1&query=Bear+Lake+State+Park+Utah",
    conditionUrl: "https://stateparks.utah.gov/parks/bear-lake/",
    cameras: [
      { label: "Lake cams", url: "https://bearlakervpark.com/bear-lake-web-cams-2/", type: "primary" },
      { label: "Conditions", url: "https://bearlakewatch.org/current-conditions/", type: "secondary" },
      { label: "UDOT cams", url: "https://prod-ut.ibi511.com/cctv", type: "secondary" }
    ],
    note: "Beautiful water. Colder and more wind-sensitive than local reservoirs."
  },
  {
    name: "Sand Hollow",
    area: "stgeorge",
    areaLabel: "St. George",
    lat: 37.120,
    lon: -113.380,
    level: "80% full",
    levelScore: 88,
    baseWaterF: 76,
    crowd: 64,
    ramp: "Open",
    quality: "Algae watch",
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1400&q=70",
    map: "https://www.google.com/maps/search/?api=1&query=Sand+Hollow+State+Park",
    conditionUrl: "https://stateparks.utah.gov/parks/sand-hollow/",
    cameras: [
      { label: "State Park", url: "https://stateparks.utah.gov/parks/sand-hollow/", type: "secondary" },
      { label: "UDOT cams", url: "https://prod-ut.ibi511.com/cctv", type: "secondary" }
    ],
    note: "Warm water. Great winter/spring option, but not a casual SLC drive."
  },
  {
    name: "Quail Creek",
    area: "stgeorge",
    areaLabel: "St. George",
    lat: 37.190,
    lon: -113.400,
    level: "Normal",
    levelScore: 88,
    baseWaterF: 75,
    crowd: 52,
    ramp: "Open",
    quality: "Clear",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=70",
    map: "https://www.google.com/maps/search/?api=1&query=Quail+Creek+State+Park",
    conditionUrl: "https://stateparks.utah.gov/parks/quail-creek/",
    cameras: [
      { label: "State Park", url: "https://stateparks.utah.gov/parks/quail-creek/", type: "secondary" },
      { label: "UDOT cams", url: "https://prod-ut.ibi511.com/cctv", type: "secondary" }
    ],
    note: "Warm and manageable. Smaller-water feel."
  },
  {
    name: "Flaming Gorge",
    area: "gorge",
    areaLabel: "Flaming Gorge",
    lat: 40.910,
    lon: -109.420,
    level: "Normal",
    levelScore: 90,
    baseWaterF: 64,
    crowd: 45,
    ramp: "Open",
    quality: "Clear",
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1400&q=70",
    map: "https://www.google.com/maps/search/?api=1&query=Flaming+Gorge+Reservoir",
    conditionUrl: "https://flaminggorgecountry.com/Flaming-Gorge-Reservoir",
    cameras: [
      { label: "Gorge cams", url: "https://flaminggorgewebcams.com/", type: "primary" },
      { label: "UDOT cams", url: "https://prod-ut.ibi511.com/cctv", type: "secondary" }
    ],
    note: "Fishing powerhouse. Big, cold, remote water."
  }
];

const weights = {
  wakesurfing: { wind: .35, waterCondition: .25, waterTemp: .15, crowd: .15, level: .10 },
  wakeboarding: { wind: .40, waterCondition: .30, crowd: .15, waterTemp: .05, level: .10 },
  skiing: { wind: .50, waterCondition: .25, crowd: .15, level: .10 },
  swimming: { waterTemp: .35, airTemp: .25, waterQuality: .25, wind: .10, crowd: .05 },
  fishing: { waterTemp: .25, timeOfDay: .25, wind: .20, level: .20, crowd: .10 }
};

const activityLabels = {
  wakesurfing: "surf",
  wakeboarding: "wakeboard",
  skiing: "ski",
  swimming: "swim",
  fishing: "fish"
};

let appState = {
  area: "wasatch",
  activity: "wakesurfing",
  timeframe: "now",
  band: "all",
  data: []
};

const $ = (selector) => document.querySelector(selector);
const template = $("#lakeCardTemplate");

function clamp(n, min = 0, max = 100) { return Math.max(min, Math.min(max, n)); }
function cToF(c) { return c * 9 / 5 + 32; }
function round(n, digits = 0) { return Number(n || 0).toFixed(digits); }

function todayISO(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}

function milesBetween(lat1, lon1, lat2, lon2) {
  const R = 3958.8;
  const toRad = d => d * Math.PI / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

async function fetchWeather(lake) {
  const url = new URL("https://api.open-meteo.com/v1/forecast");
  url.search = new URLSearchParams({
    latitude: lake.lat,
    longitude: lake.lon,
    current: "temperature_2m,wind_speed_10m,wind_gusts_10m",
    hourly: "temperature_2m,wind_speed_10m,wind_gusts_10m,precipitation_probability",
    forecast_days: "2",
    temperature_unit: "fahrenheit",
    wind_speed_unit: "mph",
    timezone: "auto"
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
      const info = s.sourceInfo || {};
      const loc = info.geoLocation?.geogLocation || {};
      const values = s.values?.[0]?.value || [];
      const latest = values[values.length - 1];
      if (!latest || loc.latitude == null || loc.longitude == null) return null;
      return {
        lat: Number(loc.latitude),
        lon: Number(loc.longitude),
        valueF: cToF(Number(latest.value)),
        dateTime: latest.dateTime,
        siteName: info.siteName,
        siteCode: info.siteCode?.[0]?.value
      };
    }).filter(Boolean);
  } catch {
    return [];
  }
}

function nearestUSGS(lake, stations) {
  const candidates = stations.map(station => ({ ...station, distance: milesBetween(lake.lat, lake.lon, station.lat, station.lon) }))
    .sort((a, b) => a.distance - b.distance);
  return candidates.find(c => c.distance < 18) || null;
}

function selectHours(weather, bandKey, timeframe) {
  const targetDate = timeframe === "tomorrow" ? todayISO(1) : todayISO(0);
  const band = timeBands[bandKey];
  const hours = weather?.hourly?.time || [];
  const temps = weather?.hourly?.temperature_2m || [];
  const winds = weather?.hourly?.wind_speed_10m || [];
  const gusts = weather?.hourly?.wind_gusts_10m || [];
  const precip = weather?.hourly?.precipitation_probability || [];

  let selected = hours.map((time, i) => ({
    time,
    hour: Number(time.slice(11, 13)),
    temp: temps[i],
    wind: winds[i],
    gust: gusts[i],
    precip: precip[i]
  })).filter(h => h.time.startsWith(targetDate) && h.hour >= band.start && h.hour < band.end);

  if (!selected.length && weather?.current) {
    selected = [{
      time: "current",
      hour: new Date().getHours(),
      temp: weather.current.temperature_2m,
      wind: weather.current.wind_speed_10m,
      gust: weather.current.wind_gusts_10m,
      precip: null
    }];
  }

  return summarizeHours(selected, bandKey);
}

function summarizeHours(selected, bandKey) {
  const nums = arr => arr.filter(n => typeof n === "number" && !Number.isNaN(n));
  const avg = arr => {
    const clean = nums(arr);
    return clean.reduce((a, b) => a + b, 0) / Math.max(1, clean.length);
  };
  return {
    band: bandKey,
    label: timeBands[bandKey].label,
    avgTemp: avg(selected.map(h => h.temp)),
    avgWind: avg(selected.map(h => h.wind)),
    maxWind: Math.max(0, ...nums(selected.map(h => h.wind))),
    maxGust: Math.max(0, ...nums(selected.map(h => h.gust))),
    precip: avg(selected.map(h => h.precip || 0)),
    hours: selected
  };
}

function scoreWind(avgWind, activity) {
  const ideal = activity === "swimming" ? 7 : activity === "fishing" ? 10 : 4;
  const penalty = activity === "skiing" ? 9 : activity === "wakeboarding" ? 8 : activity === "wakesurfing" ? 7 : 5;
  return clamp(100 - Math.max(0, avgWind - ideal) * penalty - Math.max(0, ideal - avgWind) * .7);
}

function scoreWaterCondition(avgWind) {
  if (avgWind <= 4) return 100;
  if (avgWind <= 7) return 88;
  if (avgWind <= 11) return 66;
  if (avgWind <= 16) return 42;
  return 20;
}

function waterTempScore(tempF, activity) {
  if (activity === "swimming") return clamp((tempF - 58) * 4.2);
  if (["wakesurfing", "wakeboarding", "skiing"].includes(activity)) return clamp((tempF - 55) * 3.2);
  return clamp(100 - Math.abs(tempF - 62) * 3);
}

function airTempScore(tempF) { return clamp(100 - Math.abs(tempF - 82) * 2.2); }
function crowdScore(crowd) { return clamp(100 - crowd); }
function waterQualityScore(lake) { return lake.quality.toLowerCase().includes("algae") ? 66 : 92; }
function timeOfDayScore(band) { return band === "morning" ? 96 : band === "evening" ? 84 : 76; }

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
  if (wind <= 4) return "Glass";
  if (wind <= 7) return "Ripple";
  if (wind <= 11) return "Light chop";
  if (wind <= 16) return "Choppy";
  return "Rough";
}

function sourceConfidence(avgWind, timeframe) {
  if (timeframe === "tomorrow") return avgWind >= 12 ? "Low" : "Medium";
  if (avgWind <= 5) return "Good";
  if (avgWind >= 12) return "Low";
  return "Medium";
}

function bestBandForLake(d) {
  const scored = Object.keys(timeBands).map(key => ({ key, window: d.windows[key], score: scoreBand(d, d.windows[key]) }));
  return scored.sort((a, b) => b.score.total - a.score.total)[0];
}

function selectedResult(d) {
  if (appState.band === "all") return bestBandForLake(d);
  const window = d.windows[appState.band];
  return { key: appState.band, window, score: scoreBand(d, window) };
}

function primaryReason(d, result) {
  const activity = appState.activity;
  const wind = result.window.avgWind;
  const condition = waterConditionLabel(wind).toLowerCase();
  if (["wakesurfing", "wakeboarding", "skiing"].includes(activity)) {
    if (wind <= 5) return `${timeBands[result.key].label}: glassy ${round(wind, 1)} mph wind`;
    return `${timeBands[result.key].label}: ${condition}, ${round(wind, 1)} mph wind`;
  }
  if (activity === "swimming") return `${round(d.waterTempF)}° water • ${round(result.window.avgTemp)}° air`;
  return `${timeBands[result.key].label}: ${round(wind, 1)} mph wind • ${round(d.waterTempF)}° water`;
}

function filteredLakeData() {
  const data = appState.area === "all" ? appState.data : appState.data.filter(d => d.lake.area === appState.area);
  return data.length ? data : appState.data;
}

async function loadData() {
  $("#lastUpdated").textContent = "Fetching wind + water…";
  const weatherResults = await Promise.allSettled(lakes.map(fetchWeather));
  const usgsStations = await fetchUSGSWaterTemps();

  appState.data = lakes.map((lake, i) => {
    const weather = weatherResults[i].status === "fulfilled" ? weatherResults[i].value : null;
    const usgs = nearestUSGS(lake, usgsStations);
    const windows = Object.fromEntries(Object.keys(timeBands).map(key => [key, weather ? selectHours(weather, key, appState.timeframe) : fallbackWindow(key)]));
    const waterTempF = usgs?.valueF || lake.baseWaterF;
    return { lake, weather, windows, usgs, waterTempF };
  });

  const stamp = new Date().toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
  $("#lastUpdated").textContent = `Updated ${stamp} · wind by Open-Meteo`;
  render();
}

function fallbackWindow(key) {
  const wind = key === "morning" ? 5 : key === "afternoon" ? 11 : 7;
  const temp = key === "morning" ? 72 : key === "afternoon" ? 84 : 78;
  return { band: key, label: timeBands[key].label, avgTemp: temp, avgWind: wind, maxWind: wind + 2, maxGust: wind + 5, precip: 0, hours: [] };
}

function refreshWindowsForTimeframe() {
  appState.data = appState.data.map(d => ({
    ...d,
    windows: Object.fromEntries(Object.keys(timeBands).map(key => [key, d.weather ? selectHours(d.weather, key, appState.timeframe) : d.windows[key]]))
  }));
}

function render() {
  const ranked = filteredLakeData().map(d => ({ ...d, result: selectedResult(d) }))
    .sort((a, b) => b.result.score.total - a.result.score.total);

  const winner = ranked[0];
  const dayLabel = appState.timeframe === "tomorrow" ? "Tomorrow" : "Right now";
  const bandLabel = appState.band === "all" ? "best window" : timeBands[appState.band].label;

  $("#summary").innerHTML = `
    <div class="summary-card">
      <p class="label">${dayLabel} · ${bandLabel} · ${activityLabels[appState.activity]}</p>
      <h2>${winner ? winner.lake.name : "No lakes"}</h2>
      <p>${winner ? primaryReason(winner, winner.result) : "Pick another area."}</p>
    </div>`;

  const rankings = $("#rankings");
  rankings.innerHTML = "";
  ranked.forEach((d, index) => rankings.appendChild(renderLakeCard(d, index + 1)));
}

function renderLakeCard(d, rank) {
  const node = template.content.cloneNode(true);
  const result = d.result;
  const bestKey = result.key;
  const score = result.score.total;
  const w = result.window;
  const lake = d.lake;

  node.querySelector(".lake-photo").style.backgroundImage = `url('${lake.image}')`;
  node.querySelector(".card-rank").textContent = rank === 1 ? "🥇 Top pick" : rank === 2 ? "🥈 Runner up" : rank === 3 ? "🥉 Third" : `#${rank}`;
  node.querySelector(".score").textContent = score;
  node.querySelector(".area-label").textContent = lake.areaLabel;
  node.querySelector(".lake-name").textContent = lake.name;
  node.querySelector(".one-liner").textContent = primaryReason(d, result);
  node.querySelector(".map-link").href = lake.map;

  node.querySelector(".window-strip").innerHTML = Object.keys(timeBands).map(key => {
    const window = d.windows[key];
    const s = scoreBand(d, window).total;
    return `<div class="window-card ${key === bestKey ? "best" : ""}">
      <span>${timeBands[key].label}</span>
      <strong>${s}</strong>
      <em>${waterConditionLabel(window.avgWind)} · ${round(window.avgWind, 1)} mph</em>
    </div>`;
  }).join("");

  const metrics = [
    ["Wind", `${round(w.avgWind, 1)} mph`],
    ["Water", `${round(d.waterTempF, 0)}°`],
    ["Surface", waterConditionLabel(w.avgWind)],
    ["Ramp", lake.ramp],
    ["Gusts", `${round(w.maxGust, 0)} mph`],
    ["Level", lake.level],
    ["Quality", lake.quality],
    ["Forecast", sourceConfidence(w.avgWind, appState.timeframe)]
  ];
  node.querySelector(".metrics").innerHTML = metrics.map(([label, value]) => `<div class="metric"><span>${label}</span><strong>${value}</strong></div>`).join("");

  node.querySelector(".camera-strip").innerHTML = lake.cameras.map(cam => `<a class="camera-link ${cam.type === "secondary" ? "secondary" : ""}" href="${cam.url}" target="_blank" rel="noopener">📷 ${cam.label}</a>`).join("");

  const waterSource = d.usgs
    ? `USGS ${d.usgs.siteCode} · ${round(d.usgs.distance, 1)} mi · ${new Date(d.usgs.dateTime).toLocaleDateString()}`
    : `Estimate seed · mark stale after 7 days`;

  const weightSummary = Object.entries(weights[appState.activity]).map(([key, weight]) => `${labelize(key)} ${Math.round(weight * 100)}%`).join(" · ");

  node.querySelector(".sources").innerHTML = `
    <ul>
      <li><strong>Wind:</strong> Open-Meteo forecast. Wind over reservoirs can miss because canyons, storms, and thermal shifts move fast.</li>
      <li><strong>Water:</strong> ${waterSource}</li>
      <li><strong>Cameras:</strong> official/third-party public links when found; not owned by ${BRAND}.</li>
      <li><strong>Score:</strong> ${weightSummary}</li>
      <li><strong>Local status:</strong> <a href="${lake.conditionUrl}" target="_blank" rel="noopener">official/current conditions</a></li>
    </ul>`;

  return node;
}

function labelize(key) {
  return key.replace(/([A-Z])/g, " $1").replace(/^./, c => c.toUpperCase());
}

function bindUI() {
  $("#areaSelect").addEventListener("change", e => { appState.area = e.target.value; render(); });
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
    lake,
    weather: null,
    windows: Object.fromEntries(Object.keys(timeBands).map(key => [key, fallbackWindow(key)])),
    usgs: null,
    waterTempF: lake.baseWaterF
  }));
  render();
});
