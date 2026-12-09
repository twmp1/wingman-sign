import type { TCssVarsSchema } from '../types/css-vars';

/**
 * !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
 *
 * KEEP THIS FILE IN SYNC WITH `packages/ui/styles/theme.css`.
 *
 * These are the light-mode default values for the CSS custom properties
 * defined under `:root` in the theme stylesheet, exposed here as hex strings
 * so they can be used as defaults for colour-picker UI components and other
 * places that don't render through CSS variables.
 *
 * If you change a value in `theme.css`, update it here too. There is NO
 * automated check linking the two files; they have drifted historically
 * and will drift again unless you update both.
 *
 * Computed via `colord({ h, s, l }).toHex()` — see the inline HSL comments
 * for the source-of-truth values from `theme.css`.
 *
 * !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
 */
export const DEFAULT_BRAND_COLORS = {
  background: '#faf9f4', // Wingman Sign
  foreground: '#2a2a28', // Wingman Sign
  muted: '#f1efe9', // Wingman Sign
  mutedForeground: '#63635f', // Wingman Sign
  popover: '#fefdfb', // Wingman Sign
  popoverForeground: '#2a2a28', // Wingman Sign
  card: '#fefdfb', // Wingman Sign
  cardBorder: '#d5d2cd', // Wingman Sign
  cardForeground: '#2a2a28', // Wingman Sign
  fieldCard: '#fff0d1', // Wingman Sign
  fieldCardBorder: '#f08a0f', // Wingman Sign
  fieldCardForeground: '#2a2a28', // Wingman Sign
  widget: '#f7f7f7', //                  0 0% 97%
  widgetForeground: '#f2f2f2', //        0 0% 95%
  border: '#d5d2cd', // Wingman Sign
  input: '#ccc8c2', // Wingman Sign
  primary: '#2a2a28', // Wingman Sign
  primaryForeground: '#faf9f4', // Wingman Sign
  secondary: '#f1efe9', // Wingman Sign
  secondaryForeground: '#2a2a28', // Wingman Sign
  accent: '#fff0d1', // Wingman Sign
  accentForeground: '#2a2a28', // Wingman Sign
  destructive: '#ff0000', //             0 100% 50%
  destructiveForeground: '#f8fafc', //   210 40% 98%
  ring: '#f08a0f', // Wingman Sign
  warning: '#e1cb05', //                 54 96% 45%
  envelopeEditorBackground: '#f6f5ee', // Wingman Sign
  // `cardBorderTint` is intentionally excluded from the colour-picker UI:
  // unlike the rest of these tokens it is consumed via `rgb(var(--token))`
  // (not `hsl(...)`) and stored as raw RGB triplets in `theme.css`. It does
  // not flow through `toNativeCssVars` and is not user-customisable from the
  // branding form. `radius` is a length, not a colour, so it lives in
  // `DEFAULT_BRAND_RADIUS` below.
} as const satisfies Record<keyof Omit<TCssVarsSchema, 'radius' | 'cardBorderTint'>, string>;

export const DEFAULT_BRAND_RADIUS = '0.25rem';
