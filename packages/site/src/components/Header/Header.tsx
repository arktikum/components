import type { HTMLAttributes, ReactNode } from 'react'

import { GitHubIcon, LinkIcon, Logo } from '@arktikum/components-react'

import { Title } from '@/components/Title/index.ts'

import styles from './Header.module.css'

export interface HeaderProps extends Omit<HTMLAttributes<HTMLElement>, 'children' | 'title'> {
  title?: string
  logo?: string
  logoAlt?: string
  logoSize?: 'small' | 'medium'
  githubLink?: string
  toolbar?: ReactNode
}

export function Header({ title, logo, logoSize, logoAlt, githubLink, toolbar, className, ...props }: HeaderProps) {
  const classes = [styles.header, className].filter(Boolean).join(' ')

  return (
    <header
      className={classes}
      {...props}
    >
      <Logo
        src={logo}
        size={logoSize}
        alt={logoAlt}
      />
      {title ? <Title>{title}</Title> : null}
      {toolbar ? <div className={styles.toolbar}>{toolbar}</div> : null}
      {githubLink ? (
        <LinkIcon
          className={styles.githubLink}
          href={githubLink}
          aria-label="View source on GitHub"
          title="View source on GitHub"
        >
          <GitHubIcon
            width="20"
            height="20"
          />
        </LinkIcon>
      ) : null}
    </header>
  )
}
