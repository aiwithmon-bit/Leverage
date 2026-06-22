// Background service worker for SocialPost Assistant

// Install event - can be used for initialization
chrome.runtime.onInstalled.addListener(function(details) {
  console.log('SocialPost Assistant installed:', details.reason);
  
  // Initialize default statistics if this is a new install
  if (details.reason === 'install') {
    chrome.storage.local.set({
      postsCount: 0,
      engagementCount: 0,
      installationDate: new Date().toISOString()
    });
    
    // Optionally open a welcome page or show notification
    chrome.tabs.create({
      url: 'welcome.html'
    });
  }
});

// Message handler for communication between popup and background
chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
  if (request.action === 'getStatistics') {
    chrome.storage.local.get(['postsCount', 'engagementCount'], function(result) {
      sendResponse(result);
    });
    return true; // Keep message channel open for async response
  }
  
  if (request.action === 'updateStatistics') {
    const { postsCount, engagementCount } = request.data;
    chrome.storage.local.set({
      postsCount: postsCount,
      engagementCount: engagementCount
    }, function() {
      sendResponse({ success: true });
    });
    return true;
  }
  
  if (request.action === 'resetStatistics') {
    chrome.storage.local.set({
      postsCount: 0,
      engagementCount: 0
    }, function() {
      sendResponse({ success: true });
    });
    return true;
  }
});

// Optional: Set up alarms for daily tips or reminders
chrome.alarms.create('dailyTip', {
  periodInMinutes: 1440 // Once per day
});

chrome.alarms.onAlarm.addListener(function(alarm) {
  if (alarm.name === 'dailyTip') {
    // Could send a notification with a daily tip
    chrome.notifications.create({
      type: 'basic',
      iconUrl: 'icons/icon48.png',
      title: 'SocialPost Assistant',
      message: 'Time to engage with your network! Try posting a thoughtful comment today.'
    });
  }
});

console.log('SocialPost Assistant background service worker loaded');
