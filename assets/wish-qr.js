import qrcode from './vendor/qrcode-generator-2.0.4.mjs';

// The only payload is the public catalogue URL and its validated selection.
const root = document.querySelector('#wish');
const panel = root.querySelector('[data-qr]');
const canvas = panel.querySelector('canvas');
const image = panel.querySelector('a');
const print = root.querySelector('[data-qr-print]');
root.addEventListener('wish-selection', event => {
  panel.hidden = print.hidden = true;
  image.removeAttribute('href');
  const code = qrcode(0, 'M');
  code.addData(event.detail, 'Byte');
  code.make();
  const count = code.getModuleCount();
  const unit = 12;
  canvas.width = canvas.height = (count + 8) * unit;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#000';
  for (let row = 0; row < count; row++) {
    for (let col = 0; col < count; col++) {
      if (code.isDark(row, col)) ctx.fillRect((col+4)*unit, (row+4)*unit, unit, unit);
    }
  }
  image.href = canvas.toDataURL('image/png');
  print.width = print.height = canvas.width;
  print.getContext('2d').drawImage(canvas, 0, 0);
  panel.hidden = print.hidden = false;
});
