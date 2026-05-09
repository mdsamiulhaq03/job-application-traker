"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Script from "next/script";
import ImageTab from "@/components/ImageTab";
import Features from "@/components/Features";

declare global {
  interface Window {
    UnicornStudio?: any;
  }
}

export default function AnimationPage() {
  return (
    <>
      {/* UnicornStudio Script (safe loading) */}
      <Script
        src="https://cdn.unicorn.studio/latest/unicornStudio.umd.js"
        strategy="afterInteractive"
        onLoad={() => {
          try {
            if (window.UnicornStudio && !window.UnicornStudio.isInitialized) {
              window.UnicornStudio.init?.();
              window.UnicornStudio.isInitialized = true;
            }
          } catch (err) {
            console.error("UnicornStudio init error:", err);
          }
        }}
      />

      <main className="relative min-h-screen overflow-hidden">
        {/* Background UnicornStudio layer */}
        <div
          className="absolute inset-0 z-0"
          data-us-project="OMzqyUv6M3kSnv0JeAtC"
        />

        {/* Mobile stars fallback */}
        <div className="absolute inset-0 w-full h-full lg:hidden stars-bg" />

        {/* Content */}
        <div className="relative z-10 flex min-h-screen items-center justify-end pt-16 lg:pt-0">
          <div className="w-full lg:w-1/2 px-6 lg:px-16 lg:pr-[10%]">
            <div className="max-w-lg lg:ml-auto">
              {/* Top line */}
              <div className="flex items-center gap-2 mb-3 opacity-60">
                <div className="w-8 h-px bg-white" />
                <span className="text-white text-[10px] font-mono tracking-wider">
                  ∞
                </span>
                <div className="flex-1 h-px bg-white" />
              </div>

              {/* Heading */}
              <h1 className="text-2xl lg:text-3xl font-bold text-white mb-4 leading-tight font-mono tracking-wider">
                A Better way to Track
                <br />
                Your Job Application
              </h1>

              {/* Description */}
              <p className="text-xs lg:text-base text-gray-300 mb-6 font-mono opacity-80">
                Capture, Organize, and Track Your Job Applications Effortlessly
              </p>

              {/* CTA */}
              <Link href="/sign-up">
                <button className="flex items-center px-6 py-2 border border-white text-white font-mono text-sm hover:bg-white hover:text-black transition">
                  Start Tracking <ArrowRight className="ml-2 w-5 h-5" />
                </button>
              </Link>
            </div>
          </div>
        </div>

        <ImageTab />

        {/* Styles */}
        <style jsx>{`
          .stars-bg {
            background-image:
              radial-gradient(1px 1px at 20% 30%, white, transparent),
              radial-gradient(1px 1px at 60% 70%, white, transparent),
              radial-gradient(1px 1px at 80% 10%, white, transparent);
            opacity: 0.25;
          }

          [data-us-project] {
            position: absolute;
            inset: 0;
            z-index: 0;
            overflow: hidden;
          }

          [data-us-project] canvas {
            width: 100% !important;
            height: 100% !important;
            display: block;
          }
        `}</style>
      </main>
      <Features />
    </>
  );
}
