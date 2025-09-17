import { DarkTheme, DefaultTheme, type Theme } from '@react-navigation/native';

export const THEME = {
  light: {
    background: 'hsl(0 0% 100%)', // Pure white
    foreground: 'hsl(0 0% 0%)', // Pure black
    card: 'hsl(0 0% 100%)', // Pure white
    cardForeground: 'hsl(0 0% 0%)', // Pure black
    popover: 'hsl(0 0% 100%)', // Pure white
    popoverForeground: 'hsl(0 0% 0%)', // Pure black
    primary: 'hsl(0 100% 50%)', // #ED1D26 - Exact Panik Red
    primaryForeground: 'hsl(0 0% 100%)', // Pure white
    secondary: 'hsl(0 0% 95%)', // Light gray
    secondaryForeground: 'hsl(0 0% 0%)', // Pure black
    muted: 'hsl(0 0% 95%)', // Light gray
    mutedForeground: 'hsl(0 0% 45%)', // Medium gray
    accent: 'hsl(0 100% 50%)', // #ED1D26 - Exact Panik Red
    accentForeground: 'hsl(0 0% 100%)', // Pure white
    destructive: 'hsl(0 100% 50%)', // #ED1D26 - Exact Panik Red
    border: 'hsl(0 0% 85%)', // Light border
    input: 'hsl(0 0% 95%)', // Light input background
    ring: 'hsl(0 100% 50%)', // #ED1D26 - Exact Panik Red
    radius: '0rem', // Sharp corners - Panik style
    chart1: 'hsl(0 100% 50%)', // #ED1D26 - Exact Panik Red
    chart2: 'hsl(0 0% 20%)', // Dark gray
    chart3: 'hsl(0 0% 40%)', // Medium gray
    chart4: 'hsl(0 100% 60%)', // Lighter Panik Red
    chart5: 'hsl(0 0% 60%)', // Light gray
  },
  dark: {
    background: 'hsl(0 0% 0%)', // Pure black - Panik's primary background
    foreground: 'hsl(0 0% 100%)', // Pure white
    card: 'hsl(0 0% 5%)', // Very dark gray for cards
    cardForeground: 'hsl(0 0% 100%)', // Pure white
    popover: 'hsl(0 0% 5%)', // Very dark gray
    popoverForeground: 'hsl(0 0% 100%)', // Pure white
    primary: 'hsl(0 100% 50%)', // #ED1D26 - Exact Panik Red
    primaryForeground: 'hsl(0 0% 100%)', // Pure white
    secondary: 'hsl(0 0% 10%)', // Dark gray
    secondaryForeground: 'hsl(0 0% 100%)', // Pure white
    muted: 'hsl(0 0% 10%)', // Dark gray
    mutedForeground: 'hsl(0 0% 65%)', // Medium gray
    accent: 'hsl(0 100% 50%)', // #ED1D26 - Exact Panik Red
    accentForeground: 'hsl(0 0% 100%)', // Pure white
    destructive: 'hsl(0 100% 50%)', // #ED1D26 - Exact Panik Red
    border: 'hsl(0 0% 15%)', // Dark border
    input: 'hsl(0 0% 10%)', // Dark input background
    ring: 'hsl(0 100% 50%)', // #ED1D26 - Exact Panik Red
    radius: '0rem', // Sharp corners - Panik style
    chart1: 'hsl(0 100% 50%)', // #ED1D26 - Exact Panik Red
    chart2: 'hsl(0 0% 80%)', // Light gray
    chart3: 'hsl(0 0% 60%)', // Medium gray
    chart4: 'hsl(0 100% 60%)', // Lighter Panik Red
    chart5: 'hsl(0 0% 40%)', // Dark gray
  },
};

export const NAV_THEME: Record<'light' | 'dark', Theme> = {
  light: {
    ...DefaultTheme,
    colors: {
      background: THEME.light.background,
      border: THEME.light.border,
      card: THEME.light.card,
      notification: THEME.light.destructive,
      primary: THEME.light.primary,
      text: THEME.light.foreground,
    },
  },
  dark: {
    ...DarkTheme,
    colors: {
      background: THEME.dark.background,
      border: THEME.dark.border,
      card: THEME.dark.card,
      notification: THEME.dark.destructive,
      primary: THEME.dark.primary,
      text: THEME.dark.foreground,
    },
  },
};