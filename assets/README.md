# Assets Directory

This directory contains all the app assets including icons, images, and splash screens.

## Required Assets for Production

Before building for production, you need to add the following image assets:

### 1. App Icon (icon.png)
- **Size**: 1024x1024px
- **Format**: PNG with transparency
- **Purpose**: Used for iOS App Store and as base for all icon sizes

### 2. Adaptive Icon (Android)
- **Foreground**: adaptive-icon.png (1024x1024px)
- **Background**: Set to #000000 (black) in app.json
- **Purpose**: Android adaptive icon system

### 3. Splash Screen (splash.png)
- **Size**: 1284x2778px (or similar 9:19.5 aspect ratio)
- **Format**: PNG with transparency
- **Background**: #000000 (black)
- **Purpose**: Launch screen shown while app loads

### 4. Notification Icon (notification-icon.png)
- **Size**: 96x96px
- **Format**: PNG, white icon with transparency
- **Purpose**: Android notification icon

### 5. Favicon (favicon.png)
- **Size**: 48x48px or 64x64px
- **Format**: PNG or ICO
- **Purpose**: Web version favicon

## How to Add Icons

### Option 1: Generate with Expo
```bash
# Install the icon generator
npx expo install @expo/image-utils

# Place a 1024x1024 icon.png in this directory
# Run expo prebuild to generate all sizes
npx expo prebuild --clean
```

### Option 2: Use Icon Generator Tools
- [Expo Icon Builder](https://icon.kitchen/)
- [App Icon Generator](https://www.appicon.co/)
- [Adaptive Icon Tool](https://adapticon.tooo.io/)

### Option 3: Temporary Placeholder
For testing, you can use a simple colored square:
- Create a 1024x1024 image with your brand color
- Add text "Money" in the center
- Save as PNG with transparency

## Current Status

⚠️ **PLACEHOLDER ICONS**: The app currently uses placeholder references. Replace these with actual designed icons before production deployment.

## Design Guidelines

### Icon Design
- **Simple & Recognizable**: Use a simple dollar sign ($) or money bag symbol
- **High Contrast**: Ensure visibility on both light and dark backgrounds
- **No Text**: Avoid text in the icon (especially for small sizes)
- **Consistent Style**: Match the app's minimal, modern aesthetic

### Colors
- **Primary**: #000000 (Black) for dark theme
- **Accent**: #FAFAFA (White) for light theme
- **Highlight**: #10B981 (Green) for success/money theme

## Testing Icons

After adding icons, test with:
```bash
npm start
# Press 'i' for iOS or 'a' for Android
```

Check:
- [ ] Home screen icon appears correctly
- [ ] Splash screen displays without artifacts
- [ ] Notification icon is visible (Android)
- [ ] Icon scales well at different sizes
