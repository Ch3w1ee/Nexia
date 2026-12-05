import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react'

type Common = { variant?: 'primary' | 'secondary' }
type Props = Common & (
  | ({ href: string } & AnchorHTMLAttributes<HTMLAnchorElement>)
  | ({ href?: never } & ButtonHTMLAttributes<HTMLButtonElement>)
)

export default function ActionButton({ variant = 'primary', className = '', ...props }: Props) {
  const classes = ['action', variant === 'secondary' && 'secondary', className].filter(Boolean).join(' ')
  if (props.href !== undefined) return <a className={classes} {...props} />
  return <button className={classes} type="button" {...props} />
}
