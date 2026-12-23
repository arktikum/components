import styles from './separator.module.css'

export interface SeparatorProps {
  spaceLeft?: SeparatorSpace
  spaceRight?: SeparatorSpace
  variant?: SeparatorVariant
}

type SeparatorSpaceName = 'SMALL' | 'MEDIUM' | 'LARGE'

export type SeparatorSpace = SeparatorSpaceName | number

export type SeparatorVariant = 'NORMAL' | 'BOLD'

export const SeparatorSpaceMap = {
  SMALL: 4,
  MEDIUM: 8,
  LARGE: 12,
} as Record<SeparatorSpaceName, number>

const toPx = (space: SeparatorSpace) => `${typeof space === 'number' ? space : SeparatorSpaceMap[space]}px`

const Separator = (props: SeparatorProps) => {
  const { spaceLeft = 'MEDIUM', spaceRight = 'MEDIUM', variant = 'NORMAL' } = props
  return (
    <span
      className={`${styles.separator} ${variant == 'BOLD' ? styles.bold : ''}`}
      style={{
        marginLeft: toPx(spaceLeft),
        marginRight: toPx(spaceRight),
      }}
    ></span>
  )
}

export default Separator
