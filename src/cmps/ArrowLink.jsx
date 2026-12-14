// ArrowLink.jsx
import { Link } from 'react-router-dom'
import { setFilterBy } from '../store/actions/gig.actions'
import { gigService } from '../services/gig'

export function ArrowLink({
  children,
  to = '#',
  tag = 'Business',
  className = '',
}) {
  return (
    <Link
      to={to}
      onClick={() => setFilterBy({ ...gigService.getDefaultFilter(), tag })}
      className={className}
    >
      <span>{children}</span>
      <img src="/icons/arrow-right.svg" alt="" />
    </Link>
  )
}
