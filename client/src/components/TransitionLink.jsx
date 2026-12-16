import { useTransitionNav } from '../context/Transition'

/** <a> that routes through the film-wipe transition (keeps ctrl/cmd-click working). */
export default function TransitionLink({ to, title, hash, children, ...rest }) {
  const go = useTransitionNav()
  return (
    <a
      href={hash ? `${to}${hash}` : to}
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
