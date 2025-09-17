'use client';

import { AppProvider } from "@/context/BackgroundGradientContext";

export default function BackgroundGradientProviders({ children }) {
  return <AppProvider>{children}</AppProvider>;
}
