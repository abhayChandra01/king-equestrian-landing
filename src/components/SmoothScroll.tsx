"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useReducedMotion } from "motion/react";
import { useIntro } from "./Intro";

function Controller() {
  const lenis = useLenis();
  const { done } = useIntro();
  const pathname = usePathname();
  useEffect(() => {
    if (!lenis) return;
    if (done) lenis.start();
    else lenis.stop();
  }, [lenis, done]);
  useEffect(() => {
    lenis?.scrollTo(0, { immediate: true });
  }, [pathname, lenis]);
  return null;
}

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  if (reduce) return <>{children}</>;
  return (
    <ReactLenis root options={{ lerp: 0.075, wheelMultiplier: 1, smoothWheel: true, syncTouch: false, anchors: { offset: -90 } }}>
      <Controller />
      {children}
    </ReactLenis>
  );
}
