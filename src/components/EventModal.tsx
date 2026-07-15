import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Calendar, MapPin, Clock, Award, ShieldAlert, Cpu, CheckCircle, Users, ArrowLeft } from "lucide-react";
import { TechEvent, Speaker, EventRegistrationDetails } from "../types";

interface EventModalProps {
  event: TechEvent | null;
  isOpen: boolean;
  onClose: () => void;
  isUserRegisteredForFest: boolean;
  isRegisteredForEvent: boolean;
  onToggleEventRegistration: (eventId: string) => void;
  onRequestOpenFestRegistration: () => void;
  eventRegistration: EventRegistrationDetails | null;
  onOpenRegisterForm: () => void;
  onCancelRegistration: (eventId: string) => void;
}

export default function EventModal({
  event,
  isOpen,
  onClose,
  isUserRegisteredForFest,
  isRegisteredForEvent,
  onToggleEventRegistration,
  onRequestOpenFestRegistration,
  eventRegistration,
  onOpenRegisterForm,
  onCancelRegistration
}: EventModalProps) {
  if (!isOpen || !event) return null;

  const difficultyColors = {
    beginner: "bg-brand-500/10 text-brand-500 border-brand-500/20",
    intermediate: "bg-[#121214] text-zinc-300 border-zinc-850",
    advanced: "bg-red-950/30 text-red-400 border-red-900/20"
  };

  const typeColors = {
    online: "bg-sky-950/40 text-sky-400 border-sky-900/30",
    offline: "bg-amber-950/40 text-amber-400 border-amber-900/30",
    hybrid: "bg-purple-950/40 text-purple-400 border-purple-900/30"
  };

  // Calculate percentage of seats taken
  const seatsTakenPercentage = Math.round((event.registeredCount / event.capacity) * 100);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto" id="event-modal-wrapper">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/95 backdrop-blur-md"
          id="event-modal-backdrop"
        />

        {/* Modal container */}
        <div className="flex min-h-screen items-center justify-center p-4 sm:p-6 lg:p-8 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.4 }}
            className="w-full max-w-3xl rounded border border-zinc-800 bg-[#121214] text-left overflow-hidden shadow-2xl relative flex flex-col max-h-[90vh]"
            id={`event-modal-${event.id}`}
          >
            {/* Modal Banner Top */}
            <div className="w-full h-48 sm:h-56 relative overflow-hidden bg-zinc-950 flex-shrink-0" id="event-modal-banner-container">
              <img
                src={event.bannerUrl}
                alt={event.title}
                className="w-full h-full object-cover opacity-80"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121214] via-[#121214]/40 to-transparent" />
              
              <button
                onClick={onClose}
                className="absolute top-4 right-4 h-8 w-8 rounded bg-[#0A0A0B]/80 backdrop-blur-sm border border-zinc-800 text-zinc-400 hover:text-white flex items-center justify-center hover:border-zinc-700 transition-all cursor-pointer z-10"
                id="close-modal-btn"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="absolute bottom-4 left-6 sm:left-8 right-6 sm:right-8 space-y-1.5">
                <div className="flex flex-wrap gap-2">
                  <span className={`text-[10px] font-mono uppercase font-bold tracking-wider px-2.5 py-0.5 rounded border ${
                    event.category === "keynote" ? "bg-purple-950 text-purple-400 border-purple-900/30" :
                    event.category === "hackathon" ? "bg-pink-950 text-pink-400 border-pink-900/30" :
                    event.category === "coding" ? "bg-amber-950 text-amber-400 border-amber-900/30" :
                    event.category === "robotics" ? "bg-[#3A0353]/40 text-[#F8D299] border-[#804A8A]/30" :
                    event.category === "gaming" ? "bg-indigo-950 text-indigo-400 border-indigo-900/30" :
                    "bg-zinc-900 text-zinc-400 border-zinc-800"
                  }`}>
                    {event.category}
                  </span>
                  <span className={`text-[10px] font-mono uppercase font-bold tracking-wider px-2.5 py-0.5 rounded border ${typeColors[event.type]}`}>
                    {event.type}
                  </span>
                  <span className={`text-[10px] font-mono uppercase font-bold tracking-wider px-2.5 py-0.5 rounded border ${difficultyColors[event.difficulty]}`}>
                    {event.difficulty}
                  </span>
                </div>

                <h2 className="font-logo font-black text-2xl sm:text-3xl text-white tracking-tight uppercase leading-tight drop-shadow-lg">
                  {event.title}
                </h2>
              </div>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6" id="modal-scrollable-body">
              
              {/* Event Registration Details Box if user is already registered for this event */}
              {eventRegistration && (
                <div className="bg-[#3A0353]/15 border border-[#804A8A]/25 rounded p-5 space-y-4 shadow-[0_0_20px_rgba(128,74,138,0.1)]">
                  <div className="flex items-center gap-2.5 text-[#F59E51]">
                    <CheckCircle className="h-5 w-5 shrink-0" />
                    <span className="font-mono text-xs font-bold uppercase tracking-widest">
                      Your Workstation Entry Approved • registered
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 font-mono text-[11px] text-zinc-300 border-t border-[#804A8A]/10 pt-4">
                    <div>
                      <span className="text-zinc-500 uppercase font-bold">Attendee:</span> {eventRegistration.registrantName} ({eventRegistration.registrantYear})
                    </div>
                    <div>
                      <span className="text-zinc-500 uppercase font-bold">College:</span> {eventRegistration.registrantCollege}
                    </div>
                    <div>
                      <span className="text-zinc-500 uppercase font-bold">Email:</span> {eventRegistration.registrantEmail}
                    </div>
                    <div>
                      <span className="text-zinc-500 uppercase font-bold">Phone:</span> {eventRegistration.registrantPhone}
                    </div>

                    {/* Team Details Summary if applicable */}
                    {event.maxTeamSize > 1 && eventRegistration.teamName && (
                      <div className="sm:col-span-2 border-t border-zinc-800/80 pt-3 mt-1 space-y-2">
                        <span className="text-brand-500 font-bold uppercase text-[11px] block">
                          WORKSTATION / TEAM: {eventRegistration.teamName}
                        </span>
                        {eventRegistration.teamMembers && eventRegistration.teamMembers.length > 0 ? (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {eventRegistration.teamMembers.map((member, idx) => (
                              <div key={idx} className="bg-[#0A0A0B]/60 p-2.5 rounded border border-zinc-850">
                                <span className="text-zinc-300 block font-bold">Member #{idx + 2}: {member.name}</span>
                                <span className="text-zinc-500 text-[10px]">{member.email}</span>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className="text-zinc-500 italic text-[10px]">Registered as a single combatant.</p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Event Description */}
              <div className="space-y-2">
                <h4 className="text-xs font-mono text-zinc-500 uppercase tracking-wider font-bold">Overview</h4>
                <p className="text-zinc-300 text-sm leading-relaxed whitespace-pre-wrap font-sans">{event.description}</p>
              </div>

              {/* Logistics Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-zinc-900 py-4 font-mono text-xs text-zinc-400">
                <div className="space-y-1">
                  <span className="text-[10px] text-zinc-500 font-bold uppercase block">DATE</span>
                  <span className="flex items-center gap-2 text-zinc-200">
                    <Calendar className="h-4 w-4 text-brand-500 shrink-0" />
                    {event.date}
                  </span>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-zinc-500 font-bold uppercase block">TIME</span>
                  <span className="flex items-center gap-2 text-zinc-200">
                    <Clock className="h-4 w-4 text-brand-500 shrink-0" />
                    {event.time}
                  </span>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-zinc-500 font-bold uppercase block">VENUE</span>
                  <span className="flex items-center gap-2 text-zinc-200">
                    <MapPin className="h-4 w-4 text-brand-500 shrink-0" />
                    {event.venue}
                  </span>
                </div>
              </div>

              {/* Prize Pool Info */}
              {event.prizePool && (
                <div className="bg-brand-500/5 border border-brand-500/15 rounded p-4 flex gap-4 items-start">
                  <div className="h-10 w-10 rounded bg-[#0A0A0B] border border-brand-500/20 flex items-center justify-center text-brand-500 shrink-0 shadow-[0_0_15px_rgba(0,255,102,0.15)]">
                    <Award className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-mono text-brand-500 uppercase tracking-wider font-bold">Championship Purse & Perks</h4>
                    <p className="text-zinc-200 text-sm font-bold mt-1 font-mono">{event.prizePool}</p>
                  </div>
                </div>
              )}

              {/* Grid of Rules and Requirements */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                {/* Rules */}
                <div className="space-y-3">
                  <h4 className="text-xs font-mono text-zinc-400 uppercase tracking-wider font-bold flex items-center gap-2">
                    <ShieldAlert className="h-4 w-4 text-brand-500 shrink-0" />
                    Rulebook & Regulations
                  </h4>
                  <ul className="space-y-2 text-xs text-zinc-300 bg-[#0A0A0B]/30 border border-zinc-850 rounded p-4 font-mono">
                    {event.rules.map((rule, idx) => (
                      <li key={idx} className="flex gap-2.5 items-start">
                        <span className="text-brand-500 font-bold text-[10px] pt-0.5">{String(idx + 1).padStart(2, '0')}.</span>
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Requirements */}
                <div className="space-y-3">
                  <h4 className="text-xs font-mono text-zinc-400 uppercase tracking-wider font-bold flex items-center gap-2">
                    <Cpu className="h-4 w-4 text-brand-500 shrink-0" />
                    Prerequisites & Gear
                  </h4>
                  <ul className="space-y-2 text-xs text-zinc-300 bg-[#0A0A0B]/30 border border-zinc-850 rounded p-4 font-mono">
                    {event.requirements.map((req, idx) => (
                      <li key={idx} className="flex gap-2.5 items-start">
                        <CheckCircle className="h-3.5 w-3.5 text-brand-500 shrink-0 mt-0.5" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Speakers Section */}
              {event.speakers.length > 0 && (
                <div className="space-y-4 pt-2">
                  <h4 className="text-xs font-mono text-zinc-400 uppercase tracking-wider font-bold">Event Coordinators & Speakers</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {event.speakers.map((speaker) => (
                      <div key={speaker.id} className="flex gap-4 p-4 rounded border border-zinc-850 bg-[#0A0A0B]/20 items-start">
                        <img
                          src={speaker.avatarUrl}
                          alt={speaker.name}
                          className="h-12 w-12 rounded object-cover border border-zinc-800"
                          referrerPolicy="no-referrer"
                        />
                        <div className="space-y-1">
                          <h5 className="text-xs font-bold text-white font-mono">{speaker.name}</h5>
                          <p className="text-[10px] font-mono text-brand-500 font-semibold">{speaker.role} at {speaker.company}</p>
                          <p className="text-[11px] text-zinc-400 leading-normal line-clamp-3 pt-1 font-sans">{speaker.bio}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Seating Progress and Statistics */}
              <div className="bg-[#0A0A0B] border border-zinc-850 rounded p-5 space-y-3" id="modal-seating-box">
                <div className="flex justify-between items-center text-xs font-mono text-zinc-400">
                  <span className="flex items-center gap-1.5 font-bold">
                    <Users className="h-3.5 w-3.5 text-brand-500" />
                    Arena Seat Reservation Status
                  </span>
                  <span className="font-bold">{event.registeredCount} / {event.capacity} Slots Claimed ({seatsTakenPercentage}%)</span>
                </div>
                
                {/* Progress bar */}
                <div className="w-full h-2.5 bg-zinc-950 rounded overflow-hidden">
                  <div 
                    className="h-full bg-brand-500 rounded transition-all duration-500 shadow-[0_0_10px_rgba(0,255,102,0.4)]"
                    style={{ width: `${Math.min(seatsTakenPercentage, 100)}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Modal Footer Controls */}
            <div className="p-5 border-t border-zinc-900 bg-[#0A0A0B]/40 flex-shrink-0 flex items-center justify-between gap-4">
              <button
                onClick={onClose}
                className="text-xs font-mono font-bold text-zinc-400 hover:text-white px-4 py-2 border border-zinc-850 hover:bg-zinc-850 rounded transition-all cursor-pointer flex items-center gap-1.5 uppercase"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Go Back
              </button>

              {eventRegistration ? (
                <button
                  onClick={() => {
                    const confirmLeave = window.confirm(`Are you sure you want to cancel your seat registration for ${event.title}?`);
                    if (confirmLeave) {
                      onCancelRegistration(event.id);
                    }
                  }}
                  className="bg-red-950/80 hover:bg-red-950 border border-red-500/30 text-red-400 font-mono font-bold text-xs px-5 py-2.5 rounded cursor-pointer transition-all uppercase"
                >
                  Cancel Registration
                </button>
              ) : (
                <button
                  onClick={() => {
                    onOpenRegisterForm();
                  }}
                  className="bg-brand-500 hover:bg-brand-600 text-black font-mono font-bold text-xs px-5 py-2.5 rounded cursor-pointer shadow-[0_0_10px_rgba(0,255,102,0.25)] transition-all uppercase"
                >
                  Click Here To Register
                </button>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}

