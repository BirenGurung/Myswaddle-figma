# MySwaddle Flutter Conversion Guide

## Overview
MySwaddle is a mobile-first health app for expecting mothers. This document provides a comprehensive guide for converting the React codebase to Flutter.

## App Architecture

### Navigation Structure
The app uses bottom navigation with 5 main screens:
1. **Home** (/) - Dashboard with progress tracking
2. **Tasks** (/tasks) - Weekly task management
3. **Messages** (/messages) - Chat with healthcare provider
4. **Rewards** (/rewards) - Points and rewards system
5. **Resources** (/resources) - Educational content library

### Design System Philosophy
- **Mobile-First**: Designed for iOS/Android native feel
- **Touch-Optimized**: Minimum 44px touch targets
- **Glassmorphism**: Semi-transparent backgrounds with backdrop blur
- **Responsive**: Optimized for 375px-428px width (iPhone sizes)

## Design Tokens

### Colors
```dart
// Primary Colors
const Color primaryMain = Color(0xFF0766F1);
const Color primaryLight = Color(0xFFE8F2FF);
const Color primaryDark = Color(0xFF0552C7);

// Accent Colors
const Color accentMagenta = Color(0xFFC654D8);
const Color accentPurple = Color(0xFF9333EA);

// Neutral Colors
const Color neutralBlack = Color(0xFF000000);
const Color neutralGray900 = Color(0xFF171717);
const Color neutralGray700 = Color(0xFF525252);
const Color neutralGray500 = Color(0xFF848484);
const Color neutralGray300 = Color(0xFFD4D4D4);
const Color neutralGray100 = Color(0xFFF5F5F5);
const Color neutralWhite = Color(0xFFFFFFFF);

// Background
const Color backgroundLight = Color(0xFFF0F4F8);

// Status Colors
const Color success = Color(0xFF10B981);
const Color warning = Color(0xFFF59E0B);
const Color error = Color(0xFFEF4444);
const Color errorLight = Color(0xFFFEE2E2);
```

### Typography
```dart
// Font Families
const String fontFamilyHeading = 'Varela Round';
const String fontFamilyBody = 'Varela';

// Font Sizes (Semantic Names)
const double heroTitle = 48.0;      // Large hero text
const double largeTitle = 40.0;     // Page hero titles
const double pageTitle = 24.0;      // Page headers
const double subtitle = 20.0;       // Section titles
const double caption = 16.0;        // Card titles, labels
const double bodyText = 15.0;       // Standard body text
const double bodyTextSmall = 12.0;  // Small labels, nav text
const double buttonText = 16.0;     // Button labels

// Font Weights
const FontWeight regular = FontWeight.w400;
const FontWeight medium = FontWeight.w500;
const FontWeight semiBold = FontWeight.w600;
const FontWeight bold = FontWeight.w700;

// Line Heights
const double lineHeightTight = 1.2;
const double lineHeightNormal = 1.5;
const double lineHeightRelaxed = 1.6;
```

### Spacing
```dart
const double spacingXs = 4.0;
const double spacingSm = 8.0;
const double spacingMd = 16.0;
const double spacingLg = 24.0;
const double spacingXl = 32.0;
const double spacing2xl = 48.0;
```

### Border Radius
```dart
const double radiusSm = 8.0;
const double radiusMd = 12.0;
const double radiusLg = 16.0;
const double radiusXl = 20.0;
const double radiusFull = 9999.0;
```

## Component Patterns

### Card Component
**Visual Properties:**
- Background: Semi-transparent white (rgba(255, 255, 255, 0.7))
- Backdrop filter: blur(20px) saturate(180%)
- Border: 1px solid rgba(255, 255, 255, 0.8)
- Shadow: Multi-layered soft shadows
- Border radius: 16px
- Padding: 16px (default)

**Flutter Implementation Hint:**
Use `BackdropFilter` with `ImageFilter.blur` for glassmorphism effect.

### Bottom Navigation
**Properties:**
- Fixed position at bottom
- Safe area aware (accounts for iPhone notch)
- Glassmorphism effect
- Active state: Blue background pill with icon color change
- Icons: 24px, stroke weight 2-2.5
- Labels: bodyTextSmall (12px)
- Touch target: 64px minimum width

### Progress Bar
**Properties:**
- Height: 8px
- Border radius: Full (pill shape)
- Background: #E5E7EB
- Fill: Linear gradient (primaryMain to accentMagenta)
- Animated fill

### Tabs Component
**Properties:**
- Horizontal scrollable
- Active tab: White background with shadow
- Inactive: Transparent
- Border radius: 12px
- Padding: 12px 20px
- Font size: bodyText (15px)

### Badge Component
**Variants:**
- success: Green background
- warning: Orange background
- error: Red tint background
- Points: Blue background

## Screen Layouts

### Home Screen Structure
```
AppBar (with safe area padding: 56px top)
  └─ Title: "Home"

ScrollView
  ├─ Greeting Section
  │   ├─ Welcome text
  │   └─ User name
  │
  ├─ Journey Card (Glassmorphic)
  │   ├─ Title: "My Swaddle Wellness Journey"
  │   ├─ Week indicator
  │   ├─ Progress text
  │   └─ Badge
  │
  ├─ Stats Grid (3 columns)
  │   ├─ Tasks Done
  │   ├─ Points
  │   └─ Weeks Left
  │
  ├─ My Tasks Section
  │   ├─ Section header with "See All" link
  │   └─ Task cards list
  │
  └─ Bottom padding: 120px (for bottom nav)

Bottom Navigation (Fixed, Glassmorphic)
```

### Tasks Screen Structure
```
AppBar (56px top padding)
  └─ Title: "My Tasks"

ScrollView
  ├─ Journey Header
  │   ├─ Breadcrumb
  │   ├─ Title: "My Tasks"
  │   └─ Week indicator
  │
  ├─ Progress Card
  │   ├─ Progress text
  │   ├─ Progress bar
  │   └─ Completion message
  │
  ├─ Tabs (This Week / All Tasks)
  │
  └─ Tasks List
      └─ Task Cards (icon, title, points)
```

### Messages Screen Structure
```
AppBar (56px top padding, with back button)
  ├─ Back button
  ├─ Avatar
  ├─ Name: "Sarah Martinez"
  └─ Subtitle: "Nutritionist"

Messages List (ScrollView)
  └─ Message Bubbles
      ├─ User messages (right-aligned, blue)
      └─ Provider messages (left-aligned, gray)

Input Area (Fixed bottom)
  ├─ Text input field
  └─ Send button
```

### Rewards Screen Structure
```
AppBar (56px top padding)
  └─ Title: "Rewards"

ScrollView
  ├─ Balance Card (Gradient background)
  │   ├─ Icon
  │   ├─ Points display (large)
  │   └─ "points available" text
  │
  ├─ Stats Grid (2 columns)
  │   ├─ Lifetime Points
  │   └─ Pending Requests
  │
  ├─ Tabs (Rewards / History)
  │
  └─ Rewards List
      └─ Reward Cards
          ├─ Icon
          ├─ Title
          ├─ Description
          ├─ Points required
          └─ Request button
```

### Resources Screen Structure
```
AppBar (56px top padding)
  └─ Title: "Resources"

ScrollView
  ├─ Search Bar
  │
  ├─ Featured Card (Gradient)
  │   ├─ Icon
  │   ├─ "FEATURED" label
  │   ├─ Title
  │   └─ Description
  │
  ├─ Section Header: "All Resources"
  │
  └─ Resources List
      └─ Resource Cards
          ├─ Icon with colored background
          ├─ Title
          ├─ Type badge
          └─ Description
```

## Data Models

### Task Model
```dart
class Task {
  final int id;
  final String title;
  final int points;
  final IconData icon;
  final bool completed;
  
  Task({
    required this.id,
    required this.title,
    required this.points,
    required this.icon,
    this.completed = false,
  });
}
```

### Reward Model
```dart
class Reward {
  final int id;
  final String title;
  final String description;
  final int points;
  final String icon;
  
  Reward({
    required this.id,
    required this.title,
    required this.description,
    required this.points,
    required this.icon,
  });
}
```

### Resource Model
```dart
class Resource {
  final int id;
  final String title;
  final String description;
  final IconData icon;
  final String color;
  final String type;
  
  Resource({
    required this.id,
    required this.title,
    required this.description,
    required this.icon,
    required this.color,
    required this.type,
  });
}
```

### Message Model
```dart
class Message {
  final int id;
  final String text;
  final String sender; // 'user' or 'nutritionist'
  final String timestamp;
  
  Message({
    required this.id,
    required this.text,
    required this.sender,
    required this.timestamp,
  });
}
```

## Special UI Effects

### Glassmorphism Effect (Flutter)
```dart
BackdropFilter(
  filter: ImageFilter.blur(sigmaX: 20, sigmaY: 20),
  child: Container(
    decoration: BoxDecoration(
      color: Colors.white.withOpacity(0.7),
      borderRadius: BorderRadius.circular(16),
      border: Border.all(
        color: Colors.white.withOpacity(0.8),
        width: 1,
      ),
      boxShadow: [
        BoxShadow(
          color: Colors.black.withOpacity(0.05),
          blurRadius: 16,
          offset: Offset(0, 4),
        ),
        BoxShadow(
          color: Colors.white.withOpacity(0.8),
          blurRadius: 0,
          offset: Offset(0, -1),
          spreadRadius: 0,
          blurStyle: BlurStyle.inner,
        ),
      ],
    ),
    child: child,
  ),
)
```

### Gradient Backgrounds
Several cards use gradient backgrounds:
- Journey Card: `from-[#E8F2FF] to-[#CCE0FE]` (light blue gradient)
- Balance Card: `from-[#E8F2FF] to-[#CCE0FE]` (light blue gradient)

### Background Blur Orbs
Each screen has decorative blur orbs in the background:
- Fixed position
- Large size (350-380px)
- Radial gradients with transparency
- Heavy blur (75-85px)
- Different colors per screen (blue, purple, gold, teal, etc.)

## Interaction Patterns

### Touch Feedback
- Buttons: `active:scale-90` (scale down to 0.9 on press)
- Cards: `active:scale-[0.98]` (slight scale down)
- Navigation items: `active:scale-90`
- All with cubic-bezier easing

### Transitions
- Duration: 150-300ms
- Easing: cubic-bezier(0.4, 0, 0.2, 1)

### Safe Areas
- Top padding: 56px (accounts for notch)
- Bottom padding: 120px in scroll content (accounts for bottom nav)
- Bottom nav uses: `max(8px, env(safe-area-inset-bottom))`

## Device Frame (Optional)
The app includes an iPhone-style device frame for preview purposes. This is NOT needed in Flutter - Flutter will render natively on devices.

## Assets Required
- Font: Varela Round (for headings)
- Font: Varela (for body text)
- Icons: Use Flutter's material icons or lucide_icons package

## State Management Recommendation
For Flutter conversion:
- Use Provider or Riverpod for state management
- Separate business logic into services
- Use repositories for data management

## Navigation Implementation
Use Flutter's bottom navigation bar with named routes:
- `/` → Home
- `/tasks` → Tasks
- `/messages` → Messages
- `/rewards` → Rewards
- `/resources` → Resources

## Key Differences from Web
1. No hover states (mobile only)
2. Touch-optimized (minimum 44px targets)
3. Safe area aware
4. Native scrolling physics
5. Platform-specific behaviors

## Testing Checklist
- [ ] Test on various iPhone sizes (SE, 13, 13 Pro Max)
- [ ] Test on various Android sizes
- [ ] Verify safe area handling
- [ ] Test scroll performance
- [ ] Verify touch target sizes
- [ ] Test glassmorphism rendering performance
- [ ] Verify gradient rendering
- [ ] Test navigation transitions
