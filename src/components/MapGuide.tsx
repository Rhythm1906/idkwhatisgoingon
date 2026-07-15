import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MapPin, Info, ArrowUpRight, HelpCircle, Calendar, Users, Award } from "lucide-react";
import { POI_LOCATIONS, EVENTS, LocationPOI } from "../data";

export default function MapGuide() {
  const [selectedPoi, setSelectedPoi] = useState<LocationPOI>(POI_LOCATIONS[0]);
  const [hoveredPoi, setHoveredPoi] = useState<LocationPOI | null>(null);

  // Get events held at this location
  const getEventsForPoi = (poiName: string) => {
    return EVENTS.filter((evt) => {
      const venueLower = evt.venue.toLowerCase();
      const poiLower = poiName.toLowerCase();
      return (
        venueLower.includes(poiLower) || 
        (poiLower.includes("auditorium") && venueLower.includes("auditorium")) ||
        (poiLower.includes("innovation") && venueLower.includes("innovation")) ||
        (poiLower.includes("supercomputing") && venueLower.includes("supercomputing")) ||
        (poiLower.includes("cyber") && venueLower.includes("cyber")) ||
        (poiLower.includes("seminar") && venueLower.includes("seminar")) ||
        (poiLower.includes("esports") && venueLower.includes("esports")) ||
        (poiLower.includes("courtyard") && venueLower.includes("courtyard"))
      );
    });
  };

  const selectedPoiEvents = getEventsForPoi(selectedPoi.name);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="campus-map-guide">
      {/* Interactive Vector Map Grid (Left 7 Columns) */}
      <div className="lg:col-span-7 flex flex-col space-y-4" id="map-viewer-pane">
        <div className="flex justify-between items-center bg-[#121214] p-4 rounded border border-zinc-800">
          <div>
            <h3 className="font-display font-semibold text-lg text-white">Interactive Venue Grid</h3>
            <p className="text-xs text-zinc-400">Click on any glowing hub node to inspect block activities</p>
          </div>
          <div className="flex gap-4 text-xs font-mono">
            <span className="flex items-center gap-1.5 text-brand-500 font-bold">
              <span className="h-2.5 w-2.5 rounded bg-brand-500 animate-pulse" />
              Active Hubs
            </span>
            <span className="flex items-center gap-1.5 text-zinc-500 font-bold">
              <span className="h-2.5 w-2.5 rounded bg-zinc-800 border border-zinc-700" />
              Main Gates
            </span>
          </div>
        </div>

        {/* Dynamic Map Area */}
        <div className="relative h-[480px] bg-[#0A0A0B] rounded border border-zinc-800 overflow-hidden flex items-center justify-center select-none shadow-[inset_0_0_40px_rgba(0,0,0,0.8)]">
          {/* Futuristic Circuit Grid Background */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(38,38,41,0.25)_1px,transparent_1px),linear-gradient(to_bottom,rgba(38,38,41,0.25)_1px,transparent_1px)] bg-[size:24px_24px]" />
          
          {/* Cybernetic Accent lines representing connecting routes on campus */}
          <svg className="absolute inset-0 h-full w-full pointer-events-none opacity-45">
            {/* Connection tracks */}
            <line x1="30%" y1="40%" x2="50%" y2="25%" stroke="#F59E51" strokeWidth="1.5" strokeDasharray="4 4" />
            <line x1="30%" y1="40%" x2="50%" y2="50%" stroke="#F59E51" strokeWidth="1.5" strokeDasharray="4 4" />
            <line x1="50%" y1="25%" x2="75%" y2="35%" stroke="#F59E51" strokeWidth="1.5" />
            <line x1="50%" y1="50%" x2="75%" y2="35%" stroke="#F59E51" strokeWidth="1.5" />
            <line x1="30%" y1="75%" x2="50%" y2="50%" stroke="#F59E51" strokeWidth="1.5" strokeDasharray="4 4" />
            <line x1="55%" y1="65%" x2="50%" y2="50%" stroke="#F59E51" strokeWidth="1.5" />
            <line x1="55%" y1="65%" x2="80%" y2="75%" stroke="#F59E51" strokeWidth="1.5" strokeDasharray="4 4" />
            <line x1="75%" y1="35%" x2="80%" y2="75%" stroke="#F59E51" strokeWidth="1.5" />
            
            {/* Surrounding campus borders */}
            <rect x="5%" y="5%" width="90%" height="90%" fill="none" stroke="rgba(245, 158, 81, 0.05)" strokeWidth="2" />
          </svg>

          {/* Render Vector Building Schematics on Map */}
          <div className="absolute inset-0 pointer-events-none">
            {/* Visual Block A Box */}
            <div className="absolute left-[18%] top-[30%] w-[24%] h-[55%] rounded border border-zinc-800/60 bg-[#121214]/15 flex items-start justify-start p-3 text-[10px] font-mono text-zinc-500 uppercase tracking-wider font-bold">
              Block A (Systems)
            </div>
            {/* Visual Block D Box */}
            <div className="absolute left-[40%] top-[10%] w-[22%] h-[25%] rounded border border-zinc-800/60 bg-[#121214]/15 flex items-start justify-end p-3 text-[10px] font-mono text-zinc-500 uppercase tracking-wider font-bold">
              Block D
            </div>
            {/* Visual Block B Box */}
            <div className="absolute left-[65%] top-[20%] w-[25%] h-[28%] rounded border border-zinc-800/60 bg-[#121214]/15 flex items-end justify-start p-3 text-[10px] font-mono text-zinc-500 uppercase tracking-wider font-bold">
              Block B
            </div>
            {/* Visual Block C/F Box */}
            <div className="absolute left-[45%] top-[60%] w-[45%] h-[32%] rounded border border-zinc-800/60 bg-[#121214]/15 flex items-end justify-end p-3 text-[10px] font-mono text-zinc-500 uppercase tracking-wider font-bold">
              Seminar Hall Grid & Esports
            </div>
          </div>

          {/* Map Node Pins */}
          {POI_LOCATIONS.map((poi) => {
            const isSelected = selectedPoi.id === poi.id;
            const isHovered = hoveredPoi?.id === poi.id;
            const hasActiveEvents = getEventsForPoi(poi.name).length > 0;

            return (
              <button
                key={poi.id}
                style={{ left: `${poi.coordinates.x}%`, top: `${poi.coordinates.y}%` }}
                onMouseEnter={() => setHoveredPoi(poi)}
                onMouseLeave={() => setHoveredPoi(null)}
                onClick={() => setSelectedPoi(poi)}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 group z-10 cursor-pointer"
                id={`map-node-${poi.id}`}
              >
                {/* Ping rings */}
                {hasActiveEvents && (
                  <span className={`absolute -inset-4 rounded opacity-65 ${
                    isSelected ? "bg-brand-500/20 animate-ping" : "group-hover:bg-brand-500/10 group-hover:animate-ping"
                  }`} />
                )}

                {/* Main Marker circle */}
                <div className={`h-10 w-10 rounded flex items-center justify-center transition-all duration-300 ${
                  isSelected 
                    ? "bg-brand-500 text-black scale-125 ring-4 ring-black shadow-[0_0_20px_rgba(0,255,102,0.6)] font-bold" 
                    : isHovered
                      ? "bg-brand-900/20 border-brand-500 text-brand-500 scale-110 border-2"
                      : "bg-[#121214] border-zinc-800 text-zinc-400 border"
                }`}>
                  <MapPin className={`h-5 w-5 ${isSelected ? "animate-bounce" : ""}`} />
                </div>

                {/* Floating tooltip preview on hover */}
                <AnimatePresence>
                  {isHovered && !isSelected && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: -45, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute bottom-full left-1/2 transform -translate-x-1/2 bg-[#121214] border border-zinc-700 text-white rounded px-3 py-1.5 text-xs whitespace-nowrap shadow-xl flex flex-col items-center pointer-events-none z-35"
                    >
                      <span className="font-bold font-mono text-zinc-100">{poi.name}</span>
                      <span className="text-[10px] text-brand-500 font-mono font-semibold">{poi.block} · {poi.level}</span>
                      <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-x-4 border-x-transparent border-t-4 border-t-zinc-700" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            );
          })}

          {/* Visual Legend overlays */}
          <div className="absolute bottom-4 left-4 bg-[#0A0A0B]/90 border border-zinc-800 rounded px-3 py-2 text-[10px] font-mono text-zinc-500 flex flex-col gap-1 backdrop-blur-sm shadow-lg pointer-events-none">
            <span className="text-zinc-300 font-bold uppercase tracking-wide">Campus Compass</span>
            <span>▲ NORTH</span>
            <span>▼ SOUTH (Main Entry Gate)</span>
          </div>
        </div>
      </div>

      {/* POI details pane (Right 5 Columns) */}
      <div className="lg:col-span-5 flex flex-col space-y-6" id="map-sidebar-pane">
        {/* POI Selector Buttons (Accordion style quick links) */}
        <div className="bg-[#121214] border border-zinc-800 rounded p-4 space-y-2" id="poi-quick-selector">
          <h4 className="text-xs font-mono text-zinc-400 uppercase tracking-wider font-semibold mb-3">Venue Quick Selector</h4>
          <div className="grid grid-cols-2 gap-2">
            {POI_LOCATIONS.map((poi) => {
              const isSelected = selectedPoi.id === poi.id;
              return (
                <button
                  key={poi.id}
                  onClick={() => setSelectedPoi(poi)}
                  className={`text-xs px-3 py-2.5 rounded border text-left font-mono font-bold tracking-tight transition-all duration-150 cursor-pointer flex justify-between items-center ${
                    isSelected 
                      ? "bg-brand-500/10 border-brand-500 text-brand-500 shadow-[0_0_10px_rgba(0,255,102,0.1)]" 
                      : "bg-[#0A0A0B]/40 border-zinc-850 text-zinc-400 hover:border-zinc-700 hover:text-zinc-300"
                  }`}
                  id={`select-btn-${poi.id}`}
                >
                  <span className="truncate">{poi.name}</span>
                  {isSelected && <ArrowUpRight className="h-3 w-3 shrink-0 text-brand-500 animate-pulse" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Building Details Information Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedPoi.id}
            initial={{ opacity: 0, x: 15 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -15 }}
            transition={{ duration: 0.2 }}
            className="bg-[#121214] border border-zinc-800 rounded p-6 space-y-5"
            id={`poi-detail-card-${selectedPoi.id}`}
          >
            {/* POI Header info */}
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-brand-500 font-bold tracking-wider uppercase bg-brand-900/10 px-2.5 py-1 rounded border border-brand-500/15">
                {selectedPoi.block} · {selectedPoi.level}
              </span>
              <h3 className="font-display font-bold text-2xl text-white pt-2">{selectedPoi.name}</h3>
            </div>

            <p className="text-sm text-zinc-300 leading-relaxed font-sans">{selectedPoi.description}</p>

            {/* Event list scheduled at this facility */}
            <div className="space-y-3 pt-3 border-t border-zinc-800">
              <h4 className="text-xs font-mono text-zinc-400 uppercase tracking-wider flex items-center gap-1.5 font-semibold">
                <Calendar className="h-3.5 w-3.5 text-brand-500" />
                Scheduled Events ({selectedPoiEvents.length})
              </h4>

              {selectedPoiEvents.length > 0 ? (
                <div className="space-y-3.5" id="poi-events-list">
                  {selectedPoiEvents.map((evt) => (
                    <div 
                      key={evt.id} 
                      className="group bg-[#0A0A0B]/80 border border-zinc-850 hover:border-zinc-700 p-3.5 rounded transition-all duration-150 flex flex-col space-y-2"
                    >
                      <div className="flex justify-between items-start gap-2">
                        <h5 className="text-xs font-bold text-zinc-200 group-hover:text-brand-500 transition-colors">
                          {evt.title}
                        </h5>
                        <span className={`text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded ${
                          evt.category === "keynote" ? "bg-purple-950 text-purple-400 border border-purple-900/30" :
                          evt.category === "hackathon" ? "bg-pink-950 text-pink-400 border border-pink-900/30" :
                          evt.category === "coding" ? "bg-amber-950 text-amber-400 border border-amber-900/30" :
                          evt.category === "robotics" ? "bg-[#3A0353]/30 text-[#F8D299] border border-[#804A8A]/20" :
                          evt.category === "gaming" ? "bg-indigo-950 text-indigo-400 border border-indigo-900/30" :
                          "bg-brand-900/10 text-brand-500 border border-brand-500/15"
                        }`}>
                          {evt.category}
                        </span>
                      </div>
                      
                      {/* Event sub-details */}
                      <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-[10px] text-zinc-400 font-mono pt-1">
                        <span className="flex items-center gap-1">
                          <span className="w-1 h-1 rounded-full bg-zinc-500" />
                          {evt.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <span className="w-1 h-1 rounded-full bg-zinc-500" />
                          {evt.time}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-[#0A0A0B]/45 border border-dashed border-zinc-800 rounded p-6 text-center text-xs text-zinc-500 flex flex-col items-center justify-center space-y-2 font-mono">
                  <Info className="h-5 w-5 text-zinc-600" />
                  <p>No major competitions scheduled in this area. Perfect for project walkthroughs, rest, or casual chat.</p>
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
