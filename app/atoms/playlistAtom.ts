import { atom } from 'jotai'

export const playlistIdState = atom('1EfyAPUFfDLLfy6tU0g1qZ')
export const playlistState = atom<SpotifyApi.SinglePlaylistResponse | null>(
    null,
)
