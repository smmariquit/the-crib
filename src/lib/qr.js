import qrcode from 'qrcode-generator';

// GCash's QRPh code for THE CRIB, cut around the amount (tag 54) and the checksum at the end
const BEFORE = '00020101021227830012com.p2pqrpay0111GXCHPHM2XXX02089996440303152170200000006560417DWQM4TK3JDNXNK8OO520460165303608';
const AFTER = '5802PH5908THE CRIB6011San Antonio610412346304';

export function payload(pesos) {
  const amount = pesos.toFixed(2);
  const text = `${BEFORE}54${String(amount.length).padStart(2, '0')}${amount}${AFTER}`;
  let crc = 0xffff;
  for (const ch of text) {
    crc ^= ch.charCodeAt(0) << 8;
    for (let i = 0; i < 8; i++) crc = (crc & 0x8000 ? (crc << 1) ^ 0x1021 : crc << 1) & 0xffff;
  }
  return text + crc.toString(16).toUpperCase().padStart(4, '0');
}

/** A PNG data URL, so a phone can save it and open it in the bank app. */
export function qrImage(pesos) {
  const qr = qrcode(0, 'L');
  qr.addData(payload(pesos));
  qr.make();
  const size = qr.getModuleCount(), cell = 12, edge = 4;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = (size + edge * 2) * cell;
  const g = canvas.getContext('2d');
  g.fillStyle = '#fff';
  g.fillRect(0, 0, canvas.width, canvas.height);
  g.fillStyle = '#000';
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (qr.isDark(y, x)) g.fillRect((x + edge) * cell, (y + edge) * cell, cell, cell);
  return canvas.toDataURL('image/png');
}
