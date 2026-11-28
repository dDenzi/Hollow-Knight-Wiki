import { Link } from 'react-router-dom';

export default function Button({
  to,
  href,
  onClick,
  variant = 'primary',
  size = 'regular',
  type = 'button',
  className = '',
  children
}) {
  const classes = `btn btn-${variant} ${size === 'small' ? 'btn-small' : ''}`;
  const wrapper = `btn-wrap ${variant === 'primary' ? 'btn-wrap-glow' : ''} ${className}`;

  let control;
  if (to) {
    control = (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  } else if (href) {
    control = (
      <a href={href} className={classes} target="_blank" rel="noreferrer">
        {children}
      </a>
    );
  } else {
    control = (
      <button type={type} onClick={onClick} className={classes}>
        {children}
      </button>
    );
  }

  return <span className={wrapper}>{control}</span>;
}
