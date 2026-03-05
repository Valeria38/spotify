import spotifyApi, { LOGIN_URL } from '@/lib/spotify'
import NextAuth from 'next-auth'
import { JWT } from 'next-auth/jwt'
import SpotifyProvider from 'next-auth/providers/spotify'

async function refreshAccessToken(token: JWT) {
    try {
        if (!token.refreshToken) {
            throw new Error('No refresh token available')
        }

        if (token.accessToken) spotifyApi.setAccessToken(token.accessToken)
        if (token.refreshToken) spotifyApi.setRefreshToken(token.refreshToken)
        const { body: refreshToken } = await spotifyApi.refreshAccessToken()
        return {
            ...token,
            accessToken: refreshToken.access_token,
            accessTokenExpires: Date.now() + refreshToken.expires_in * 1000,
            refreshToken: refreshToken.refresh_token ?? token.refreshToken,
        }
    } catch (err) {
        return {
            ...token,
            error: 'RefreshAccessTokenError',
        }
    }
}

export const authOptions = NextAuth({
    providers: [
        SpotifyProvider({
            clientId: process.env.NEXT_PUBLIC_CLIENT_ID!,
            clientSecret: process.env.NEXT_PUBLIC_CLIENT_SECRET!,
            authorization: LOGIN_URL,
        }),
    ],
    secret: process.env.JWT_SECRET,
    pages: {
        signIn: '/login',
    },
    callbacks: {
        async jwt({ token, account, user }) {
            // initial sign in
            if (account && user) {
                return {
                    ...token,
                    accessToken: account.access_token,
                    refreshToken: account.refresh_token,
                    username: account.providerAccountId,
                    accessTokenExpires: account.expires_at! * 1000,
                }
            }
            // token not expired
            if (Date.now() < token.accessTokenExpires!) {
                return token
            }
            // token expires
            return await refreshAccessToken(token)
        },
        async session({ session, token }) {
            session.user.accessToken = token.accessToken
            session.user.refreshToken = token.refreshToken
            session.user.username = token.username

            return session
        },
    },
})

export { authOptions as GET, authOptions as POST }
