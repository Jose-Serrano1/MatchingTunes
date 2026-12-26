import { AppSidebar } from '@/components/app-sidebar'
import { BackupWorkspace } from '@/components/backup-workspace'

export default function Page() {
  return <div className="min-h-screen lg:flex"><AppSidebar /><BackupWorkspace /></div>
}
