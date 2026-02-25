/**
 * DESIGN TOKENS - Complete Reference for Flutter Conversion
 * 
 * This file contains all design tokens used in the MySwaddle app.
 * Each token is documented with its purpose and usage guidelines.
 * 
 * Flutter Implementation Notes:
 * - Colors map to Color(0xFFRRGGBB) format
 * - Spacing values are in logical pixels (dp)
 * - Font families require Google Fonts package or local assets
 */

// ============================================================================
// COLORS
// ============================================================================

export const colors = {
  // PRIMARY COLORS - Main brand color (blue)
  primary: {
    main: '#0766F1',      // Primary blue - buttons, links, active states
    light: '#E8F2FF',     // Light blue - backgrounds, cards
    dark: '#0552C7',      // Dark blue - hover states (not used in mobile)
  },

  // ACCENT COLORS - Secondary brand colors
  accent: {
    magenta: '#C654D8',   // Magenta - gradients, highlights
    purple: '#9333EA',    // Purple - decorative elements
  },

  // NEUTRAL COLORS - Grayscale palette
  neutral: {
    black: '#000000',     // Pure black - primary text
    gray900: '#171717',   // Near black - headings
    gray700: '#525252',   // Dark gray - secondary text
    gray500: '#848484',   // Medium gray - labels, disabled text
    gray300: '#D4D4D4',   // Light gray - borders
    gray100: '#F5F5F5',   // Very light gray - backgrounds
    white: '#FFFFFF',     // Pure white - cards, backgrounds
  },

  // BACKGROUND COLORS
  background: {
    light: '#F0F4F8',     // Main app background (light blue-gray)
  },

  // STATUS COLORS
  success: {
    main: '#10B981',      // Green - success states, completed tasks
    light: '#D1FAE5',     // Light green - success backgrounds
  },
  
  warning: {
    main: '#F59E0B',      // Orange - warning states, pending items
    light: '#FEF3C7',     // Light orange - warning backgrounds
  },
  
  error: {
    main: '#EF4444',      // Red - error states, alerts
    light: '#FEE2E2',     // Light red - error backgrounds
  },

  // GLASSMORPHISM COLORS (for semi-transparent overlays)
  glass: {
    white70: 'rgba(255, 255, 255, 0.7)',    // Card backgrounds
    white50: 'rgba(255, 255, 255, 0.5)',    // Bottom nav background
    white80: 'rgba(255, 255, 255, 0.8)',    // Card borders
    white30: 'rgba(255, 255, 255, 0.3)',    // Subtle borders
    black5: 'rgba(0, 0, 0, 0.05)',          // Soft shadows
    black12: 'rgba(0, 0, 0, 0.12)',         // Medium shadows
    blue15: 'rgba(7, 102, 241, 0.15)',      // Active nav background
    blue30: 'rgba(7, 102, 241, 0.3)',       // Active nav border
    blue20: 'rgba(7, 102, 241, 0.2)',       // Active nav shadow
  },
};

// ============================================================================
// TYPOGRAPHY
// ============================================================================

export const typography = {
  // FONT FAMILIES
  fontFamily: {
    heading: "'Varela Round', sans-serif",  // Used for: headings, titles, numbers
    body: "'Varela', sans-serif",          // Used for: body text, descriptions
  },

  // FONT SIZES - Semantic naming based on usage
  fontSize: {
    heroTitle: '48px',        // 48px - Large hero text (sign in page)
    largeTitle: '40px',       // 40px - Page hero titles
    pageTitle: '24px',        // 24px - Page headers in top bar
    subtitle: '20px',         // 20px - Section titles (My Tasks, All Resources)
    caption: '16px',          // 16px - Card titles, labels, important text
    bodyText: '15px',         // 15px - Standard body text, descriptions
    bodyTextSmall: '12px',    // 12px - Small labels, stats, bottom nav
    buttonText: '16px',       // 16px - Button labels
    
    // DEPRECATED (for reference only - use semantic names above)
    h1: '24px',               // DO NOT USE - use pageTitle instead
    h2: '32px',               // DO NOT USE - use largeTitle instead
    h3: '20px',               // DO NOT USE - use subtitle instead
  },

  // FONT WEIGHTS
  fontWeight: {
    regular: '400',           // Regular - body text
    medium: '500',            // Medium - labels, emphasis
    semiBold: '600',          // Semi-bold - active states, important text
    bold: '700',              // Bold - headings, numbers, statistics
  },

  // LINE HEIGHTS
  lineHeight: {
    tight: '1.2',             // For headings and titles
    normal: '1.5',            // For body text
    relaxed: '1.6',           // For long-form content
  },
};

// ============================================================================
// SPACING
// ============================================================================

export const spacing = {
  xs: '4px',      // Extra small - tight spacing between related elements
  sm: '8px',      // Small - compact spacing, icon margins
  md: '16px',     // Medium - standard spacing between elements (DEFAULT)
  lg: '24px',     // Large - spacing between sections
  xl: '32px',     // Extra large - major section spacing
  '2xl': '48px',  // 2X large - page-level spacing
  
  // SPECIAL SPACING
  safeAreaTop: '56px',      // Top padding to account for iPhone notch/status bar
  bottomNavHeight: '120px',  // Bottom padding in scroll content for bottom nav clearance
};

// ============================================================================
// BORDER RADIUS
// ============================================================================

export const borderRadius = {
  sm: '8px',      // Small - subtle rounding
  md: '12px',     // Medium - standard rounding for tabs, badges
  lg: '16px',     // Large - cards, major elements (DEFAULT for cards)
  xl: '20px',     // Extra large - prominent elements
  full: '9999px', // Full - pills, circular elements
};

// ============================================================================
// SHADOWS
// ============================================================================

export const shadows = {
  // CARD SHADOW - Multi-layered for glassmorphism effect
  card: [
    '0 4px 16px rgba(0, 0, 0, 0.05)',           // Main shadow
    '0 1px 0 rgba(255, 255, 255, 0.8) inset',   // Top inner highlight
  ],
  
  // BOTTOM NAV SHADOW
  bottomNav: [
    '0 -4px 24px rgba(0, 0, 0, 0.12)',          // Top shadow
    '0 -1px 0 rgba(255, 255, 255, 0.2) inset',  // Top inner highlight
  ],
  
  // ACTIVE NAV ITEM SHADOW
  activeNavItem: [
    '0 2px 8px rgba(7, 102, 241, 0.2)',         // Blue shadow
    '0 0 0 1px rgba(255, 255, 255, 0.5) inset', // Inner highlight
  ],
  
  // TAB SHADOW
  activeTab: '0 2px 8px rgba(0, 0, 0, 0.08)',
};

// ============================================================================
// BLUR VALUES
// ============================================================================

export const blur = {
  card: '20px',              // Card glassmorphism
  bottomNav: '24px',         // Bottom navigation glassmorphism
  backgroundOrb: '80px',     // Background decorative orbs
};

// ============================================================================
// TRANSITIONS
// ============================================================================

export const transitions = {
  duration: {
    fast: '150ms',           // Quick interactions (button press)
    normal: '300ms',         // Standard transitions (color, opacity)
    slow: '500ms',           // Slow transitions (layout changes)
  },
  
  easing: {
    standard: 'cubic-bezier(0.4, 0, 0.2, 1)',  // Material Design standard easing
  },
};

// ============================================================================
// TOUCH TARGETS
// ============================================================================

export const touchTargets = {
  minimum: '44px',           // Minimum touch target size (iOS/Android standard)
  navItem: '64px',           // Bottom nav item minimum width
  button: '44px',            // Button minimum height
};

// ============================================================================
// Z-INDEX LAYERS
// ============================================================================

export const zIndex = {
  background: 0,             // Background blur orbs
  content: 1,                // Main content
  header: 10,                // Page headers
  bottomNav: 50,             // Bottom navigation
  modal: 100,                // Modals, overlays
};

// ============================================================================
// GRADIENTS
// ============================================================================

export const gradients = {
  // Blue gradient for journey/balance cards
  primaryCard: 'linear-gradient(135deg, #E8F2FF 0%, #CCE0FE 100%)',
  
  // Progress bar gradient
  progressBar: 'linear-gradient(90deg, #0766F1 0%, #C654D8 100%)',
};

// ============================================================================
// USAGE EXAMPLES FOR FLUTTER
// ============================================================================

/*
FLUTTER IMPLEMENTATION EXAMPLES:

1. TEXT STYLING:
TextStyle(
  fontFamily: 'Varela Round',
  fontSize: 20,              // subtitle
  fontWeight: FontWeight.w500,
  color: Color(0xFF000000),
  height: 1.2,
)

2. CARD DECORATION:
Container(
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
    ],
  ),
)

3. SPACING:
EdgeInsets.all(16),            // md spacing
EdgeInsets.symmetric(
  horizontal: 24,              // lg spacing
  vertical: 16,                // md spacing
)

4. GLASSMORPHISM:
BackdropFilter(
  filter: ImageFilter.blur(sigmaX: 20, sigmaY: 20),
  child: Container(
    decoration: BoxDecoration(
      color: Colors.white.withOpacity(0.7),
      borderRadius: BorderRadius.circular(16),
    ),
  ),
)
*/

// Export all tokens as a single object for easy importing
export const designTokens = {
  colors,
  typography,
  spacing,
  borderRadius,
  shadows,
  blur,
  transitions,
  touchTargets,
  zIndex,
  gradients,
};

export default designTokens;
