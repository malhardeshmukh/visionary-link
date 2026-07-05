"use client";

import { defineTheme } from '@astryxdesign/core';

export const theme = defineTheme({
  name: 'visolink-theme',
  tokens: {
    // Standard branding/accent overrides
    '--color-text-accent': ['#0055FF', '#0055FF'],
    '--color-border-emphasized': ['#0055FF', '#0055FF'],
  },
  components: {
    'astryx-app-shell': {
      base: {
        backgroundColor: '#000000',
      },
    },
    'astryx-section': {
      base: {
        backgroundColor: 'transparent',
      },
    },
  },
});
