"use client";

import React from "react";
import { Theme } from "@astryxdesign/core";
import { theme } from "@/theme";

export default function ClientThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <Theme theme={theme} mode="dark">
      {children}
    </Theme>
  );
}
