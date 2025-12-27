function addDynamicTab(title, content) {
    const tabButtonsContainer = document.querySelector('.tab-buttons');
    const tabContentContainer = document.querySelector('.tab-container'); // use a separate container if needed

    // 1. Create a unique ID for the new tab and content
    const tabId = 'tab' + Math.random().toString(36).substr(2, 9);

    // 2. Create the new tab button
    const newTabButton = document.createElement('button');
    newTabButton.className = 'tab-button';
    newTabButton.textContent = title;
    newTabButton.onclick = function(event) {
        openTab(event, tabId); // Use the existing openTab function
    };
    tabButtonsContainer.appendChild(newTabButton);

    // 3. Create the new content div
    const newContentDiv = document.createElement('div');
    newContentDiv.id = tabId;
    newContentDiv.className = 'tab-content';
    newContentDiv.innerHTML = `<h3>${title}</h3><p>${content}</p>`;
    tabContentContainer.appendChild(newContentDiv);
}

// Example of calling the function
// addDynamicTab('New Tab Title', 'Dynamically generated content.');
