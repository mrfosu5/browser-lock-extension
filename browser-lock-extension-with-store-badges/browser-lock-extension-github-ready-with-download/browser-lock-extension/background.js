let isLocked = false;
let originalUrls = new Map();

chrome.runtime.onMessage.addListener((request) => {
  console.log("Message received:", request.action);
  if (request.action === 'lock') {
    isLocked = true;
    lockBrowser();
  } else if (request.action === 'unlock') {
    console.log("Unlocking browser");
    isLocked = false;
    unlockBrowser();
  } else if (request.action === 'resetTimer') {
    resetInactivityTimer();
  }
});

function lockBrowser() {
  console.log("Locking browser");
  chrome.tabs.query({}, (tabs) => {
    tabs.forEach((tab) => {
      originalUrls.set(tab.id, tab.url);
      chrome.tabs.update(tab.id, { url: chrome.runtime.getURL('lock.html') });
    });
  });

  chrome.tabs.onCreated.addListener((tab) => {
    if (isLocked) {
      chrome.tabs.update(tab.id, { url: chrome.runtime.getURL('lock.html') });
    }
  });
}

function unlockBrowser() {
  console.log("Restoring tabs");
  chrome.tabs.query({}, (tabs) => {
    tabs.forEach((tab) => {
      const originalUrl = originalUrls.get(tab.id);
      if (originalUrl) {
        chrome.tabs.update(tab.id, { url: originalUrl });
        originalUrls.delete(tab.id);
      } else {
        chrome.tabs.update(tab.id, { url: 'about:blank' });
      }
    });
  });
}

let inactivityLimit = 5 * 60 * 1000;

function startInactivityTimer() {
  chrome.storage.local.get(['inactivityLimit'], (result) => {
    inactivityLimit = result.inactivityLimit || 5 * 60 * 1000;
    console.log("Starting inactivity timer for", inactivityLimit, "ms");
    chrome.alarms.create('autoLock', { when: Date.now() + inactivityLimit });
  });
}

function resetInactivityTimer() {
  console.log("Resetting inactivity timer");
  chrome.alarms.clear('autoLock', startInactivityTimer);
}

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === 'autoLock' && !isLocked) {
    console.log("Inactivity detected, locking browser");
    lockBrowser();
  }
});

chrome.runtime.onStartup.addListener(startInactivityTimer);
chrome.runtime.onInstalled.addListener(startInactivityTimer);
