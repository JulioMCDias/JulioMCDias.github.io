import type { SVGProps } from 'react'
import GlobeIcon from '../../../assets/icons/globe.svg?react'

const ICONS = {
  globe: GlobeIcon,
} as const

export type IconName = keyof typeof ICONS

type IconProps = SVGProps<SVGSVGElement> & {
  name: IconName
}

export function Icon({ name, ...props }: IconProps) {
  const SvgIcon = ICONS[name]
  return <SvgIcon {...props} />
}
