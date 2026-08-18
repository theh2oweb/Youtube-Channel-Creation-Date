console.log("[YCCD] Starting YouTube Channel Creation Date extension");

// Use DOMContentLoaded for initial load
document.addEventListener("DOMContentLoaded", function() {
    getChannelsLinks();
});

// Handle scroll events for dynamic content loading
document.addEventListener("scroll", function() {
    getChannelsLinks();
});

// Handle tap events (for mobile)
document.addEventListener("tap", function() {
    getChannelsLinks();
});

// Also listen for DOM changes that might add new elements
let observer = new MutationObserver(function(mutations) {
    mutations.forEach(function(mutation) {
        if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
            getChannelsLinks();
        }
    });
});
observer.observe(document.body, { childList: true, subtree: true });

channels_links = [];
channels_count = 0;

function getChannelsLinks() {
    // Get all channel links from the page
    channels_links = Array.from(window.document.querySelectorAll('a[href^="/@"]'));

    // Check if there are new channels to parse
    if (channels_links.length > channels_count) {
        console.log("[YCCD] " + (channels_links.length - channels_count) + " new / " + channels_links.length + " total channels.");
    
        // Parse new channels only
        new_channels_links = channels_links.slice(channels_count, channels_links.length);
        new_channels_links.forEach(channel => {

            // Only add the date placeholder if it doesn't already exist
            const existingDateElement = channel.querySelector('.yccd-date');
            if (!existingDateElement) {
                
                // Create and insert the date element properly
                const dateElement = document.createElement('span');
                dateElement.className = 'yccd-date';
                dateElement.textContent = "[Loading...]";
                channel.appendChild(dateElement);
                
                // Retrieve channel creation date
                channel_creation_date = getChannelCreationDate(channel.href)
                .then((channel_creation_date) => {
                    if (channel_creation_date) {
                        dateElement.textContent = "[" + channel_creation_date + "]";
                    }
                });
            }
        });

        // Update channels count
        channels_count = channels_links.length;
    }
}

async function getChannelCreationDate(channelUrl) {
    // Read cached creation date from localStorage
    const items = await chrome.storage.local.get([channelUrl]);

    // Check if cached creation date exists in localStorage
    if (items[channelUrl]) {
        // Return cached creation date
        console.log("[YCCD][CACHE] " + channelUrl + ": " + items[channelUrl]);
        return items[channelUrl];
    }
    else {
        // In absence of cached version in localStorage
        try {
            // Request to retrieve the channel's about page
            const response = await fetch(channelUrl + "/about");
            
            // Check if the request was successful
            if (response.status !== 200) {
                console.error("[YCCD] Failed to fetch channel about page: HTTP " + response.status);
                return null;  
            }
            
            // Parse the HTML content
            const html = await response.text();
            
            // Extract date from HTML
            const match = html.match(/\{\"content\":\"(Actif depuis le )([^\"]*20[0-9][0-9])\"/);

            // If date found
            if (match && match[1]) {
                // Store the date in localStorage for future use
                console.log("[YCCD][HTML_PARSE] " + channelUrl + ": " + match[2]); 
                chrome.storage.local.set({[channelUrl]: match[2]});

                // Return the date found
                return match[2];
            }
            else {
                console.log("[YCCD][HTML_PARSE] " + channelUrl + ": No date found");
            }
        } 
        catch (error) {
            // Log error and return null in case of an error
            console.error('[YCCD] Error fetching or parsing channel page: ', error);
        }
    }
    
    // Default return value
    return null;
}
