'use server'

import FeatureFlagTest from '../components/FeatureFlagTest'

export default async function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <FeatureFlagTest />
    </main>
  )
}

