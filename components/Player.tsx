'use client'
import {
    currentTrackIdState,
    isPlayingState,
    volumeAtomState,
} from '@/app/atoms/songAtom'
import { useSongInfo } from '@/hooks/useSongInfo'
import useSpotify from '@/hooks/useSpotify'
import { useAtom } from 'jotai'
import { useSession } from 'next-auth/react'
import Image from 'next/image'
import { useCallback, useEffect, useMemo } from 'react'
import {
    ArrowsRightLeftIcon,
    BackwardIcon,
    ForwardIcon,
    SpeakerWaveIcon,
    SpeakerXMarkIcon,
    PlayCircleIcon,
    PauseCircleIcon,
    ArrowPathIcon,
} from '@heroicons/react/24/outline'
import { debounce } from 'lodash'

function Player() {
    const spotifyApi = useSpotify()
    const { data: session, status } = useSession()
    const [currentTrackId, setCurrentTrackId] = useAtom(currentTrackIdState)
    const [isPlaying, setIsPlaying] = useAtom(isPlayingState)
    const [volume, setVolume] = useAtom(volumeAtomState)

    const songInfo = useSongInfo()
    console.log('songInfo', songInfo)

    const fetchCurrentSong = useCallback(() => {
        if (!songInfo) {
            spotifyApi.getMyCurrentPlayingTrack().then((data) => {
                console.log('now playing', data.body?.item)
                setCurrentTrackId(data.body?.item?.id)
                spotifyApi.getMyCurrentPlaybackState().then((data) => {
                    setIsPlaying(data.body?.is_playing)
                })
                setVolume(50)
            })
        }
    }, [songInfo, spotifyApi, setCurrentTrackId, setIsPlaying, setVolume])

    useEffect(() => {
        if (spotifyApi.getAccessToken() && !currentTrackId) {
            // fetch the song info
            fetchCurrentSong()
        }
    }, [currentTrackId, spotifyApi, session, fetchCurrentSong])

    const handlePlayPause = () => {
        spotifyApi.getMyCurrentPlaybackState().then((data) => {
            if (data.body.is_playing) {
                spotifyApi.pause()
                setIsPlaying(false)
            } else {
                spotifyApi.play()
                setIsPlaying(true)
            }
        })
    }

    const debouncedAdjustVolume = useMemo(
        () =>
            debounce((volume) => {
                spotifyApi.setVolume(volume)
            }, 300),
        [spotifyApi],
    )

    useEffect(() => {
        if (volume > 0 && volume < 100) {
            debouncedAdjustVolume(volume)
        }
        return () => {
            debouncedAdjustVolume.cancel()
        }
    }, [volume, debouncedAdjustVolume])

    const PlayPauseIcon = isPlaying ? PauseCircleIcon : PlayCircleIcon
    return (
        <div className="grid h-24 grid-cols-3 bg-linear-to-b from-black to-gray-900 px-2 text-xs text-white md:px-8 md:text-base">
            <div className="flex items-center space-x-4">
                {songInfo?.album?.images?.[0]?.url && (
                    <Image
                        className="hidden md:inline"
                        src={songInfo?.album?.images?.[0]?.url}
                        alt="Album"
                        width={40}
                        height={40}
                    />
                )}
                <div>
                    <h3>{songInfo?.name}</h3>
                    <p>{songInfo?.artists?.[0]?.name}</p>
                </div>
            </div>
            <div className="flex items-center justify-evenly">
                <ArrowsRightLeftIcon className="button" />
                <BackwardIcon
                    onClick={() => spotifyApi.skipToPrevious()}
                    className="button"
                />
                <PlayPauseIcon
                    className="button size-10"
                    onClick={handlePlayPause}
                />
                <ForwardIcon
                    className="button"
                    onClick={() => spotifyApi.skipToNext()}
                />
                <ArrowPathIcon className="button" />
            </div>
            <div className="flex items-center justify-end space-x-3 pr-5 md:space-x-4">
                <SpeakerXMarkIcon
                    onClick={() => volume > 0 && setVolume(volume - 10)}
                    className="button"
                />
                <input
                    value={volume}
                    onChange={(e) => setVolume(+e.target.value)}
                    className="w-14 md:w-28"
                    type="range"
                    min={0}
                    max={100}
                />
                <SpeakerWaveIcon
                    onClick={() => volume < 100 && setVolume(volume + 10)}
                    className="button"
                />
            </div>
        </div>
    )
}

export default Player
