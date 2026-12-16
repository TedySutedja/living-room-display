import { CONFIG } from './config.js';

const WEATHER_MAP = {
  0: ['Clear Sky', '☀️'],
  1: ['Mainly Clear', '🌤️'],
  2: ['Partly Cloudy', '⛅'],
  3: ['Overcast', '☁️'],
  45: ['Foggy', '🌫️'],
  48: ['Rime Fog', '🌫️'],
  51: ['Light Drizzle', '🌦️'],
  53: ['Drizzle', '🌦️'],
  61: ['Light Rain', '🌧️'],
  63: ['Moderate Rain', '🌧️'],
  65: ['Heavy Rain', '⛈️'],
  80: ['Rain Showers', '🌦️'],
  95: ['Thunderstorm', '⛈️']
};

export async function updateWeather() {
  const { latitude, longitude } = CONFIG.location;
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min&timezone=Pacific%2FAuckland`;

  try {
    const res = await fetch(url);
    const data = await res.json();
    const code = data.current.weather_code;
    const [desc, icon] = WEATHER_MAP[code] || ['Variable', '🌤️'];

    document.getElementById('weather-icon').textContent = icon;
    document.getElementById('weather-temp').textContent = `${Math.round(data.current.temperature_2m)}°C`;
    document.getElementById('weather-desc').textContent = desc;
    document.getElementById('weather-range').textContent =
      `H: ${Math.round(data.daily.temperature_2m_max[0])}° / L: ${Math.round(data.daily.temperature_2m_min[0])}°`;
    document.getElementById('weather-wind').textContent = `Wind: ${Math.round(data.current.wind_speed_10m)} km/h`;

    const now = new Date();
    document.getElementById('weather-updated').textContent =
      `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  } catch {
    document.getElementById('weather-desc').textContent = 'Offline - retrying';
  }
}
