const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

function pad(num) {
  return String(num).padStart(2, '0');
}

export function formatDateDDMonthYYYY(date) {
  const day = pad(date.getDate());
  const month = MONTHS[date.getMonth()];
  const year = date.getFullYear();
  return `${day} ${month} ${year}`;
}

export function updateClock() {
  const now = new Date();
  const timeEl = document.getElementById('clock-time');
  const secEl = document.getElementById('clock-seconds');
  const dayEl = document.getElementById('clock-day');
  const dateEl = document.getElementById('clock-date');

  if (timeEl) timeEl.textContent = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
  if (secEl) secEl.textContent = `:${pad(now.getSeconds())}`;
  if (dayEl) dayEl.textContent = DAYS[now.getDay()];
  if (dateEl) dateEl.textContent = formatDateDDMonthYYYY(now);
}
