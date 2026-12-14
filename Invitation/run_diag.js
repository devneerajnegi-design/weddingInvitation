const { execSync } = require('child_process');
const fs = require('fs');

const chrome = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const udir = "C:\\Neeraj\\NN Proj\\Invitation\\chrometmp";

// Create a small test HTML that logs to a file
const html = fs.readFileSync('C:\\Neeraj\\NN Proj\\Invitation\\invitation-royal.html', 'utf8');
const injectScript = `
<script>
window.addEventListener('DOMContentLoaded', () => {
  const el = document.getElementById('royal-scroll-screen');
  const r = el.getBoundingClientRect();
  const cs = window.getComputedStyle(el);
  const data = {
    top: r.top, left: r.left, width: r.width, height: r.height,
    position: cs.position,
    zIndex: cs.zIndex,
    display: cs.display
  };
  // Send data by creating an element
  const div = document.createElement('div');
  div.id = 'debug-result';
  div.textContent = JSON.stringify(data);
  document.body.appendChild(div);
});
</script>
`;

fs.writeFileSync('C:\\Neeraj\\NN Proj\\Invitation\\test_run.html', html.replace('</body>', injectScript + '</body>'));

const cmd = `"${chrome}" --headless --no-sandbox --disable-gpu --user-data-dir="${udir}" --dump-dom "file:///C:/Neeraj/NN%20Proj/Invitation/test_run.html"`;
const dom = execSync(cmd).toString();
const match = dom.match(/id="debug-result">([^<]+)<\/div>/);
if (match) {
  console.log('DEBUG RESULT:', match[1]);
} else {
  console.log('No debug result found');
}
