'use client'

import posthog from 'posthog-js'
import { PostHogProvider } from 'posthog-js/react'
import { setAllPersonProfilePropertiesAsPersonPropertiesForFlags } from 'posthog-js/lib/src/customizations/setAllPersonProfilePropertiesAsPersonPropertiesForFlags'


import { useEffect } from 'react'

export function PHProvider({
  children,
}: {
  children: React.ReactNode
}) {

    useEffect(() => {
      posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY!, {
        api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST,
        person_profiles: 'identified_only',
        capture_pageview: false, // Disable automatic pageview capture, as we capture manually,
        loaded: (posthog) => {
          setAllPersonProfilePropertiesAsPersonPropertiesForFlags(posthog as any)
          if (process.env.NODE_ENV === 'development') posthog.debug()
        }
      })
  }, []);

  return <PostHogProvider client={posthog}>{children}</PostHogProvider>
}