/**
 * Web Bluetooth Nabız Ölçer (BLE Heart Rate Service 0x180D / 0x2A37)
 * ve GPX / TCX Akıllı Saat Dosyası Okuyucu.
 *
 * Tüm veriler yalnızca kullanıcının kendi tarayıcısında işlenir; hiçbir sunucuya gönderilmez.
 */

export interface HeartRateZone {
  zone: 1 | 2 | 3 | 4 | 5;
  label: string;
  color: string;
  pct: number;
}

export function getHeartRateZone(bpm: number, maxHr = 190): HeartRateZone {
  const safeMax = Math.max(120, Math.min(230, maxHr || 190));
  const pct = Math.max(0, Math.min(110, Math.round((bpm / safeMax) * 100)));
  if (pct < 60) return { zone: 1, label: 'Z1 · Toparlanma', color: '#38BDF8', pct };
  if (pct < 70) return { zone: 2, label: 'Z2 · Aerobik Temel', color: '#22C55E', pct };
  if (pct < 80) return { zone: 3, label: 'Z3 · Tempo', color: '#EAB308', pct };
  if (pct < 90) return { zone: 4, label: 'Z4 · Eşik (Threshold)', color: '#F97316', pct };
  return { zone: 5, label: 'Z5 · Maksimum Efor', color: '#EF4444', pct };
}

interface BluetoothRemoteGATTCharacteristicLike extends EventTarget {
  value?: DataView | null;
  startNotifications(): Promise<BluetoothRemoteGATTCharacteristicLike>;
  stopNotifications(): Promise<BluetoothRemoteGATTCharacteristicLike>;
}

interface BluetoothRemoteGATTServiceLike {
  getCharacteristic(uuid: number | string): Promise<BluetoothRemoteGATTCharacteristicLike>;
}

interface BluetoothRemoteGATTServerLike {
  connected: boolean;
  connect(): Promise<BluetoothRemoteGATTServerLike>;
  disconnect(): void;
  getPrimaryService(uuid: number | string): Promise<BluetoothRemoteGATTServiceLike>;
}

interface BluetoothDeviceLike extends EventTarget {
  name?: string;
  gatt?: BluetoothRemoteGATTServerLike;
}

interface NavigatorWithBluetooth extends Navigator {
  bluetooth?: {
    requestDevice(options: {
      filters: { services: (number | string)[] }[];
    }): Promise<BluetoothDeviceLike>;
  };
}

export function isWebBluetoothSupported(): boolean {
  return (
    typeof navigator !== 'undefined' &&
    Boolean((navigator as NavigatorWithBluetooth).bluetooth?.requestDevice)
  );
}

export function parseHeartRateMeasurement(value: DataView): number {
  if (value.byteLength < 2) return 0;
  const flags = value.getUint8(0);
  const is16Bit = (flags & 0x01) !== 0;
  if (is16Bit && value.byteLength >= 3) {
    return value.getUint16(1, true);
  }
  return value.getUint8(1);
}

export interface BleHeartRateConnection {
  deviceName: string;
  disconnect: () => void;
}

export async function connectBleHeartRateMonitor(
  onBpm: (bpm: number) => void,
  onDisconnect: () => void
): Promise<BleHeartRateConnection> {
  const nav = navigator as NavigatorWithBluetooth;
  if (!nav.bluetooth?.requestDevice) {
    throw new Error('Bu tarayıcı Web Bluetooth desteklemiyor (Android Chrome veya masaüstü Chrome/Edge gerekir).');
  }

  const device = await nav.bluetooth.requestDevice({
    filters: [{ services: [0x180d] }],
  });

  if (!device.gatt) {
    throw new Error('Seçilen cihazda GATT bağlantısı bulunamadı.');
  }

  const server = await device.gatt.connect();
  const service = await server.getPrimaryService(0x180d);
  const characteristic = await service.getCharacteristic(0x2a37);

  const handleValueChanged = (event: Event) => {
    const target = event.target as BluetoothRemoteGATTCharacteristicLike | null;
    if (!target?.value) return;
    const bpm = parseHeartRateMeasurement(target.value);
    if (bpm >= 30 && bpm <= 240) {
      onBpm(bpm);
    }
  };

  const handleDisconnected = () => {
    characteristic.removeEventListener('characteristicvaluechanged', handleValueChanged);
    device.removeEventListener('gattserverdisconnected', handleDisconnected);
    onDisconnect();
  };

  characteristic.addEventListener('characteristicvaluechanged', handleValueChanged);
  device.addEventListener('gattserverdisconnected', handleDisconnected);
  await characteristic.startNotifications();

  return {
    deviceName: device.name || 'BLE Nabız Ölçer',
    disconnect: () => {
      try {
        characteristic.removeEventListener('characteristicvaluechanged', handleValueChanged);
        device.removeEventListener('gattserverdisconnected', handleDisconnected);
        if (device.gatt?.connected) {
          device.gatt.disconnect();
        }
      } catch {
        // Sessiz kapatma
      }
      onDisconnect();
    },
  };
}

export interface ParsedWearableWorkout {
  title: string;
  date: string;
  durationMin?: number;
  avgHr?: number;
  maxHr?: number;
  calories?: number;
  distanceKm?: number;
}

function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const r = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return r * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

/**
 * Garmin, Strava, Polar veya Apple Health dışa aktarımlarındaki GPX / TCX XML dosyalarını
 * tamamen tarayıcı içinde ayrıştırır.
 */
export function parseWearableXmlFile(xmlText: string, fileName: string): ParsedWearableWorkout {
  const parser = new DOMParser();
  const doc = parser.parseFromString(xmlText, 'application/xml');
  if (doc.querySelector('parsererror')) {
    throw new Error('Dosya geçerli bir GPX veya TCX XML biçiminde değil.');
  }

  const fallbackTitle = fileName.replace(/\.(gpx|tcx|xml)$/i, '').trim() || 'Saat Antrenmanı';
  const nameNode =
    doc.querySelector('trk > name') ||
    doc.querySelector('metadata > name') ||
    doc.querySelector('Activity > Notes');
  const title = nameNode?.textContent?.trim() || fallbackTitle;

  // Nabız örnekleri (TCX HeartRateBpm > Value veya GPX gpxtpx:hr / hr)
  const hrValues: number[] = [];
  const allNodes = Array.from(doc.getElementsByTagName('*'));
  let totalCalories = 0;
  let maxTcxDistanceMeters = 0;
  let totalTcxDurationSec = 0;
  const timestamps: number[] = [];

  for (const el of allNodes) {
    const local = el.localName.toLowerCase();
    const text = el.textContent?.trim() ?? '';
    if (!text) continue;

    if (local === 'hr') {
      const n = Number(text);
      if (Number.isFinite(n) && n >= 35 && n <= 235) hrValues.push(n);
    } else if (local === 'value' && el.parentElement?.localName.toLowerCase() === 'heartratebpm') {
      const n = Number(text);
      if (Number.isFinite(n) && n >= 35 && n <= 235) hrValues.push(n);
    } else if (local === 'calories') {
      const n = Number(text);
      if (Number.isFinite(n) && n > 0 && n < 15000) totalCalories += n;
    } else if (local === 'distancemeters') {
      const n = Number(text);
      if (Number.isFinite(n) && n > maxTcxDistanceMeters) maxTcxDistanceMeters = n;
    } else if (local === 'totaltimeseconds') {
      const n = Number(text);
      if (Number.isFinite(n) && n > 0) totalTcxDurationSec += n;
    } else if (local === 'time') {
      const ms = Date.parse(text);
      if (Number.isFinite(ms)) timestamps.push(ms);
    }
  }

  // GPX trkpt üzerinden mesafe hesabı (TCX DistanceMeters yoksa)
  let distanceKm: number | undefined;
  if (maxTcxDistanceMeters > 0) {
    distanceKm = Math.round((maxTcxDistanceMeters / 1000) * 100) / 100;
  } else {
    const trkpts = Array.from(doc.getElementsByTagName('trkpt'));
    if (trkpts.length >= 2) {
      let sumKm = 0;
      let prevLat: number | null = null;
      let prevLon: number | null = null;
      for (const pt of trkpts) {
        const lat = Number(pt.getAttribute('lat'));
        const lon = Number(pt.getAttribute('lon'));
        if (!Number.isFinite(lat) || !Number.isFinite(lon)) continue;
        if (prevLat !== null && prevLon !== null) {
          const seg = haversineKm(prevLat, prevLon, lat, lon);
          if (seg < 1) sumKm += seg; // GPS sıçrama koruması
        }
        prevLat = lat;
        prevLon = lon;
      }
      if (sumKm > 0.01) {
        distanceKm = Math.round(sumKm * 100) / 100;
      }
    }
  }

  let durationMin: number | undefined;
  if (totalTcxDurationSec > 0) {
    durationMin = Math.max(1, Math.round(totalTcxDurationSec / 60));
  } else if (timestamps.length >= 2) {
    const minMs = Math.min(...timestamps);
    const maxMs = Math.max(...timestamps);
    const diffMin = Math.round((maxMs - minMs) / 60000);
    if (diffMin > 0 && diffMin < 1440) durationMin = diffMin;
  }

  const avgHr =
    hrValues.length > 0
      ? Math.round(hrValues.reduce((acc, v) => acc + v, 0) / hrValues.length)
      : undefined;
  const maxHr = hrValues.length > 0 ? Math.max(...hrValues) : undefined;
  const firstDate =
    timestamps.length > 0 ? new Date(Math.min(...timestamps)).toISOString() : new Date().toISOString();

  return {
    title,
    date: firstDate,
    durationMin,
    avgHr,
    maxHr,
    calories: totalCalories > 0 ? Math.round(totalCalories) : undefined,
    distanceKm,
  };
}
