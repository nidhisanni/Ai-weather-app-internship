"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import WeatherChatbot from "@/components/WeatherChatbot";
import { EnvironmentalCard } from "@/components/EnvironmentalCard";
import { WeatherAlerts } from "@/components/WeatherAlerts";

// Utility: Advanced background patterns based on weather
function getWeatherBackground(condition) {
  if (!condition) return "from-violet-500 via-purple-500 to-indigo-600";

  switch (condition.toLowerCase()) {
    case "clear":
      return "from-amber-400 via-orange-400 to-yellow-500";
    case "clouds":
      return "from-slate-500 via-gray-500 to-zinc-600";
    case "haze":
      return "from-yellow-400 via-amber-400 to-orange-500";
    case "rain":
    case "drizzle":
      return "from-blue-500 via-cyan-500 to-teal-600";
    case "thunderstorm":
      return "from-gray-700 via-slate-600 to-zinc-700";
    case "snow":
      return "from-blue-200 via-cyan-200 to-slate-300";
    case "mist":
    case "fog":
      return "from-gray-400 via-slate-300 to-zinc-400";
    default:
      return "from-violet-500 via-purple-500 to-indigo-600";
  }
}

// Enhanced theme colors with gradients
function getThemeColors(condition) {
  const themes = {
    clear: {
      text: "#d97706",
      textLight: "#f59e0b",
      accent: "#fbbf24",
      card: "rgba(254, 243, 199, 0.95)",
      gradient: "from-amber-500 to-orange-500",
    },
    clouds: {
      text: "#374151",
      textLight: "#6b7280",
      accent: "#9ca3af",
      card: "rgba(249, 250, 251, 0.95)",
      gradient: "from-gray-500 to-slate-500",
    },
    rain: {
      text: "#1e40af",
      textLight: "#3b82f6",
      accent: "#60a5fa",
      card: "rgba(239, 246, 255, 0.95)",
      gradient: "from-blue-500 to-cyan-500",
    },
    drizzle: {
      text: "#1e40af",
      textLight: "#3b82f6",
      accent: "#60a5fa",
      card: "rgba(239, 246, 255, 0.95)",
      gradient: "from-blue-500 to-cyan-500",
    },
    thunderstorm: {
      text: "#1f2937",
      textLight: "#4b5563",
      accent: "#6b7280",
      card: "rgba(243, 244, 246, 0.95)",
      gradient: "from-gray-600 to-slate-600",
    },
    snow: {
      text: "#1e3a8a",
      textLight: "#3b82f6",
      accent: "#60a5fa",
      card: "rgba(248, 250, 252, 0.95)",
      gradient: "from-blue-400 to-cyan-400",
    },
    haze: {
      text: "#d97706",
      textLight: "#f59e0b",
      accent: "#fbbf24",
      card: "rgba(254, 243, 199, 0.95)",
      gradient: "from-yellow-500 to-amber-500",
    },
    mist: {
      text: "#374151",
      textLight: "#6b7280",
      accent: "#9ca3af",
      card: "rgba(249, 250, 251, 0.95)",
      gradient: "from-gray-400 to-slate-400",
    },
    fog: {
      text: "#374151",
      textLight: "#6b7280",
      accent: "#9ca3af",
      card: "rgba(249, 250, 251, 0.95)",
      gradient: "from-gray-400 to-slate-400",
    },
  };

  return themes[condition?.toLowerCase()] || themes.clouds;
}

// Animated loading component
const LoadingSpinner = ({ colors }) => (
  <div className="flex flex-col justify-center items-center min-h-[60vh]">
    <div className="relative">
      <div
        className="w-24 h-24 border-4 rounded-full animate-spin"
        style={{
          borderColor: colors.accent + "30",
          borderTopColor: colors.accent,
        }}
      />
      <div
        className="absolute top-2 left-2 w-20 h-20 border-4 rounded-full animate-ping"
        style={{
          borderColor: colors.accent + "20",
        }}
      />
    </div>
    <p
      className="mt-6 text-xl font-semibold animate-pulse"
      style={{ color: colors.text }}
    >
      🌟 Fetching atmospheric data...
    </p>
  </div>
);

// Creative weather metrics component
const WeatherMetric = ({ icon, label, value, themeColors, delay = 0 }) => (
  <div
    className="group relative overflow-hidden rounded-2xl p-5 transition-all duration-500 hover:scale-105 hover:rotate-1"
    style={{
      background: themeColors.card,
      backdropFilter: "blur(25px)",
      animationDelay: `${delay}ms`,
    }}
  >
    <div
      className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-25 transition-opacity duration-300"
      style={{
        backgroundImage: `linear-gradient(135deg, ${themeColors.accent}, transparent)`,
      }}
    />

    <div className="relative z-10">
      <div className="text-4xl mb-3 transform group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <p className="text-xs opacity-70 mb-2 font-bold uppercase tracking-wide">
        {label}
      </p>
      <p className="font-black text-2xl" style={{ color: themeColors.text }}>
        {value}
      </p>
    </div>

    {/* Decorative elements */}
    <div
      className="absolute -top-3 -right-3 w-10 h-10 rounded-full opacity-20"
      style={{ backgroundColor: themeColors.accent }}
    />
    <div
      className="absolute -bottom-2 -left-2 w-6 h-6 rounded-full opacity-30"
      style={{ backgroundColor: themeColors.accent }}
    />
  </div>
);

// Weather Radar Component
const WeatherRadar = ({ weather, themeColors }) => {
  const [activeLayer, setActiveLayer] = useState("precipitation");

  if (!weather) return null;

  const layers = [
    { id: "precipitation", name: "Precipitation", icon: "🌧️" },
    { id: "clouds", name: "Cloud Cover", icon: "☁️" },
    { id: "temperature", name: "Temperature", icon: "🌡️" },
    { id: "wind", name: "Wind Patterns", icon: "💨" },
  ];

  return (
    <div className="w-full max-w-6xl mb-16 animate-slide-up">
      <h3 className="text-4xl font-bold mb-8 text-center text-white drop-shadow-lg">
        🛰️ Weather Radar
      </h3>

      <div
        className="relative p-6 rounded-3xl shadow-2xl"
        style={{
          background: `linear-gradient(135deg, ${themeColors.card}, rgba(255,255,255,0.9))`,
          backdropFilter: "blur(30px)",
          border: "1px solid rgba(255,255,255,0.3)",
        }}
      >
        {/* Layer Selection */}
        <div className="flex flex-wrap gap-3 mb-6 justify-center">
          {layers.map((layer) => (
            <button
              key={layer.id}
              onClick={() => setActiveLayer(layer.id)}
              className={`px-4 py-2 rounded-xl font-semibold transition-all duration-300 ${
                activeLayer === layer.id
                  ? "scale-105 shadow-lg text-white"
                  : "hover:scale-105"
              }`}
              style={{
                background:
                  activeLayer === layer.id
                    ? `linear-gradient(135deg, ${themeColors.accent}, ${themeColors.textLight})`
                    : "rgba(255,255,255,0.5)",
                color: activeLayer === layer.id ? "white" : themeColors.text,
              }}
            >
              {layer.icon} {layer.name}
            </button>
          ))}
        </div>

        {/* Radar Display */}
        <div className="aspect-video bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl relative overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white">
              <div className="text-6xl mb-4">🗺️</div>
              <p className="text-xl font-bold mb-2">
                {layers.find((l) => l.id === activeLayer)?.name}
              </p>
              <p className="text-sm opacity-70">📍 {weather.name}</p>
              <p className="text-xs opacity-50 mt-4">
                Interactive radar coming soon...
              </p>
            </div>
          </div>

          {/* Animated radar sweep */}
          <div className="absolute top-4 right-4 w-16 h-16 border-2 border-green-400 rounded-full animate-ping opacity-30" />
          <div className="absolute bottom-4 left-4 w-12 h-12 border-2 border-blue-400 rounded-full animate-pulse opacity-40" />
        </div>
      </div>
    </div>
  );
};

// Air Quality Index Component
const AirQualityIndex = ({ weather, themeColors }) => {
  // Mock AQI data - you'd get this from an air quality API
  const aqi = Math.floor(Math.random() * 150) + 1;
  const getAQILevel = (value) => {
    if (value <= 50) return { level: "Good", color: "#22c55e", icon: "😊" };
    if (value <= 100)
      return { level: "Moderate", color: "#eab308", icon: "😐" };
    if (value <= 150)
      return {
        level: "Unhealthy for Sensitive Groups",
        color: "#f97316",
        icon: "😷",
      };
    return { level: "Unhealthy", color: "#dc2626", icon: "😨" };
  };

  const aqiInfo = getAQILevel(aqi);

  const pollutants = [
    {
      name: "PM2.5",
      value: Math.floor(Math.random() * 50) + 10,
      unit: "μg/m³",
    },
    {
      name: "PM10",
      value: Math.floor(Math.random() * 100) + 20,
      unit: "μg/m³",
    },
    { name: "O₃", value: Math.floor(Math.random() * 80) + 30, unit: "ppb" },
    { name: "NO₂", value: Math.floor(Math.random() * 60) + 15, unit: "ppb" },
  ];

  return (
    <div className="w-full max-w-4xl mb-16 animate-slide-up">
      <h3 className="text-4xl font-bold mb-8 text-center text-white drop-shadow-lg">
        🌬️ Air Quality Index
      </h3>

      <div
        className="relative p-8 rounded-3xl shadow-2xl"
        style={{
          background: `linear-gradient(135deg, ${themeColors.card}, rgba(255,255,255,0.9))`,
          backdropFilter: "blur(30px)",
          border: "1px solid rgba(255,255,255,0.3)",
        }}
      >
        {/* Main AQI Display */}
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">{aqiInfo.icon}</div>
          <div
            className="text-6xl font-black mb-2"
            style={{ color: aqiInfo.color }}
          >
            {aqi}
          </div>
          <p className="text-xl font-bold" style={{ color: themeColors.text }}>
            {aqiInfo.level}
          </p>
          <div className="w-full h-3 bg-gray-200 rounded-full mt-4 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-1000"
              style={{
                width: `${Math.min((aqi / 150) * 100, 100)}%`,
                backgroundColor: aqiInfo.color,
              }}
            />
          </div>
        </div>

        {/* Pollutants Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {pollutants.map((pollutant, index) => (
            <div
              key={pollutant.name}
              className="text-center p-4 rounded-xl bg-white/40 backdrop-blur-sm"
            >
              <p
                className="font-bold text-lg"
                style={{ color: themeColors.text }}
              >
                {pollutant.name}
              </p>
              <p
                className="text-2xl font-black"
                style={{ color: themeColors.textLight }}
              >
                {pollutant.value}
              </p>
              <p className="text-xs opacity-70">{pollutant.unit}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Weather Analytics Component
const WeatherAnalytics = ({ weather, forecast, themeColors }) => {
  if (!weather || !forecast.length) return null;

  const analytics = {
    tempTrend: forecast.slice(0, 8).map((item) => Math.round(item.main.temp)),
    humidityAvg: Math.round(
      forecast.slice(0, 8).reduce((acc, item) => acc + item.main.humidity, 0) /
        8
    ),
    windMax: Math.max(
      ...forecast
        .slice(0, 8)
        .map((item) => Math.round(item.wind?.speed * 3.6) || 0)
    ),
    rainChance: Math.max(
      ...forecast.slice(0, 8).map((item) => Math.round(item.pop * 100))
    ),
  };

  return (
    <div className="w-full max-w-5xl mb-16 animate-slide-up">
      <h3 className="text-4xl font-bold mb-8 text-center text-white drop-shadow-lg">
        📈 Weather Analytics
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Temperature Trend */}
        <div
          className="p-6 rounded-3xl shadow-xl"
          style={{
            background: `linear-gradient(135deg, ${themeColors.card}, rgba(255,255,255,0.9))`,
            backdropFilter: "blur(30px)",
            border: "1px solid rgba(255,255,255,0.3)",
          }}
        >
          <h4
            className="text-xl font-bold mb-4 flex items-center gap-2"
            style={{ color: themeColors.text }}
          >
            🌡️ Temperature Trend
          </h4>
          <div className="flex items-end gap-2 h-32">
            {analytics.tempTrend.map((temp, index) => (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div
                  className="w-full rounded-t-lg transition-all duration-1000"
                  style={{
                    height: `${
                      (temp / Math.max(...analytics.tempTrend)) * 100
                    }%`,
                    backgroundColor: themeColors.accent,
                    minHeight: "20px",
                  }}
                />
                <span className="text-xs mt-1 font-semibold">{temp}°</span>
              </div>
            ))}
          </div>
        </div>

        {/* Weather Insights */}
        <div
          className="p-6 rounded-3xl shadow-xl"
          style={{
            background: `linear-gradient(135deg, ${themeColors.card}, rgba(255,255,255,0.9))`,
            backdropFilter: "blur(30px)",
            border: "1px solid rgba(255,255,255,0.3)",
          }}
        >
          <h4
            className="text-xl font-bold mb-4 flex items-center gap-2"
            style={{ color: themeColors.text }}
          >
            💡 Weather Insights
          </h4>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Avg Humidity</span>
              <span
                className="font-bold text-lg"
                style={{ color: themeColors.textLight }}
              >
                {analytics.humidityAvg}%
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Max Wind Speed</span>
              <span
                className="font-bold text-lg"
                style={{ color: themeColors.textLight }}
              >
                {analytics.windMax} km/h
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Rain Probability</span>
              <span
                className="font-bold text-lg"
                style={{ color: themeColors.textLight }}
              >
                {analytics.rainChance}%
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function Home() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(true);
  const [recentCities, setRecentCities] = useState([]);

  const bgGradient = weather
    ? getWeatherBackground(weather.weather[0].main)
    : "from-violet-500 via-purple-500 to-indigo-600";

  const themeColors = weather
    ? getThemeColors(weather.weather[0].main)
    : getThemeColors(null);

  // Fetch weather by coordinates
  const getWeatherByCoords = async (lat, lon) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/weather?lat=${lat}&lon=${lon}`);
      const data = await res.json();
      setWeather(data.current);
      setForecast(data.forecast.list);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch weather by city name
  const getWeatherByCity = async () => {
    if (!city) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/weather?city=${city}`);
      const data = await res.json();
      setWeather(data.current);
      setForecast(data.forecast.list);

      // Save to recent cities
      const newRecent = [city, ...recentCities.filter((c) => c !== city)].slice(
        0,
        5
      );
      setRecentCities(newRecent);
      setCity("");
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // On mount: get geolocation
  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          getWeatherByCoords(latitude, longitude);
        },
        (err) => {
          console.error("Geolocation error:", err);
          setLoading(false);
        }
      );
    } else {
      setLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Enhanced Animated background */}
      <div
        className={`fixed inset-0 bg-gradient-to-br ${bgGradient} transition-all duration-1000`}
      >
        {/* Dynamic floating elements */}
        <div className="absolute top-20 left-10 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-white/5 rounded-full blur-3xl animate-pulse delay-500" />
        <div className="absolute top-40 right-20 w-60 h-60 bg-white/8 rounded-full blur-3xl animate-pulse delay-700" />
      </div>

      {/* Main content */}
      <div className="relative z-10 min-h-screen p-6 pb-24 flex flex-col items-center">
        {/* Enhanced Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-8xl font-black mb-6 tracking-tight">
            <span className="bg-gradient-to-r from-white via-white/95 to-white/85 bg-clip-text text-transparent drop-shadow-2xl">
              Weather App
            </span>
          </h1>

          {/* Enhanced decorative line */}
          <div className="mt-8 mx-auto w-40 h-1 bg-gradient-to-r from-transparent via-white/60 to-transparent rounded-full" />
          <div className="mt-2 mx-auto w-20 h-0.5 bg-gradient-to-r from-transparent via-white/40 to-transparent rounded-full" />
        </div>

        {/* Loading State */}
        {loading && <LoadingSpinner colors={themeColors} />}

        {/* Desktop Row Layout: Main Weather Card + Environmental Data */}
        {!loading && weather && weather.main && (
          <div className="w-full max-w-7xl mb-16 animate-slide-up">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Main Weather Card */}
              <div
                className="relative p-8 rounded-[2rem] shadow-2xl transition-all duration-500 hover:scale-[1.02] hover:shadow-3xl"
                style={{
                  background: `linear-gradient(135deg, ${themeColors.card}, rgba(255,255,255,0.95))`,
                  backdropFilter: "blur(35px)",
                  border: "1px solid rgba(255,255,255,0.4)",
                }}
              >
                {/* Enhanced background pattern */}
                <div className="absolute inset-0 rounded-[2rem] opacity-30">
                  <div className="absolute top-4 right-4 w-24 h-24 rounded-full bg-gradient-to-br from-white/25 to-transparent" />
                  <div className="absolute bottom-4 left-4 w-36 h-36 rounded-full bg-gradient-to-tr from-white/15 to-transparent" />
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-gradient-to-r from-white/10 to-transparent" />
                </div>

                <div className="relative z-10 text-center">
                  <h2
                    className="text-4xl font-bold mb-6 tracking-wide"
                    style={{ color: themeColors.text }}
                  >
                    📍 {weather.name}
                  </h2>

                  <div className="relative mb-6">
                    <Image
                      width={140}
                      height={140}
                      src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
                      alt="weather icon"
                      className="mx-auto drop-shadow-2xl"
                    />
                    {/* Enhanced icon backdrop glow */}
                    <div className="absolute inset-0 bg-gradient-radial from-yellow-300/40 via-transparent to-transparent rounded-full blur-3xl" />
                  </div>

                  <p
                    className="capitalize text-2xl mb-6 font-bold"
                    style={{ color: themeColors.textLight }}
                  >
                    {weather.weather[0].description}
                  </p>

                  <div className="flex items-center justify-center gap-3 mb-6">
                    <span
                      className="text-9xl font-black tracking-tight"
                      style={{ color: themeColors.text }}
                    >
                      {Math.round(weather.main.temp)}
                    </span>
                    <span className="text-5xl font-light text-white/60">
                      °C
                    </span>
                  </div>

                  <p
                    className="text-xl opacity-80 mb-8"
                    style={{ color: themeColors.textLight }}
                  >
                    Feels like {Math.round(weather.main.feels_like)}°C
                  </p>

                  {/* Weather Metrics Grid */}
                  <div className="grid grid-cols-2 gap-4">
                    <WeatherMetric
                      icon="💧"
                      label="Humidity"
                      value={`${weather.main.humidity}%`}
                      themeColors={themeColors}
                      delay={0}
                    />
                    <WeatherMetric
                      icon="🌪️"
                      label="Wind Speed"
                      value={`${
                        Math.round(weather.wind?.speed * 3.6) || 0
                      } km/h`}
                      themeColors={themeColors}
                      delay={100}
                    />
                    <WeatherMetric
                      icon="🔽"
                      label="Pressure"
                      value={`${weather.main.pressure} hPa`}
                      themeColors={themeColors}
                      delay={200}
                    />
                    <WeatherMetric
                      icon="👁️"
                      label="Visibility"
                      value={`${
                        weather.visibility
                          ? Math.round(weather.visibility / 1000)
                          : "N/A"
                      } km`}
                      themeColors={themeColors}
                      delay={300}
                    />
                  </div>
                </div>
              </div>

              {/* Environmental Data Card */}
              <div className="space-y-6">
                <EnvironmentalCard
                  weather={weather}
                  themeColors={themeColors}
                />
                <WeatherAlerts weather={weather} themeColors={themeColors} />
              </div>
            </div>
          </div>
        )}

        {/* Recent Cities */}
        {recentCities.length > 0 && (
          <div className="w-full max-w-md mb-8 animate-fade-in">
            <p className="text-white/80 text-base mb-4 text-center font-semibold">
              🕒 Recent searches:
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              {recentCities.map((recentCity, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setCity(recentCity);
                    setTimeout(getWeatherByCity, 100);
                  }}
                  className="px-5 py-3 text-sm rounded-full bg-white/25 backdrop-blur-md border border-white/40 hover:bg-white/35 transition-all duration-300 text-white font-semibold hover:scale-105 shadow-lg"
                >
                  {recentCity}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Enhanced Search Box */}
        <div className="w-full max-w-lg mb-16 animate-slide-up">
          <div
            className="relative p-3 rounded-2xl shadow-2xl"
            style={{
              background: `linear-gradient(135deg, ${themeColors.card}, rgba(255,255,255,0.95))`,
              backdropFilter: "blur(35px)",
              border: "1px solid rgba(255,255,255,0.4)",
            }}
          >
            <div className="flex items-center gap-4">
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && getWeatherByCity()}
                placeholder="Explore any city worldwide..."
                className="flex-1 px-6 py-4 rounded-xl bg-transparent outline-none font-semibold placeholder-gray-400 text-lg"
                style={{ color: themeColors.text }}
              />
              <button
                onClick={getWeatherByCity}
                className="px-10 py-4 rounded-xl font-bold transition-all duration-300 hover:scale-105 hover:shadow-xl text-white text-lg"
                style={{
                  background: `linear-gradient(135deg, ${themeColors.accent}, ${themeColors.textLight})`,
                }}
              >
                {loading ? (
                  <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  "🚀"
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Air Quality Index */}
        {!loading && weather && (
          <AirQualityIndex weather={weather} themeColors={themeColors} />
        )}

        {/* Weather Analytics */}
        {!loading && forecast.length > 0 && (
          <WeatherAnalytics
            weather={weather}
            forecast={forecast}
            themeColors={themeColors}
          />
        )}

        {/* Enhanced Footer */}
        <p className="text-white/60 text-base font-semibold mb-20 animate-fade-in">
          🌟 Powered by Advanced Weather Intelligence & AI
        </p>

        {/* Fixed Weather Chatbot */}
        <WeatherChatbot weatherData={weather} />
      </div>

      {/* Enhanced Custom Styles */}
      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out forwards;
        }

        .animate-slide-up {
          animation: slide-up 1s ease-out forwards;
        }

        .bg-gradient-radial {
          background: radial-gradient(circle, var(--tw-gradient-stops));
        }

        .text-shadow-xl {
          text-shadow: 0 15px 30px rgba(0, 0, 0, 0.4);
        }

        /* Enhanced scrollbar */
        .overflow-x-auto::-webkit-scrollbar {
          height: 8px;
        }

        .overflow-x-auto::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.15);
          border-radius: 4px;
        }

        .overflow-x-auto::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.4);
          border-radius: 4px;
        }

        .overflow-x-auto::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.6);
        }
      `}</style>
    </div>
  );
}
