import { CONFIG } from './config.js';
import { updateClock } from './clock.js';
import { updateWeather } from './weather.js';
import { initBattery } from './battery.js';

let wakeLock = null;

async function requestWakeLock() {
  const statusEl = document.getElementById('wakelock-status');
  try {
    if ('wakeLock' in navigator) {
      wakeLock = await navigator.wakeLock.request('screen');
      statusEl.textContent = 'Wake Lock: ON';
      wakeLock.addEventListener('release', () => {
        statusEl.textContent = 'Wake Lock: Re-acquiring';
      });
    }
  } catch {
    statusEl.textContent = 'Wake Lock: Fallback';
  }
}

function checkNightDimming() {
  const hour = new Date().getHours();
  const { startHour, endHour } = CONFIG.nightMode;
  const isNight = hour >= startHour || hour < endHour;
  document.body.classList.toggle('night-dim', isNight);
  document.getElementById('dim-status').textContent = isNight ? 'Night Dim (22:00-06:00)' : 'Day Mode';
}

function initFullscreen() {
  const enterFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    }
  };

  document.getElementById('fullscreen-btn').addEventListener('click', () => {
    if (!document.fullscreenElement) enterFullscreen();
    else document.exitFullscreen().catch(() => {});
  });

  document.addEventListener('pointerdown', enterFullscreen, { once: true });
}

document.addEventListener('DOMContentLoaded', () => {
  updateClock();
  updateWeather();
  checkNightDimming();
  initBattery();
  initFullscreen();
  requestWakeLock();

  setInterval(() => {
    updateClock();
    checkNightDimming();
  }, CONFIG.intervals.clockMs);

  setInterval(updateWeather, CONFIG.intervals.weatherMs);

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') requestWakeLock();
  });
});
