import { createTheme } from '@mui/material/styles'
import type {} from '@mui/material/themeCssVarsAugmentation'

const BRAND = '#1a5fd0'
const ACCENT = { main: '#ffb400', contrastText: '#1b1300' }

export const theme = createTheme({
  cssVariables: { colorSchemeSelector: 'class', nativeColor: true },
  colorSchemes: {
    light: {
      palette: {
        primary: { main: BRAND, contrastText: '#ffffff' },
        secondary: ACCENT,
        background: { default: '#f4f6fb', paper: '#ffffff' },
        text: { primary: '#101828', secondary: '#546078' },
        divider: '#e1e6f0',
      },
    },
    dark: {
      palette: {
        primary: { main: '#7fb0ff', contrastText: '#0b1120' },
        secondary: ACCENT,
        background: { default: '#0b1120', paper: '#141c2f' },
        text: { primary: '#edf1fa', secondary: '#9eabc4' },
        divider: '#26314a',
      },
    },
  },
  // Every MUI transition honours the "reduce motion" setting of the system.
  motion: { reducedMotion: 'system' },
  focusVisible: true,
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: "'Work Sans Variable', Arial, Helvetica, sans-serif",
    h1: {
      fontSize: 'clamp(1.75rem, 1.4rem + 1.6vw, 2.5rem)',
      fontWeight: 700,
      letterSpacing: '-0.025em',
      lineHeight: 1.15,
    },
    h2: { fontSize: '1.25rem', fontWeight: 700, letterSpacing: '-0.01em' },
    h3: { fontSize: '1.0625rem', fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: (theme) => ({
        body: {
          backgroundImage: `radial-gradient(60rem 30rem at 50% -8rem, ${theme.alpha(theme.vars.palette.primary.main, 0.16)}, transparent)`,
          backgroundRepeat: 'no-repeat',
        },
      }),
    },
    MuiAppBar: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        // The brand blue stays in both modes. It is darker at night.
        root: ({ theme }) => ({
          color: '#ffffff',
          backgroundColor: theme.alpha(BRAND, 0.88),
          backgroundImage: 'none',
          backdropFilter: 'blur(14px) saturate(1.6)',
          transition: theme.transitions.create('box-shadow'),
          ...theme.applyStyles('dark', { backgroundColor: theme.alpha('#12295a', 0.82) }),
        }),
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { borderRadius: 999 } },
    },
    MuiCard: {
      defaultProps: { variant: 'outlined' },
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: 16,
          transition: theme.transitions.create(['transform', 'box-shadow', 'border-color'], {
            duration: theme.transitions.duration.shorter,
          }),
          '& .MuiCardMedia-root': {
            transition: theme.transitions.create('transform', { duration: theme.transitions.duration.complex }),
          },
          '&:hover, &:focus-within': {
            borderColor: theme.alpha(theme.vars.palette.primary.main, 0.6),
            boxShadow: `0 16px 32px -16px ${theme.alpha(theme.vars.palette.primary.main, 0.45)}`,
          },
          '@media (prefers-reduced-motion: no-preference)': {
            '&:hover': { transform: 'translateY(-4px)' },
            '&:hover .MuiCardMedia-root': { transform: 'scale(1.06)' },
          },
        }),
      },
    },
    MuiChip: {
      styleOverrides: {
        root: ({ theme }) => ({
          fontWeight: 500,
          backgroundColor: theme.alpha(theme.vars.palette.primary.main, 0.1),
          '& .MuiChip-icon': { color: theme.vars.palette.primary.main },
        }),
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: { borderRadius: '20px 0 0 20px' },
      },
    },
    MuiBackdrop: {
      styleOverrides: {
        root: { '&:not(.MuiBackdrop-invisible)': { backdropFilter: 'blur(3px)' } },
      },
    },
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    MuiSnackbarContent: {
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: 14,
          border: `1px solid ${theme.vars.palette.divider}`,
          backgroundColor: theme.vars.palette.background.paper,
          color: theme.vars.palette.text.primary,
          fontWeight: 500,
        }),
      },
    },
    MuiSkeleton: { defaultProps: { animation: 'wave' } },
    MuiTooltip: { defaultProps: { arrow: true } },
  },
})
