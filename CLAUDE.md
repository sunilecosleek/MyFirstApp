# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

MyFirstApp is a React Native mobile app built with Expo (SDK 53), React 19, and TypeScript. It currently implements a phone number verification screen with OTP flow, targeting iOS, Android, and web.

## Commands

```bash
npm start              # Start Expo dev server
npm run ios            # Run on iOS simulator
npm run android        # Run on Android emulator
npm run web            # Run in browser
```

No test runner, linter, or formatter is configured.

## Architecture

- **Expo Router** with file-based routing in `app/`
- `app/_layout.tsx` — Root layout (stack navigator, font loading, theme)
- `app/index.tsx` — Main screen (phone verification UI)
- `index.js` — Expo entry point (`registerRootComponent`)
- React Native New Architecture is enabled (`newArchEnabled: true` in app.json)

## Styling & Design System

- Dark theme with lime green accent (`#BCFB6C`)
- 4-point spacing unit (`SP = 4`)
- `StyleSheet.create()` for all styles; dynamic values use inline styles
- Animations use React Native `Animated` API (shimmer effects, border animations)
- Gradient text via `MaskedView` + `LinearGradient`

## Dependencies

Several packages used in code (expo-router, expo-font, react-native-reanimated, lucide-react-native, etc.) are provided transitively through Expo and not explicitly listed in package.json.
