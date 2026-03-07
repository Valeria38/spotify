import { currentTrackIdState, isPlayingState } from '@/app/atoms/songAtom'
import useSpotify from '@/hooks/useSpotify'
import { msToMinsAndSecs } from '@/lib/time'
import { useAtom } from 'jotai'
import Image from 'next/image'

type Props = {
    order: number
    track: any
}

function Song({ order, track }: Props) {
    const spotifyApi = useSpotify()
    const [currentTrackId, setCurrentTrackId] = useAtom(currentTrackIdState)
    const [isPlaying, setIsPlaying] = useAtom(isPlayingState)

    const playSong = () => {
        setIsPlaying(!isPlaying)
        setCurrentTrackId(track.item.id)
        spotifyApi.play({
            uris: [track.item.uri],
        })
    }

    return (
        <div
            onClick={playSong}
            className="grid cursor-pointer grid-cols-2 rounded-lg px-5 py-4 text-gray-500 hover:bg-gray-900"
        >
            <div className="flex items-center space-x-4">
                <p>{order + 1}</p>
                <Image
                    className="size-10"
                    src={track.item.album.images[0].url}
                    alt="Track image"
                    width={40}
                    height={40}
                />
                <div>
                    <p className="w-36 truncate text-white lg:w-64">
                        {track.item.name}
                    </p>
                    <p className="w-40">{track.item.artists[0].name}</p>
                </div>
            </div>
            <div className="ml-auto flex items-center justify-between md:ml-0">
                <p className="hidden w-40 md:inline">{track.item.album.name}</p>
                <p>{msToMinsAndSecs(track.item.duration_ms)}</p>
            </div>
        </div>
    )
}

export default Song
