import React from "react";
import { motion } from "motion/react";
import { QrCode, MapPin, Calendar, Clock, Sparkles, User, School, ShieldAlert, Trash2, Printer, AlertCircle } from "lucide-react";
import { Registration, TechEvent } from "../types";
import { EVENTS } from "../data";

interface TicketPassProps {
  registration: Registration;
  onReset: () => void;
  onOpenEventModal: (event: TechEvent) => void;
}

export default function TicketPass({ registration, onReset, onOpenEventModal }: TicketPassProps) {
  // Find full event details for each registered event ID
  const registeredEventsList = EVENTS.filter((evt) =>
    registration.registeredEvents.includes(evt.id)
  );

  // Generate mock barcode bars
  const barcodeBars = Array.from({ length: 48 }, () => {
    const width = Math.random() > 0.4 ? "w-[1px]" : Math.random() > 0.5 ? "w-[2px]" : "w-[3.5px]";
    const gap = Math.random() > 0.3 ? "mr-[1px]" : "mr-[2px]";
    const color = Math.random() > 0.15 ? "bg-slate-300" : "bg-cyan-400";
    return { width, gap, color };
  });

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6" id="ticket-pass-wrapper">
      {/* Dynamic welcome panel */}
      <div className="bg-brand-500/5 border border-brand-500/20 p-4 rounded flex items-center justify-between text-xs font-mono text-brand-500 font-bold">
        <span className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 animate-pulse" />
          General admission cleared. Present the QR/Barcode at checkpoint gates.
        </span>
        <button
          onClick={handlePrint}
          className="bg-zinc-800 border border-zinc-700 text-zinc-300 hover:text-brand-500 hover:border-brand-500/30 hover:bg-zinc-900/40 px-3 py-1.5 rounded cursor-pointer transition-all flex items-center gap-1.5 shrink-0 font-mono font-bold"
        >
          <Printer className="h-3.5 w-3.5" />
          Print Pass
        </button>
      </div>

      {/* Main Stylized Cyber Ticket Pass */}
      <div 
        className="relative bg-[#121214] border border-zinc-800 rounded overflow-hidden grid grid-cols-1 md:grid-cols-12 shadow-[0_15px_50px_rgba(0,0,0,0.8)] print:border-zinc-300 print:text-black print:bg-white print:shadow-none"
        id="physical-ticket-card"
      >
        {/* Decorative corner glows (cyber aesthetic) */}
        <div className="absolute top-0 left-0 w-36 h-36 bg-brand-500/5 rounded blur-3xl pointer-events-none print:hidden" />
        <div className="absolute bottom-0 right-0 w-48 h-48 bg-brand-500/3 rounded blur-3xl pointer-events-none print:hidden" />

        {/* LEFT COLUMN: User Credentials & Barcodes (7 Columns) */}
        <div className="md:col-span-8 p-6 sm:p-8 space-y-6 flex flex-col justify-between relative border-b md:border-b-0 md:border-r border-zinc-800 border-dashed" id="ticket-info-pane">
          
          {/* Logo / Brand block */}
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <h2 className="font-display font-extrabold text-2xl text-white tracking-wider flex items-center gap-2">
                APEX TECH FEST
                <span className="text-[10px] font-mono text-brand-500 border border-brand-500/20 px-2 py-0.5 rounded bg-brand-500/10 font-bold">2026</span>
              </h2>
              <p className="text-[9px] font-mono text-zinc-500 tracking-widest uppercase font-bold">Apex Technology & Innovation Council</p>
            </div>
            
            <div className="text-right font-mono">
              <span className="text-[10px] text-zinc-500 block uppercase font-bold">Pass Category</span>
              <span className="text-xs font-bold text-brand-500 tracking-wide uppercase">All-Access General Pass</span>
            </div>
          </div>

          {/* Attendee Details Grid */}
          <div className="grid grid-cols-2 gap-y-5 gap-x-4 pt-4 border-t border-zinc-850">
            {/* Name */}
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block font-bold">Authorized Attendee</span>
              <div className="flex items-center gap-2 text-sm font-bold text-white font-mono">
                <User className="h-4 w-4 text-brand-500 shrink-0" />
                <span className="truncate">{registration.attendeeName}</span>
              </div>
            </div>

            {/* Ticket ID Code */}
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block font-bold">Registry Code</span>
              <div className="text-sm font-bold text-brand-500 font-mono tracking-wide">
                {registration.ticketCode}
              </div>
            </div>

            {/* College */}
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block font-bold">Educational Institution</span>
              <div className="flex items-center gap-2 text-xs font-semibold text-zinc-300 font-mono">
                <School className="h-4 w-4 text-zinc-500 shrink-0" />
                <span className="truncate">{registration.attendeeCollege}</span>
              </div>
            </div>

            {/* Seat Allocation */}
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block font-bold">Assigned Auditorium Seat</span>
              <div className="text-xs font-bold text-zinc-300 font-mono">
                {registration.seatAssignment}
              </div>
            </div>
          </div>

          {/* Barcode and Scan Code Section */}
          <div className="pt-6 border-t border-zinc-850 flex flex-col sm:flex-row justify-between items-center gap-4" id="ticket-barcodes">
            {/* Visual Barcode bars */}
            <div className="flex flex-col items-start gap-1">
              <div className="flex items-end h-10 select-none bg-[#0A0A0B] px-3 py-1.5 rounded border border-zinc-850">
                {barcodeBars.map((bar, idx) => (
                  <div
                    key={idx}
                    className={`h-full ${bar.width} ${bar.gap} ${bar.color === "bg-cyan-400" ? "bg-brand-500" : "bg-zinc-600"}`}
                  />
                ))}
              </div>
              <span className="text-[9px] font-mono text-zinc-500 tracking-[0.25em] pl-3 font-bold">
                *REG-{registration.id.split("-")[1].substring(0, 6)}*
              </span>
            </div>

            {/* Small info */}
            <div className="text-right text-[10px] font-mono text-zinc-500 leading-normal max-w-xs">
              <p>Pass issued on: {registration.registrationDate}</p>
              <p className="text-brand-500 font-bold">Secure SHA-256 Gate Signature verified</p>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Interactive Ticket Schedule Overview (4 Columns) */}
        <div className="md:col-span-4 bg-[#0A0A0B] p-6 sm:p-8 flex flex-col justify-between relative" id="ticket-schedule-pane">
          
          {/* Dash Separator circle cutouts (Ticket effect) */}
          <div className="hidden md:block absolute top-1/2 left-0 transform -translate-y-1/2 -translate-x-1/2 h-6 w-6 rounded bg-[#0A0A0B] border-r border-zinc-850 z-10 print:hidden" />
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-mono font-bold text-xs text-zinc-400 uppercase tracking-wider">Registered Enlistments</h3>
              <span className="h-5 px-2 bg-brand-500/10 border border-brand-500/20 rounded text-[10px] font-mono text-brand-500 flex items-center justify-center font-bold">
                {registeredEventsList.length}
              </span>
            </div>

            {/* List of enrolled competitions */}
            <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1" id="ticket-enrolled-events">
              {registeredEventsList.length > 0 ? (
                registeredEventsList.map((evt) => (
                  <div 
                    key={evt.id} 
                    onClick={() => onOpenEventModal(evt)}
                    className="group bg-[#121214] hover:bg-zinc-850 border border-zinc-850 hover:border-zinc-700 p-2.5 rounded transition-all cursor-pointer flex flex-col space-y-1 text-left font-mono"
                  >
                    <span className="text-[11px] font-bold text-zinc-200 group-hover:text-brand-500 transition-colors truncate">
                      {evt.title}
                    </span>
                    <div className="flex justify-between items-center text-[9px] text-zinc-500">
                      <span className="font-sans font-medium text-zinc-400">{evt.venue.split("(")[0].trim()}</span>
                      <span className="text-[8px] text-brand-500 font-bold uppercase">{evt.time.split("-")[0].trim()}</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="bg-[#121214]/50 border border-dashed border-zinc-850 rounded p-6 text-center text-xs text-zinc-500 flex flex-col items-center justify-center space-y-2 font-mono">
                  <AlertCircle className="h-4.5 w-4.5 text-zinc-600" />
                  <p className="leading-relaxed">No custom events booked yet! Browse the home grid and register for Hackathons or battles.</p>
                </div>
              )}
            </div>
          </div>

          {/* QR representation overlay */}
          <div className="pt-6 border-t border-zinc-850 mt-6 flex justify-between items-center gap-4">
            {/* Small text rules */}
            <div className="text-[9px] font-mono text-zinc-500 leading-normal text-left max-w-[130px] font-bold">
              <p>✓ Laptop Required</p>
              <p>✓ College ID Mandatory</p>
              <p>✓ High-Speed Wi-Fi Injected</p>
            </div>

            {/* Fake QR box */}
            <div className="h-14 w-14 bg-white rounded p-1 shrink-0 flex items-center justify-center border border-zinc-300">
              <QrCode className="h-12 w-12 text-slate-950" />
            </div>
          </div>
        </div>
      </div>

      {/* Dangerous/Cancel Options panel */}
      <div className="bg-[#121214] border border-zinc-850 rounded p-4 sm:p-5 flex flex-col sm:flex-row justify-between items-center gap-4" id="ticket-action-toolbar">
        <div className="flex gap-3 items-start text-left">
          <Trash2 className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
          <div>
            <h4 className="text-xs font-bold text-zinc-300 uppercase tracking-tight font-mono">Registry Deregistration Block</h4>
            <p className="text-[11px] text-zinc-500">Need to update your details or clear this computer's storage session? Use this to reset.</p>
          </div>
        </div>
        <button
          onClick={onReset}
          className="text-xs font-mono font-bold px-4 py-2 border border-zinc-800 hover:border-red-500/30 hover:bg-red-500/10 text-zinc-400 hover:text-red-400 rounded transition-all cursor-pointer whitespace-nowrap shrink-0"
        >
          Cancel Registration Pass
        </button>
      </div>
    </div>
  );
}
