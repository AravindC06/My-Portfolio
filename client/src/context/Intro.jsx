import { createContext, useContext } from 'react'

/** true once the preloader has finished — entrance animations wait for it. */
export const IntroContext = createContext(false)
export const useIntroDone = () => useContext(IntroContext)
