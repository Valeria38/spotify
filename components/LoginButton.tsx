'use client'
import { ClientSafeProvider, signIn } from 'next-auth/react'

type Props = {
    provider: ClientSafeProvider
}

function LoginButton({ provider }: Props) {
    return (
        <button
            className="cursor-pointer rounded-full bg-[#18D860] p-5 text-white"
            onClick={() =>
                signIn(provider.id, {
                    callbackUrl: '/',
                })
            }
        >
            Login with {provider.name}
        </button>
    )
}

export default LoginButton
