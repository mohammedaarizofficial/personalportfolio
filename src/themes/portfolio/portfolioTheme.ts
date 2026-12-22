import {defineTheme} from '@astryxdesign/core/theme';
import {stoneTheme} from '@astryxdesign/theme-stone';

/**
 * Stone base with warm paper surfaces and a single moss-green accent.
 * Palette, type, radii and motion are inherited.
 */
export const portfolioTheme = defineTheme({
  name: 'portfolio',
  extends: stoneTheme,
  tokens: {
    // warm paper / dark umber surfaces
    '--color-background-body': ['#f3efe6', '#181713'],
    '--color-background-surface': ['#faf7f0', '#201e19'],
    '--color-background-muted': ['#e8e2d3', '#2b2923'],
    '--color-border': ['#ddd5c4', 'rgb(239 234 224 / 0.14)'],

    // text
    '--color-text-primary': ['#2a2722', '#efeae0'],
    '--color-text-secondary': ['#6a6457', '#b5ae9f'],

    // moss accent
    '--color-accent': ['#44573a', '#a9c29a'],
    '--color-on-accent': ['#faf7f0', '#161a12'],
    '--color-text-accent': ['#44573a', '#a9c29a'],
    '--color-icon-accent': ['#44573a', '#a9c29a'],
  },
});
