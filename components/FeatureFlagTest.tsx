"use client";

import { useSearchParams } from "next/navigation";
import { PostHogFeature, usePostHog } from "posthog-js/react";

export default function FeatureFlagTest() {
  const posthog = usePostHog();
  const searchParams = useSearchParams();
  const utmSource = searchParams.get("utm_source");
  console.log("utmSource", utmSource);
  posthog.setPersonPropertiesForFlags({ utm_source: utmSource }, true);
  //posthog.setAllPersonProfilePropertiesAsPersonPropertiesForFlags();

  return (
    <>
      <PostHogFeature flag="landing-page-test" match={"test"} fallback={<h1>Hello World</h1>}>
        <h1>I'm on top of the world</h1>
      </PostHogFeature>
    </>
  );
}
