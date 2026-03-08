import { useAtomValue } from 'jotai'
import { playlistState } from '../app/atoms/playlistAtom'
import Song from './Song'

export interface SpotifyPlaylist {
    href: string
    id: string
    name: string
    images: { url: string }[]
    items: {
        href: string
        items: {
            item: {
                id: string
                album: {
                    id: string
                    name: string
                    artists: {
                        href: string
                        id: string
                        name: string
                    }[]
                }
            }
        }[]
    }
}

function Songs() {
    const playlist = useAtomValue<SpotifyPlaylist | null>(playlistState)
    const tracksArray = playlist?.items?.items || []

    return (
        <div className="flex flex-col space-y-1 px-8 pb-20 text-white">
            {tracksArray.map((item, i) => (
                <Song key={item.item?.id} order={i} track={item} />
            ))}
        </div>
    )
}

export default Songs
