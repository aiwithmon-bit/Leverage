# SocialPost Assistant - Chrome Extension

A **free, ethical** Chrome extension for organic social media growth on LinkedIn and Twitter/X. This extension provides AI-powered content suggestions, post templates, engagement tips, and activity tracking—similar to premium services but completely free and compliant with platform policies.

## ⚠️ Important Notice

This extension is designed for **organic growth only**. It does NOT provide:
- Automated commenting or liking
- Buying followers or engagement
- Spam or bot-like behavior
- Any activity that violates platform terms of service

Instead, it helps you create better content and engage authentically with your network.

## Features

### 📝 Smart Post Templates
Access a library of proven post templates designed to maximize engagement:
- Achievement announcements
- Industry insights
- Engagement questions
- Personal stories
- Quick tips

### 💡 Daily Growth Tips
Get actionable tips and best practices for organic social media growth:
- Optimal posting times
- Engagement strategies
- Content mix recommendations
- Hashtag best practices
- Profile optimization tips

### 📊 Activity Tracking
Monitor your posting activity and estimated engagement metrics to stay consistent.

### 🚀 One-Click Template Insertion
Insert templates directly into LinkedIn or Twitter/X post composers with a single click.

## Installation

### For Development/Testing:

1. **Download/Clone this repository**
   ```bash
   cd /workspace
   ```

2. **Open Chrome and navigate to:**
   ```
   chrome://extensions/
   ```

3. **Enable Developer Mode** (toggle in the top-right corner)

4. **Click "Load unpacked"** and select the `/workspace` directory

5. **The extension icon should appear** in your Chrome toolbar

### Usage:

1. Visit [LinkedIn](https://www.linkedin.com) or [Twitter/X](https://twitter.com)
2. Click the extension icon in your toolbar
3. Browse templates, tips, or view your analytics
4. Click any template to insert it into your post composer
5. Customize the template with your personal details before posting

## File Structure

```
/workspace/
├── manifest.json       # Extension configuration
├── popup.html          # Main popup UI
├── popup.js            # Popup functionality
├── background.js       # Service worker
├── content.js          # Content script for LinkedIn/Twitter
├── content.css         # Styles for content script
├── welcome.html        # Welcome page on install
└── icons/              # Extension icons
    ├── icon16.png
    ├── icon48.png
    └── icon128.png
```

## Technologies Used

- **Manifest V3** - Latest Chrome extension API
- **Vanilla JavaScript** - No frameworks required
- **HTML5/CSS3** - Modern, responsive UI
- **Chrome Storage API** - Local data persistence
- **Content Scripts** - Direct integration with social platforms

## Customization

### Adding More Templates

Edit `popup.js` and add new templates to the `templates` object:

```javascript
const templates = {
  // ... existing templates
  myNewTemplate: {
    title: 'My New Template',
    content: `Your template content here...`
  }
};
```

### Adding More Tips

Edit `popup.js` and add new tips to the `additionalTips` array:

```javascript
const additionalTips = [
  // ... existing tips
  { title: 'New Tip', text: 'Your tip content here...' }
];
```

### Changing Colors

Edit `popup.html` and `content.css` to customize the gradient colors:
- Primary: `#667eea`
- Secondary: `#764ba2`

## Privacy & Security

- ✅ No data collection
- ✅ No external API calls
- ✅ All data stored locally
- ✅ Open source and transparent
- ✅ Complies with Chrome Web Store policies

## Disclaimer

This extension is provided as-is for educational and productivity purposes. Users are responsible for complying with the terms of service of LinkedIn, Twitter/X, and other social media platforms. The developer is not affiliated with or endorsed by LinkedIn, Twitter, or X Corp.

## License

MIT License - Feel free to use, modify, and distribute.

## Support

For issues, questions, or contributions, please open an issue in the repository.

---

**Built with ❤️ for ethical social media growth**
