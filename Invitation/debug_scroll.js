const { execSync } = require('child_process');
const fs = require('fs');

const chrome = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const udir = "C:\\Neeraj\\NN Proj\\Invitation\\chrometmp";

// Add an inline script to invitation-royal.html or a test copy that logs elements
const html = fs.readFileSync('C:\\Neeraj\\NN Proj\\Invitation\\invitation-royal.html', 'utf8');
const testHtml = html.replace('</body>', `
<script>
window.addEventListener('load', () => {
  const el = document.getElementById('royal-scroll-screen');
  const rect = el.getBoundingClientRect();
  const cs = window.getComputedStyle(el);
  console.log('SCROLL_SCREEN_RECT:', JSON.stringify(rect));
  console.log('SCROLL_SCREEN_POS:', cs.position, 'TOP:', cs.top, 'HEIGHT:', cs.height, 'BG:', cs.background);
  console.log('SCROLL_SCREEN_DISPLAY:', cs.display, 'ZINDEX:', cs.zIndex);
});
</script>
</body>`);

fs.writeFileSync('C:\\Neeraj\\NN Proj\\Invitation\\test_debug.html', testHtml);

const cmd = `"${chrome}" --headless --no-sandbox --disable-gpu --user-data-dir="${udir}" --run-all-compositor-stages-before-draw "file:///C:/Neeraj/NN%20Proj/Invitation/test_debug.html"`;
try {
  const out = execSync(cmd).toString();
  console.log('Output:', out);
} catch (e) {
  console.log('Err:', e.stdout ? e.stdout.toString() : e.message);
  console.log('Stderr:', e.stderr ? e.stderr.toString() : '');
}
