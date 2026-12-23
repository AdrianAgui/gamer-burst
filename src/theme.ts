import { createTheme } from '@mui/material/styles'

const ACCENT = { main: '#ffb400', contrastText: '#1b1300' }

export const theme = createTheme({
  cssVariables: { colorSchemeSelector: 'class' },
  colorSchemes: {
    light: {
      palette: {
        primary: { main: '#1a5fd0' },
        secondary: ACCENT,
        background: { default: '#f4f6fb', paper: '#ffffff' },
        text: { primary: '#101828', secondary: '#546078' },
        divider: '#e1e6f0',
      },
    },
    dark: {
      palette: {
        primary: { main: '#7fb0ff' },
        secondary: ACCENT,
        background: { default: '#0b1120', paper: '#141c2f' },
        text: { primary: '#edf1fa', secondary: '#9eabc4' },
        divider: '#26314a',
      },
    },
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: "'Work Sans Variable', Arial, Helvetica, sans-serif",
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        // The brand blue stays in both modes. It is darker at night.
        root: ({ theme }) => ({
          backgroundColor: '#1a5fd0',
          backgroundImage: 'none',
          color: '#ffffff',
          ...theme.applyStyles('dark', { backgroundColor: '#12295a' }),
        }),
      },
    },
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
  },
})
