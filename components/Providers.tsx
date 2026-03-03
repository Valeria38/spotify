'use client'
import { SessionProvider } from 'next-auth/react'
import { ReactNode } from 'react'
import { RecoilRoot } from 'recoil'

type Props = {
    children: ReactNode
}

function Providers({ children }: Props) {
    return (
        <RecoilRoot>
            <SessionProvider>{children}</SessionProvider>
        </RecoilRoot>
    )
}

export default Providers
