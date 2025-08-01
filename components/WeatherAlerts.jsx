// Add this component before the Home function
export const WeatherAlerts = ({ weather, themeColors }) => {
  // Mock alerts - you'd get real alerts from weather API
  const mockAlerts = [];

  // Generate alerts based on conditions
  if (weather.main.humidity > 80) {
    mockAlerts.push({
      type: "High Humidity",
      message: "Very humid conditions expected",
      severity: "moderate",
      icon: "💧",
    });
  }

  if (weather.wind?.speed > 10) {
    mockAlerts.push({
      type: "Strong Winds",
      message: `Wind speeds up to ${Math.round(weather.wind.speed * 3.6)} km/h`,
      severity: "high",
      icon: "🌪️",
    });
  }

  if (mockAlerts.length === 0) return null;

  return (
    <div className="w-full max-w-md mb-8">
      <div className="bg-red-50/80 backdrop-blur-lg border border-red-200/40 rounded-2xl p-4 shadow-lg">
        <h3 className="font-bold text-red-800 mb-3 flex items-center gap-2">
          ⚠️ Weather Alerts
        </h3>
        <div className="space-y-2">
          {mockAlerts.map((alert, index) => (
            <div
              key={index}
              className="flex items-start gap-3 p-2 bg-white/40 rounded-lg"
            >
              <span className="text-lg">{alert.icon}</span>
              <div>
                <p className="font-semibold text-sm text-red-700">
                  {alert.type}
                </p>
                <p className="text-xs text-red-600">{alert.message}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
