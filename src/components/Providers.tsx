"use client";

import { Toaster } from "sonner";
import { IntroProvider } from "./Intro";
import { SmoothScroll } from "./SmoothScroll";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <IntroProvider>
      <SmoothScroll>{children}</SmoothScroll>
      <Toaster
        position="bottom-center"
        gap={8}
        offset={20}
        toastOptions={{
          classNames: {
            toast: "!rounded-[6px] !border-line !bg-paper !font-sans !text-ink !shadow-[0_18px_40px_-16px_rgba(19,40,31,0.45)]",
            title: "!font-semibold",
            description: "!text-muted",
          },
        }}
      />
    </IntroProvider>
  );
}
