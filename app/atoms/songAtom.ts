import { atom } from 'jotai'

export const currentTrackIdState = atom<string | null>(null)
export const isPlayingState = atom(false)
export const volumeAtomState = atom(50)
