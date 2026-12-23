import DarkModeIcon from '@mui/icons-material/DarkModeRounded'
import LightModeIcon from '@mui/icons-material/LightModeRounded'
import IconButton from '@mui/material/IconButton'
import { useColorScheme } from '@mui/material/styles'
import Tooltip from '@mui/material/Tooltip'
import Zoom from '@mui/material/Zoom'

export default function ColorModeToggle() {
  const { mode, setMode } = useColorScheme()
  const nextMode = mode === 'dark' ? 'light' : 'dark'
  const Icon = mode === 'dark' ? LightModeIcon : DarkModeIcon

  return (
    <Tooltip title={`Switch to ${nextMode} mode`}>
      <IconButton color='inherit' onClick={() => setMode(nextMode)}>
        <Zoom key={mode} in>
          <Icon />
        </Zoom>
      </IconButton>
    </Tooltip>
  )
}
