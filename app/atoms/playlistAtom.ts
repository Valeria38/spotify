import { atom } from 'jotai'

export const playlistIdState = atom('17aJTDQstK40YCnQW1tMOB')
export const playlistState = atom<SpotifyApi.SinglePlaylistResponse | null>(
    null,
)
