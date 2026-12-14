const { execSync } = require('child_process');
const fs = require('fs');

const chrome = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const url = "file:///C:/Neeraj/NN%20Proj/Invitation/invitation-royal.html";
const udir = "C:\\Neeraj\\NN Proj\\Invitation\\chrometmp";

// Use chrome remote debugging or dump DOM
const cmd = `"${chrome}" --headless --no-sandbox --disable-gpu --user-data-dir="${udir}" --dump-dom "${url}"`;
try {
  const html = execSync(cmd).toString();
  fs.writeFileSync('C:\\Neeraj\\NN Proj\\Invitation\\dump.html', html);
  console.log('Dump written, length:', html.length);
} catch (e) {
  console.error(e);
}
