import React, { useState, useMemo } from "react";
import { Search, Calendar, MapPin, Clock, ArrowRight, CheckCircle2, SlidersHorizontal, Eye } from "lucide-react";
import { TechEvent } from "../types";
import { EVENTS } from "../data";

interface ScheduleProps {
  onOpenEventModal: (event: TechEvent) => void;
  registeredEventIds: string[];
}

export default function Schedule({ onOpenEventModal, registeredEventIds }: ScheduleProps) {
  const [selectedDay, setSelectedDay] = useState<string>("All");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const days = ["All", "Day 1 (Oct 16)", "Day 2 (Oct 17)", "Day 3 (Oct 18)"];
  
  const categories = [
    { value: "All", label: "All Sectors" },
    { value: "keynote", label: "Keynotes" },
    { value: "hackathon", label: "Hackathons" },
    { value: "coding", label: "Coding & Cyber" },
    { value: "robotics", label: "Robotics" },
    { value: "gaming", label: "Gaming LAN" },
    { value: "workshop", label: "Workshops" }
  ];

  // Filter events based on selections
  const filteredEvents = useMemo(() => {
    return EVENTS.filter((evt) => {
      const matchDay = selectedDay === "All" || evt.date === selectedDay;
      const matchCategory = selectedCategory === "All" || evt.category === selectedCategory;
      const matchSearch = 
        evt.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        evt.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        evt.speakers.some(spk => spk.name.toLowerCase().includes(searchQuery.toLowerCase())) ||
        evt.venue.toLowerCase().includes(searchQuery.toLowerCase());

      return matchDay && matchCategory && matchSearch;
    });
  }, [selectedDay, selectedCategory, searchQuery]);

  return (
    <div className="space-y-6" id="schedule-dashboard-wrapper">
      {/* Search and Filters bar */}
      <div className="bg-[#121214] border border-zinc-800 rounded p-5 space-y-4 shadow-[0_4px_30px_rgba(0,0,0,0.4)] backdrop-blur-md" id="search-filter-controls">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search box */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-zinc-500 h-4.5 w-4.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by event title, host, category, or venue..."
              className="w-full bg-[#0A0A0B] border border-zinc-800 rounded pl-11 pr-4 py-3 text-sm text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/20 font-sans"
            />
          </div>

          {/* Days buttons */}
          <div className="flex bg-[#0A0A0B] border border-zinc-800 rounded p-1 shrink-0 self-start">
            {days.map((day) => (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`text-xs font-mono font-bold px-4 py-2 rounded cursor-pointer transition-all ${
                  selectedDay === day
                    ? "bg-brand-500 text-black shadow-[0_2px_8px_rgba(0,255,102,0.3)]"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {day === "All" ? "All Days" : day.split(" ")[0] + " " + day.split(" ")[1]}
              </button>
            ))}
          </div>
        </div>

        {/* Sector Category Horizontal slider */}
        <div className="flex items-center gap-2 pt-1 border-t border-zinc-900 overflow-x-auto scrollbar-none" id="category-selector-rail">
          <SlidersHorizontal className="h-3.5 w-3.5 text-zinc-500 shrink-0 mr-1" />
          <div className="flex gap-1.5 py-1">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className={`text-xs px-3.5 py-1.5 rounded-full border cursor-pointer transition-all font-mono font-semibold whitespace-nowrap ${
                  selectedCategory === cat.value
                    ? "bg-brand-500/10 border-brand-500 text-brand-500"
                    : "bg-[#0A0A0B] border-zinc-850 text-zinc-400 hover:border-zinc-700 hover:text-zinc-300"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Events Count and Feedback */}
      <div className="flex justify-between items-center text-xs font-mono text-zinc-400 px-1">
        <span>Showing {filteredEvents.length} major tech event{filteredEvents.length !== 1 ? 's' : ''}</span>
        {searchQuery && (
          <button
            onClick={() => { setSearchQuery(""); setSelectedDay("All"); setSelectedCategory("All"); }}
            className="text-brand-500 hover:underline cursor-pointer"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* Schedule Timeline List */}
      {filteredEvents.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="schedule-cards-grid">
          {filteredEvents.map((evt) => {
            const isRegistered = registeredEventIds.includes(evt.id);
            const isFull = evt.registeredCount >= evt.capacity;

            return (
              <div
                key={evt.id}
                className={`group relative bg-[#121214] border rounded p-6 transition-all duration-300 hover:translate-y-[-2px] flex flex-col justify-between ${
                  isRegistered 
                    ? "border-brand-500/40 bg-brand-500/5 shadow-[0_0_20px_rgba(0,255,102,0.03)]" 
                    : "border-zinc-800/80 hover:border-zinc-700/80"
                }`}
                id={`schedule-card-${evt.id}`}
              >
                {/* Event Top row */}
                <div>
                  <div className="flex justify-between items-start gap-4 mb-4">
                    <span className={`text-[9px] font-mono font-bold uppercase px-2.5 py-0.5 rounded border ${
                      evt.category === "keynote" ? "bg-purple-950/60 text-purple-400 border-purple-900/30" :
                      evt.category === "hackathon" ? "bg-pink-950/60 text-pink-400 border-pink-900/30" :
                      evt.category === "coding" ? "bg-amber-950/60 text-amber-400 border-amber-900/30" :
                      evt.category === "robotics" ? "bg-[#3A0353]/30 text-[#F8D299] border-[#804A8A]/20" :
                      evt.category === "gaming" ? "bg-indigo-950/60 text-indigo-400 border-indigo-900/30" :
                      "bg-brand-900/10 text-brand-500 border-brand-500/15"
                    }`}>
                      {evt.category}
                    </span>

                    {isRegistered ? (
                      <span className="flex items-center gap-1 text-[10px] text-brand-500 font-mono font-bold">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        REGISTERED
                      </span>
                    ) : isFull ? (
                      <span className="text-[10px] text-red-400 font-mono font-bold">
                        FULL
                      </span>
                    ) : (
                      <span className="text-[10px] text-zinc-500 font-mono font-semibold">
                        {evt.capacity - evt.registeredCount} seats left
                      </span>
                    )}
                  </div>

                  {/* Title and description */}
                  <h3 className="font-display font-bold text-lg sm:text-xl text-white group-hover:text-brand-500 transition-colors line-clamp-1 pb-2">
                    {evt.title}
                  </h3>
                  <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed mb-4">
                    {evt.description}
                  </p>
                </div>

                {/* Event details bottom bar */}
                <div className="space-y-4 pt-4 border-t border-zinc-900 mt-auto">
                  <div className="flex flex-col gap-2 text-[11px] text-zinc-400 font-mono">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-3.5 w-3.5 text-brand-500 shrink-0" />
                      <span>{evt.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-3.5 w-3.5 text-brand-500 shrink-0" />
                      <span>{evt.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 text-brand-500 shrink-0" />
                      <span className="truncate">{evt.venue}</span>
                    </div>
                  </div>

                  {/* Host avatars and action button */}
                  <div className="flex justify-between items-center pt-2">
                    {/* Speaker Avatar circles */}
                    <div className="flex -space-x-2 overflow-hidden">
                      {evt.speakers.map((spk) => (
                        <img
                          key={spk.id}
                          className="inline-block h-6.5 w-6.5 rounded-full ring-2 ring-[#0A0A0B] object-cover"
                          src={spk.avatarUrl}
                          alt={spk.name}
                          title={`${spk.name} (${spk.company})`}
                          referrerPolicy="no-referrer"
                        />
                      ))}
                      {evt.speakers.length === 0 && (
                        <div className="h-6.5 w-6.5 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-[8px] font-mono text-zinc-400">
                          CO
                        </div>
                      )}
                    </div>

                    {/* View Details action */}
                    <button
                      onClick={() => onOpenEventModal(evt)}
                      className="text-xs font-mono font-bold px-4 py-2.5 rounded border border-zinc-800 bg-[#0A0A0B] text-zinc-300 hover:text-brand-500 hover:border-brand-500/30 hover:bg-black/40 transition-all cursor-pointer flex items-center gap-1.5 group/btn"
                    >
                      <Eye className="h-3.5 w-3.5 text-zinc-400 group-hover/btn:text-brand-500 transition-colors" />
                      View Details
                      <ArrowRight className="h-3 w-3 text-zinc-500 group-hover/btn:text-brand-500 group-hover/btn:translate-x-0.5 transition-all" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-[#121214] border border-dashed border-zinc-800 rounded p-12 text-center text-zinc-400 max-w-md mx-auto space-y-4" id="no-events-view">
          <Calendar className="h-10 w-10 text-zinc-600 mx-auto" />
          <div className="space-y-1">
            <h4 className="font-display font-semibold text-white">No major event found</h4>
            <p className="text-xs text-zinc-500 leading-relaxed">
              We couldn't find any event matching your selected criteria. Try typing a different search query or resetting sector categories.
            </p>
          </div>
          <button
            onClick={() => { setSearchQuery(""); setSelectedDay("All"); setSelectedCategory("All"); }}
            className="text-xs text-brand-500 border border-zinc-800 hover:border-brand-500/30 px-4 py-2 rounded transition-all cursor-pointer inline-block font-mono bg-brand-900/10"
          >
            Clear All Filters
          </button>
        </div>
      )}
    </div>
  );
}
