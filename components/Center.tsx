'use client'
import { ChevronDownIcon } from '@heroicons/react/24/outline'
import { useSession } from 'next-auth/react'
import Image from 'next/image'
import dynamic from 'next/dynamic'

const GradientSection = dynamic(() => import('./GradientSection'), {
    ssr: false,
})

function Center() {
    const { data: session } = useSession()

    return (
        <div className="grow">
            <header className="absolute top-5 right-8">
                <div className="flex cursor-pointer items-center space-x-3 rounded-full bg-red-300 p-1 pr-2 opacity-90 hover:opacity-80">
                    {session?.user.image ? (
                        <Image
                            className="size-10 rounded-full"
                            src={session?.user.image ?? ''}
                            alt="Profile image"
                        />
                    ) : (
                        <div className="flex size-10 items-center justify-center rounded-full bg-blue-400">
                            {session?.user.name && session?.user.name[0]}
                        </div>
                    )}
                    <h2>{session?.user.name}</h2>
                    <ChevronDownIcon className="size-5" />
                </div>
            </header>

            <GradientSection />
        </div>
    )
}

export default Center
