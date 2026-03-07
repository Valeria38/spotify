import { useAtomValue } from 'jotai'
import { playlistState } from '../app/atoms/playlistAtom'
import Song from './Song'

function Songs() {
    const playlist = useAtomValue<SpotifyApi.SinglePlaylistResponse | null>(
        playlistState,
    )
    console.log('PLAYLIST', playlist)
    const tracksArray =
        // playlist?.tracks?.items ||
        playlist?.items?.items || []
    //  || // playlist
    // playlist?.items || //album
    // []

    return (
        <div className="flex flex-col space-y-1 px-8 pb-20 text-white">
            {/* {tracksArray.length > 0 ? ( */}
            {tracksArray.map((item, i) => (
                <Song key={item.item.id} order={i} track={item} />
            ))}
            {/* ))
            ) : (
                <p className="mx-10 text-lg lg:text-xl">
                    Private playlists are not availible.
                </p>
            )} */}
        </div>
    )
}

export default Songs
