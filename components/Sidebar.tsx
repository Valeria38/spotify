'use client'
import useSpotify from '@/hooks/useSpotify'
import {
    HomeIcon,
    MagnifyingGlassIcon,
    BuildingLibraryIcon,
    PlusCircleIcon,
    RssIcon,
} from '@heroicons/react/24/outline'
import { HeartIcon } from '@heroicons/react/24/solid'
import { useSession } from 'next-auth/react'
import { useEffect, useState } from 'react'
import { playlistIdState } from '../app/atoms/playlistAtom'
import { useAtom } from 'jotai'

type Props = {}

function Sidebar({}: Props) {
    const { data: session, status } = useSession()
    const [playlists, setPlaylists] =
        useState<SpotifyApi.PlaylistObjectSimplified[]>()
    const [playlistId, setPlaylistId] = useAtom(playlistIdState)
    const spotifyApi = useSpotify()

    useEffect(() => {
        if (spotifyApi.getAccessToken()) {
            spotifyApi.getUserPlaylists().then((data) => {
                console.log('get user playlists', data.body)
                setPlaylists(data.body.items)
            })
        }
    }, [session, spotifyApi])

    return (
        <div className="scrollbar-hide hidden h-screen max-w-60 overflow-y-scroll border-r border-gray-800 p-5 pb-36 text-xs text-gray-500 sm:max-w-48 md:inline-flex lg:text-sm">
            <div className="space-y-4">
                <button className="flex items-center space-x-2 hover:text-white">
                    <HomeIcon className="size-5" />
                    <p>Home</p>
                </button>
                <button className="flex items-center space-x-2 hover:text-white">
                    <MagnifyingGlassIcon className="size-5" />
                    <p>Search</p>
                </button>
                <button className="flex items-center space-x-2 hover:text-white">
                    <BuildingLibraryIcon className="size-5" />
                    <p>Your library</p>
                </button>
                <hr className="border-t-[0.1px] border-gray-900" />

                <button className="flex items-center space-x-2 hover:text-white">
                    <PlusCircleIcon className="size-5" />
                    <p>Create Playlist</p>
                </button>
                <button className="flex items-center space-x-2 hover:text-white">
                    <HeartIcon className="size-5 text-blue-500" />
                    <p>Liked songs</p>
                </button>
                <button className="flex items-center space-x-2 hover:text-white">
                    <RssIcon className="size-5 text-green-700" />
                    <p>Your episodes</p>
                </button>
                <hr className="border-t-[0.1px] border-gray-900" />
                {/* Playlists */}
                {playlists?.map((playlist) => (
                    <p
                        key={playlist.id}
                        className="cursor-pointer hover:text-white"
                        onClick={() => setPlaylistId(playlist.id)}
                    >
                        {playlist.name}
                    </p>
                ))}
            </div>
        </div>
    )
}

export default Sidebar
