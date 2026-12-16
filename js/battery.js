export async function initBattery() {
  const badge = document.getElementById('battery-badge');
  if (!badge || !('getBattery' in navigator)) {
    if (badge) badge.textContent = '🔋 N/A';
    return;
  }

  try {
    const battery = await navigator.getBattery();

    const render = () => {
      const level = Math.round(battery.level * 100);
      const isCharging = battery.charging;
      const icon = isCharging ? '⚡' : '🔋';

      badge.textContent = `${icon} ${level}%`;
      badge.className = 'battery-pill';
      if (isCharging) badge.classList.add('charging');
      else if (level <= 20) badge.classList.add('low');
    };

    render();
    battery.addEventListener('levelchange', render);
    battery.addEventListener('chargingchange', render);
  } catch {
    badge.textContent = '🔋 --%';
  }
}
