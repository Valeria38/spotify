import { getProviders } from 'next-auth/react'
import Image from 'next/image'
import spotifyLogo from '@/app/assets/spotify_logo.png'
import LoginButton from '@/components/LoginButton'

type Props = {}

async function Login({}: Props) {
    const providers = await getProviders()

    return (
        <div className="flex min-h-screen w-full flex-col items-center justify-center bg-black">
            <Image src={spotifyLogo} alt="Spotify logo" className="mb-6 w-32" />
            {providers &&
                Object.values(providers).map((provider) => (
                    <div key={provider.name}>
                        <LoginButton provider={provider} />
                    </div>
                ))}
        </div>
    )
}

export default Login
