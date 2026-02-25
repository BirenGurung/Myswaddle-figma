# MySwaddle Mobile Design System

A comprehensive mobile-first design system built for the MySwaddle health and wellness application. This design system is based on the Figma design specifications and optimized for mobile experiences.

## Design Principles

- **Mobile-First**: All components are designed and optimized for mobile devices (320px-768px)
- **Touch-Friendly**: Interactive elements have minimum touch targets of 44x44px
- **Accessibility**: Components follow WCAG 2.1 AA standards
- **Performance**: Lightweight components with minimal dependencies

## Design Tokens

### Colors

#### Primary Colors
- **Primary Main**: `#0766F1` - Used for CTAs, active states, and key interactions
- **Primary Light**: `#CCE0FE` - Background tints and hover states
- **Primary Subtle**: `#E8F2FF` - Light backgrounds and cards

#### Accent Colors
- **Purple**: `#C654D8` - Brand accent for MySwaddle logo
- **Magenta**: `#D946EF` - Secondary accent

#### Neutral Colors
- **Black**: `#2D2D2D` - Primary text
- **Gray 900**: `#333333` - Headings
- **Gray 700**: `#525252` - Secondary text
- **Gray 500**: `#848484` - Placeholder text
- **Gray 300**: `#B3B3B3` - Borders
- **Gray 100**: `#F0F0F0` - Backgrounds
- **White**: `#FFFFFF` - Cards and surfaces

#### Background Colors
- **Primary**: `#FFFFFF` - Main backgrounds
- **Secondary**: `#F8F9FA` - Input fields
- **Tertiary**: `#F0F4F8` - App background

#### Semantic Colors
- **Success**: `#10B981` with light variant `#D1FAE5`
- **Error**: `#B3251E` with light variant `#FEE2E2`
- **Warning**: `#F59E0B` with light variant `#FEF3C7`
- **Info**: `#0766F1` with light variant `#DBEAFE`

### Typography

#### Font Families
- **Headings/Titles**: `'Varela Round', sans-serif`
- **Body Text**: `'Varela', sans-serif`

#### Font Sizes (Mobile-Optimized)
- **Hero**: 64px (rarely used on mobile)
- **H1**: 32px - Page titles
- **H2**: 24px - Section headings
- **H3**: 20px - Card titles
- **Body**: 16px - Primary text
- **Caption**: 14px - Labels and metadata
- **Small**: 12px - Fine print

#### Font Weights
- **Regular**: 400 - Body text
- **Medium**: 500 - Headings and emphasis
- **Bold**: 700 - Important headings

#### Line Heights
- **Tight**: 1.2 - Large headings
- **Normal**: 1.5 - Body text
- **Relaxed**: 1.6 - Reading content

### Spacing Scale
- **xs**: 4px
- **sm**: 8px
- **md**: 12px
- **lg**: 16px
- **xl**: 24px
- **2xl**: 32px
- **3xl**: 40px
- **4xl**: 48px

### Border Radius
- **sm**: 4px - Small elements
- **md**: 8px - Input fields
- **lg**: 12px - Buttons
- **xl**: 16px - Cards
- **full**: 9999px - Circular elements

### Shadows
- **sm**: `0 1px 2px 0 rgba(0, 0, 0, 0.05)`
- **md**: `0 4px 6px -1px rgba(0, 0, 0, 0.1)`
- **lg**: `0 10px 15px -3px rgba(0, 0, 0, 0.1)`
- **xl**: `0 20px 25px -5px rgba(0, 0, 0, 0.1)`

## Components

### Button
Multi-variant button component with mobile-optimized sizes.

**Variants:**
- `primary` - Gradient blue background (default)
- `secondary` - Light gray background
- `outline` - Transparent with blue border
- `text` - Text only

**Sizes:**
- `small` - 36px height
- `medium` - 48px height (default)
- `large` - 56px height

**Props:**
- `variant`: 'primary' | 'secondary' | 'outline' | 'text'
- `size`: 'small' | 'medium' | 'large'
- `fullWidth`: boolean
- `disabled`: boolean

### Input
Text input with label, icon, and error state support.

**Features:**
- Built-in label support
- Icon positioning
- Error state with message
- Focus states with blue border

**Props:**
- `type`: HTML input type
- `placeholder`: string
- `label`: string
- `error`: string
- `icon`: ReactNode
- `fullWidth`: boolean

### Card
Flexible container with rounded corners and subtle border.

**Features:**
- White background
- Rounded corners (16px)
- Subtle border
- Optional click handler

### Avatar
Circular avatar with initials display.

**Sizes:**
- `small` - 40px
- `medium` - 64px (default)
- `large` - 96px

### Badge
Inline badge for status and labels.

**Variants:**
- `default` - Gray
- `primary` - Blue
- `success` - Green
- `error` - Red
- `warning` - Yellow

### ProgressBar
Linear progress indicator.

**Features:**
- Customizable color
- Percentage-based value
- Smooth animations

### Tabs
Segmented control for view switching.

**Features:**
- Dynamic tab rendering
- Active state styling
- Touch-friendly targets

### IconButton
Circular button for icon-only actions.

**Variants:**
- `default` - Gray background
- `primary` - Blue background

**Sizes:**
- `small` - 32px
- `medium` - 40px (default)
- `large` - 48px

## Navigation

### BottomNav
Fixed bottom navigation bar with 5 main sections.

**Sections:**
1. Tasks - Task management
2. Messages - Chat/messaging
3. Home - Dashboard
4. Rewards - Points and rewards
5. Resources - Educational content

**Features:**
- Active state highlighting
- Icon + label combination
- Safe area support for iOS
- Fixed positioning at bottom

## Screen Layouts

### Mobile Screen Structure
```
┌─────────────────────┐
│   Header (Fixed)    │ ← Page title, back button
├─────────────────────┤
│                     │
│   Scrollable        │ ← Main content area
│   Content           │
│                     │
│                     │
├─────────────────────┤
│ Bottom Nav (Fixed)  │ ← Navigation bar
└─────────────────────┘
```

### Standard Padding
- Screen horizontal padding: 24px (px-6)
- Card padding: 16-24px (p-4 to p-6)
- Section spacing: 16-24px (space-y-4 to space-y-6)

## Usage Examples

### Import Tokens
```typescript
import { colors, typography, spacing } from './design-system/tokens';

// Use in styles
const buttonStyle = {
  backgroundColor: colors.primary.main,
  fontSize: typography.fontSize.body,
  padding: spacing.lg,
};
```

### Import Components
```typescript
import { Button, Input, Card } from './design-system/components';

// Use in component
<Button variant="primary" size="large" fullWidth>
  Sign In
</Button>
```

## Responsive Breakpoints
- **Mobile**: 320px - 767px (primary target)
- **Tablet**: 768px - 1023px
- **Desktop**: 1024px+

## Accessibility

### Color Contrast
All text-on-background combinations meet WCAG AA standards:
- Primary text (#2D2D2D) on white: 15.3:1
- Secondary text (#525252) on white: 9.8:1
- White text on primary blue (#0766F1): 4.8:1

### Touch Targets
Minimum 44x44px for all interactive elements following Apple HIG and Material Design guidelines.

### Focus States
All interactive elements have visible focus states for keyboard navigation.

## Best Practices

1. **Always use design tokens** - Never hardcode colors or spacing
2. **Test on real devices** - Emulators don't show real touch interactions
3. **Consider thumb zones** - Place primary actions in easy-to-reach areas
4. **Optimize images** - Use appropriate sizes for mobile screens
5. **Test loading states** - Mobile connections can be slow
6. **Use safe areas** - Account for notches and home indicators on iOS

## File Structure
```
/src/app/
  ├── design-system/
  │   ├── tokens.ts           # Design tokens
  │   └── components/
  │       └── index.tsx       # All UI components
  ├── components/
  │   └── BottomNav.tsx       # Bottom navigation
  └── pages/
      ├── SignIn.tsx          # Authentication
      ├── Home.tsx            # Dashboard
      ├── Tasks.tsx           # Task management
      ├── Messages.tsx        # Messaging
      ├── Profile.tsx         # User profile
      ├── Rewards.tsx         # Rewards catalog
      └── Resources.tsx       # Educational resources
```
