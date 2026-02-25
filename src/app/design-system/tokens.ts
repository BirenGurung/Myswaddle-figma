// MySwaddle Mobile Design System Tokens
// Based on Figma design specifications

export const colors = {
  // Primary Colors
  primary: {
    main: '#0766F1',
    light: '#CCE0FE',
    subtle: '#E8F2FF',
  },
  
  // Accent Colors
  accent: {
    purple: '#C654D8',
    magenta: '#D946EF',
  },
  
  // Neutral Colors
  neutral: {
    black: '#2D2D2D',
    gray900: '#333333',
    gray700: '#525252',
    gray500: '#848484',
    gray300: '#B3B3B3',
    gray100: '#F0F0F0',
    white: '#FFFFFF',
  },
  
  // Background Colors
  background: {
    primary: '#FFFFFF',
    secondary: '#F8F9FA',
    tertiary: '#F0F4F8',
  },
  
  // Semantic Colors
  success: {
    main: '#10B981',
    light: '#D1FAE5',
  },
  error: {
    main: '#B3251E',
    light: '#FEE2E2',
  },
  warning: {
    main: '#F59E0B',
    light: '#FEF3C7',
  },
  info: {
    main: '#0766F1',
    light: '#DBEAFE',
  },
};

export const typography = {
  fontFamily: {
    heading: "'Varela Round', sans-serif",
    body: "'Varela', sans-serif",
  },
  
  // Mobile-optimized font sizes based on Figma Typography System
  fontSize: {
    heroTitle: '64px',      // Hero Title - 64px, LH 1.2, Medium
    largeTitle: '32px',     // Large Title - 32px, LH 1.2, Medium
    pageTitle: '24px',      // Page Title - 24px, LH 1.2, Medium
    subtitle: '20px',       // Subtitle - 20px, LH 1.2, Medium
    bodyText: '16px',       // Body Text - 16px, LH 1.5, Regular
    caption: '14px',        // Caption - 14px, LH 1.5, Regular
    bodyTextSmall: '12px',  // Body Text Small - 12px, LH 1, Regular
    buttonText: '16px',     // Button Text - 16px, LH 1.5, Medium
  },
  
  fontWeight: {
    regular: 400,
    medium: 500,
    bold: 700,
  },
  
  lineHeight: {
    tight: 1.2,      // For titles
    normal: 1.5,     // For body text
    compact: 1,      // For small text
  },
};

export const spacing = {
  xs: '4px',
  sm: '8px',
  md: '12px',
  lg: '16px',
  xl: '24px',
  '2xl': '32px',
  '3xl': '40px',
  '4xl': '48px',
};

export const borderRadius = {
  sm: '4px',
  md: '8px',
  lg: '12px',
  xl: '16px',
  full: '9999px',
};

export const shadows = {
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
};

export const breakpoints = {
  mobile: '320px',
  tablet: '768px',
  desktop: '1024px',
};