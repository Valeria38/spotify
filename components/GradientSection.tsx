import { shuffle } from 'lodash'
import Image from 'next/image'
import Songs from './Songs'

const colors = [
    'from-indigo-500',
    'from-blue-500',
    'from-green-500',
    'from-red-500',
    'from-yellow-500',
    'from-pink-500',
    'from-purple-500',
]
function GradientSection({
    playlist,
}: {
    playlist: SpotifyApi.SinglePlaylistResponse | null
}) {
    const color = shuffle(colors).pop()
    console.log(playlist?.images[0].url)
    return (
        <>
            <section
                className={`flex h-80 items-end space-x-7 bg-linear-to-b p-8 ${color} to-black text-white`}
            >
                {playlist && (
                    <Image
                        className="h-44 w-44 shadow-2xl"
                        src={playlist?.images[0]?.url}
                        alt={'Playlist image'}
                        width={200}
                        height={200}
                    />
                )}
                <div>
                    <p>PLAYLIST</p>
                    <h1 className="text-2xl font-bold md:text-3xl xl:text-5xl">
                        {playlist?.name}
                    </h1>
                </div>
            </section>
            <div>
                <Songs />
            </div>
        </>
    )
}

export default GradientSection
