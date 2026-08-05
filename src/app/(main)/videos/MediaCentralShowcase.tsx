"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Maximize2, 
  Play, 
  Pause, 
  Rotate3d, 
  Image as ImageIcon, 
  Video, 
  Sparkles, 
  ChevronLeft, 
  ChevronRight, 
  ShieldCheck 
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface VisualAsset {
  id: string;
  title: string;
  category: string;
  type: "image" | "video";
  src: string;
  thumbnail: string;
  specs: {
    material: string;
    loadRating: string;
    standard: string;
  };
}

const MEDIA_GALLERY: VisualAsset[] = [
  {
    id: "paving-risers",
    title: "Heavy-Duty Paving Riser Assembly",
    category: "Paving Risers",
    type: "video",
    src: "video/paving_riser/paving riser 1.5213.mp4",
    thumbnail: "/assets/PAVING-RISERS/paving riser 1.5200.png",
    specs: {
      material: "Ductile Iron Class 65-45-12",
      loadRating: "AASHTO H-20 / HS-20",
      standard: "OPSD 701.010 Compliant"
    }
  },
  {
    id: "detectable-warning",
    title: "Cast Iron Tactile Warning Plate",
    category: "Tactile Plates",
    type: "image",
    src: "/assets/MEGA/Detectable%20Warning%20Plates.jpeg",
    thumbnail: "/assets/MEGA/Detectable%20Warning%20Plates.jpeg",
    specs: {
      material: "Class 35B Gray Iron",
      loadRating: "Heavy Pedestrian & Vehicle",
      standard: "ADA & AODA Compliant"
    }
  },
  {
    id: "q-series-matrix",
    title: "Canada Q-700 Municipal Frame",
    category: "Q-Series Castings",
    type: "image",
    src: "/assets/image2.jpeg",
    thumbnail: "/assets/image2.jpeg",
    specs: {
      material: "Nodular Ductile Iron",
      loadRating: "Proof Load: 90-Ton",
      standard: "ASTM A536 Certified"
    }
  },
  {
    id: "custom-foundry",
    title: "FEA Structural Stress Test Analysis",
    category: "Custom Castings",
    type: "video",
    src: "video/Custom Foundry Components.mp4",
    thumbnail: "/assets/PAVING-RISERS/paving riser 1.5204.png",
    specs: {
      material: "Custom Alloy Matrix",
      loadRating: "F900 Super-Heavy",
      standard: "Finite Element Verified"
    }
  }
];

export default function MediaCentralShowcase() {
  const [activeAsset, setActiveAsset] = useState<VisualAsset>(MEDIA_GALLERY[0]);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (activeAsset.type === "video" && videoRef.current) {
      videoRef.current.load();
      videoRef.current.play().catch((err) => console.log("Media autoplay:", err));
      setIsPlaying(true);
    }
  }, [activeAsset]);

  const toggleVideoPlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    const currentIndex = MEDIA_GALLERY.findIndex((item) => item.id === activeAsset.id);
    const nextIndex = (currentIndex + 1) % MEDIA_GALLERY.length;
    setActiveAsset(MEDIA_GALLERY[nextIndex]);
  };

  const handlePrev = () => {
    const currentIndex = MEDIA_GALLERY.findIndex((item) => item.id === activeAsset.id);
    const prevIndex = (currentIndex - 1 + MEDIA_GALLERY.length) % MEDIA_GALLERY.length;
    setActiveAsset(MEDIA_GALLERY[prevIndex]);
  };

  return (
    <section className="w-full px-4 sm:px-6 lg:px-10 py-16 bg-white text-black font-sans border-b border-neutral-200">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* --- HEADER --- */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-neutral-200 pb-6 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="w-4 h-4 text-[#D80621]" />
              <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#D80621]">
                High-Definition Asset Engine
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tighter text-[#D80621]">
              PRODUCT VISUAL <span className="text-black">STUDIO</span>
            </h2>
          </div>

          {/* Quick Filter Badges */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-neutral-500 uppercase">View:</span>
            <span className="text-xs font-mono font-bold bg-neutral-100 border border-neutral-300 px-3 py-1 rounded-full text-black flex items-center gap-1.5">
              <Video className="w-3.5 h-3.5 text-[#D80621]" /> 3D Renders & CAD
            </span>
          </div>
        </div>

        {/* --- MEDIA-FIRST GRID LAYOUT --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* PRIMARY MEDIA VIEWPORT (8 Columns Wide) */}
          <div className="lg:col-span-8 bg-neutral-950 rounded-2xl border border-neutral-800 p-3 sm:p-4 flex flex-col justify-between relative overflow-hidden group shadow-2xl min-h-[480px] lg:min-h-[580px]">
            
            {/* Active Display Window */}
            <div className="relative w-full h-full min-h-[380px] sm:min-h-[460px] rounded-xl overflow-hidden bg-black flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeAsset.id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full relative flex items-center justify-center"
                >
                  {activeAsset.type === "video" ? (
                    <video
                      ref={videoRef}
                      src={activeAsset.src}
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <Image
                      src={activeAsset.src}
                      alt={activeAsset.title}
                      fill
                      className="object-contain p-4 grayscale group-hover:grayscale-0 transition-all duration-500"
                      priority
                    />
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Technical Raster Overlay */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

              {/* Viewport Top Controls */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-20 pointer-events-none">
                <div className="bg-black/80 backdrop-blur-md border border-neutral-800 px-3 py-1.5 rounded-lg text-[10px] font-mono tracking-widest text-white uppercase font-bold flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#D80621] animate-ping" />
                  {activeAsset.category} // {activeAsset.type.toUpperCase()}
                </div>

                <button
                  onClick={() => setIsFullscreen(!isFullscreen)}
                  className="pointer-events-auto p-2 bg-black/80 backdrop-blur-md border border-neutral-800 rounded-lg text-white hover:bg-[#D80621] transition-colors"
                  title="Expand Viewport"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>

              {/* Media Player Floating Controls (For Videos) */}
              {activeAsset.type === "video" && (
                <div className="absolute bottom-4 left-4 z-20 flex items-center gap-2">
                  <button
                    onClick={toggleVideoPlay}
                    className="p-3 bg-black/80 backdrop-blur-md border border-neutral-800 rounded-xl text-white hover:bg-[#D80621] transition-colors"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </button>
                </div>
              )}

              {/* Prev / Next Quick Nav Controls */}
              <div className="absolute inset-y-0 left-2 right-2 flex items-center justify-between pointer-events-none z-10">
                <button
                  onClick={handlePrev}
                  className="pointer-events-auto p-2 rounded-full bg-black/60 border border-neutral-800 text-white hover:bg-[#D80621] transition-all opacity-0 group-hover:opacity-100"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNext}
                  className="pointer-events-auto p-2 rounded-full bg-black/60 border border-neutral-800 text-white hover:bg-[#D80621] transition-all opacity-0 group-hover:opacity-100"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Viewport Footer Specs Bar */}
            <div className="mt-3 p-4 bg-neutral-900 border border-neutral-800 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-xs text-white">
              <div className="space-y-0.5">
                <span className="text-[10px] text-neutral-400 uppercase tracking-widest block">Active Component</span>
                <h3 className="font-bold text-sm text-[#D80621] uppercase">{activeAsset.title}</h3>
              </div>

              <div className="flex items-center gap-4 text-[11px] text-neutral-300">
                <div>
                  <span className="text-neutral-500 block text-[9px] uppercase">Rating</span>
                  <strong>{activeAsset.specs.loadRating}</strong>
                </div>
                <div className="w-px h-6 bg-neutral-800" />
                <div>
                  <span className="text-neutral-500 block text-[9px] uppercase">Standard</span>
                  <strong>{activeAsset.specs.standard}</strong>
                </div>
              </div>
            </div>

          </div>

          {/* VISUAL ASSET SELECTOR SIDEBAR (4 Columns Wide) */}
          <div className="lg:col-span-4 bg-white border border-neutral-200 p-5 rounded-2xl shadow-sm flex flex-col justify-between space-y-4">
            
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-black flex items-center gap-2">
                  <Rotate3d className="w-4 h-4 text-[#D80621]" /> Media Library
                </span>
                <span className="text-[10px] font-mono text-neutral-400">
                  {MEDIA_GALLERY.length} High-Res Assets
                </span>
              </div>

              {/* Visual Thumbnail Grid Cards */}
              <div className="space-y-3 overflow-y-auto max-h-[460px] pr-1">
                {MEDIA_GALLERY.map((item) => {
                  const isSelected = activeAsset.id === item.id;
                  return (
                    <div
                      key={item.id}
                      onClick={() => setActiveAsset(item)}
                      className={`group p-2.5 rounded-xl border transition-all cursor-pointer flex items-center gap-3 ${
                        isSelected
                          ? "bg-[#D80621] text-white border-[#D80621] shadow-md"
                          : "bg-neutral-50 border-neutral-200 text-black hover:border-[#D80621]"
                      }`}
                    >
                      {/* Thumbnail Container */}
                      <div className="relative w-20 h-16 rounded-lg bg-black overflow-hidden shrink-0 border border-neutral-800 flex items-center justify-center">
                        <Image
                          src={item.thumbnail}
                          alt={item.title}
                          fill
                          className="object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                        />
                        <div className="absolute bottom-1 right-1 bg-black/80 px-1 py-0.5 rounded text-[8px] font-mono text-white flex items-center gap-0.5">
                          {item.type === "video" ? <Video className="w-2.5 h-2.5 text-[#D80621]" /> : <ImageIcon className="w-2.5 h-2.5 text-white" />}
                        </div>
                      </div>

                      {/* Content Description */}
                      <div className="min-w-0 flex-1 space-y-1">
                        <span className={`text-[9px] font-mono uppercase tracking-widest block truncate ${
                          isSelected ? "text-white/80" : "text-neutral-400"
                        }`}>
                          {item.category}
                        </span>
                        <h4 className={`text-xs font-bold uppercase tracking-tight truncate ${
                          isSelected ? "text-white" : "text-black group-hover:text-[#D80621]"
                        }`}>
                          {item.title}
                        </h4>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Outbound Spec Request Button */}
            <div className="pt-4 border-t border-neutral-200 space-y-2">
              <Button className="w-full bg-[#D80621] hover:bg-[#b01e1d] text-white font-black uppercase tracking-widest text-xs h-11 rounded-xl transition-all">
                Download High-Res CAD Media (.STEP)
              </Button>
              <p className="text-[10px] font-mono text-neutral-400 text-center flex items-center justify-center gap-1">
                <ShieldCheck className="w-3 h-3 text-[#D80621]" /> 3D Models Mapped to OPSD/ASTM Specifications
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}