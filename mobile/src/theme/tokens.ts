//this is for universal css properties
export const COLORS = {
  primary: '#145E50',
  primaryPressed: '#0F493E',
  canvas: '#DFE8E7',
  surface: '#E5EDEC',
  surfacePressed: '#D7E2E0',
  border: '#A8BDBA',
  textPrimary: '#13221F',
  textSecondary: '#4E615D',
  textMuted: '#6D7F7B',
  white: '#FFFFFF',
  infoBg: '#DCE7F2',
  infoText: '#234666',
  shadow: '#0D2622',
} as const;
//this make colors useable easily
export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
} as const;

export const RADII = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
} as const;

export const TOUCH_TARGET_MIN = 48; //this is for target rule for inputs and buttons
