import Tooltip from '@mui/material/Tooltip'
import { ComponentType } from 'react'
import PcIcon from '../PlatformIcon/PC'
import PlayStationIcon from '../PlatformIcon/PlayStation'
import XboxIcon from '../PlatformIcon/Xbox'

const PLATFORMS: Record<string, { label: string; Icon: ComponentType }> = {
  pc: { label: 'Windows', Icon: PcIcon },
  playstation: { label: 'PlayStation', Icon: PlayStationIcon },
  xbox: { label: 'Xbox', Icon: XboxIcon },
}

interface Props {
  platforms: string[]
}

export default function Platforms({ platforms }: Props) {
  return platforms
    .filter((slug) => slug in PLATFORMS)
    .map((slug) => {
      const { label, Icon } = PLATFORMS[slug]
      return (
        <Tooltip key={slug} title={label} arrow>
          <span role='img'>
            <Icon />
          </span>
        </Tooltip>
      )
    })
}
