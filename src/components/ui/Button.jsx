import { Link } from 'react-router-dom'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-medium transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50'

const variants = {
  primary: 'bg-brasa text-white hover:bg-brasa-claro',
  gold: 'bg-ouro text-carvao-950 hover:brightness-110',
  outline: 'border border-osso/30 text-osso hover:border-ouro hover:text-ouro',
}

// Uso: <Button to="/rota"> | <Button href="https://..."> | <Button onClick={...}>
export default function Button({ variant = 'primary', to, href, className = '', children, ...props }) {
  const classes = `${base} ${variants[variant]} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }
  return (
    <button className={classes} {...props}>
      {children}
    </button>
  )
}
