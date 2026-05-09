"use client";

import React, { useState } from "react";
import Image from "next/image";

export default function ImageTab() {
  const [activeTab, setActiveTab] = useState("organize");

  return (
    <section className="border-t border-white/20 py-10">
      {/* Tabs */}
      <div className="flex justify-center gap-3 mb-10">
        <button
          onClick={() => {
            console.log("organize clicked");
            setActiveTab("organize");
          }}
          className={`px-5 py-2 border cursor-pointer transition ${
            activeTab === "organize"
              ? "bg-white text-black"
              : "text-white border-white hover:bg-white hover:text-black"
          }`}
        >
          Organize Application
        </button>

        <button
          onClick={() => {
            console.log("hire clicked");
            setActiveTab("hire");
          }}
          className={`px-5 py-2 border cursor-pointer transition ${
            activeTab === "hire"
              ? "bg-white text-black"
              : "text-white border-white hover:bg-white hover:text-black"
          }`}
        >
          Get Hired
        </button>

        <button
          onClick={() => {
            console.log("board clicked");
            setActiveTab("board");
          }}
          className={`px-5 py-2 border cursor-pointer transition ${
            activeTab === "board"
              ? "bg-white text-black"
              : "text-white border-white hover:bg-white hover:text-black"
          }`}
        >
          Manage Board
        </button>
      </div>

      {/* Image */}
      <div className="flex justify-center">
        <div className="w-full max-w-5xl">
          {activeTab === "organize" && (
            <Image
              src="/hero-image/hero1.png"
              alt="Hero 1"
              width={1200}
              height={800}
              className="w-full h-auto"
            />
          )}

          {activeTab === "hire" && (
            <Image
              src="/hero-image/hero2.png"
              alt="Hero 2"
              width={1200}
              height={800}
              className="w-full h-auto"
            />
          )}

          {activeTab === "board" && (
            <Image
              src="/hero-image/hero3.png"
              alt="Hero 3"
              width={1200}
              height={800}
              className="w-full h-auto"
            />
          )}
        </div>
      </div>
    </section>
  );
}
