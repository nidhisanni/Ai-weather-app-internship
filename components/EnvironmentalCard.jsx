// Add this new component before the Home function
export const EnvironmentalCard = ({ weather, themeColors }) => {
  // Mock UV index - you'd get this from a UV API
  const uvIndex = Math.floor(Math.random() * 11); // 0-10 scale
  const uvLevel =
    uvIndex <= 2
      ? "Low"
      : uvIndex <= 5
      ? "Moderate"
      : uvIndex <= 7
      ? "High"
      : "Very High";
  const uvColor =
    uvIndex <= 2
      ? "#22c55e"
      : uvIndex <= 5
      ? "#eab308"
      : uvIndex <= 7
      ? "#f97316"
      : "#dc2626";

  return (
    <div className="bg-white/70 backdrop-blur-lg border border-white/40 p-6 rounded-3xl shadow-2xl w-full max-w-md mb-8 transition-all duration-300 hover:bg-white/80">
      <h3
        className="text-xl font-bold mb-4 text-center"
        style={{ color: themeColors.text }}
      >
        🌍 Environmental Data
      </h3>

      <div className="space-y-4">
        {/* UV Index */}
        <div className="flex items-center justify-between p-3 bg-white/40 rounded-xl">
          <div className="flex items-center gap-2">
            <span className="text-lg">☀️</span>
            <div>
              <p className="text-sm font-medium">UV Index</p>
              <p className="text-xs opacity-70">{uvLevel}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="font-bold text-lg" style={{ color: uvColor }}>
              {uvIndex}
            </p>
          </div>
        </div>

        {/* Sunrise/Sunset */}
        {weather.sys && (
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-white/40 rounded-xl text-center">
              <span className="text-lg block mb-1">🌅</span>
              <p className="text-xs opacity-70 mb-1">Sunrise</p>
              <p
                className="font-bold text-sm"
                style={{ color: themeColors.text }}
              >
                {new Date(weather.sys.sunrise * 1000).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>
            <div className="p-3 bg-white/40 rounded-xl text-center">
              <span className="text-lg block mb-1">🌇</span>
              <p className="text-xs opacity-70 mb-1">Sunset</p>
              <p
                className="font-bold text-sm"
                style={{ color: themeColors.text }}
              >
                {new Date(weather.sys.sunset * 1000).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
