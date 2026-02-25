# Screen Layout Documentation for Flutter Conversion

This document provides detailed layout specifications for each screen in the MySwaddle app.

## Common Layout Elements

### App Bar Structure
All screens share a common app bar pattern:
- **Height**: Auto (based on content)
- **Top Padding**: 56px (accounts for safe area/notch)
- **Background**: White (#FFFFFF)
- **Border Bottom**: 1px solid #F5F5F5
- **Title Alignment**: Center
- **Title Style**: 
  - Font: Varela Round
  - Size: 24px (pageTitle)
  - Color: Black

### Safe Area Padding
- **Top**: 56px (for notch/status bar)
- **Bottom**: Handled by SafeArea widget
- **Content Bottom Padding**: 120px (to clear bottom navigation)

### Scrolling Behavior
- All screens use vertical scrolling
- Scroll container should cover full viewport height
- Content has bottom padding to clear bottom navigation

---

## 1. HOME SCREEN (`/`)

### Layout Hierarchy
```
Container (background: #F0F4F8)
└─ SafeArea
   ├─ AppBar (fixed)
   │  └─ "Home"
   │
   ├─ ScrollView
   │  ├─ Greeting Section (px: 24, pt: 24)
   │  │  ├─ "Good morning"
   │  │  └─ "Emma" (bold, larger)
   │  │
   │  ├─ Journey Card (Glassmorphic, gradient background)
   │  │  ├─ Section Title: "My Swaddle Wellness Journey"
   │  │  ├─ Week Badge
   │  │  │  ├─ Icon (Calendar, 16px)
   │  │  │  └─ "Week 7"
   │  │  ├─ Progress Text: "70% of weekly tasks done"
   │  │  └─ Badge: "2 days behind"
   │  │
   │  ├─ Stats Grid (3 columns, gap: 16px)
   │  │  ├─ Card 1: Tasks Done
   │  │  │  ├─ Icon (Check, blue)
   │  │  │  ├─ Number: "12" (large, bold, blue)
   │  │  │  └─ Label: "Tasks Done" (small, gray)
   │  │  │
   │  │  ├─ Card 2: Points
   │  │  │  ├─ Icon (Star, blue)
   │  │  │  ├─ Number: "340" (large, bold, blue)
   │  │  │  └─ Label: "Points" (small, gray)
   │  │  │
   │  │  └─ Card 3: Weeks Left
   │  │     ├─ Icon (Calendar, blue)
   │  │     ├─ Number: "33" (large, bold, blue)
   │  │     └─ Label: "Weeks Left" (small, gray)
   │  │
   │  ├─ My Tasks Section
   │  │  ├─ Header (flexbox, space-between)
   │  │  │  ├─ Title: "My Tasks" (subtitle style)
   │  │  │  └─ Link: "See All →" (blue)
   │  │  │
   │  │  └─ Tasks List (vertical, gap: 12px)
   │  │     ├─ Task Card 1
   │  │     │  ├─ Icon (48×48, blue bg, rounded)
   │  │     │  ├─ Title (16px, medium)
   │  │     │  └─ Points: "+25 pts" (blue)
   │  │     │
   │  │     ├─ Task Card 2
   │  │     └─ Task Card 3
   │  │
   │  └─ Bottom Padding (120px)
   │
   └─ Bottom Navigation (fixed)
```

### Dimensions
- **Screen Width**: 375-428px (responsive)
- **Horizontal Padding**: 24px
- **Vertical Spacing between sections**: 32px
- **Card Gaps**: 16px
- **Stats Grid Columns**: 3 (equal width)

### Key Measurements
- Greeting top padding: 24px
- Journey card margin-bottom: 24px
- Stats grid gap: 16px
- Section title to content: 24px
- Task cards gap: 12px

---

## 2. TASKS SCREEN (`/tasks`)

### Layout Hierarchy
```
Container (background: #F0F4F8)
└─ SafeArea
   ├─ AppBar (fixed)
   │  └─ "My Tasks"
   │
   ├─ ScrollView
   │  ├─ Journey Header (px: 24, pt: 24)
   │  │  ├─ Breadcrumb Button
   │  │  │  ├─ Text: "MY SWADDLE WELLNESS JOURNEY"
   │  │  │  └─ ChevronDown icon
   │  │  ├─ Title: "My Tasks" (subtitle, 20px)
   │  │  └─ Subtitle: "Week 7 of 40" (gray)
   │  │
   │  ├─ Progress Card (gradient background)
   │  │  ├─ Header (flexbox, space-between)
   │  │  │  ├─ "Your Progress"
   │  │  │  └─ "5/5 tasks"
   │  │  ├─ Progress Bar (100%)
   │  │  └─ Message: "Amazing! You're all caught up..."
   │  │
   │  ├─ Tabs
   │  │  ├─ "This Week" (active)
   │  │  └─ "All Tasks"
   │  │
   │  └─ Tasks List (vertical, gap: 16px)
   │     ├─ Task Card 1
   │     │  ├─ Icon (48×48, colored bg)
   │     │  ├─ Title
   │     │  └─ Points badge
   │     ├─ Task Card 2
   │     ├─ Task Card 3
   │     ├─ Task Card 4
   │     └─ Task Card 5
   │
   └─ Bottom Navigation (fixed)
```

### Dimensions
- **Horizontal Padding**: 24px
- **Section Spacing**: 24px
- **Task Card Gap**: 16px
- **Tabs Margin**: 24px (top & bottom)

---

## 3. MESSAGES SCREEN (`/messages`)

### Layout Hierarchy
```
Container (background: #F0F4F8)
└─ SafeArea
   ├─ Custom AppBar (with back button)
   │  ├─ Back Button (left, 44×44 touch target)
   │  ├─ Provider Info (center)
   │  │  ├─ Avatar (40×40, circular)
   │  │  ├─ Name: "Sarah Martinez" (medium)
   │  │  └─ Role: "Nutritionist" (small, gray)
   │  └─ (optional menu button right)
   │
   ├─ Messages List (ScrollView, inverted)
   │  ├─ Timestamp (center, small, gray)
   │  ├─ Message Bubble (provider)
   │  │  ├─ Background: #F5F5F5
   │  │  ├─ Text: Black
   │  │  └─ Align: Left
   │  ├─ Message Bubble (provider)
   │  └─ Message Bubble (user)
   │     ├��� Background: #0766F1
   │     ├─ Text: White
   │     └─ Align: Right
   │
   └─ Input Area (fixed bottom)
      ├─ Background: White
      ├─ Border Top: 1px #E5E7EB
      ├─ Padding: 12px 16px
      ├─ SafeArea Bottom
      └─ Row
         ├─ Text Input (flex: 1)
         └─ Send Button (44×44, circular, blue)
```

### Dimensions
- **AppBar Height**: ~88px (with padding)
- **Avatar Size**: 40×40px
- **Message Bubble**:
  - Max Width: 75% of screen
  - Padding: 12px 16px
  - Border Radius: 16px (with variant corner)
  - Gap between bubbles: 8px
- **Input Area Height**: ~64px (before safe area)
- **Send Button**: 44×44px (circular)

---

## 4. REWARDS SCREEN (`/rewards`)

### Layout Hierarchy
```
Container (background: #F0F4F8)
└─ SafeArea
   ├─ AppBar (fixed)
   │  └─ "Rewards"
   │
   ├─ ScrollView
   │  ├─ Balance Card (gradient bg, px: 24, pt: 24)
   │  │  └─ Center Content
   │  │     ├─ Icon + Label Row
   │  │     │  ├─ Link2 icon (16px, blue)
   │  │     │  └─ "Your Balance" (small, blue)
   │  │     ├─ Points: "130" (48px, bold, blue)
   │  │     └─ Label: "points available" (gray)
   │  │
   │  ├─ Stats Grid (2 columns)
   │  │  ├─ Lifetime Points Card
   │  │  │  ├─ Star icon (24px, blue)
   │  │  │  ├─ Number: "1150" (32px, bold)
   │  │  │  └─ Label: "Lifetime Points"
   │  │  │
   │  │  └─ Pending Requests Card
   │  │     ├─ Clock icon (24px, blue)
   │  │     ├─ Number: "2" (32px, bold)
   │  │     └─ Label: "Pending Requests"
   │  │
   │  ├─ Tabs
   │  │  ├─ "Rewards" (active)
   │  │  └─ "History"
   │  │
   │  └─ Rewards List (vertical, gap: 16px)
   │     ├─ Reward Card 1
   │     │  ├─ Top Section (flex row)
   │     │  │  ├─ Icon (64×64, emoji)
   │     │  │  ├─ Title (caption)
   │     │  │  └─ Description (small, gray)
   │     │  │
   │     │  └─ Bottom Section (border-top)
   │     │     ├─ Points display (left)
   │     │     └─ Request button (right)
   │     │
   │     ├─ Reward Card 2
   │     └─ Reward Card 3
   │
   └─ Bottom Navigation (fixed)
```

### Dimensions
- **Balance Card Points Size**: 48px
- **Stats Grid**: 2 columns (equal width)
- **Stats Icon**: 24px
- **Stats Number**: 32px
- **Reward Icon**: 64×64px
- **Reward Card Gap**: 16px

---

## 5. RESOURCES SCREEN (`/resources`)

### Layout Hierarchy
```
Container (background: #F0F4F8)
└─ SafeArea
   ├─ AppBar (fixed)
   │  └─ "Resources"
   │
   ├─ ScrollView
   │  ├─ Search Bar (px: 24, pt: 24)
   │  │  ├─ Background: White
   │  │  ├─ Border: 1px #E5E7EB
   │  │  ├─ Border Radius: 12px
   │  │  ├─ Padding: 12px 16px
   │  │  ├─ Placeholder: "Search resources..."
   │  │  └─ Focus Border: Blue
   │  │
   │  ├─ Featured Card (gradient bg)
   │  │  ├─ Icon (48×48, white bg)
   │  │  ├─ Badge: "FEATURED" (small, blue)
   │  │  ├─ Title: "Week 7 Essential Reading"
   │  │  └─ Description
   │  │
   │  ├─ Section Header
   │  │  └─ "All Resources" (subtitle, 20px)
   │  │
   │  └─ Resources List (vertical, gap: 12px)
   │     ├─ Resource Card 1
   │     │  ├─ Icon (48×48, colored bg)
   │     │  ├─ Content
   │     │  │  ├─ Title + Type Badge (row)
   │     │  │  └─ Description
   │     │  │
   │     ├─ Resource Card 2
   │     ├─ Resource Card 3
   │     ├─ Resource Card 4
   │     └─ Resource Card 5
   │
   └─ Bottom Navigation (fixed)
```

### Dimensions
- **Search Bar Height**: ~44px
- **Featured Card**: Full width with padding
- **Resource Icon**: 48×48px
- **Type Badge**: Small, pill-shaped
- **Resource Card Gap**: 12px

---

## Common Card Patterns

### Small Icon Card (Stats)
```
Card (glassmorphic)
├─ Padding: 16px
├─ Content: Center-aligned
├─ Icon (24px, colored)
├─ Number (32px, bold, blue)
└─ Label (12px, gray)
```

### Task Card
```
Card (glassmorphic)
├─ Padding: 16px
├─ Flex Row (gap: 16px)
├─ Icon Container (48×48)
│  └─ Icon (24px)
└─ Content (flex: 1)
   ├─ Title (16px, medium)
   └─ Points (14px, blue)
```

### List Item Card
```
Card (glassmorphic)
├─ Padding: 16px
├─ Flex Row (gap: 16px)
├─ Icon Container (48-64px)
└─ Content (flex: 1)
   ├─ Title Row
   │  ├─ Title (16px, medium)
   │  └─ Badge (optional)
   └─ Description (14px, gray)
```

---

## Responsive Behavior

### Breakpoints
- **Small Phone**: 375px width (iPhone SE)
- **Medium Phone**: 390px width (iPhone 13)
- **Large Phone**: 428px width (iPhone 13 Pro Max)

### Layout Adjustments
- All layouts use percentage-based widths within padding
- Horizontal padding remains fixed at 24px
- Grid columns maintain equal distribution
- Cards expand to fill available width
- Text truncates with ellipsis when needed

---

## Z-Index Layers

1. **Background Blur Orbs**: z-index: 0 (fixed)
2. **Main Content**: z-index: 1 (scrollable)
3. **App Bar**: z-index: 10 (fixed)
4. **Bottom Navigation**: z-index: 50 (fixed)
5. **Modals/Overlays**: z-index: 100 (if needed)

---

## Touch Targets

All interactive elements meet minimum 44×44px touch target:
- Buttons: Minimum 44px height
- Nav items: Minimum 64px width
- List items: Minimum 44px height
- Icon buttons: 44×44px area
- Tap areas extend with padding if needed
