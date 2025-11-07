# 💰 Money - Personal Finance Tracker

A production-grade personal finance tracking app built with Expo, React Native, and modern UI/UX principles. Inspired by ShadCN design with a focus on minimal, sleek aesthetics and powerful functionality.

[![Expo](https://img.shields.io/badge/Expo-52.0-000020.svg?style=flat&logo=expo)](https://expo.dev)
[![React Native](https://img.shields.io/badge/React%20Native-0.76-61DAFB.svg?style=flat&logo=react)](https://reactnative.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6.svg?style=flat&logo=typescript)](https://www.typescriptlang.org)
[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](LICENSE)

> ⚡ **Production Ready**: Fully functional app with sample data, ready for EAS build and deployment to iOS/Android app stores.

## ✨ Features

### 🏠 Home Dashboard
- **Net Worth Tracking**: Real-time calculation of total assets across all accounts
- **Account Management**: Track multiple bank accounts with balances, IFSC codes, and custom icons
- **Crypto Portfolio**: Auto-fetched cryptocurrency prices via CoinGecko API with real-time INR/USD conversion
- **Investments**: Custom investment tracking (Mutual Funds, Gold, Stocks, etc.)
- **Receivables**: Track lent amounts with due dates and reminders
- **Monthly & Yearly Statistics**: Beautiful sparkline graphs showing spending trends

### 💳 Transactions
- **Full CRUD Operations**: Add, edit, and delete transactions with swipe gestures
- **Smart Filtering**: Filter by type (Income/Expense/Transfer), category, date range, or tags
- **Instant Search**: Real-time search across descriptions, categories, and tags
- **Auto-tagging**: Rule-based automatic categorization (e.g., "Zomato" → "Food")
- **Transaction History**: Scrollable, paginated list with beautiful UI

### 📊 Insights
- **AI-Powered Analysis**: OpenAI GPT-4 integration for personalized spending insights
- **Category Breakdown**: Visual pie charts and bar graphs showing spending by category
- **Trend Analysis**: Compare current vs. previous month spending with percentage changes
- **Top Expenses**: Identify your biggest spending categories
- **Smart Recommendations**: AI-generated tips for savings and budget optimization

### 📅 Bills & Recurring
- **Bill Management**: Track all recurring bills with frequency settings
- **Smart Reminders**: Push notifications for upcoming bills (configurable days before)
- **Urgency Indicators**: Color-coded bills based on due date proximity
- **Payment Tracking**: Mark bills as paid with automatic history tracking
- **Upcoming Bills Dashboard**: 30-day overview of pending payments

## 🛠 Tech Stack

### Core Framework
- **Expo SDK 52+**: Latest Expo with cutting-edge features
- **React Native 0.76+**: Modern React Native for optimal performance
- **TypeScript**: Full type safety across the entire codebase
- **Expo Router**: File-based routing with native navigation

### State & Data
- **Zustand**: Lightweight, fast state management
- **SQLite**: Local database with migrations and backup/restore
- **React Native Reanimated**: 60fps animations and gestures

### UI & Design
- **ShadCN-inspired Design System**: Minimal, modern, and consistent
- **Lucide React Native**: Beautiful, lightweight icons
- **Custom Components**: Fully typed, reusable UI primitives
- **Dark/Light Theme**: System-aware theme switching
- **Haptic Feedback**: Native haptics for better UX

### APIs & Integrations
- **CoinGecko API**: Real-time cryptocurrency prices
- **OpenAI GPT-4**: AI-powered financial insights
- **Expo Notifications**: Local and scheduled push notifications

### Developer Experience
- **Strict TypeScript**: Zero `any` types, full type safety
- **Module Path Aliases**: Clean imports with `@/` prefix
- **ESLint & Prettier**: Code quality and formatting
- **Git Hooks**: Pre-commit validation

## 📁 Project Structure

```
/money
├── app/
│   ├── (tabs)/
│   │   ├── index.tsx           # Home tab
│   │   ├── transactions.tsx    # Transactions tab
│   │   ├── insights.tsx        # Insights tab
│   │   ├── bills.tsx           # Bills tab
│   │   └── _layout.tsx         # Tab navigation
│   ├── _layout.tsx             # Root layout
│   └── index.tsx               # Entry point
├── components/
│   ├── ui/
│   │   ├── Card.tsx            # Card component
│   │   ├── Button.tsx          # Button component
│   │   ├── Text.tsx            # Typography component
│   │   ├── Input.tsx           # Input component
│   │   └── index.ts            # Barrel export
│   ├── transactions/           # Transaction-specific components
│   ├── insights/               # Insights-specific components
│   └── bills/                  # Bills-specific components
├── store/
│   └── useFinanceStore.ts      # Zustand store
├── lib/
│   ├── api/
│   │   ├── coingecko.ts        # CoinGecko API client
│   │   └── openai.ts           # OpenAI API client
│   ├── hooks/
│   │   ├── useNetWorth.ts      # Net worth calculations
│   │   └── useCryptoFetch.ts   # Crypto price fetching
│   ├── utils/
│   │   └── format.ts           # Formatting utilities
│   ├── database.ts             # SQLite setup
│   └── notifications.ts        # Notification service
├── theme/
│   ├── colors.ts               # Color palette
│   └── index.ts                # Theme system
├── types/
│   └── index.ts                # TypeScript types
└── assets/                     # Icons, logos, images
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm 10+
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (macOS) or Android Emulator

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd money
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env and add your OpenAI API key (optional)
   ```

4. **Start the development server**
   ```bash
   npm start
   ```

5. **Run on device/simulator**
   - Press `i` for iOS
   - Press `a` for Android
   - Press `w` for web (limited functionality)
   - Scan QR code with Expo Go app

## 📱 Building for Production

The app is production-ready and can be deployed immediately. See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed instructions.

### Quick Start

```bash
# Install EAS CLI
npm install -g eas-cli
eas login

# Build for both platforms
npm run build:all

# Or build individually
npm run build:ios
npm run build:android
```

### Before Building

1. **Add App Icons**: Place icon files in `assets/` (see `assets/README.md`)
2. **Configure Project**: Update `app.json` with your bundle identifiers
3. **Set API Keys**: Add OpenAI key to `.env` if using AI insights (optional)

Full deployment guide: [DEPLOYMENT.md](DEPLOYMENT.md)

## 🎨 Design Philosophy

### ShadCN-Inspired Aesthetics
- **Minimal & Clean**: No unnecessary clutter, focus on content
- **Consistent Spacing**: 4px/8px/16px grid system
- **Typography Scale**: Clear hierarchy with 8 font sizes
- **Subtle Shadows**: Elevation without heavy drop shadows
- **Border Radius**: Rounded corners for modern feel

### Color System
- **Light Mode**: High contrast, easy on the eyes
- **Dark Mode**: True black background, OLED-friendly
- **Semantic Colors**: Success (green), Warning (yellow), Destructive (red)
- **Chart Colors**: Distinct, accessible color palette

## 🔐 Data & Privacy

- **Local-First**: All data stored locally in SQLite
- **No Cloud Sync** (by default): Your data stays on your device
- **Backup/Restore**: JSON export for manual backups
- **No Analytics**: Zero tracking or data collection

## 🧪 Testing

```bash
# Run tests
npm test

# Run linter
npm run lint

# Type check
npx tsc --noEmit
```

## 📝 Environment Variables

Create a `.env` file based on `.env.example`:

```env
EXPO_PUBLIC_OPENAI_API_KEY=your_openai_api_key_here
```

**Note**: OpenAI API key is optional. The app will use mock insights if not provided.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.

## 🙏 Acknowledgments

- **ShadCN UI**: Design inspiration
- **CoinGecko**: Cryptocurrency data
- **OpenAI**: AI-powered insights
- **Expo Team**: Amazing framework and tools

## 📧 Support

For issues and feature requests, please use the GitHub issue tracker.

---

Built with ❤️ using Expo and React Native
