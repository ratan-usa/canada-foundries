'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { 
  Play, 
  Rotate3d, 
  ChevronRight, 
  Layers,
  Activity,
  Box,
  Cpu
} from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const PRODUCT_VIDEOS = [
  {
    id: 1,
    title: "Pro Series Round Risers 360° View",
    description: "Full rotation showcase highlighting our high-precision ductile iron height adjustment ring mechanism.",
    duration: "0:45",
    type: "360_ROTATION",
    src: "video/paving_riser/paving riser 1.5213.mp4",
    thumbnail: "/assets/PAVING-RISERS/paving riser 1.5200.png" 
  },
  {
    id: 2,
    title: "Elite Manhole Systems",
    description: "Technical exploded breakdown showing the multi-ton load capacity and interlocking frame security.",
    duration: "1:10",
    type: "EXPLODED_VIEW",
    src: "video/paving_riser/paving riser 1.5213.mp4", 
    thumbnail: "/assets/PAVING-RISERS/paving riser 1.5201.png" 
  },
  {
    id: 3,
    title: "Infrastructure Valve Boxes",
    description: "Step-by-step industrial 3D animation showing a standard heavy-traffic utility valve box casing setup.",
    duration: "2:00",
    type: "ANIMATION", 
    src: "video/paving_riser/paving riser 1.5213.mp4", 
    thumbnail: "/assets/PAVING-RISERS/paving riser 1.5203.png" 
  },
  {
    id: 4,
    title: "Custom Foundry Components",
    description: "Finite Element Analysis (FEA) testing simulation illustrating severe shear stress distribution on custom cast matrices.",
    duration: "0:30",
    type: "SIMULATION",
    src: "video/Custom Foundry Components.mp4", 
    thumbnail: "/assets/PAVING-RISERS/paving riser 1.5204.png" 
  }
];

export default function Product3DShowcase() {
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  
  const activeVideo = PRODUCT_VIDEOS[activeVideoIndex];

  // Logic: Handle automatic transitions and infinite looping
  const handleVideoEnd = () => {
    setActiveVideoIndex((prev) => (prev + 1) % PRODUCT_VIDEOS.length);
  };

  // Effect: Guarantees continuous autoplay configurations on active state alterations
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load();
      videoRef.current.play().catch((err) => {
        console.log("Autoplay context wait:", err);
      });
    }
  }, [activeVideoIndex]);

  return (
    <section className="bg-white text-black   font-sans border-t border-[#cccccc] w-full">
      <div className="w-full px-16 sm:px-30 lg:px-40 space-y-8 py-16 ">
        
        {/* --- SECTION HEADER --- */}
        <div className="flex flex-col md:flex-row justify-between md:items-end border-b border-[#cccccc] pb-8 gap-6 w-full">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Rotate3d className="text-[#D80621] w-5 h-5 animate-spin-slow" />
              <span className="text-[#D80621] font-bold uppercase tracking-widest text-xs font-mono">
                Interactive Technical Showroom
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-[#D80621]">
              3D Product <span className="text-black">Visualization</span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-gray-500 uppercase tracking-widest hidden sm:inline">
              Sequence Loop: Active
            </span>
            <Button 
              disabled
              className="gap-2 font-black uppercase tracking-widest px-6 h-11 bg-[#D80621] text-white cursor-default rounded-xl shadow-sm"
            >
              <Play className="w-3.5 h-3.5 fill-current animate-pulse" />
              Playback Engine
            </Button>
          </div>
        </div>

        {/* --- MAIN PLAYER WORKSPACE --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch w-full">
          
          {/* LEFT: Continuous Main Video Display (8 Cols) */}
          <div className="lg:col-span-8 flex flex-col justify-between space-y-6 bg-white border border-[#cccccc] p-4 lg:p-6 rounded-xl shadow-sm">
            
            <div className="space-y-4">
              {/* High Definition Video Screen Viewport */}
              <div className="relative aspect-video bg-black rounded-lg border border-[#cccccc] overflow-hidden group shadow-inner">
                <video
                  ref={videoRef}
                  key={activeVideo.src} 
                  className="w-full h-full object-contain bg-neutral-950"
                  controls
                  autoPlay
                  muted
                  playsInline
                  onEnded={handleVideoEnd}
                >
                  <source src={activeVideo.src} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>

                {/* Minimal Top Layout Metadata overlay */}
                <div className="absolute top-3 left-3 z-20 flex items-center gap-2 bg-black/80 backdrop-blur-md border border-neutral-800 px-3 py-1.5 rounded-md">
                  <span className="w-2 h-2 bg-[#D80621] rounded-full animate-ping shrink-0" />
                  <span className="text-[10px] font-mono tracking-widest text-white uppercase font-bold">
                    Sequence Item 0{activeVideoIndex + 1} // {activeVideo.type}
                  </span>
                </div>
              </div>

              {/* Active Video Technical Description Details */}
              <div className="bg-gray-50 p-5 rounded-lg border border-[#cccccc] space-y-2">
                <div className="flex items-center justify-between border-b border-gray-200 pb-3">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-[#D80621] border-[#D80621] bg-white rounded-md uppercase text-[10px] tracking-wider font-bold">
                      {activeVideo.type.replace('_', ' ')}
                    </Badge>
                    <span className="text-xs text-gray-500 font-mono">Length: {activeVideo.duration}</span>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-600 font-bold uppercase flex items-center gap-1">
                    <Activity className="w-3 h-3" /> CAD Render Ready
                  </span>
                </div>

                <h3 className="text-2xl font-black text-[#D80621] uppercase tracking-tight pt-1">
                  {activeVideo.title}
                </h3>
                <p className="text-gray-700 text-xs md:text-sm font-mono leading-relaxed">
                  {activeVideo.description}
                </p>
              </div>
            </div>

            {/* Quick Specs Data Footer Row */}
            <div className="grid grid-cols-2 gap-4 border-t border-[#cccccc] pt-4 font-mono text-xs">
              <div className="flex items-center gap-2">
                <Box className="w-4 h-4 text-[#D80621]" />
                <span className="text-gray-600">Precision Geometry:</span>
                <strong className="text-black">ASTM Ductile Iron</strong>
              </div>
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-[#D80621]" />
                <span className="text-gray-600">Model File:</span>
                <strong className="text-black">BIM / STEP Compatible</strong>
              </div>
            </div>

          </div>

          {/* RIGHT: Interactive Playlist Index (4 Cols) */}
          <div className="lg:col-span-4 bg-white border border-[#cccccc] p-5 rounded-xl shadow-sm flex flex-col justify-between min-h-[480px]">
            <div className="w-full space-y-4">
              <div className="flex items-center justify-between border-b border-[#cccccc] pb-3">
                <h4 className="text-[#D80621] font-black uppercase text-xs tracking-widest flex items-center gap-2">
                  <Layers className="w-4 h-4" /> 
                  Showroom Sequence Queue
                </h4>
                <span className="text-[10px] font-mono text-gray-400">{PRODUCT_VIDEOS.length} Tracks</span>
              </div>
              
              <div className="space-y-3 overflow-y-auto pr-1 max-h-[440px]">
                {PRODUCT_VIDEOS.map((video, idx) => {
                  const isCurrent = activeVideoIndex === idx;
                  return (
                    <div 
                      key={video.id}
                      onClick={() => setActiveVideoIndex(idx)}
                      className={cn(
                        "flex gap-3 p-3 rounded-lg cursor-pointer transition-all border group items-center",
                        isCurrent 
                          ? "bg-[#D80621] text-white border-[#D80621] shadow-sm" 
                          : "bg-gray-50 border-gray-200 text-black hover:border-[#D80621]"
                      )}
                    >
                      {/* Thumbnail Window */}
                      <div className="relative w-20 h-14 bg-neutral-900 rounded-md overflow-hidden shrink-0 border border-gray-300">
                        <Image 
                          src={video.thumbnail} 
                          alt={video.title}
                          fill 
                          className="object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                        />
                        {isCurrent && (
                          <div className="absolute inset-0 bg-black/40 flex items-center justify-center z-10">
                            <span className="w-2.5 h-2.5 bg-white rounded-full animate-ping" />
                          </div>
                        )}
                      </div>

                      {/* Item Text Block */}
                      <div className="flex flex-col justify-center min-w-0 flex-1">
                        <h5 className={cn(
                          "font-bold text-xs uppercase tracking-tight leading-snug truncate transition-colors", 
                          isCurrent ? "text-white" : "text-black group-hover:text-[#D80621]"
                        )}>
                          {video.title}
                        </h5>
                        <span className={cn(
                          "text-[10px] font-mono tracking-wider mt-0.5",
                          isCurrent ? "text-white/80" : "text-gray-400"
                        )}>
                          {video.type.replace('_', ' ')} &bull; {video.duration}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Outbound CAD Request Trigger */}
            <div className="mt-6 pt-4 border-t border-[#cccccc] w-full">
              <Button className="w-full text-xs text-white bg-[#D80621] hover:bg-[#b01e1d] font-black uppercase tracking-wider h-11 rounded-xl transition-all flex items-center justify-center">
                Request CAD / BIM Files <ChevronRight className="w-3.5 h-3.5 ml-1" />
              </Button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}