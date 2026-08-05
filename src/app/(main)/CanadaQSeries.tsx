"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ShieldCheck, Cpu, Zap, Sliders } from "lucide-react";
import { Button } from "@/components/ui/button";

interface QProductVariant {
  id: string;
  name: string;
  tagline: string;
  description: string;
  metric: string;
  metricLabel: string;
  image: string;
}

const Q_SERIES_VARIANTS: QProductVariant[] = [
  {
    id: "q-500",
    name: "Canada Q-500",
    tagline: "High-Velocity Linear Interception Matrix",
    description: "Engineered for intense transit hubs demanding continuous surface drainage. Features a self-locking monolithic seating geometry that drops into existing concrete channels instantly.",
    metric: "F900+",
    metricLabel: "Load Rating Class",
    image: "/assets/image2.jpeg"
  },
  {
    id: "q-700",
    name: "Canada Q-700",
    tagline: "Seismic-Rated Municipal Distribution Hub",
    description: "Specially formulated from premium nodular ductile iron to withstand unpredictable lateral shifting forces. Optimized for heavy airport taxiways and industrial container shipping ports.",
    metric: "90-Ton",
    metricLabel: "Proof Load Capacity",
    image: "/assets/image2.jpeg"
  },
  {
    id: "q-alpha",
    name: "Canada Q-Alpha",
    tagline: "Smart IoT-Ready Inspection System",
    description: "Our most advanced foundry design yet. Features integrated low-frequency structural health sensors embedded directly within the iron casting frame to track load cycles in real-time.",
    metric: "0.01mm",
    metricLabel: "Machined Tolerance",
    image: "/assets/image2.jpeg"
  }
];

export default function CanadaQSeries() {
  const [activeVariant, setActiveVariant] = useState<QProductVariant>(Q_SERIES_VARIANTS[0]);

  return (
    <section className="bg-white text-black py-10 font-sans border-b border-[#cccccc] w-full">
      {/* Strict fluid full-width container */}
      <div className="w-full px-16 sm:px-30 lg:px-40 space-y-8">
        
        {/* --- MAIN HEADER MATRIX --- */}
        <div className="border-b border-[#cccccc] pb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6 w-full">
          <div>
            <span className="text-xs uppercase tracking-[0.4em] font-black text-[#D80621] block mb-3">
              Next-Gen Foundry Lineup
            </span>
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-[#D80621] leading-none">
              The New <span className="text-black">Q Series</span>
            </h2>
          </div>
          <p className="text-gray-600 text-sm font-mono leading-relaxed max-w-xl">
            Conception to inception all in one go. The Q Series represents Canada’s peak metallurgical engineering—forging high-performance casting systems built for devastating modern surface stress.
          </p>
        </div>

        {/* --- INTERACTIVE 3-COLUMN / SPLIT VIEWPORT ARCHITECTURE --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start w-full">
          
          {/* COLUMN 1: VERTICAL CONTROLLER INDEX (3 Columns Wide) */}
          <div className="lg:col-span-3 flex flex-col gap-3 w-full">
            <span className="text-[10px] font-mono tracking-widest text-gray-500 uppercase font-bold mb-1 block">
              Select Series Variant:
            </span>
            {Q_SERIES_VARIANTS.map((variant) => {
              const isActive = activeVariant.id === variant.id;
              return (
                <button
                  key={variant.id}
                  onClick={() => setActiveVariant(variant)}
                  className={`w-full text-left p-5 border transition-all duration-300 rounded-xl flex items-center justify-between group ${
                    isActive 
                      ? "bg-[#D80621] border-[#D80621] text-white shadow-md" 
                      : "bg-white border-[#cccccc] text-black hover:border-[#D80621]"
                  }`}
                >
                  <div>
                    <p className={`text-base font-black uppercase tracking-tight transition-colors ${
                      isActive ? 'text-white' : 'text-black group-hover:text-[#D80621]'
                    }`}>
                      {variant.name}
                    </p>
                    <p className={`text-[10px] font-mono uppercase tracking-wider mt-0.5 ${
                      isActive ? 'text-white/80' : 'text-gray-400'
                    }`}>
                      {variant.metric} Rating
                    </p>
                  </div>
                  <ArrowUpRight className={`w-4 h-4 transition-transform duration-300 ${
                    isActive ? 'text-white rotate-45' : 'text-[#cccccc] group-hover:text-[#D80621]'
                  }`} />
                </button>
              );
            })}
          </div>

          {/* COLUMN 2: PRIMARY SPECIFICATION FOCUS SHEET (5 Columns Wide) */}
          <div className="lg:col-span-5 space-y-6 w-full bg-white border border-[#cccccc] p-6 rounded-xl shadow-sm">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-gray-50 border border-[#cccccc] text-[#D80621] text-xs font-mono uppercase tracking-wider mb-4 rounded-md">
                <Sliders className="w-3.5 h-3.5 text-[#D80621]" /> Dynamic Configuration Unit
              </div>

              <h3 className="text-3xl font-black text-[#D80621] tracking-tight uppercase mb-1">
                {activeVariant.name}
              </h3>
              <p className="text-xs font-mono uppercase tracking-widest text-gray-500 font-bold border-b border-[#cccccc] pb-3 mb-4">
                {activeVariant.tagline}
              </p>

              <p className="text-gray-700 text-xs md:text-sm leading-relaxed font-mono bg-gray-50 p-4 rounded-lg border border-[#cccccc]/60">
                {activeVariant.description}
              </p>
            </div>

            {/* Technical Analytical Metric Block */}
            <div className="grid grid-cols-2 gap-4 border-t border-[#cccccc] pt-4 font-mono text-xs">
              <div className="bg-gray-50 p-3.5 rounded-lg border border-[#cccccc]">
                <span className="text-[9px] uppercase tracking-wider text-gray-400 block mb-1">
                  {activeVariant.metricLabel}
                </span>
                <span className="text-xl font-black text-[#D80621] tracking-tight">
                  {activeVariant.metric}
                </span>
              </div>
              
              <div className="bg-gray-50 p-3.5 rounded-lg border border-[#cccccc] flex flex-col justify-center">
                <span className="text-[9px] uppercase tracking-wider text-gray-400 block mb-1">
                  Material Matrix
                </span>
                <span className="text-xs font-bold text-black uppercase tracking-wide">
                  Nodular Ductile Iron
                </span>
              </div>
            </div>

            <Button className="w-full bg-[#D80621] hover:bg-[#b01e1d] text-white font-black uppercase tracking-widest text-xs h-12 rounded-xl transition-all duration-200 flex items-center justify-center gap-2">
              Request Q-Series Blueprint Specs <ArrowUpRight className="w-4 h-4" />
            </Button>
          </div>

          {/* COLUMN 3: CRISP HIGH-CONTRAST CAD PREVIEW VISUAL (4 Columns Wide) */}
          <div className="lg:col-span-4 w-full flex justify-end">
            <div className="relative w-full aspect-square bg-gray-50 border border-[#cccccc] rounded-xl overflow-hidden p-6 flex items-center justify-center group shadow-sm hover:border-[#D80621] transition-colors duration-300">
              
              {/* Product Visual */}
              <div className="relative w-full h-full">
                <Image 
                  src={activeVariant.image} 
                  alt={`${activeVariant.name} Cast Matrix Layout`}
                  fill
                  className="object-contain p-2 grayscale group-hover:grayscale-0 transition-all duration-500"
                  priority
                />
              </div>

              {/* Technical Geometric Crosshair Accents */}
              <div className="absolute top-3 left-3 w-3 h-3 border-t border-l border-gray-300" />
              <div className="absolute top-3 right-3 w-3 h-3 border-t border-r border-gray-300" />
              <div className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-gray-300" />
              <div className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-gray-300" />

              <div className="absolute bottom-3 left-3 right-3 bg-white/90 backdrop-blur border border-[#cccccc] text-[9px] font-mono uppercase font-bold tracking-wider text-[#D80621] text-center py-1.5 rounded">
                Component Focal Frame // Active Spec
              </div>
            </div>
          </div>

        </div>

        {/* --- PERFORMANCE ASSURANCE MATRIX FLOOR --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-8 border-t border-[#cccccc] w-full font-mono text-xs">
          <div className="flex items-center gap-3 p-4 bg-gray-50 border border-[#cccccc] rounded-xl">
            <ShieldCheck className="w-5 h-5 text-[#D80621] shrink-0" />
            <p className="text-xs uppercase tracking-wider font-bold text-black">
              AASHTO H-20 & F900 Proof Tested
            </p>
          </div>
          <div className="flex items-center gap-3 p-4 bg-gray-50 border border-[#cccccc] rounded-xl">
            <Cpu className="w-5 h-5 text-[#D80621] shrink-0" />
            <p className="text-xs uppercase tracking-wider font-bold text-black">
              Integrated IoT Sensor Seating Channels
            </p>
          </div>
          <div className="flex items-center gap-3 p-4 bg-gray-50 border border-[#cccccc] rounded-xl">
            <Zap className="w-5 h-5 text-[#D80621] shrink-0" />
            <p className="text-xs uppercase tracking-wider font-bold text-black">
              Parallel Flash-Mold Precision Assembly
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}