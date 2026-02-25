# MySwaddle Flutter Quick Start

A Flutter widget-based conversion of the React UI now lives in `flutter_app/`.

## Run

```bash
cd flutter_app
flutter pub get
flutter run
```

## Structure

- `lib/main.dart`: App entry point
- `lib/widgets/bottom_nav_shell.dart`: Bottom navigation shell (Tasks, Messages, Home, Rewards, Resources)
- `lib/screens/*`: Screen-level widget conversions
- `lib/widgets/glass_card.dart`: Shared glassmorphism-style card widget
- `lib/theme/app_theme.dart`: Colors and typography tokens adapted from React design tokens
