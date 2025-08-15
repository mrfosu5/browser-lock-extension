document.getElementById('lockBtn').addEventListener('click', () => {
  chrome.runtime.sendMessage({ action: 'lock' });
});

document.getElementById('unlockBtn').addEventListener('click', () => {
  chrome.runtime.sendMessage({ action: 'unlock' });
});

document.getElementById('saveTimer').addEventListener('click', () => {
  const mins = parseInt(document.getElementById('inactivityMins').value, 10);
  if (!isNaN(mins) && mins > 0) {
    chrome.storage.local.set({ inactivityLimit: mins * 60 * 1000 }, () => {
      chrome.runtime.sendMessage({ action: 'resetTimer' });
      alert(`Inactivity timer set to ${mins} minute(s)`);
    });
  }
});

document.getElementById('saveCode').addEventListener('click', () => {
  const code = document.getElementById('newCode').value.trim();
  if (code) {
    chrome.storage.local.set({ unlockCode: code }, () => {
      alert('Unlock code updated!');
      document.getElementById('newCode').value = '';
    });
  } else {
    alert('Please enter a valid code.');
  }
});
