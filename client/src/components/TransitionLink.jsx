import { useHref } from 'react-router-dom'
import { useTransitionNav } from '../context/Transition'

/** <a> that routes through the film-wipe transition (keeps ctrl/cmd-click working). */
export default function TransitionLink({ to, title, hash, children, ...rest }) {
  const go = useTransitionNav()
  const href = useHref(to)
  return (
    <a
      href={hash ? `${href}${hash}` : href}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
        e.preventDefault()
        go(to, { title, hash })
      }}
      {...rest}
    >
      {children}
    </a>
  )
}
