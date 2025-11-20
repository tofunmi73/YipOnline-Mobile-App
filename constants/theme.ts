/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

const palette = {
  forest: '#2C7A64',
  forestDark: '#1E4F3E',
  sage: '#F1F4F2',
  charcoal: '#1F2A2E',
  mist: '#D6DED8',
  stone: '#7A8680',
  accent: '#7FB19E',
  accentDark: '#6AA08E',
  limitBg: '#FCEDE7',
  limitText: '#A6402C',
};

export const Colors = {
  light: {
    text: palette.charcoal,
    background: palette.sage,
    surface: '#FFFFFF',
    surfaceMuted: '#F8FAF9',
    tint: palette.forest,
    accent: palette.accent,
    icon: palette.stone,
    muted: palette.stone,
    border: palette.mist,
    tabIconDefault: palette.stone,
    tabIconSelected: palette.forest,
    limitBackground: palette.limitBg,
    limitIcon: palette.forest,
    limitText: palette.limitText,
  },
  dark: {
    text: '#F3F7F5',
    background: '#0E1512',
    surface: '#15201B',
    surfaceMuted: '#0F1A16',
    tint: palette.accentDark,
    accent: palette.accentDark,
    icon: '#A2ADA7',
    muted: '#7F8A84',
    border: '#1F2A24',
    tabIconDefault: '#7F8A84',
    tabIconSelected: palette.accentDark,
    limitBackground: '#2B130E',
    limitIcon: palette.accentDark,
    limitText: '#F9C5B6',
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
