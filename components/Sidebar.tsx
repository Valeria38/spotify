'use client'
import useSpotify from '@/hooks/useSpotify'
import {
    HomeIcon,
    MagnifyingGlassIcon,
    BuildingLibraryIcon,
    PlusCircleIcon,
    HeartIcon,
    RssIcon,
} from '@heroicons/react/24/outline'
import { signOut, useSession } from 'next-auth/react'
import { useEffect, useState } from 'react'
import SpotifyApi from 'spotify-web-api-node'

type Props = {}

function Sidebar({}: Props) {
    const { data: session, status } = useSession()
    const [playlists, setPlaylists] =
        useState<SpotifyApi.PlaylistObjectSimplified[]>()
    const [playlistId, setPlaylistId] = useState(null)
    const spotifyApi = useSpotify()
    console.log(playlists)
    useEffect(() => {
        if (spotifyApi.getAccessToken()) {
            spotifyApi.getUserPlaylists().then((data) => {
                setPlaylists(data.body.items)
            })
        }
    }, [session, spotifyApi])

    return (
        <div className="scrollbar-hide h-screen overflow-y-scroll border-r border-gray-500 p-5 text-sm text-gray-500">
            <div className="space-y-4">
                <button
                    onClick={() => signOut()}
                    className="flex items-center space-x-2 hover:text-white"
                >
                    <HomeIcon className="size-5" />
                    <p>Logout</p>
                </button>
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
                    <HeartIcon className="size-5" />
                    <p>Liked songs</p>
                </button>
                <button className="flex items-center space-x-2 hover:text-white">
                    <RssIcon className="size-5" />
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
