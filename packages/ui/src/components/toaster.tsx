"use client";

import { Toaster as Sonner, type ToasterProps } from "sonner";

function Toaster(props: ToasterProps) {
  return (
    <Sonner
      theme="dark"
      expand
      richColors
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            "border border-white/10 bg-card text-foreground shadow-[0_24px_90px_rgba(11,15,26,0.45)] backdrop-blur-md",
          title: "text-sm font-semibold text-foreground",
          description: "text-sm text-muted-foreground",
          actionButton:
            "bg-primary text-primary-foreground hover:bg-primary/90",
          cancelButton:
            "border border-white/10 bg-transparent text-foreground hover:bg-white/5",
        },
      }}
      {...props}
    />
  );
}

export { Toaster };
