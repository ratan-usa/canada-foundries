"use client";

import React, { useState } from "react";
import { 
  Layers, 
  ArrowUpRight, 
  ShieldCheck, 
  Compass, 
  Sparkles, 
  CheckCircle2, 
  Factory,
  Boxes
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface MetalProduct {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  gradeStandard: string;
  keyFeature: string;
  primaryApplications: string[];
  finishOption: string;
}

const EXTENDED_METALS: MetalProduct[] = [
  {
    id: "stainless-steel",
    name: "316L Stainless Steel Assemblies",
    category: "Corrosion-Resistant Alloys",
    tagline: "Marine & Chemical Exposure Shielding",
    description: "Architectural, drainage, and structural components built for extreme saltwater, chemical wash, and high-acid industrial environments.",
    gradeStandard: "ASTM A240 / AISI 316L",
    keyFeature: "Zero Oxidation in Brackish Water",
    primaryApplications: ["Coastal Waterways", "Desalination Facilities", "Chemical Processing Grates"],
    finishOption: "Electropolished or Satin Passivated"
  },
  {
    id: "structural-aluminum",
    name: "Architectural Aluminum Systems",
    category: "Lightweight High-Tensile Metals",
    tagline: "High Strength-to-Weight Infrastructure",
    description: "Precision-extruded and cast aluminum fabrications offering superior load distribution with 65% weight reduction over traditional iron.",
    gradeStandard: "ASTM B221 / Alloy 6061-T6",
    keyFeature: "High Power-to-Mass Efficiency",
    primaryApplications: ["Transit Access Ramps", "Pedestrian Overpasses", "Ventilation Louvers"],
    finishOption: "Anodized Architectural Coat"
  },
  {
    id: "galvanized-steel",
    name: "Galvanized Fabricated Steel",
    category: "Heavy Structural Steel",
    tagline: "Hot-Dip Weatherproof Frameworks",
    description: "Custom welded steel trench covers, structural frames, and heavy-duty walkway grating dipped in zinc for multi-decade rust immunity.",
    gradeStandard: "ASTM A123 / CSA G40.21",
    keyFeature: "Multi-Decade Barrier Defense",
    primaryApplications: ["Highway Trench Cover Systems", "Utility Trench Frames", "Power Substation Grids"],
    finishOption: "Hot-Dip Galvanized Zinc"
  },
  {
    id: "bronze-brass",
    name: "Specialty Bronze & Brass Castings",
    category: "Non-Sparking & Decorative Metal",
    tagline: "Non-Sparking & Heritage Finish Alloys",
    description: "High-copper bronze castings engineered for non-sparking hazardous environments as well as premium architectural heritage restoration.",
    gradeStandard: "ASTM B584 / Copper Alloy C83600",
    keyFeature: "Non-Sparking Safety & Patina Wear",
    primaryApplications: ["Refinery Drainage Access", "Historical Municipal Marks", "Architectural Plaque Plates"],
    finishOption: "Natural Aged Patina or Mirror Polish"
  }
];

export default function ExpandedMetalCatalog() {
  const [activeMetal, setActiveMetal] = useState<MetalProduct>(EXTENDED_METALS[0]);

  return (
    <section className="bg-white text-black py-24 font-sans border-t border-[#cccccc] w-full">
      <div className="w-full px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto space-y-12">
        
        {/* --- SECTION HEADER --- */}
        <div className="flex flex-col lg:flex-row justify-between lg:items-end border-b border-[#cccccc] pb-8 gap-6 w-full">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Boxes className="text-[#D80621] w-5 h-5" />
              <span className="text-[#D80621] font-bold uppercase tracking-widest text-xs font-mono">
                Catalog Expansion Matrix
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-[#D80621]">
              Expanded <span className="text-black">Metal Lineup</span>
            </h2>
          </div>

          <div className="max-w-md">
            <p className="text-gray-600 text-xs md:text-sm font-mono leading-relaxed">
              Moving beyond traditional cast iron. Canada Foundries now offers custom fabrication, extrusion, and specialized alloy pouring across Stainless Steel, Aluminum, Galvanized Steel, and Bronze.
            </p>
          </div>
        </div>

        {/* --- MAIN INTERACTIVE WORKSPACE --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch w-full">
          
          {/* LEFT: Category Selection Index (4 Cols) */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-3">
            <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block pl-1">
              Select Extended Metal Category:
            </span>
            
            <div className="space-y-3 flex-grow">
              {EXTENDED_METALS.map((metal) => {
                const isSelected = activeMetal.id === metal.id;
                return (
                  <button
                    key={metal.id}
                    onClick={() => setActiveMetal(metal)}
                    className={`w-full text-left p-5 rounded-xl border transition-all duration-300 flex items-center justify-between group ${
                      isSelected
                        ? "bg-[#D80621] border-[#D80621] text-white shadow-md"
                        : "bg-gray-50 border-gray-200 text-black hover:border-[#D80621]"
                    }`}
                  >
                    <div className="space-y-0.5">
                      <span className={`text-[9px] font-mono uppercase tracking-widest block ${
                        isSelected ? "text-white/80" : "text-gray-400"
                      }`}>
                        {metal.category}
                      </span>
                      <h3 className={`font-bold text-sm uppercase tracking-tight ${
                        isSelected ? "text-white" : "text-black group-hover:text-[#D80621]"
                      }`}>
                        {metal.name}
                      </h3>
                    </div>

                    <ArrowUpRight className={`w-4 h-4 shrink-0 transition-transform duration-300 ${
                      isSelected ? "text-white rotate-45" : "text-gray-300 group-hover:text-[#D80621]"
                    }`} />
                  </button>
                );
              })}
            </div>

            <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 mt-4 flex items-center gap-3">
              <Factory className="w-5 h-5 text-[#D80621] shrink-0" />
              <p className="text-[11px] font-mono text-gray-600 leading-tight">
                Custom metal alloy formulations available upon engineering team request.
              </p>
            </div>
          </div>

          {/* RIGHT: Active Specification & Telemetry Display (8 Cols) */}
          <div className="lg:col-span-8 bg-white border border-[#cccccc] p-6 lg:p-8 rounded-xl shadow-sm flex flex-col justify-between space-y-8">
            
            <div className="space-y-6">
              
              {/* Top Active Title Banner */}
              <div className="border-b border-gray-200 pb-4 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                  <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block mb-1">
                    Specification Focus // {activeMetal.category}
                  </span>
                  <h3 className="text-3xl font-black text-[#D80621] uppercase tracking-tight">
                    {activeMetal.name}
                  </h3>
                  <p className="text-xs font-mono font-bold text-gray-600 uppercase tracking-wider mt-1">
                    {activeMetal.tagline}
                  </p>
                </div>

                <div className="bg-emerald-50 border border-emerald-600/30 text-emerald-700 px-3 py-1.5 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider self-start shrink-0 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Now Available in Production
                </div>
              </div>

              {/* Detailed Description */}
              <p className="text-xs md:text-sm text-gray-700 font-mono leading-relaxed bg-gray-50 p-4 rounded-lg border border-gray-200">
                {activeMetal.description}
              </p>

              {/* Technical Specifications Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs">
                <div className="p-4 bg-gray-50 border border-gray-200 rounded-xl space-y-1">
                  <span className="text-[9px] uppercase tracking-wider text-gray-400 block">Manufacturing Standard</span>
                  <span className="font-bold text-black text-sm block">{activeMetal.gradeStandard}</span>
                </div>

                <div className="p-4 bg-gray-50 border border-gray-200 rounded-xl space-y-1">
                  <span className="text-[9px] uppercase tracking-wider text-gray-400 block">Finish Options</span>
                  <span className="font-bold text-black text-sm block">{activeMetal.finishOption}</span>
                </div>
              </div>

              {/* Key Applications List */}
              <div className="space-y-2 font-mono">
                <span className="text-[10px] uppercase tracking-wider text-gray-400 block">
                  Primary Application Environments:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {activeMetal.primaryApplications.map((app, idx) => (
                    <div key={idx} className="flex items-center gap-2 p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-xs font-bold text-black">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D80621] shrink-0" />
                      <span className="truncate">{app}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Bottom Action CTA */}
            <div className="pt-6 border-t border-[#cccccc] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs font-mono text-gray-500">
                <ShieldCheck className="w-4 h-4 text-[#D80621]" />
                <span>Custom Tolerances & Material Mill Test Reports Provided</span>
              </div>

              <Button className="w-full sm:w-auto bg-[#D80621] hover:bg-[#b01e1d] text-white font-black uppercase tracking-wider text-xs h-11 px-6 rounded-xl transition-all flex items-center justify-center gap-2">
                Request Non-Ferrous Catalog <ArrowUpRight className="w-4 h-4" />
              </Button>
            </div>

          </div>

        </div>

        {/* --- BOTTOM MATERIAL METRIC BAR --- */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 border-t border-[#cccccc] font-mono text-xs text-center md:text-left">
          <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
            <span className="text-[9px] uppercase tracking-wider text-gray-400 block">Stainless Steel</span>
            <span className="font-bold text-black">304, 316 & 316L Grades</span>
          </div>
          <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
            <span className="text-[9px] uppercase tracking-wider text-gray-400 block">Aluminum</span>
            <span className="font-bold text-black">6061-T6 & 356.0 Cast</span>
          </div>
          <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
            <span className="text-[9px] uppercase tracking-wider text-gray-400 block">Galvanized Steel</span>
            <span className="font-bold text-black">Hot-Dip ASTM A123</span>
          </div>
          <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
            <span className="text-[9px] uppercase tracking-wider text-gray-400 block">Bronze & Copper</span>
            <span className="font-bold text-black">Non-Sparking C83600</span>
          </div>
        </div>

      </div>
    </section>
  );
}