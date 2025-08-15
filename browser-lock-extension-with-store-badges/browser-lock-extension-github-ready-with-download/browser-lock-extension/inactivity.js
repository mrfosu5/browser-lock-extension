let lastSent = 0;
const THROTTLE_MS = 1000;

function sendReset() {
  const now = Date.now();
  if (now - lastSent > THROTTLE_MS) {
    chrome.runtime.sendMessage({ action: 'resetTimer' });
    lastSent = now;
  }
}

document.addEventListener('mousemove', sendReset);
document.addEventListener('keypress', sendReset);
document.addEventListener('click', sendReset);
document.addEventListener('scroll', sendReset);
