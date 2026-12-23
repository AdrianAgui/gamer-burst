import Brightness4Icon from '@mui/icons-material/Brightness4'
import Brightness7Icon from '@mui/icons-material/Brightness7'
import IconButton from '@mui/material/IconButton'
import { useColorScheme } from '@mui/material/styles'

export default function ColorModeToggle() {
  const { mode, setMode } = useColorScheme()
  const nextMode = mode === 'dark' ? 'light' : 'dark'

  return (
    <IconButton color='inherit' aria-label={`Switch to ${nextMode} mode`} onClick={() => setMode(nextMode)}>
      {mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
    </IconButton>
  )
}
