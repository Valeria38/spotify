import Center from '@/components/Center'
import Sidebar from '@/components/Sidebar'
import { getServerSession } from 'next-auth'
import { authOptions } from './api/auth/[...nextauth]/route'
import { redirect } from 'next/navigation'

export default async function Home() {
    const session = await getServerSession(authOptions)
    if (!session) {
        redirect('/login')
    }
    return (
        <div className="h-screen overflow-hidden bg-black">
            <main className="flex">
                <Sidebar />
                <Center />
            </main>
            <div>{/* Player */}</div>
        </div>
    )
}
