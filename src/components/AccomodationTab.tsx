import React, { useState } from "react";
import { Bed, Check, Sparkles, MapPin, Calendar, ShieldCheck, Mail, Phone, BookOpen } from "lucide-react";
import { Registration } from "../types";

interface RoomOption {
  id: string;
  name: string;
  price: number;
  image: string;
  desc: string;
  amenities: string[];
}

const ROOM_OPTIONS: RoomOption[] = [
  {
    id: "room-twin",
    name: "Classic Twin Hostel Room (Sharing)",
    price: 299,
    image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=400&q=80", // neat hostel double room
    desc: "Cozy twin sharing student hostel room. Perfect for coding duos and small hackathon teams.",
    amenities: ["Hi-Speed Wi-Fi", "Fresh Linen & Bedding", "Hot Water Showers", "Mess Breakfast Included"]
  },
  {
    id: "room-single",
    name: "Premium Single AC Cabin",
    price: 599,
    image: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=400&q=80", // cozy single bedroom
    desc: "Private single room with fully integrated AC climate control, study desk, and en-suite facilities.",
    amenities: ["Premium Air-Conditioning", "Private Workspace Desk", "Gigabit LAN Cable", "All-Meals Mess Voucher"]
  }
];

export default function AccomodationTab({ registration, onRegisterPass }: { registration: Registration | null; onRegisterPass: () => void }) {
  const [selectedRoom, setSelectedRoom] = useState("room-twin");
  const [durationDays, setDurationDays] = useState(3);
  const [contactPhone, setContactPhone] = useState("");
  const [guestsCount, setGuestsCount] = useState(1);
  
  const [isBooking, setIsBooking] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState<{
    roomName: string;
    code: string;
    roomNo: string;
    duration: number;
    total: number;
  } | null>(null);

  const activeRoom = ROOM_OPTIONS.find(r => r.id === selectedRoom) || ROOM_OPTIONS[0];

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!registration) {
      onRegisterPass();
      return;
    }

    setIsBooking(true);
    setTimeout(() => {
      const roomNo = `Block-H-${Math.floor(100 + Math.random() * 300)}`;
      const bookingCode = `NU-HOSTEL-${Math.floor(1000 + Math.random() * 9000)}-${registration.ticketCode.split("-")[1] || "NU"}`;
      
      setIsBooking(false);
      setBookingSuccess({
        roomName: activeRoom.name,
        code: bookingCode,
        roomNo,
        duration: durationDays,
        total: activeRoom.price * durationDays * guestsCount
      });
      
      // Update registration record in local storage if present
      const savedReg = localStorage.getItem("apex_fest_registration");
      if (savedReg) {
        try {
          const parsed = JSON.parse(savedReg);
          parsed.accommodation = `${activeRoom.name.split(" ")[0]} Room ${roomNo}`;
          localStorage.setItem("apex_fest_registration", JSON.stringify(parsed));
        } catch (e) {
          console.error(e);
        }
      }
    }, 1200);
  };

  return (
    <div className="space-y-16 animate-fade-in text-left" id="accomodation-tab-container">
      {/* Header section */}
      <div className="space-y-2 text-left border-b border-zinc-850 pb-6">
        <h2 className="font-logo font-black text-2xl sm:text-4xl text-white uppercase tracking-widest">
          CAMPUS ACCOMODATION HUB
        </h2>
        <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest leading-relaxed">
          Affordable, premium student hostel beds inside NIIT University's eco-sustainable Neemrana campus.
        </p>
      </div>

      {bookingSuccess && (
        <div className="bg-[#080310] border-2 border-yellow-400 p-6 rounded-lg max-w-xl mx-auto space-y-4 shadow-[0_0_25px_rgba(250,204,21,0.25)]">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-yellow-400/10 border border-yellow-400/20 text-yellow-400 mb-2">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <h3 className="font-logo font-black text-lg text-white uppercase tracking-wider">
            ACCOMODATION BOOKED SUCCESSFULLY!
          </h3>
          <p className="text-xs text-zinc-400 leading-relaxed font-mono">
            Room allocated under attendee name <span className="text-white font-bold">{registration?.attendeeName}</span>. 
            We have synced your stay records with your Digital Ticket pass <span className="text-yellow-400 font-semibold">{registration?.ticketCode}</span>.
          </p>

          <div className="bg-zinc-950 p-4 rounded border border-zinc-800 font-mono space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-zinc-500">ALLOCATED ROOM:</span>
              <span className="text-zinc-200 font-bold uppercase">{bookingSuccess.roomName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-500">ROOM NUMBER & LOCATION:</span>
              <span className="text-yellow-400 font-black uppercase">{bookingSuccess.roomNo}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-500">DURATION OF STAY:</span>
              <span className="text-zinc-200 uppercase">{bookingSuccess.duration} Nights</span>
            </div>
            <div className="flex justify-between border-t border-zinc-900 pt-2">
              <span className="text-zinc-500">TOTAL DUE ON CHECK-IN:</span>
              <span className="text-yellow-400 font-black">₹{bookingSuccess.total}</span>
            </div>
            <div className="flex flex-col items-center justify-center bg-yellow-400/5 border border-dashed border-yellow-400/30 p-3 mt-4 rounded">
              <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-1">HOSTEL CHECK-IN PASS</span>
              <span className="text-base font-black text-yellow-400 tracking-wider">{bookingSuccess.code}</span>
            </div>
          </div>

          <button
            onClick={() => setBookingSuccess(null)}
            className="w-full py-2.5 bg-zinc-900 border border-zinc-800 hover:border-zinc-700 rounded text-xs font-mono font-bold text-zinc-300 hover:text-white transition-all cursor-pointer uppercase text-center"
          >
            Review Room Options
          </button>
        </div>
      )}

      {/* Grid of Options */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {ROOM_OPTIONS.map((room) => (
          <div 
            key={room.id}
            className={`bg-[#121214] border-2 rounded-lg overflow-hidden flex flex-col justify-between transition-all duration-300 ${
              selectedRoom === room.id 
                ? "border-yellow-400 shadow-[0_0_20px_rgba(250,204,21,0.1)]" 
                : "border-zinc-850 hover:border-zinc-700"
            }`}
          >
            <div>
              <div className="w-full h-48 relative overflow-hidden bg-zinc-950">
                <img 
                  src={room.image} 
                  alt={room.name} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute bottom-3 right-3 font-mono font-black text-yellow-400 text-sm bg-black/85 px-3 py-1 rounded border border-zinc-800 shadow">
                  ₹{room.price}/night
                </span>
              </div>

              <div className="p-6 space-y-4">
                <div className="space-y-1">
                  <h3 className="font-logo font-black text-lg text-white uppercase tracking-wider">{room.name}</h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">{room.desc}</p>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {room.amenities.map((am, i) => (
                    <div key={i} className="flex items-center gap-1.5 text-xs text-zinc-400">
                      <Check className="h-3.5 w-3.5 shrink-0 text-yellow-400" />
                      <span className="font-mono">{am}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6 pt-0">
              <button
                onClick={() => setSelectedRoom(room.id)}
                className={`w-full py-2.5 rounded text-xs font-mono font-bold uppercase transition-all cursor-pointer ${
                  selectedRoom === room.id
                    ? "bg-yellow-400 text-black font-extrabold"
                    : "bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white"
                }`}
              >
                {selectedRoom === room.id ? "Selected Room Class" : "Select Room Class"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Booking Form Card */}
      <div className="bg-[#0E0E10] border border-zinc-850 rounded-lg p-8 max-w-xl mx-auto space-y-6 shadow-xl relative">
        <div className="space-y-1.5 text-center max-w-sm mx-auto">
          <span className="text-[9px] font-mono font-bold tracking-widest text-yellow-400 bg-yellow-400/5 px-2.5 py-1 rounded border border-yellow-400/15 uppercase inline-block">
            CAMPUS ALLOCATION
          </span>
          <h3 className="font-logo font-black text-xl text-white uppercase tracking-wider">
            SUBMIT HOSTEL ROOM REQUEST
          </h3>
          <p className="text-zinc-500 font-mono text-[10px] uppercase leading-relaxed">
            Link hostel allocations with your general registration. No advance payment required.
          </p>
        </div>

        <form onSubmit={handleBookingSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5 text-left">
              <label className="text-[9px] font-mono text-zinc-500 font-bold uppercase tracking-widest">Stay Duration (Nights)</label>
              <select
                value={durationDays}
                onChange={(e) => setDurationDays(Number(e.target.value))}
                className="w-full bg-zinc-950 border border-zinc-850 rounded px-3 py-2.5 text-xs font-mono text-zinc-200 focus:outline-none focus:border-yellow-400/50"
              >
                <option value={1}>1 Night (Nov 19)</option>
                <option value={2}>2 Nights (Nov 19-20)</option>
                <option value={3}>3 Nights (Nov 19-21)</option>
                <option value={4}>4 Nights (Nov 18-21)</option>
              </select>
            </div>

            <div className="space-y-1.5 text-left">
              <label className="text-[9px] font-mono text-zinc-500 font-bold uppercase tracking-widest">Number of Occupants</label>
              <select
                value={guestsCount}
                onChange={(e) => setGuestsCount(Number(e.target.value))}
                className="w-full bg-zinc-950 border border-zinc-850 rounded px-3 py-2.5 text-xs font-mono text-zinc-200 focus:outline-none focus:border-yellow-400/50"
              >
                <option value={1}>1 Student</option>
                <option value={2}>2 Students</option>
                <option value={3}>3 Students</option>
                <option value={4}>4 Students</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5 text-left">
            <label className="text-[9px] font-mono text-zinc-500 font-bold uppercase tracking-widest">Contact Phone Number *</label>
            <input
              type="tel"
              required
              placeholder="e.g. +91 98765 43210"
              value={contactPhone}
              onChange={(e) => setContactPhone(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-850 rounded px-3.5 py-2.5 text-xs font-mono text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-yellow-400/50"
            />
          </div>

          <div className="bg-zinc-950 p-4 rounded border border-zinc-850 flex items-center justify-between text-xs font-mono">
            <span className="text-zinc-500">ESTIMATED STAY COST:</span>
            <span className="text-yellow-400 font-black text-sm">₹{activeRoom.price * durationDays * guestsCount}</span>
          </div>

          <button
            type="submit"
            disabled={isBooking}
            className="w-full py-3 bg-yellow-400 hover:bg-yellow-500 text-black text-xs font-mono font-black rounded uppercase tracking-widest transition-all cursor-pointer flex items-center justify-center gap-2 shadow-[0_4px_12px_rgba(250,204,21,0.15)]"
          >
            {isBooking ? (
              <span>SECURING ALLOCATION Bed...</span>
            ) : (
              <>
                <Bed className="h-3.5 w-3.5 shrink-0" />
                <span>{registration ? "Submit Booking stay" : "Register to Book Stay"}</span>
              </>
            )}
          </button>
        </form>
      </div>

      {/* Guidelines Accordion Info */}
      <div className="bg-[#121214]/50 border border-zinc-850 p-6 rounded-lg max-w-xl mx-auto space-y-4">
        <h4 className="font-logo font-black text-xs text-white uppercase tracking-widest flex items-center gap-2">
          <BookOpen className="h-3.5 w-3.5 text-yellow-400" />
          VISITOR GUIDELINES & ACCOMODATION CODES
        </h4>
        <ul className="text-[10px] text-zinc-500 font-mono space-y-2 uppercase tracking-wide leading-relaxed">
          <li>• Check-in starts November 19, 2026, at 9:00 AM.</li>
          <li>• Secure Wi-Fi credentials will be printed on your physical check-in pass.</li>
          <li>• Complimentary mess passes are provided for breakfast only. Lunch & Dinner can be availed via student mess vouchers or campus food stalls.</li>
          <li>• Strict code of conduct applies. Outstation students must possess valid college photo IDs.</li>
        </ul>
      </div>
    </div>
  );
}
