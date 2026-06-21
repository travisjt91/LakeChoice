const lakes = [
  { name: "Deer Creek", lat: 40.405, lon: -111.525, level: "Normal", baseWaterF: 70, crowd: 62, ramp: "Short", note: "Usually strong early-morning water-sports candidate." },
  { name: "Jordanelle", lat: 40.620, lon: -111.425, level: "Normal", baseWaterF: 68, crowd: 54, ramp: "Short", note: "Great option when wind stays down near Heber/Park City." },
  { name: "Pineview", lat: 41.255, lon: -111.825, level: "Normal", baseWaterF: 71, crowd: 70, ramp: "Moderate", note: "Popular and can get busy; great when calm." },
  { name: "Utah Lake", lat: 40.235, lon: -111.735, level: "Normal", baseWaterF: 74, crowd: 48, ramp: "Short", note: "Often warmer, but wind and algae risk matter more." },
  { name: "Bear Lake", lat: 41.950, lon: -111.330, level: "Normal", baseWaterF: 66, crowd: 58, ramp: "Moderate", note: "Big water and beautiful swimming, but colder and wind-sensitive." },
  { name: "Sand Hollow", lat: 37.120, lon: -113.380, level: "Normal", baseWaterF: 76, crowd: 64, ramp: "Moderate", note: "Warm southern Utah option; heat and crowds matter." },
  { name: "Quail Creek", lat: 37.190, lon: -113.400, level: "Normal", baseWaterF: 75, crowd: 52, ramp: "Short", note: "Warm water and smaller-lake conditions." },
  { name: "Flaming Gorge", lat: 40.910, lon: -109.420, level: "Normal", baseWaterF: 64, crowd: 45, ramp: "Short", note: "Excellent fishing reputation; colder for swimming/water sports." }
];

const weights = {
  wakesurfing: { wind: .35, waterCondition: .25, waterTemp: .15, crowd: .15, level: .10 },
  wakeboarding: { wind: .40, waterCondition: .30, crowd: .15, waterTemp: .05, level: .10 },
  skiing: { wind: .50, waterCondition: .25, crowd: .15, level: .10 },
  swimming: { waterTemp: .35, airTemp: .25, waterQuality: .25, wind: .10, crowd: .05 },
  fishing: { waterTemp: .25, timeOfDay: .25, wind: .20, level: .20, crowd: .10 }
};

const activityLabels = {
  wakesurfing: "wakesurfing",
  wakeboarding: "wakeboarding",
  skiing: "water skiing",
  swimming: "swimming",
  fishing: "fishing"
};

let appState = { activity: "wakesurfing", timeframe: "now", data: [] };

const $ = (selector) => document.querySelector(selector);
const template = $("#lakeCardTemplate");

function clamp(n, min = 0, max = 100) { return Math.max(min, Math.min(max, n)); }
function cToF(c) { return c * 9 / 5 + 32; }
function mph(kmh) { return kmh * 0.621371; }
function round(n, digits = 0) { return Number(n).toFixed(digits); }

function todayISO(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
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

async function fetchUSGSWaterTempNear(lake) {
  // USGS water temperature is parameter code 00010. This searches Utah stations and picks the nearest recent reading.
  // If no nearby station exists, the app falls back to an estimate and labels it clearly.
  const url = "https://waterservices.usgs.gov/nwis/iv/?format=json&stateCd=UT&parameterCd=00010&siteStatus=active";
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const json = await res.json();
    const series = json?.value?.timeSeries || [];
    const candidates = series.map(s => {
      const info = s.sourceInfo || {};
      const loc = info.geoLocation?.geogLocation || {};
      const values = s.values?.[0]?.value || [];
      const latest = values[values.length - 1];
      if (!latest || loc.latitude == null || loc.longitude == null) return null;
      const distance = distanceMiles(lake.lat, lake.lon, loc.latitude, loc.longitude);
      return {
        valueF: cToF(Number(latest.value)),
        dateTime: latest.dateTime,
        siteName: info.siteName,
        siteCode: info.siteCode?.[0]?.value,
        distance
      };
    }).filter(Boolean).sort((a,b) => a.distance - b.distance);
    return candidates.find(c => c.distance < 18) || null;
  } catch {
    return null;
  }
}

function distanceMiles(lat1, lon1, lat2, lon2) {
  const R = 3958.8;
  const toRad = d => d * Math.PI / 180;
  const dLat = toRad(lat2-lat1);
  const dLon = toRad(lon2-lon1);
  const a = Math.sin(dLat/2)**2 + Math.cos(toRad(lat1))*Math.cos(toRad(lat2))*Math.sin(dLon/2)**2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
}

function selectWeatherWindow(weather, timeframe) {
  const now = new Date();
  const targetDate = timeframe === "tomorrow" ? todayISO(1) : todayISO(0);
  const hours = weather.hourly?.time || [];
  const temps = weather.hourly?.temperature_2m || [];
  const winds = weather.hourly?.wind_speed_10m || [];
  const gusts = weather.hourly?.wind_gusts_10m || [];
  const precip = weather.hourly?.precipitation_probability || [];

  let selected = hours.map((time, i) => ({ time, temp: temps[i], wind: winds[i], gust: gusts[i], precip: precip[i] }))
    .filter(h => h.time.startsWith(targetDate));

  if (timeframe === "now") {
    selected = selected.filter(h => new Date(h.time) >= new Date(now.getTime() - 60*60*1000)).slice(0, 4);
  } else {
    // Tomorrow ranking favors morning lake trips, but still looks through early afternoon.
    selected = selected.filter(h => {
      const hour = Number(h.time.slice(11, 13));
      return hour >= 6 && hour <= 14;
    });
  }

  if (!selected.length && weather.current) {
    selected = [{
      time: "current",
      temp: weather.current.temperature_2m,
      wind: weather.current.wind_speed_10m,
      gust: weather.current.wind_gusts_10m,
      precip: null
    }];
  }

  const avg = arr => arr.filter(n => typeof n === "number").reduce((a,b)=>a+b,0) / Math.max(1, arr.filter(n => typeof n === "number").length);
  return {
    avgTemp: avg(selected.map(h => h.temp)),
    avgWind: avg(selected.map(h => h.wind)),
    maxWind: Math.max(...selected.map(h => h.wind || 0)),
    maxGust: Math.max(...selected.map(h => h.gust || 0)),
    precip: avg(selected.map(h => h.precip || 0)),
    window: selected
  };
}

function scoreWind(avgWind, activity) {
  const ideal = activity === "swimming" ? 7 : activity === "fishing" ? 10 : 4;
  const penalty = activity === "skiing" ? 9 : activity === "wakeboarding" ? 8 : activity === "wakesurfing" ? 7 : 5;
  return clamp(100 - Math.max(0, avgWind - ideal) * penalty - Math.max(0, ideal - avgWind) * .8);
}

function scoreWaterCondition(avgWind) {
  if (avgWind <= 4) return 100;
  if (avgWind <= 7) return 86;
  if (avgWind <= 11) return 66;
  if (avgWind <= 16) return 42;
  return 20;
}

function waterTempScore(tempF, activity) {
  if (activity === "swimming") return clamp((tempF - 58) * 4.2);
  if (["wakesurfing", "wakeboarding", "skiing"].includes(activity)) return clamp((tempF - 55) * 3.2);
  // Fishing: moderate temperatures score better than extreme heat/cold.
  return clamp(100 - Math.abs(tempF - 62) * 3);
}

function airTempScore(tempF) { return clamp(100 - Math.abs(tempF - 82) * 2.2); }
function crowdScore(crowd) { return clamp(100 - crowd); }
function levelScore(level) { return level === "Normal" ? 92 : 70; }
function waterQualityScore(lake) { return lake.name === "Utah Lake" ? 72 : 92; }
function timeOfDayScore(timeframe) { return timeframe === "tomorrow" ? 92 : 78; }

function calcScore(lakeData) {
  const { lake, weatherWindow, waterTempF } = lakeData;
  const activity = appState.activity;
  const w = weights[activity];
  const components = {
    wind: scoreWind(weatherWindow.avgWind, activity),
    waterCondition: scoreWaterCondition(weatherWindow.avgWind),
    waterTemp: waterTempScore(waterTempF, activity),
    airTemp: airTempScore(weatherWindow.avgTemp),
    waterQuality: waterQualityScore(lake),
    crowd: crowdScore(lake.crowd),
    level: levelScore(lake.level),
    timeOfDay: timeOfDayScore(appState.timeframe)
  };
  let total = 0;
  Object.entries(w).forEach(([key, weight]) => { total += components[key] * weight; });
  return { total: Math.round(clamp(total)), components };
}

function waterConditionLabel(wind) {
  if (wind <= 4) return "Glass / very calm";
  if (wind <= 7) return "Light ripple";
  if (wind <= 11) return "Light chop";
  if (wind <= 16) return "Choppy";
  return "Rough";
}

function sourceConfidence(lakeData) {
  const wind = lakeData.weatherWindow.avgWind;
  let confidence = "Moderate";
  if (wind <= 5) confidence = "Good";
  if (wind >= 12) confidence = "Lower";
  return confidence;
}

function primaryReason(d) {
  const activity = appState.activity;
  const wind = d.weatherWindow.avgWind;
  const temp = d.waterTempF;
  if (["wakesurfing", "wakeboarding", "skiing"].includes(activity)) {
    if (wind <= 5) return `Best glass window: forecast wind averages ${round(wind,1)} mph.`;
    return `Usable, but wind may create ${waterConditionLabel(wind).toLowerCase()}.`;
  }
  if (activity === "swimming") return `Water around ${round(temp)}°F with ${round(d.weatherWindow.avgTemp)}°F air forecast.`;
  return `Fishing score favors water temp, manageable wind, and lighter crowds.`;
}

async function loadData() {
  $("#lastUpdated").textContent = "Fetching lake forecasts...";
  const weatherResults = await Promise.allSettled(lakes.map(fetchWeather));
  const waterResults = await Promise.allSettled(lakes.map(fetchUSGSWaterTempNear));

  appState.data = lakes.map((lake, i) => {
    const weather = weatherResults[i].status === "fulfilled" ? weatherResults[i].value : null;
    const usgs = waterResults[i].status === "fulfilled" ? waterResults[i].value : null;
    const window = weather ? selectWeatherWindow(weather, appState.timeframe) : { avgTemp: 78, avgWind: 8, maxWind: 10, maxGust: 14, precip: 0, window: [] };
    const waterTempF = usgs?.valueF || lake.baseWaterF;
    return { lake, weather, weatherWindow: window, usgs, waterTempF };
  });

  const stamp = new Date().toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
  $("#lastUpdated").textContent = `Updated ${stamp} · forecasts via Open-Meteo`;
  render();
}

function render() {
  const ranked = appState.data.map(d => ({ ...d, score: calcScore(d) }))
    .sort((a,b) => b.score.total - a.score.total);

  const winner = ranked[0];
  $("#summary").innerHTML = `
    <div class="summary-card">
      <h2>${appState.timeframe === "tomorrow" ? "Tomorrow" : "Right now"}: best for ${activityLabels[appState.activity]}</h2>
      <p><strong>${winner.lake.name}</strong> leads with a ${winner.score.total}/100 because ${primaryReason(winner).toLowerCase()} Wind source: Open-Meteo forecast, confidence ${sourceConfidence(winner).toLowerCase()}.</p>
    </div>`;

  const rankings = $("#rankings");
  rankings.innerHTML = "";
  ranked.forEach((d, index) => rankings.appendChild(renderLakeCard(d, index + 1)));
}

function renderLakeCard(d, rank) {
  const node = template.content.cloneNode(true);
  node.querySelector(".rank").textContent = rank === 1 ? "🥇 #1" : rank === 2 ? "🥈 #2" : rank === 3 ? "🥉 #3" : `#${rank}`;
  node.querySelector(".lake-name").textContent = d.lake.name;
  node.querySelector(".reason").textContent = primaryReason(d);
  node.querySelector(".score").textContent = d.score.total;

  const metrics = [
    ["Wind", `${round(d.weatherWindow.avgWind,1)} mph`],
    ["Gusts", `${round(d.weatherWindow.maxGust,0)} mph`],
    ["Water", `${round(d.waterTempF,0)}°F`],
    ["Condition", waterConditionLabel(d.weatherWindow.avgWind)],
    ["Air", `${round(d.weatherWindow.avgTemp,0)}°F`],
    ["Parking", d.lake.crowd > 65 ? "Filling up" : "Likely available"],
    ["Ramp", d.lake.ramp],
    ["Level", d.lake.level]
  ];
  node.querySelector(".metrics").innerHTML = metrics.map(([label, value]) => `<div class="metric"><span>${label}</span><strong>${value}</strong></div>`).join("");

  const components = Object.entries(weights[appState.activity]).map(([key, weight]) => {
    const label = key.replace(/([A-Z])/g, " $1").replace(/^./, c => c.toUpperCase());
    return `<li>${label}: ${Math.round(d.score.components[key])}/100 <span class="badge">${Math.round(weight*100)}% weight</span></li>`;
  }).join("");
  node.querySelector(".why").innerHTML = `<ul>${components}</ul><p>${d.lake.note}</p>`;

  const waterSource = d.usgs
    ? `USGS water temperature station ${d.usgs.siteCode} (${d.usgs.siteName}), ${round(d.usgs.distance,1)} miles from this lake, updated ${new Date(d.usgs.dateTime).toLocaleString()}.`
    : `Estimated water temperature seed for MVP. No nearby USGS 00010 station was found within 18 miles during this request.`;

  node.querySelector(".sources").innerHTML = `
    <ul>
      <li><strong>Wind/weather:</strong> Open-Meteo hourly forecast. Forecast wind can be wrong around reservoirs, canyons, and storm fronts.</li>
      <li><strong>Water temperature:</strong> ${waterSource}</li>
      <li><strong>Parking/ramp:</strong> MVP placeholder until community reports are enabled. Parking should expire after 2 hours in Phase 2.</li>
      <li><strong>Water temp freshness rule:</strong> show up to 7 days old before marking stale.</li>
    </ul>`;
  return node;
}

function bindUI() {
  $("#activitySelect").addEventListener("change", e => { appState.activity = e.target.value; render(); });
  document.querySelectorAll(".toggle").forEach(btn => btn.addEventListener("click", () => {
    document.querySelectorAll(".toggle").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    appState.timeframe = btn.dataset.timeframe;
    // Re-select forecast windows for the newly selected timeframe without refetching.
    appState.data = appState.data.map(d => ({ ...d, weatherWindow: d.weather ? selectWeatherWindow(d.weather, appState.timeframe) : d.weatherWindow }));
    render();
  }));
}

bindUI();
loadData().catch(err => {
  console.error(err);
  $("#lastUpdated").textContent = "Live API failed; showing fallback demo data.";
  appState.data = lakes.map(lake => ({
    lake,
    weather: null,
    weatherWindow: { avgTemp: 78, avgWind: 7, maxWind: 8, maxGust: 12, precip: 0, window: [] },
    usgs: null,
    waterTempF: lake.baseWaterF
  }));
  render();
});
