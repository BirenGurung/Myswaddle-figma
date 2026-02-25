# Flutter Conversion Quick Reference

## 📁 File Structure Overview

```
/
├── FLUTTER_CONVERSION_GUIDE.md    # Complete conversion guide with design tokens
├── COMPONENT_SPECIFICATIONS.ts     # Detailed specs for all UI components
├── SCREEN_LAYOUTS.md              # Screen-by-screen layout documentation
├── src/
│   ├── app/
│   │   ├── models/
│   │   │   └── data-models.ts     # TypeScript data models (convert to Dart)
│   │   ├── design-system/
│   │   │   ├── tokens.ts           # Current design tokens (in use)
│   │   │   └── tokens-documented.ts # Fully documented tokens for Flutter
│   │   ├── components/
│   │   │   ├── Card.tsx
│   │   │   ├── BottomNav.tsx
│   │   │   ├── ProgressBar.tsx
│   │   │   ├── Tabs.tsx
│   │   │   └── Badge.tsx
│   │   └── pages/
│   │       ├── Home.tsx
│   │       ├── Tasks.tsx
│   │       ├── Messages.tsx
│   │       ├── Rewards.tsx
│   │       └── Resources.tsx
```

## 🎨 Design System Quick Reference

### Colors (Hex → Flutter)
```dart
// Primary
const primaryBlue = Color(0xFF0766F1);
const primaryLight = Color(0xFFE8F2FF);

// Accent
const accentMagenta = Color(0xFFC654D8);

// Neutrals
const gray700 = Color(0xFF525252);
const gray500 = Color(0xFF848484);
const white = Color(0xFFFFFFFF);

// Background
const backgroundLight = Color(0xFFF0F4F8);
```

### Typography
```dart
// Font Families
'Varela Round'  // Headings, titles, numbers
'Varela'        // Body text, descriptions

// Semantic Font Sizes
heroTitle: 48px
largeTitle: 40px
pageTitle: 24px
subtitle: 20px       // Section titles like "My Tasks"
caption: 16px        // Card titles
bodyText: 15px       // Standard text
bodyTextSmall: 12px  // Small labels, nav text
buttonText: 16px
```

### Spacing
```dart
xs:   4px
sm:   8px
md:   16px   // DEFAULT spacing
lg:   24px
xl:   32px
2xl:  48px

// Special
safeAreaTop: 56px        // For notch
bottomPadding: 120px     // Clear bottom nav
```

### Border Radius
```dart
sm:   8px
md:   12px
lg:   16px   // DEFAULT for cards
xl:   20px
full: 9999px // Circular
```

## 📱 Screen Routes

```dart
'/' → Home (Dashboard)
'/tasks' → Tasks (Weekly tasks)
'/messages' → Messages (Chat with provider)
'/rewards' → Rewards (Points & redemption)
'/resources' → Resources (Educational content)
```

## 🧩 Key Components to Implement

### 1. Card (Glassmorphic)
```dart
BackdropFilter(
  filter: ImageFilter.blur(sigmaX: 20, sigmaY: 20),
  child: Container(
    decoration: BoxDecoration(
      color: Colors.white.withOpacity(0.7),
      borderRadius: BorderRadius.circular(16),
      border: Border.all(
        color: Colors.white.withOpacity(0.8),
      ),
    ),
  ),
)
```

### 2. Bottom Navigation (5 items)
- Fixed position
- Glassmorphism effect
- Active state: Blue pill background
- Icons: 24px, Labels: 12px
- Safe area aware

### 3. Progress Bar
- Height: 8px
- Gradient fill: Blue to Magenta
- Pill shape (full border radius)

### 4. Tabs
- Horizontal scrollable
- Active: White background with shadow
- Inactive: Transparent

## 📊 Data Models

### Task
```dart
class Task {
  final int id;
  final String title;
  final int points;
  final IconData icon;
  final bool completed;
}
```

### Reward
```dart
class Reward {
  final int id;
  final String title;
  final String description;
  final int points;
  final String icon; // Emoji
}
```

### Resource
```dart
class Resource {
  final int id;
  final String title;
  final String description;
  final IconData icon;
  final String color; // Hex code
  final String type; // 'Article', 'Video', etc.
}
```

### Message
```dart
class Message {
  final int id;
  final String text;
  final String sender; // 'user' or 'nutritionist'
  final String timestamp;
}
```

## 🎯 Critical Implementation Notes

### 1. Glassmorphism Effect
- Use `BackdropFilter` with `ImageFilter.blur`
- Semi-transparent white backgrounds
- Multiple shadow layers
- Border with white tint

### 2. Safe Area Handling
- Top padding: 56px (for notch)
- Bottom: Use `SafeArea` widget
- Content bottom padding: 120px (for bottom nav)

### 3. Touch Targets
- Minimum: 44x44 logical pixels
- Bottom nav items: 64px min width
- Extend tap areas with padding

### 4. Background Blur Orbs
- Decorative only (not interactive)
- Stack with Positioned widgets
- Radial gradients with transparency
- Heavy blur (80px+)
- Different colors per screen

### 5. Animations
- Touch feedback: Scale 0.9-0.98
- Duration: 150-300ms
- Easing: cubic-bezier(0.4, 0, 0.2, 1)

### 6. Typography Usage
- **DON'T** use: h1, h2, h3 (deprecated)
- **DO** use: pageTitle, subtitle, caption, bodyText, bodyTextSmall
- Headings: Varela Round font
- Body: Varela font

## 📦 Required Flutter Packages

```yaml
dependencies:
  flutter:
    sdk: flutter
  
  # State Management
  provider: ^6.0.0  # or riverpod
  
  # Routing
  go_router: ^10.0.0
  
  # Icons
  lucide_icons: ^1.0.0  # Or material_icons
  
  # Fonts
  google_fonts: ^5.0.0  # For Varela Round & Varela
  
  # UI Utilities
  shimmer: ^3.0.0  # For loading states (optional)
```

## 🔍 Sample Data Location

All sample data is in: `/src/app/models/data-models.ts`

Sample data includes:
- `sampleTasks` - Task list
- `sampleRewards` - Rewards list
- `sampleResources` - Educational resources
- `sampleMessages` - Chat messages
- `sampleUserProgress` - User progress data
- `sampleUserStats` - User statistics

## ⚡ Quick Start Checklist

- [ ] Read `FLUTTER_CONVERSION_GUIDE.md` for complete overview
- [ ] Review `SCREEN_LAYOUTS.md` for layout specifications
- [ ] Check `COMPONENT_SPECIFICATIONS.ts` for component details
- [ ] Review data models in `/src/app/models/data-models.ts`
- [ ] Study glassmorphism implementation in Card component
- [ ] Understand safe area handling (56px top, 120px bottom)
- [ ] Review touch target requirements (44px minimum)
- [ ] Set up design tokens file in Flutter
- [ ] Create base components (Card, Button, Badge, etc.)
- [ ] Implement bottom navigation
- [ ] Build screen layouts one by one

## 📐 Layout Pattern

All screens follow this pattern:

```dart
Scaffold(
  body: Stack(
    children: [
      // Background blur orbs (decorative)
      Positioned(...),
      
      // Main scrollable content
      CustomScrollView(
        slivers: [
          // Safe area top padding: 56px
          SliverPadding(
            padding: EdgeInsets.only(top: 56),
            sliver: SliverList(...),
          ),
          // Content with horizontal padding: 24px
          // Bottom padding: 120px
        ],
      ),
      
      // Bottom navigation (fixed)
      Positioned(
        bottom: 0,
        child: BottomNavigation(),
      ),
    ],
  ),
)
```

## 🎨 UI Polish Checklist

- [ ] Glassmorphism on all cards and bottom nav
- [ ] Smooth animations (150-300ms)
- [ ] Touch feedback (scale down on press)
- [ ] Safe area aware (top & bottom)
- [ ] Minimum 44px touch targets
- [ ] Gradient progress bars
- [ ] Background blur orbs per screen
- [ ] Proper font weights (400, 500, 600, 700)
- [ ] Semantic typography (use subtitle, not h3)
- [ ] Consistent spacing (use tokens)

## 🐛 Common Pitfalls to Avoid

1. **Typography**: Don't use h1/h2/h3 - use semantic names
2. **Spacing**: Use design tokens, not magic numbers
3. **Touch Targets**: Ensure 44px minimum
4. **Safe Area**: Account for notch (56px top)
5. **Bottom Nav**: Leave 120px padding in scroll content
6. **Colors**: Use exact hex codes from tokens
7. **Blur**: Don't skip glassmorphism effects
8. **Fonts**: Varela Round for headings, Varela for body

## 📞 Support Files

1. **Complete Guide**: `FLUTTER_CONVERSION_GUIDE.md`
2. **Component Specs**: `COMPONENT_SPECIFICATIONS.ts`
3. **Screen Layouts**: `SCREEN_LAYOUTS.md`
4. **Data Models**: `src/app/models/data-models.ts`
5. **Design Tokens**: `src/app/design-system/tokens-documented.ts`

---

## 💡 Pro Tips

- Start with the design tokens file - get all colors/spacing/typography defined first
- Build the Card component first - it's used everywhere
- Implement bottom navigation early - it affects all screens
- Use Flutter DevTools to verify safe area padding
- Test on multiple device sizes (iPhone SE to Pro Max)
- Glassmorphism is performance-intensive - use wisely
- Keep sample data separate for easy swapping with real API

## 🚀 Recommended Implementation Order

1. ✅ Set up design tokens file
2. ✅ Create base Card component with glassmorphism
3. ✅ Implement bottom navigation
4. ✅ Create other base components (Badge, ProgressBar, Tabs)
5. ✅ Build Home screen (most complex)
6. ✅ Build Tasks screen
7. ✅ Build Messages screen (chat UI)
8. ✅ Build Rewards screen
9. ✅ Build Resources screen
10. ✅ Add animations and polish
11. ✅ Test safe area on real devices
12. ✅ Performance optimization

---

**Ready to start? Begin with `FLUTTER_CONVERSION_GUIDE.md` for the complete picture!**
