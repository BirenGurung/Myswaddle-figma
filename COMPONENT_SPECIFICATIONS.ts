/**
 * COMPONENT SPECIFICATIONS FOR FLUTTER CONVERSION
 * 
 * This file documents all reusable UI components and their specifications
 * to help with Flutter implementation.
 */

// ============================================================================
// CARD COMPONENT
// ============================================================================

/**
 * Card Component Specification
 * 
 * Visual Design:
 * - Semi-transparent white background with glassmorphism effect
 * - Backdrop blur for depth
 * - Subtle border and shadows
 * - Rounded corners
 * 
 * Flutter Widget: Container with BackdropFilter
 */
export const CardSpec = {
  name: 'Card',
  
  defaultStyles: {
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    backdropFilter: 'blur(20px) saturate(180%)',
    borderRadius: '16px',
    border: '1px solid rgba(255, 255, 255, 0.8)',
    padding: '16px',
    boxShadow: [
      '0 4px 16px rgba(0, 0, 0, 0.05)',
      '0 1px 0 rgba(255, 255, 255, 0.8) inset',
    ],
  },
  
  variants: {
    default: {
      // Uses default styles above
    },
    gradient: {
      // Blue gradient background for special cards
      background: 'linear-gradient(135deg, #E8F2FF 0%, #CCE0FE 100%)',
      backdropFilter: 'none', // No blur on gradient cards
    },
  },
  
  usage: 'Used for all content containers throughout the app',
  
  flutterImplementation: `
Container(
  padding: EdgeInsets.all(16),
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
  child: child,
)
  `,
};

// ============================================================================
// BOTTOM NAVIGATION COMPONENT
// ============================================================================

/**
 * Bottom Navigation Specification
 * 
 * Features:
 * - Fixed position at bottom
 * - Glassmorphism effect
 * - Safe area aware
 * - 5 navigation items
 * - Active state highlighting
 * 
 * Flutter Widget: BottomNavigationBar or Custom Widget
 */
export const BottomNavigationSpec = {
  name: 'BottomNavigation',
  
  structure: {
    items: [
      { path: '/tasks', label: 'Tasks', icon: 'CheckSquare' },
      { path: '/messages', label: 'Messages', icon: 'MessageCircle' },
      { path: '/', label: 'Home', icon: 'Home' },
      { path: '/rewards', label: 'Rewards', icon: 'Gift' },
      { path: '/resources', label: 'Resources', icon: 'BookOpen' },
    ],
  },
  
  styles: {
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    backdropFilter: 'blur(24px) saturate(180%)',
    borderTop: '1px solid rgba(255, 255, 255, 0.3)',
    boxShadow: [
      '0 -4px 24px rgba(0, 0, 0, 0.12)',
      '0 -1px 0 rgba(255, 255, 255, 0.2) inset',
    ],
    paddingTop: '8px',
    paddingBottom: 'max(8px, env(safe-area-inset-bottom))',
  },
  
  itemStyles: {
    default: {
      iconSize: '24px',
      iconColor: '#848484',
      iconStrokeWidth: 2,
      labelFontSize: '12px',
      labelColor: '#848484',
      labelFontWeight: '500',
      minWidth: '64px',
      padding: '8px 12px',
    },
    active: {
      iconColor: '#0766F1',
      iconStrokeWidth: 2.5,
      labelColor: '#0766F1',
      labelFontWeight: '600',
      backgroundColor: 'rgba(7, 102, 241, 0.15)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(7, 102, 241, 0.3)',
      borderRadius: '16px',
      boxShadow: [
        '0 2px 8px rgba(7, 102, 241, 0.2)',
        '0 0 0 1px rgba(255, 255, 255, 0.5) inset',
      ],
    },
  },
  
  interactions: {
    tap: 'scale(0.9)',
    transition: 'transform 0.15s cubic-bezier(0.4, 0, 0.2, 1)',
  },
  
  flutterImplementation: `
Container(
  decoration: BoxDecoration(
    color: Colors.white.withOpacity(0.5),
    border: Border(top: BorderSide(color: Colors.white.withOpacity(0.3))),
    boxShadow: [
      BoxShadow(
        color: Colors.black.withOpacity(0.12),
        blurRadius: 24,
        offset: Offset(0, -4),
      ),
    ],
  ),
  child: SafeArea(
    child: Padding(
      padding: EdgeInsets.symmetric(vertical: 8),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceAround,
        children: items.map((item) => NavItem(item)).toList(),
      ),
    ),
  ),
)
  `,
};

// ============================================================================
// PROGRESS BAR COMPONENT
// ============================================================================

/**
 * Progress Bar Specification
 * 
 * Features:
 * - Horizontal bar with gradient fill
 * - Animated progress
 * - Rounded ends (pill shape)
 * 
 * Flutter Widget: LinearProgressIndicator or Custom Painter
 */
export const ProgressBarSpec = {
  name: 'ProgressBar',
  
  styles: {
    height: '8px',
    borderRadius: '9999px', // Full pill shape
    backgroundColor: '#E5E7EB', // Gray background
    fillGradient: 'linear-gradient(90deg, #0766F1 0%, #C654D8 100%)',
    overflow: 'hidden',
  },
  
  props: {
    value: 'number',      // Current progress value
    max: 'number',        // Maximum value (default: 100)
  },
  
  behavior: {
    animation: 'Smooth fill animation when value changes',
    duration: '300ms',
  },
  
  flutterImplementation: `
Container(
  height: 8,
  decoration: BoxDecoration(
    color: Color(0xFFE5E7EB),
    borderRadius: BorderRadius.circular(9999),
  ),
  child: ClipRRect(
    borderRadius: BorderRadius.circular(9999),
    child: LinearProgressIndicator(
      value: value / max,
      backgroundColor: Colors.transparent,
      valueColor: AlwaysStoppedAnimation<LinearGradient>(
        LinearGradient(
          colors: [Color(0xFF0766F1), Color(0xFFC654D8)],
        ),
      ),
    ),
  ),
)
  `,
};

// ============================================================================
// TABS COMPONENT
// ============================================================================

/**
 * Tabs Specification
 * 
 * Features:
 * - Horizontal scrollable tabs
 * - Active state highlighting
 * - Smooth transitions
 * 
 * Flutter Widget: TabBar with custom styling
 */
export const TabsSpec = {
  name: 'Tabs',
  
  containerStyles: {
    display: 'flex',
    overflowX: 'auto',
    gap: '12px',
    marginBottom: '16px',
  },
  
  tabStyles: {
    inactive: {
      backgroundColor: 'transparent',
      color: '#848484',
      padding: '12px 20px',
      borderRadius: '12px',
      fontSize: '15px',
      fontWeight: '500',
      border: 'none',
      cursor: 'pointer',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    active: {
      backgroundColor: '#FFFFFF',
      color: '#000000',
      fontWeight: '600',
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
    },
  },
  
  props: {
    tabs: 'string[]',           // Array of tab labels
    activeTab: 'number',        // Index of active tab
    onTabChange: 'function',    // Callback when tab changes
  },
  
  flutterImplementation: `
DefaultTabController(
  length: tabs.length,
  child: TabBar(
    tabs: tabs.map((label) => Tab(text: label)).toList(),
    indicator: BoxDecoration(
      color: Colors.white,
      borderRadius: BorderRadius.circular(12),
      boxShadow: [
        BoxShadow(
          color: Colors.black.withOpacity(0.08),
          blurRadius: 8,
          offset: Offset(0, 2),
        ),
      ],
    ),
    labelColor: Colors.black,
    labelStyle: TextStyle(fontWeight: FontWeight.w600),
    unselectedLabelColor: Color(0xFF848484),
    unselectedLabelStyle: TextStyle(fontWeight: FontWeight.w500),
  ),
)
  `,
};

// ============================================================================
// BADGE COMPONENT
// ============================================================================

/**
 * Badge Specification
 * 
 * Features:
 * - Small colored label
 * - Various semantic variants
 * - Pill shape
 * 
 * Flutter Widget: Container or Chip
 */
export const BadgeSpec = {
  name: 'Badge',
  
  variants: {
    success: {
      backgroundColor: '#D1FAE5',
      color: '#10B981',
    },
    warning: {
      backgroundColor: '#FEF3C7',
      color: '#F59E0B',
    },
    error: {
      backgroundColor: '#FEE2E2',
      color: '#EF4444',
    },
    points: {
      backgroundColor: '#E8F2FF',
      color: '#0766F1',
    },
  },
  
  styles: {
    padding: '4px 12px',
    borderRadius: '9999px', // Pill shape
    fontSize: '12px',
    fontWeight: '600',
    display: 'inline-flex',
    alignItems: 'center',
  },
  
  flutterImplementation: `
Container(
  padding: EdgeInsets.symmetric(horizontal: 12, vertical: 4),
  decoration: BoxDecoration(
    color: backgroundColor,
    borderRadius: BorderRadius.circular(9999),
  ),
  child: Text(
    label,
    style: TextStyle(
      color: textColor,
      fontSize: 12,
      fontWeight: FontWeight.w600,
    ),
  ),
)
  `,
};

// ============================================================================
// TASK CARD COMPONENT
// ============================================================================

/**
 * Task Card Specification
 * 
 * Layout:
 * - Icon on left (48x48, colored background)
 * - Title and points on right
 * - Touch feedback
 * 
 * Used in: Home screen, Tasks screen
 */
export const TaskCardSpec = {
  name: 'TaskCard',
  
  structure: {
    icon: {
      size: '48px',
      backgroundColor: '#E8F2FF',
      borderRadius: '16px',
      iconSize: '24px',
      iconColor: '#0766F1',
    },
    content: {
      title: {
        fontSize: '16px',
        fontFamily: 'Varela Round',
        fontWeight: '500',
        color: '#000000',
        marginBottom: '4px',
      },
      points: {
        fontSize: '14px',
        fontWeight: '500',
        color: '#0766F1',
        text: '+{points} pts',
      },
    },
  },
  
  interactions: {
    tap: 'scale(0.98)',
    transition: 'transform 0.15s cubic-bezier(0.4, 0, 0.2, 1)',
  },
  
  layout: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: '16px',
    padding: '16px',
  },
};

// ============================================================================
// REWARD CARD COMPONENT
// ============================================================================

/**
 * Reward Card Specification
 * 
 * Layout:
 * - Icon on left (64x64, emoji)
 * - Title and description
 * - Bottom section with points and request button
 * 
 * Used in: Rewards screen
 */
export const RewardCardSpec = {
  name: 'RewardCard',
  
  structure: {
    topSection: {
      icon: {
        size: '64px',
        backgroundColor: '#E8F2FF',
        borderRadius: '16px',
        emoji: '48px',
      },
      content: {
        title: {
          fontSize: '16px',
          fontFamily: 'Varela Round',
          fontWeight: '500',
          marginBottom: '8px',
        },
        description: {
          fontSize: '14px',
          color: '#848484',
          lineHeight: '1.5',
        },
      },
    },
    bottomSection: {
      borderTop: '1px solid #F5F5F5',
      paddingTop: '12px',
      marginTop: '16px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      points: {
        icon: 'Link2',
        iconSize: '18px',
        iconColor: '#0766F1',
        text: '{points} points',
        fontSize: '18px',
        fontWeight: '600',
        color: '#0766F1',
      },
      button: {
        backgroundColor: '#0766F1',
        color: '#FFFFFF',
        padding: '10px 24px',
        borderRadius: '9999px',
        fontSize: '14px',
        fontWeight: '500',
        text: 'Request',
      },
    },
  },
};

// ============================================================================
// MESSAGE BUBBLE COMPONENT
// ============================================================================

/**
 * Message Bubble Specification
 * 
 * Two variants:
 * - User messages (right-aligned, blue)
 * - Nutritionist messages (left-aligned, gray)
 * 
 * Used in: Messages screen
 */
export const MessageBubbleSpec = {
  name: 'MessageBubble',
  
  variants: {
    user: {
      alignSelf: 'flex-end',
      backgroundColor: '#0766F1',
      color: '#FFFFFF',
      maxWidth: '75%',
      borderRadius: '16px 16px 4px 16px',
      padding: '12px 16px',
      marginBottom: '8px',
    },
    nutritionist: {
      alignSelf: 'flex-start',
      backgroundColor: '#F5F5F5',
      color: '#000000',
      maxWidth: '75%',
      borderRadius: '16px 16px 16px 4px',
      padding: '12px 16px',
      marginBottom: '8px',
    },
  },
  
  textStyle: {
    fontSize: '15px',
    lineHeight: '1.5',
  },
  
  timestamp: {
    fontSize: '12px',
    color: '#848484',
    marginTop: '4px',
    textAlign: 'center',
  },
};

// ============================================================================
// INPUT FIELD COMPONENT
// ============================================================================

/**
 * Input Field Specification
 * 
 * Standard text input with focus states
 * 
 * Used in: Messages screen, Resources search
 */
export const InputFieldSpec = {
  name: 'InputField',
  
  styles: {
    default: {
      backgroundColor: '#FFFFFF',
      borderRadius: '12px',
      padding: '12px 16px',
      border: '1px solid #D4D4D4',
      fontSize: '15px',
      color: '#000000',
      outline: 'none',
    },
    focus: {
      borderColor: '#0766F1',
    },
    placeholder: {
      color: '#848484',
    },
  },
  
  touchTarget: {
    minHeight: '44px',
  },
  
  flutterImplementation: `
TextField(
  decoration: InputDecoration(
    filled: true,
    fillColor: Colors.white,
    border: OutlineInputBorder(
      borderRadius: BorderRadius.circular(12),
      borderSide: BorderSide(color: Color(0xFFD4D4D4)),
    ),
    focusedBorder: OutlineInputBorder(
      borderRadius: BorderRadius.circular(12),
      borderSide: BorderSide(color: Color(0xFF0766F1)),
    ),
    contentPadding: EdgeInsets.symmetric(horizontal: 16, vertical: 12),
    hintStyle: TextStyle(color: Color(0xFF848484)),
  ),
  style: TextStyle(fontSize: 15, color: Colors.black),
)
  `,
};

// Export all specifications
export const componentSpecs = {
  Card: CardSpec,
  BottomNavigation: BottomNavigationSpec,
  ProgressBar: ProgressBarSpec,
  Tabs: TabsSpec,
  Badge: BadgeSpec,
  TaskCard: TaskCardSpec,
  RewardCard: RewardCardSpec,
  MessageBubble: MessageBubbleSpec,
  InputField: InputFieldSpec,
};

export default componentSpecs;
