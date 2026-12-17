export async function initBattery() {
  const block = document.getElementById('battery-block');
  const fill = document.getElementById('battery-fill');
  const percentEl = document.getElementById('battery-percent');
  const stateEl = document.getElementById('battery-state');

  if (!block || !('getBattery' in navigator)) {
    if (percentEl) percentEl.textContent = 'N/A';
    if (stateEl) stateEl.textContent = 'Unsupported';
    return;
  }

  try {
    const battery = await navigator.getBattery();

    const render = () => {
      const level = Math.round(battery.level * 100);
      const isCharging = battery.charging;

      fill.style.width = `${level}%`;
      percentEl.textContent = `${level}%`;
      stateEl.textContent = isCharging ? 'Charging' : 'On Battery';

      block.classList.remove('charging', 'low');
      if (isCharging) block.classList.add('charging');
      else if (level <= 20) block.classList.add('low');
    };

    render();
    battery.addEventListener('levelchange', render);
    battery.addEventListener('chargingchange', render);
  } catch {
    percentEl.textContent = '--%';
    stateEl.textContent = 'Unavailable';
  }
}
