chrome.runtime.onMessage.addListener((message, sender) => {
  if (message === "close-tab" && sender.tab) chrome.tabs.remove(sender.tab.id);
});
