import { createContext, useContext, useEffect, useState } from 'react'
import { api } from '../lib/api'
import * as fallback from '../data/content'
import { IS_STATIC } from '../lib/env'

const ContentContext = createContext(null)

/**
 * Loads projects / experience / skills from the API once, before the site renders.
 * Falls back to the bundled content if the API is down, so the site always works.
 */
export function ContentProvider({ children }) {
  const [state, setState] = useState({ ready: false, source: null, data: null })

  useEffect(() => {
    let alive = true
    const load = IS_STATIC
      ? Promise.reject(new Error('static build — no API'))
      : Promise.all([api.get('/projects'), api.get('/experience'), api.get('/skills')])
    load
      .then(([p, e, s]) => {
        const ok = [p, e, s].every((r) => Array.isArray(r.data) && r.data.length)
        if (!ok) throw new Error('empty')
        return { source: 'api', projects: p.data, experience: e.data, skills: s.data }
      })
      .catch(() => ({
        source: 'fallback',
        projects: fallback.projects,
        experience: fallback.experience,
        skills: fallback.skills,
      }))
      .then(({ source, ...data }) => {
        if (alive) setState({ ready: true, source, data: { profile: fallback.profile, ...data } })
      })
    return () => { alive = false }
  }, [])

  return <ContentContext.Provider value={state}>{children}</ContentContext.Provider>
}

export const useContentState = () => useContext(ContentContext)
export const useContent = () => useContext(ContentContext).data
