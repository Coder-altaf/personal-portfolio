"use client";

import type { ReactNode } from "react";

import { Toaster } from "react-hot-toast";

import { MotionConfig } from "motion/react";

import SmoothScroll from "@/components/animations/SmoothScroll";

interface ProvidersProps {
  children: ReactNode;
}

export default function Providers({ children }: ProvidersProps) {
  return (
    <MotionConfig reducedMotion="user">
      {/* Global Smooth Scrolling */}

      <SmoothScroll />

      {/* Website Content */}

      {children}

      {/* Global Toast Notifications */}

      <Toaster
        position="top-center"
        reverseOrder={false}
        gutter={10}
        containerStyle={{
          top: 90,
          left: 16,
          right: 16,
          zIndex: 10000,
        }}
        toastOptions={{
          duration: 3500,

          style: {
            background: "#11111e",
            color: "#f8fafc",
            border: "1px solid rgba(139,92,246,0.25)",
            borderRadius: "12px",
            padding: "14px 18px",
            fontSize: "14px",
            maxWidth: "100%",
          },

          success: {
            iconTheme: {
              primary: "#22c55e",
              secondary: "#ffffff",
            },
          },

          error: {
            iconTheme: {
              primary: "#ef4444",
              secondary: "#ffffff",
            },
          },
        }}
      />
    </MotionConfig>
  );
}
