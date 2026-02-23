chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "FIND_VIDEO") {
    const videoElements = document.getElementsByTagName('video');
    
    if (videoElements.length > 0) {
      const video = videoElements[0];
      const videoUrl = video.src || video.currentSrc;
      
      const titleElement = document.querySelector('.video-title') || document.querySelector('h1');
      let title = titleElement ? titleElement.innerText : "coursera_video";
      
      title = title.replace(/[^a-z0-9]/gi, '_').toLowerCase() + ".mp4";

      if (videoUrl) {
        sendResponse({ videoUrl: videoUrl, title: title });
      } else {
        sendResponse({ error: "Video source not found." });
      }
    } else {
      sendResponse({ error: "No video element found." });
    }
  }
  return true;
});