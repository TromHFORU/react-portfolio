import { useState, useEffect } from "react";
import "./Weather.css";

function getWeatherDetails(code) {
  if (code === 0) return { label: "Clear Sky", icon: "☀️" };
  if (code <= 3) return { label: "Partly Cloudy", icon: "⛅" };
  if (code <= 48) return { label: "Foggy", icon: "🌫️" };
  if (code <= 67) return { label: "Rainy", icon: "🌧️" };
  if (code <= 77) return { label: "Snowy", icon: "❄️" };
  if (code <= 82) return { label: "Rain Showers", icon: "🌦️" };
  if (code === 85 || code === 86) return { label: "Snow Showers", icon: "🌨️" };
  if (code >= 95) return { label: "Thunderstorm", icon: "⛈️" };
  return { label: "Cloudy", icon: "☁️" };
}

export default function Weather() {
  const [city, setCity] = useState("Kathmandu");
  const [weather, setWeather] = useState(null);
  const [unit, setUnit] = useState("C");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const formatTemp = (tempC) => {
    if (unit === "F") {
      return Math.round((tempC * 9) / 5 + 32);
    }
    return Math.round(tempC);
  };

  const fetchWeather = async (cityName) => {
    const query = cityName.trim();
    if (!query) return;
    setLoading(true);
    setError("");

    try {
      // 1. Geocoding API: convert city name to latitude & longitude
      const geoUrl =
        "https://geocoding-api.open-meteo.com/v1/search?name=" +
        encodeURIComponent(query) +
        "&count=1&language=en&format=json";

      const geoRes = await fetch(geoUrl);
      if (!geoRes.ok) throw new Error("Geocoding request failed");
      const geoData = await geoRes.json();

      if (!geoData.results || geoData.results.length === 0) {
        setError(`City "${query}" not found. Try another city.`);
        setWeather(null);
        return;
      }

      const { latitude, longitude, name, country } = geoData.results[0];

      // 2. Forecast API: fetch current weather & 5-day forecast
      const forecastUrl =
        "https://api.open-meteo.com/v1/forecast?latitude=" +
        latitude +
        "&longitude=" +
        longitude +
        "&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m" +
        "&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto";

      const weatherRes = await fetch(forecastUrl);
      if (!weatherRes.ok) throw new Error("Forecast request failed");
      const weatherData = await weatherRes.json();

      setWeather({
        cityName: name,
        country,
        current: weatherData.current,
        daily: weatherData.daily,
      });
    } catch (err) {
      console.error(err);
      setWeather(null);
      setError("Failed to fetch weather data. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather("Kathmandu");
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchWeather(city);
  };

  return (
    <section className="weather-page">
      <div className="weather-container">
        <span className="section-badge">REST API Project</span>
        <h1 className="section-title">Weather Dashboard</h1>
        <p className="weather-subtitle">
          Search any city worldwide for real-time conditions and a 5-day forecast.
        </p>

        <form className="weather-search" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter city name (e.g. Kathmandu, Tokyo, London)..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button type="submit" disabled={loading}>
            {loading ? "Loading..." : "Search"}
          </button>
        </form>

        {error && <div className="weather-error">{error}</div>}

        {weather && !loading && (
          <div className="weather-card">
            <div className="weather-header">
              <div>
                <h2>
                  {weather.cityName}
                  {weather.country && `, ${weather.country}`}
                </h2>
                <p className="weather-condition">
                  {getWeatherDetails(weather.current.weather_code).icon}{" "}
                  {getWeatherDetails(weather.current.weather_code).label}
                </p>
              </div>

              <div className="weather-temp-group">
                <div className="weather-temp">
                  {formatTemp(weather.current.temperature_2m)}°{unit}
                </div>
                <div className="unit-toggle">
                  <button
                    type="button"
                    className={unit === "C" ? "active" : ""}
                    onClick={() => setUnit("C")}
                  >
                    °C
                  </button>
                  <button
                    type="button"
                    className={unit === "F" ? "active" : ""}
                    onClick={() => setUnit("F")}
                  >
                    °F
                  </button>
                </div>
              </div>
            </div>

            <div className="weather-metrics">
              <div className="metric-box">
                <span>Feels Like</span>
                <strong>
                  {formatTemp(weather.current.apparent_temperature)}°{unit}
                </strong>
              </div>
              <div className="metric-box">
                <span>Humidity</span>
                <strong>{weather.current.relative_humidity_2m}%</strong>
              </div>
              <div className="metric-box">
                <span>Wind Speed</span>
                <strong>{weather.current.wind_speed_10m} km/h</strong>
              </div>
            </div>

            <h3 className="forecast-heading">5-Day Forecast</h3>
            <div className="forecast-grid">
              {weather.daily.time.slice(0, 5).map((date, index) => {
                const dayDetails = getWeatherDetails(
                  weather.daily.weather_code[index]
                );
                // "T00:00" makes the date parse as local time, not UTC
                const dayName = new Date(`${date}T00:00`).toLocaleDateString(
                  "en-US",
                  { weekday: "short" }
                );

                return (
                  <div key={date} className="forecast-item">
                    <span className="forecast-day">{dayName}</span>
                    <span className="forecast-icon">{dayDetails.icon}</span>
                    <span className="forecast-temps">
                      {formatTemp(weather.daily.temperature_2m_max[index])}° /{" "}
                      <small>
                        {formatTemp(weather.daily.temperature_2m_min[index])}°
                      </small>
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}