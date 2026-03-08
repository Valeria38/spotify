'use client'
import { ChevronDownIcon } from '@heroicons/react/24/outline'
import { signOut, useSession } from 'next-auth/react'
import Image from 'next/image'
import dynamic from 'next/dynamic'
import { useAtom, useAtomValue } from 'jotai'
import { playlistState, playlistIdState } from '../app/atoms/playlistAtom'
import { useEffect } from 'react'
import useSpotify from '@/hooks/useSpotify'
import { SpotifyPlaylist } from './Songs'

const GradientSection = dynamic(() => import('./GradientSection'), {
    ssr: false,
})

function Center() {
    const { data: session, status } = useSession()
    const spotifyApi = useSpotify()
    const playlistId = useAtomValue(playlistIdState)
    const [playlist, setPlaylist] = useAtom(playlistState)

    useEffect(() => {
        if (status === 'loading') return
        if (spotifyApi.getAccessToken()) {
            spotifyApi
                .getPlaylist(playlistId)
                .then((data) => {
                    setPlaylist(data.body as unknown as SpotifyPlaylist)
                })
                .catch((err) => {
                    console.log('Something went wrong', err)
                })
        }
    }, [spotifyApi, playlistId, setPlaylist, status])

    const logOut = () => signOut()

    return (
        <div className="scrollbar-hide h-screen grow overflow-y-scroll">
            <header className="absolute top-5 right-8">
                <div
                    onClick={logOut}
                    className="flex cursor-pointer items-center space-x-3 rounded-full bg-black p-1 pr-2 text-white opacity-90 hover:opacity-80"
                >
                    {session?.user.image ? (
                        <Image
                            className="size-10 rounded-full"
                            src={session?.user.image ?? ''}
                            alt="Profile image"
                        />
                    ) : (
                        <div className="flex size-10 items-center justify-center rounded-full bg-blue-400">
                            {session?.user.name && session?.user.name[0]}
                        </div>
                    )}
                    <h2>{session?.user.name}</h2>
                    <ChevronDownIcon className="size-5" />
                </div>
            </header>

            <GradientSection playlist={playlist} />
        </div>
    )
}

export default Center
