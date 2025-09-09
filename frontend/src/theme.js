import { createTheme } from '@mantine/core';

const theme = createTheme({
  fontFamily: 'Bricolage Grotesque, Epilogue, sans-serif',
  headings: { fontFamily: 'Bebas Neue, sans-serif' },

  /** Egendefinerte farger */
  colors: {
    accent: ['#cc5b5b'],
    secondary: ['#e47f7f'],
    text: ['#2E2E2E'],
    background: ['#ffffff'],
    box: ['#f0f6f7'],
  },

  /** Egendefinerte font-sizes */
  fontSizes: {
    nav: '2rem',
    logo: '3rem',
  },

  /** Global styling for Mantine-komponenter */
  components: {
    Anchor: {
      styles: (theme) => ({
        root: {
          fontSize: theme.fontSizes.nav,
          fontWeight: 600,
          color: theme.colors.text[0],
          textDecoration: 'none',
          cursor: 'pointer',
          ':hover': { color: theme.colors.secondary[0] },
        },
      }),
    },
    MenuItem: {
      styles: (theme) => ({
        item: {
          fontSize: '1rem',
          '&:hover': {
            backgroundColor: theme.colors.box[0],
            color: theme.colors.accent[0],
          },
        },
      }),
    },
  },
});

export default theme;