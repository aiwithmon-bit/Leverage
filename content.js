// Content script for SocialPost Assistant
// Runs on LinkedIn and Twitter/X pages

chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
  if (request.action === 'insertText') {
    insertTextIntoComposer(request.text);
    sendResponse({success: true});
  }
});

// Insert text into the active post composer
function insertTextIntoComposer(text) {
  // Try LinkedIn first
  if (window.location.hostname.includes('linkedin.com')) {
    insertIntoLinkedIn(text);
  } 
  // Then try Twitter/X
  else if (window.location.hostname.includes('twitter.com') || window.location.hostname.includes('x.com')) {
    insertIntoTwitter(text);
  }
}

// Insert into LinkedIn post composer
function insertIntoLinkedIn(text) {
  // Find the editor element
  const editorElements = document.querySelectorAll('[contenteditable="true"], [role="textbox"], textarea');
  
  for (let editor of editorElements) {
    if (editor.offsetParent !== null && editor.clientHeight > 0) {
      // Focus the editor
      editor.focus();
      
      // Clear existing content
      editor.textContent = '';
      
      // Insert new text using different methods for better compatibility
      try {
        // Method 1: Using execCommand (deprecated but widely supported)
        document.execCommand('insertText', false, text);
      } catch (e) {
        // Method 2: Direct textContent assignment
        editor.textContent = text;
        
        // Trigger input event
        const inputEvent = new InputEvent('input', {
          bubbles: true,
          cancelable: true,
          data: text
        });
        editor.dispatchEvent(inputEvent);
      }
      
      // Additional event triggers for React-based editors
      editor.dispatchEvent(new Event('change', { bubbles: true }));
      editor.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true }));
      editor.dispatchEvent(new KeyboardEvent('keyup', { bubbles: true }));
      
      console.log('SocialPost Assistant: Text inserted into LinkedIn composer');
      return true;
    }
  }
  
  // Fallback: Copy to clipboard
  copyToClipboard(text);
  return false;
}

// Insert into Twitter/X post composer
function insertIntoTwitter(text) {
  // Find the tweet composer textarea or editable div
  const composerElements = document.querySelectorAll('textarea[data-testid="tweetTextarea_0"], [data-testid="tweetTextarea_0"] [contenteditable], [role="textbox"]');
  
  for (let composer of composerElements) {
    if (composer.offsetParent !== null) {
      composer.focus();
      
      // Clear existing content
      if (composer.tagName === 'TEXTAREA') {
        composer.value = text;
      } else {
        composer.textContent = text;
      }
      
      // Trigger input events
      composer.dispatchEvent(new Event('input', { bubbles: true }));
      composer.dispatchEvent(new Event('change', { bubbles: true }));
      
      console.log('SocialPost Assistant: Text inserted into Twitter composer');
      return true;
    }
  }
  
  // Fallback: Copy to clipboard
  copyToClipboard(text);
  return false;
}

// Fallback clipboard method
function copyToClipboard(text) {
  navigator.clipboard.writeText(text).then(() => {
    console.log('SocialPost Assistant: Text copied to clipboard');
    
    // Show a notification
    showNotification('Template copied to clipboard! Paste it in your post composer.');
  }).catch(err => {
    console.error('SocialPost Assistant: Failed to copy text', err);
  });
}

// Show inline notification
function showNotification(message) {
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    padding: 15px 25px;
    border-radius: 8px;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    font-size: 14px;
    font-weight: 500;
    z-index: 999999;
    box-shadow: 0 4px 12px rgba(0,0,0,0.2);
    animation: slideIn 0.3s ease-out;
  `;
  notification.textContent = message;
  
  document.body.appendChild(notification);
  
  // Add animation styles
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideIn {
      from {
        transform: translateX(400px);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
    @keyframes slideOut {
      from {
        transform: translateX(0);
        opacity: 1;
      }
      to {
        transform: translateX(400px);
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);
  
  // Remove after 3 seconds
  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease-out';
    setTimeout(() => {
      notification.remove();
      style.remove();
    }, 300);
  }, 3000);
}

// Add helper button to LinkedIn/Twitter compose areas (optional enhancement)
function addHelperButton() {
  // This could be expanded to add quick action buttons near compose areas
  console.log('SocialPost Assistant: Helper button functionality ready');
}

// Initialize when page loads
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', addHelperButton);
} else {
  addHelperButton();
}

console.log('SocialPost Assistant: Content script loaded');
