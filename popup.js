// Get current tab and check if it's a supported platform
async function init() {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    
    if (!tab) {
      showError('No active tab found');
      return;
    }
    
    const url = tab.url;
    const domain = new URL(url).hostname;
    
    // Check if on supported platform
    if (domain.includes('facebook.com')) {
      await handleFacebook(url);
    } else if (domain.includes('instagram.com')) {
      await handleInstagram(url);
    } else {
      showMessage('Please navigate to a Facebook or Instagram video page', 'info');
    }
  } catch (error) {
    console.error('Error initializing:', error);
    showError('Failed to initialize extension');
  }
}

// Handle Facebook videos
async function handleFacebook(url) {
  showPlatformInfo('Facebook', 'facebook');
  
  try {
    // Send message to content script to get video info
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    const response = await chrome.tabs.sendMessage(tab.id, { action: 'getVideoInfo' });
    
    if (response && response.success) {
      showVideoInfo(response.title || 'Facebook Video', response.quality || 'Best Available');
      setupDownloadButton(response.videoUrl);
    } else {
      showMessage('No video detected on this page', 'warning');
    }
  } catch (error) {
    console.error('Error handling Facebook:', error);
    showMessage('Could not detect video. Make sure you\'re on a video page.', 'warning');
  }
}

// Handle Instagram videos
async function handleInstagram(url) {
  showPlatformInfo('Instagram', 'instagram');
  
  try {
    // Send message to content script to get video info
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    const response = await chrome.tabs.sendMessage(tab.id, { action: 'getVideoInfo' });
    
    if (response && response.success) {
      showVideoInfo(response.title || 'Instagram Video', response.quality || 'Best Available');
      setupDownloadButton(response.videoUrl);
    } else {
      showMessage('No video detected on this page', 'warning');
    }
  } catch (error) {
    console.error('Error handling Instagram:', error);
    showMessage('Could not detect video. Make sure you\'re on a video post.', 'warning');
  }
}

// Show platform-specific info
function showPlatformInfo(platform, icon) {
  document.getElementById('platformInfo').classList.add('active');
  document.getElementById('platformText').textContent = `Detected: ${platform}`;
}

// Show video info
function showVideoInfo(title, quality) {
  document.getElementById('videoInfo').classList.add('active');
  document.getElementById('videoTitle').textContent = title;
  document.getElementById('videoQuality').textContent = quality;
}

// Setup download button
function setupDownloadButton(videoUrl) {
  const downloadBtn = document.getElementById('downloadBtn');
  downloadBtn.disabled = false;
  
  downloadBtn.onclick = async () => {
    try {
      downloadBtn.disabled = true;
      downloadBtn.innerHTML = '<span class="loading-spinner"></span> Downloading...';
      
      // Download the video
      const filename = generateFilename();
      await chrome.downloads.download({
        url: videoUrl,
        filename: filename,
        saveAs: false
      });
      
      showMessage('Download started!', 'success');
      setTimeout(() => {
        downloadBtn.disabled = false;
        downloadBtn.innerHTML = `
          <svg viewBox="0 0 24 24" fill="currentColor" class="icon">
            <path d="M19 12v7H5v-7H3v7c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2v-7h-2zm-6 .67l2.59-2.58L17 11.5l-5 5-5-5 1.41-1.41L11 12.67V3h2z"/>
          </svg>
          Download Video
        `;
      }, 2000);
    } catch (error) {
      console.error('Download error:', error);
      showError('Download failed. Please try again.');
      downloadBtn.disabled = false;
      downloadBtn.innerHTML = `
        <svg viewBox="0 0 24 24" fill="currentColor" class="icon">
          <path d="M19 12v7H5v-7H3v7c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2v-7h-2zm-6 .67l2.59-2.58L17 11.5l-5 5-5-5 1.41-1.41L11 12.67V3h2z"/>
        </svg>
        Download Video
      `;
    }
  };
}

// Generate filename for download
function generateFilename() {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  return `video-download-${timestamp}.mp4`;
}

// Show status message
function showMessage(message, type = 'info') {
  const statusMsg = document.getElementById('statusMessage');
  statusMsg.textContent = message;
  statusMsg.className = `status-message ${type}`;
}

// Show error message
function showError(message) {
  showMessage(message, 'error');
}

// Show success message
function showSuccess(message) {
  showMessage(message, 'success');
}

// Refresh button handler
document.getElementById('refreshBtn').onclick = () => {
  location.reload();
};

// Listen for messages from content scripts
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'videoDetected') {
    showVideoInfo(message.title, message.quality);
    setupDownloadButton(message.videoUrl);
  }
});

// Initialize when popup opens
document.addEventListener('DOMContentLoaded', init);

