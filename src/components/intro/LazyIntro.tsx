"use client";

import dynamic from "next/dynamic";

/** The welcome popup is fetched after the page is interactive, so it never competes with first load. */
const WelcomeIntro = dynamic(() => import("./WelcomeIntro").then((m) => m.WelcomeIntro), { ssr: false });

export function LazyIntro() {
  return <WelcomeIntro />;
}
