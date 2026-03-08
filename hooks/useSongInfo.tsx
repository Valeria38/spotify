import { useAtom } from 'jotai'
import useSpotify from './useSpotify'
import { currentTrackIdState } from '@/app/atoms/songAtom'
import { useEffect, useState } from 'react'

export function useSongInfo() {
    const spotifyApi = useSpotify()
    const [currentTrackId, setCurrentTrackId] = useAtom(currentTrackIdState)
    const [songInfo, setSongInfo] = useState<SpotifyApi.TrackObjectFull | null>(
        null,
    )
    useEffect(() => {
        const fetchSongInfo = async () => {
            if (currentTrackId) {
                const trackInfo: SpotifyApi.TrackObjectFull = await fetch(
                    `https://api.spotify.com/v1/tracks/${currentTrackId}`,
                    {
                        headers: {
                            Authorization: `Bearer ${spotifyApi.getAccessToken()}`,
                        },
                    },
                ).then((res) => res.json())
                setSongInfo(trackInfo)
            }
        }
        fetchSongInfo()
    }, [currentTrackId, spotifyApi])

    return songInfo
}
