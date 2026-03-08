import { SpotifyPlaylist } from '@/components/Songs'
import { atom } from 'jotai'

export const playlistIdState = atom('17aJTDQstK40YCnQW1tMOB')
export const playlistState = atom<SpotifyPlaylist | null>(null)
