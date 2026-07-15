import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, User, Mail, Phone, School, Users, CheckCircle, Plus, Trash2 } from "lucide-react";
import { TechEvent, EventMember, EventRegistrationDetails } from "../types";

interface EventRegisterFormProps {
  event: TechEvent | null;
  isOpen: boolean;
  onClose: () => void;
  onRegisterComplete: (details: EventRegistrationDetails) => void;
}

export default function EventRegisterForm({
  event,
  isOpen,
  onClose,
  onRegisterComplete
}: EventRegisterFormProps) {
  if (!isOpen || !event) return null;

  const [name, setName] = useState("");
  const [year, setYear] = useState("1st Year");
  const [university, setUniversity] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  
  // Team properties
  const [teamName, setTeamName] = useState("");
  const [teamMembers, setTeamMembers] = useState<EventMember[]>([]);

  const handleAddMember = () => {
    if (teamMembers.length + 1 >= event.maxTeamSize) return;
    setTeamMembers([...teamMembers, { name: "", email: "" }]);
  };

  const handleRemoveMember = (index: number) => {
    setTeamMembers(teamMembers.filter((_, i) => i !== index));
  };

  const handleMemberChange = (index: number, field: keyof EventMember, value: string) => {
    const updated = [...teamMembers];
    updated[index] = { ...updated[index], [field]: value };
    setTeamMembers(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !university || !email || !phone) {
      alert("Please fill out all primary registrant fields.");
      return;
    }

    if (event.maxTeamSize > 1 && teamMembers.length === 0) {
      const confirmSingle = window.confirm(
        `This is a team event (max size: ${event.maxTeamSize}). Are you sure you want to register as an individual / single participant?`
      );
      if (!confirmSingle) return;
    }

    // Validate that all added team members have name and email
    for (let i = 0; i < teamMembers.length; i++) {
      if (!teamMembers[i].name || !teamMembers[i].email) {
        alert(`Please complete the details for Team Member ${i + 2}.`);
        return;
      }
    }

    const details: EventRegistrationDetails = {
      eventId: event.id,
      eventName: event.title,
      registrantName: name,
      registrantEmail: email,
      registrantPhone: phone,
      registrantCollege: university,
      registrantYear: year,
      teamName: event.maxTeamSize > 1 ? teamName || `${name}'s Team` : undefined,
      teamMembers: event.maxTeamSize > 1 ? teamMembers : undefined,
      registrationDate: new Date().toISOString()
    };

    onRegisterComplete(details);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto" id="event-reg-modal-wrapper">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/95 backdrop-blur-md"
          id="event-reg-modal-backdrop"
        />

        {/* Modal container */}
        <div className="flex min-h-screen items-center justify-center p-4 sm:p-6 lg:p-8 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.4 }}
            className="w-full max-w-2xl rounded border border-zinc-800 bg-[#121214] text-left overflow-hidden shadow-2xl relative flex flex-col max-h-[90vh]"
            id={`event-reg-form-${event.id}`}
          >
            {/* Modal Header */}
            <div className="p-5 sm:p-6 border-b border-zinc-900 bg-[#0A0A0B]/40 relative flex-shrink-0">
              <button
                onClick={onClose}
                className="absolute top-5 right-5 h-8 w-8 rounded bg-[#0A0A0B] border border-zinc-800 text-zinc-400 hover:text-white flex items-center justify-center hover:border-zinc-700 transition-all cursor-pointer"
                id="close-reg-form-btn"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="space-y-1 pr-8">
                <span className="text-[10px] font-mono uppercase font-bold tracking-wider px-2.5 py-0.5 rounded border border-brand-500/30 bg-brand-500/5 text-brand-500 inline-block mb-1.5">
                  EVENT ENROLLMENT • {event.type}
                </span>
                <h3 className="font-logo font-black text-xl text-white uppercase tracking-tight leading-none">
                  Register for {event.title}
                </h3>
                <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest pt-1">
                  Complete your workstation credentials below.
                </p>
              </div>
            </div>

            {/* Scrollable Form Body */}
            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6" id="event-reg-scroll-body">
              
              {/* Event Quick Info Card */}
              <div className="bg-[#0A0A0B] border border-zinc-850 rounded p-4 flex gap-4 items-center">
                <div className="h-14 w-20 rounded overflow-hidden border border-zinc-800 flex-shrink-0 bg-zinc-900">
                  <img src={event.bannerUrl} alt="" className="h-full w-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="font-mono text-[11px] text-zinc-400 space-y-0.5">
                  <p className="text-white font-bold uppercase">{event.title}</p>
                  <p><span className="text-zinc-600">VENUE:</span> {event.venue}</p>
                  <p><span className="text-zinc-600">SCHEDULE:</span> {event.date} · {event.time}</p>
                </div>
              </div>

              {/* Primary Registrant Information */}
              <div className="space-y-4">
                <div className="border-b border-zinc-850 pb-2 flex justify-between items-center">
                  <h4 className="text-xs font-mono text-brand-500 uppercase tracking-wider font-bold flex items-center gap-2">
                    <User className="h-3.5 w-3.5" />
                    Registrant Credentials
                  </h4>
                  <span className="text-[10px] text-zinc-500 font-mono font-bold">PRIMARY MEMBER</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 font-bold">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-500" />
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-[#0A0A0B] border border-zinc-850 rounded py-2 pl-9 pr-3 text-xs text-white placeholder-zinc-700 focus:outline-none focus:border-brand-500/40 font-mono"
                      />
                    </div>
                  </div>

                  {/* Year of Study */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 font-bold">Year of Study</label>
                    <select
                      value={year}
                      onChange={(e) => setYear(e.target.value)}
                      className="w-full bg-[#0A0A0B] border border-zinc-850 rounded py-2 px-3 text-xs text-white focus:outline-none focus:border-brand-500/40 font-mono cursor-pointer"
                    >
                      <option value="1st Year">1st Year (Freshman)</option>
                      <option value="2nd Year">2nd Year (Sophomore)</option>
                      <option value="3rd Year">3rd Year (Junior)</option>
                      <option value="4th Year">4th Year (Senior)</option>
                      <option value="Postgraduate">Postgraduate</option>
                    </select>
                  </div>

                  {/* University / College */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 font-bold">University / College</label>
                    <div className="relative">
                      <School className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-500" />
                      <input
                        type="text"
                        required
                        placeholder="MIT, Stanford, etc."
                        value={university}
                        onChange={(e) => setUniversity(e.target.value)}
                        className="w-full bg-[#0A0A0B] border border-zinc-850 rounded py-2 pl-9 pr-3 text-xs text-white placeholder-zinc-700 focus:outline-none focus:border-brand-500/40 font-mono"
                      />
                    </div>
                  </div>

                  {/* Phone Number */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 font-bold">Phone Number</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-500" />
                      <input
                        type="tel"
                        required
                        placeholder="+1 (555) 019-2834"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-[#0A0A0B] border border-zinc-850 rounded py-2 pl-9 pr-3 text-xs text-white placeholder-zinc-700 focus:outline-none focus:border-brand-500/40 font-mono"
                      />
                    </div>
                  </div>

                  {/* Email Address */}
                  <div className="space-y-1.5 sm:col-span-2">
                    <label className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 font-bold">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-500" />
                      <input
                        type="email"
                        required
                        placeholder="john.doe@university.edu"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-[#0A0A0B] border border-zinc-850 rounded py-2 pl-9 pr-3 text-xs text-white placeholder-zinc-700 focus:outline-none focus:border-brand-500/40 font-mono"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Team Information (conditional on event.maxTeamSize > 1) */}
              {event.maxTeamSize > 1 && (
                <div className="space-y-4 pt-2 border-t border-zinc-850/60">
                  <div className="border-b border-zinc-850 pb-2 flex flex-col sm:flex-row justify-between sm:items-center gap-2">
                    <div className="space-y-0.5">
                      <h4 className="text-xs font-mono text-amber-500 uppercase tracking-wider font-bold flex items-center gap-2">
                        <Users className="h-3.5 w-3.5" />
                        Team Workstation Settings
                      </h4>
                      <p className="text-[9px] text-zinc-500 font-mono uppercase">
                        This is a team event. You can add up to {event.maxTeamSize - 1} additional members.
                      </p>
                    </div>

                    <button
                      type="button"
                      disabled={teamMembers.length + 1 >= event.maxTeamSize}
                      onClick={handleAddMember}
                      className="inline-flex items-center gap-1.5 text-[9px] font-mono font-bold uppercase border border-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white bg-[#0A0A0B] py-1.5 px-2.5 rounded cursor-pointer transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <Plus className="h-3 w-3" />
                      {teamMembers.length + 1 >= event.maxTeamSize 
                        ? `Team Full (${teamMembers.length + 1}/${event.maxTeamSize})` 
                        : `Add Member (${teamMembers.length + 1}/${event.maxTeamSize})`}
                    </button>
                  </div>

                  {/* Team Name */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 font-bold">Team / Workstation Name</label>
                    <input
                      type="text"
                      placeholder="e.g., CyberKnights, RoboSlayers v2"
                      value={teamName}
                      onChange={(e) => setTeamName(e.target.value)}
                      className="w-full bg-[#0A0A0B] border border-zinc-850 rounded py-2 px-3 text-xs text-white placeholder-zinc-700 focus:outline-none focus:border-brand-500/40 font-mono"
                    />
                  </div>

                  {/* Dynamic Team Members Fields */}
                  {teamMembers.length > 0 ? (
                    <div className="space-y-4 pt-1" id="team-members-list">
                      {teamMembers.map((member, idx) => (
                        <div key={idx} className="bg-[#0D0D0F] border border-zinc-850 p-4 rounded space-y-3 relative">
                          <button
                            type="button"
                            onClick={() => handleRemoveMember(idx)}
                            className="absolute top-4 right-4 text-zinc-500 hover:text-red-400 p-1 rounded hover:bg-black/40 transition-colors cursor-pointer"
                            title="Remove Member"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>

                          <h5 className="text-[10px] font-mono text-zinc-400 font-bold uppercase flex items-center gap-1.5">
                            <span className="w-4 h-4 rounded-full bg-zinc-900 border border-zinc-800 text-[9px] text-zinc-500 flex items-center justify-center font-bold">
                              {idx + 2}
                            </span>
                            Team Member #{idx + 2}
                          </h5>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                            <div className="space-y-1">
                              <label className="text-[9px] font-mono uppercase tracking-wider text-zinc-500 font-bold">Full Name</label>
                              <input
                                type="text"
                                required
                                placeholder={`Member ${idx + 2} Name`}
                                value={member.name}
                                onChange={(e) => handleMemberChange(idx, "name", e.target.value)}
                                className="w-full bg-[#0A0A0B] border border-zinc-850 rounded py-1.5 px-3 text-xs text-white placeholder-zinc-700 focus:outline-none focus:border-brand-500/40 font-mono"
                              />
                            </div>
                            <div className="space-y-1">
                              <label className="text-[9px] font-mono uppercase tracking-wider text-zinc-500 font-bold">Email Address</label>
                              <input
                                type="email"
                                required
                                placeholder={`member${idx + 2}@university.edu`}
                                value={member.email}
                                onChange={(e) => handleMemberChange(idx, "email", e.target.value)}
                                className="w-full bg-[#0A0A0B] border border-zinc-850 rounded py-1.5 px-3 text-xs text-white placeholder-zinc-700 focus:outline-none focus:border-brand-500/40 font-mono"
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="border border-dashed border-zinc-850 rounded p-6 text-center text-zinc-500 font-mono text-[11px] space-y-1">
                      <p className="uppercase font-bold text-zinc-400">No team members added yet</p>
                      <p>Currently registering as an individual. Click "Add Member" to register as a group.</p>
                    </div>
                  )}
                </div>
              )}

              {/* Action Buttons inside form scroll */}
              <div className="pt-4 border-t border-zinc-900 flex justify-end gap-3.5">
                <button
                  type="button"
                  onClick={onClose}
                  className="text-xs font-mono font-bold text-zinc-400 hover:text-white px-4 py-2 border border-zinc-800 rounded hover:bg-zinc-850 transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-brand-500 hover:bg-brand-600 text-black font-mono font-bold text-xs px-5 py-2.5 rounded cursor-pointer shadow-[0_0_12px_rgba(0,255,102,0.25)] transition-all flex items-center gap-2 uppercase"
                >
                  <CheckCircle className="h-4 w-4" />
                  Confirm My Registry
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}
