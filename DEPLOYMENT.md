# 🚀 Deployment Guide

Complete guide to deploy the Money Finance Tracker app to production.

## Prerequisites

Before deploying, ensure you have:

- [ ] Node.js 18+ and npm 10+
- [ ] An Expo account ([expo.dev](https://expo.dev))
- [ ] EAS CLI installed globally: `npm install -g eas-cli`
- [ ] iOS Developer Account (for iOS deployment)
- [ ] Google Play Developer Account (for Android deployment)

## Initial Setup

### 1. Install EAS CLI

```bash
npm install -g eas-cli
eas login
```

### 2. Configure EAS Project

```bash
# Initialize EAS project
eas build:configure

# Update your project ID in app.json
# Replace "money-finance-tracker" with your actual project ID
```

### 3. Add App Icons

Before building, add proper app icons to the `assets/` directory:

- `icon.png` (1024x1024px)
- `adaptive-icon.png` (1024x1024px, Android)
- `splash.png` (1284x2778px)

See `assets/README.md` for detailed instructions.

### 4. Environment Variables (Optional)

If using OpenAI API:

```bash
# Create .env file
echo "EXPO_PUBLIC_OPENAI_API_KEY=your_key_here" > .env

# Add to EAS secrets
eas secret:create --scope project --name EXPO_PUBLIC_OPENAI_API_KEY --value your_key_here
```

## Building for Production

### Android Build (APK for testing)

```bash
# Build APK for testing
npm run build:android

# Or with EAS CLI
eas build --platform android --profile preview
```

### Android Build (AAB for Play Store)

```bash
# Build for Play Store
eas build --platform android --profile production
```

### iOS Build

```bash
# Build for TestFlight/App Store
npm run build:ios

# Or with EAS CLI
eas build --platform ios --profile production
```

### Build Both Platforms

```bash
npm run build:all
```

## Testing Builds

### Android Testing

1. Download the APK from EAS build page
2. Install on Android device:
   ```bash
   adb install path/to/app.apk
   ```
3. Or share the build link for others to download

### iOS Testing

1. Submit to TestFlight via EAS Submit:
   ```bash
   eas submit --platform ios
   ```
2. Invite testers via App Store Connect
3. Testers install via TestFlight app

## Submitting to Stores

### Google Play Store

1. Build production AAB:
   ```bash
   eas build --platform android --profile production
   ```

2. Submit to Google Play:
   ```bash
   eas submit --platform android
   ```

3. Or manually upload to [Google Play Console](https://play.google.com/console)

### Apple App Store

1. Build production IPA:
   ```bash
   eas build --platform ios --profile production
   ```

2. Submit to App Store:
   ```bash
   eas submit --platform ios
   ```

3. Complete app information in [App Store Connect](https://appstoreconnect.apple.com)

## Post-Deployment Checklist

- [ ] Test on real devices (iOS & Android)
- [ ] Verify all tabs load correctly
- [ ] Test CRUD operations (transactions, accounts, bills)
- [ ] Verify notifications work (bill reminders)
- [ ] Test dark/light theme switching
- [ ] Check crypto price fetching
- [ ] Test AI insights generation
- [ ] Verify SQLite database persistence
- [ ] Test backup/restore functionality
- [ ] Check performance on low-end devices

## Common Issues & Solutions

### Build Failures

**Error: Missing credentials**
```bash
# Clear and regenerate credentials
eas credentials
```

**Error: TypeScript errors**
```bash
# Run typecheck before building
npm run typecheck
```

### Runtime Issues

**Database not initializing**
- Check SQLite plugin is properly configured
- Verify expo-sqlite is in dependencies
- Check initialization in app/_layout.tsx

**Notifications not working**
- Verify permissions in app.json
- Test notification permissions on device
- Check expo-notifications plugin configuration

**Icons not displaying**
- Ensure all icon files exist in assets/
- Run `expo prebuild --clean` to regenerate
- Check app.json icon paths

## Performance Optimization

### Before Production

1. **Enable Hermes** (included by default in Expo 52)
2. **Optimize images**:
   ```bash
   # Install image optimizer
   npm install -g expo-optimize
   expo-optimize
   ```

3. **Analyze bundle size**:
   ```bash
   npx react-native-bundle-visualizer
   ```

4. **Remove console.logs**:
   - Use Babel transform to strip in production
   - Or search and remove manually

## Monitoring & Analytics

### Recommended Services

1. **Sentry** (Error tracking):
   ```bash
   npm install @sentry/react-native
   eas build --platform all
   ```

2. **Expo Analytics** (Usage metrics):
   - Built into Expo dashboard
   - View under Project > Analytics

3. **Firebase Analytics**:
   ```bash
   npm install firebase
   # Configure in app.json
   ```

## Updates Over-The-Air (OTA)

For minor updates without rebuilding:

```bash
# Publish update
eas update --branch production --message "Bug fixes"

# Users receive update automatically
```

Note: OTA only works for JavaScript/TypeScript changes, not native code.

## Versioning

Before each release:

1. Update version in `package.json`
2. Update version in `app.json`:
   ```json
   {
     "expo": {
       "version": "1.1.0",
       "android": {
         "versionCode": 2
       },
       "ios": {
         "buildNumber": "2"
       }
     }
   }
   ```

3. Tag release in git:
   ```bash
   git tag v1.1.0
   git push --tags
   ```

## Support & Resources

- [Expo Documentation](https://docs.expo.dev)
- [EAS Build Guide](https://docs.expo.dev/build/introduction/)
- [App Store Guidelines](https://developer.apple.com/app-store/review/guidelines/)
- [Google Play Policies](https://play.google.com/about/developer-content-policy/)

## Need Help?

- Expo Discord: [discord.gg/expo](https://discord.gg/expo)
- GitHub Issues: Create an issue in the repository
- Stack Overflow: Tag with `expo` and `react-native`

---

**Ready to deploy!** Follow the steps above and your app will be live in no time. 🎉
