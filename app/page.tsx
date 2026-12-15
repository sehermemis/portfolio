import { notFound } from 'next/navigation'
import { ResumePortfolio } from '@/components/resume-portfolio'
import { cms } from '@/lib/cms'

export default async function Page() {
  const profile = await cms.getEntry('profile', 'seher-memis')

  if (!profile) notFound()

  return <ResumePortfolio profile={profile.data} />
}

