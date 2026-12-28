// The one-page summary on thread pages: opens it, prints it and draws its QR code.
var sheet = document.getElementById('sheet'), opener = document.querySelector('[data-open-sheet]');
var code = qrcode(0, 'M'); code.addData(sheet.dataset.address); code.make();
sheet.querySelector('.qr').innerHTML = code.createSvgTag({ cellSize: 4, margin: 8, scalable: true, alt: 'QR code that opens this page' });
var photo = sheet.querySelector('img'), before = 0;
// The printed photo loads after everything else, so the page itself is not slowed down.
if (photo) addEventListener('load', function () { photo.loading = 'eager'; });

function toggle(open) {
  if (open) before = scrollY;
  document.body.classList.toggle('sheet-open', open); sheet.hidden = !open;
  (open ? document.getElementById('print-sheet') : opener).focus({ preventScroll: true });
  scrollTo({ top: open ? 0 : before, behavior: 'instant' });
}
opener.hidden = false;
opener.onclick = function () { toggle(true); };
addEventListener('keydown', function (e) { if (e.key === 'Escape' && !sheet.hidden) toggle(false); });
document.getElementById('close-sheet').onclick = function () { toggle(false); };
document.getElementById('print-sheet').onclick = function () { print(); };
