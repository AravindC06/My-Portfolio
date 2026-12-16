import { useSyncExternalStore } from 'react'
import { sound } from './sound'

export const useSoundOn = () => useSyncExternalStore(sound.subscribe, sound.getSnapshot)
