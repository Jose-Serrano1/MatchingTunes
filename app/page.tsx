import { cookies } from 'next/headers'
import { AppSidebar } from '@/components/app-sidebar'
import { BackupWorkspace } from '@/components/backup-workspace'
import { SPOTIFY_ACCESS_COOKIE, SPOTIFY_REFRESH_COOKIE, isSpotifyConfigured } from '@/lib/spotify'

export default async function Page() {
  const cookieStore = await cookies()
  const connected = cookieStore.has(SPOTIFY_ACCESS_COOKIE) || cookieStore.has(SPOTIFY_REFRESH_COOKIE)
  return <div className="min-h-screen lg:flex"><AppSidebar /><BackupWorkspace configured={isSpotifyConfigured()} connected={connected} /></div>
}
