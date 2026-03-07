'use client'
import { currentTrackIdState, isPlayingState } from '@/app/atoms/songAtom'
import { useSongInfo } from '@/hooks/useSongInfo'
import useSpotify from '@/hooks/useSpotify'
import { useAtom } from 'jotai'
import { useSession } from 'next-auth/react'
import Image from 'next/image'
import { useState } from 'react'

function Player() {
    const spotifyApi = useSpotify()
    const { data: session, status } = useSession()
    const [currentTrackId, setCurrentTrackId] = useAtom(currentTrackIdState)
    const [isPlaying, setIsPlaying] = useAtom(isPlayingState)
    const [volume, setVolume] = useState(50)

    const songInfo = useSongInfo()

    return (
        <div>
            {/* left */}
            <div>
                <img
                    className="hidden size-10 md:inline"
                    src={songInfo?.album.images?.[0]?.url}
                    alt="Album"
                />
            </div>
        </div>
    )
}

export default Player
