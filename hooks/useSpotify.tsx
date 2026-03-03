import { useSession, signIn } from 'next-auth/react'
import { useEffect } from 'react'
import SpotifyWebApi from 'spotify-web-api-node'

const spotifyApi = new SpotifyWebApi({
    clientId: process.env.NEXT_PUBLIC_CLIENT_ID,
    clientSecret: process.env.NEXT_PUBLIC_CLIENT_SECRET,
    redirectUri: process.env.REDIRECT_URI,
})

export default function useSpotify() {
    const { data: session, status } = useSession()
    useEffect(() => {
        if (session) {
            // if refresh token attempt fails direct user to login
            if (session.error === 'RefreshAccessTokenError') {
                signIn()
            }
            if (session.user.accessToken)
                spotifyApi.setAccessToken(session.user.accessToken)
        }
    }, [session])
    return spotifyApi
}
