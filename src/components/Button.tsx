import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'

interface ButtonProps {
  children: ReactNode
  to?: string
  href?: string
  variant?: ButtonVariant
  type?: 'button' | 'submit'
  onClick?: () => void
}

function Button({
  children,
  to,
  href,
  variant = 'primary',
  type = 'button',
  onClick,
}: ButtonProps) {
  const className = `button button--${variant}`

  if (to) {
    return (
      <Link className={className} to={to} onClick={onClick}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a className={className} href={href} onClick={onClick}>
        {children}
      </a>
    )
  }

  return (
    <button className={className} type={type} onClick={onClick}>
      {children}
    </button>
  )
}

export default Button
