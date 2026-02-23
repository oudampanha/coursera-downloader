document.getElementById('downloadBtn').addEventListener('click', async () => {
  const statusDiv = document.getElementById('status');
  statusDiv.innerText = "Searching for video...";

  let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  if (!tab.url.includes("coursera.org")) {
    statusDiv.innerText = "Please open a Coursera course page.";
    return;
  }

  chrome.tabs.sendMessage(tab.id, { action: "FIND_VIDEO" }, (response) => {
    if (chrome.runtime.lastError) {
      statusDiv.innerText = "Error: Please refresh the page and try again.";
      return;
    }

    if (response && response.videoUrl) {
      statusDiv.innerText = "Video found! Starting download...";
      
      chrome.runtime.sendMessage({
        action: "DOWNLOAD_VIDEO",
        url: response.videoUrl,
        filename: response.title || "coursera_video.mp4"
      });
      
      fetch('http://localhost:5000/api/downloads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: response.title || "Coursera Video",
          url: response.videoUrl,
          courseName: "Coursera Course"
        })
      }).catch(err => console.log('Backend not reachable', err));

    } else {
      statusDiv.innerText = "No video found. Ensure the video is playing.";
    }
  });
});