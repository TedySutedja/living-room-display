const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

function pad(num) {
  return String(num).padStart(2, '0');
}

export function formatDateDDMMYYYY(date) {
  return `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()}`;
}

export function updateClock() {
  const now = new Date();
  const timeEl = document.getElementById('clock-time');
  const secEl = document.getElementById('clock-seconds');
  const dayEl = document.getElementById('clock-day');
  const dateEl = document.getElementById('clock-date');

  if (timeEl) timeEl.textContent = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
  if (secEl) secEl.textContent = pad(now.getSeconds());
  if (dayEl) dayEl.textContent = DAYS[now.getDay()];
  if (dateEl) dateEl.textContent = formatDateDDMMYYYY(now);
}
