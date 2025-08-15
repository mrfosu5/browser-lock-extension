document.getElementById('unlockBtn').addEventListener('click', () => {
  const enteredCode = document.getElementById('unlockCode').value.trim();
  chrome.storage.local.get(['unlockCode'], (result) => {
    const storedCode = result.unlockCode || '1234';
    if (enteredCode === storedCode) {
      chrome.runtime.sendMessage({ action: 'unlock' });
      document.getElementById('status').style.color = 'green';
      document.getElementById('status').textContent = "Unlocked!";
    } else {
      document.getElementById('status').style.color = 'red';
      document.getElementById('status').textContent = "Incorrect code!";
    }
  });
});
