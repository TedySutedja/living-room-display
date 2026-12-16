let connectedDevice = null;

function setBtUI(isConnected, label) {
  const statusEl = document.getElementById('bt-status');
  const nameEl = document.getElementById('bt-device-name');
  const discBtn = document.getElementById('bt-disconnect-btn');

  statusEl.textContent = isConnected ? 'Connected' : 'Disconnected';
  statusEl.className = `bt-badge ${isConnected ? 'online' : 'offline'}`;
  nameEl.textContent = label;
  discBtn.disabled = !isConnected;
}

export function initBluetooth() {
  const scanBtn = document.getElementById('bt-scan-btn');
  const discBtn = document.getElementById('bt-disconnect-btn');

  scanBtn.addEventListener('click', async () => {
    if (!navigator.bluetooth) {
      setBtUI(false, 'Web Bluetooth unavailable');
      return;
    }
    try {
      const device = await navigator.bluetooth.requestDevice({
        acceptAllDevices: true,
        optionalServices: ['battery_service', 'generic_access']
      });
      connectedDevice = device;
      device.addEventListener('gattserverdisconnected', () => {
        setBtUI(false, 'Disconnected');
      });
      await device.gatt.connect();
      setBtUI(true, device.name || 'BLE Device');
    } catch (err) {
      if (err.name !== 'NotFoundError') {
        setBtUI(false, 'Connection failed');
      }
    }
  });

  discBtn.addEventListener('click', () => {
    if (connectedDevice && connectedDevice.gatt.connected) {
      connectedDevice.gatt.disconnect();
    }
    setBtUI(false, 'No BLE device linked');
  });
}
