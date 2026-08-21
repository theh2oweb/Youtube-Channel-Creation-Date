# YouTube Channel Creation Date Extension
![Example of a YouTube channel creation date](assets/illustration3.png)

A browser extension that displays channel creation dates on YouTube.  
This can, for example, help you decide to trust this channel or not.

## Features

- Displays channel creation dates next to video thumbnails
- Works with dynamic content loading on YouTube
- Shows "[Loading...]", "[Unknown]", or "[Error]" states appropriately
- Avoid Youtube API usage, only rely on channels webpages and parsing
- Caches data locally using browser storage for faster loading

## Ideas

- Supporting more YouTube page layouts
- Supporting more languages
- Providing a way for clearing cached channel data
- Only match channels links with the textual channel name, not the image or icon
- Increase consistency (yes, sometimes it just does not work until your refresh the page)

## Installation

### Chrome/Edge/Browser Based on Chromium:

1. Download or clone this repository
2. Open [Chrome extensions](chrome://extensions) or [Edge extensions](edge://extensions)
3. Enable "Developer mode" in the top right corner
4. Click "Load unpacked"
5. Select the folder containing your extension files

### Firefox:
1. Download or clone this repository
2. Open Firefox and go to [about:debugging](about:debugging)
3. Click "This Firefox"
4. Click "Load Temporary Add-on"
5. Select any file from your extension folder

## How It Works

The extension works by:

1. **Detection**: Scanning YouTube pages for channel links (URLs starting with `/@`)
2. **Caching**: Storing previously fetched creation dates in browser's localStorage
3. **Fetching**: When a new channel is encountered:
   - First checks if the date is cached locally
   - If not cached, fetches from YouTube's about page
   - Parses the HTML to extract the creation date
   - Caches the result for future use
4. **Display**: Shows the creation date in brackets below each channel name

### Cache Management

- Data is cached locally using `localStorage`
- This reduces page fetches and improves performance

### Files Included

- <a href="manifest.json" target="_blank" rel="noopener noreferrer">manifest.json</a> - Extension metadata and permissions
- <a href="yccd-content.js" target="_blank" rel="noopener noreferrer">yccd-content.js</a> - Main extension logic with async/await handling and browser storage caching
- <a href="yccd-styles.css" target="_blank" rel="noopener noreferrer">yccd-styles.css</a> - Styling for the creation date display

## Privacy Notice

This extension only accesses:
- [YouTube.com](https://www.youtube.com/) pages (for parsing channel information)
- Browser's local storage (for caching purposes)

No personal data is collected or transmitted.

## Troubleshooting

If you don't see creation dates:

1. Make sure you're on a YouTube page with video thumbnails
2. Check that the extension is enabled in your browser extensions list
3. Try refreshing the page to trigger content detection
4. Verify that localStorage isn't disabled in your browser settings

## License

MIT License - feel free to modify and distribute.

