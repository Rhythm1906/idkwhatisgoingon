import React, { useState } from "react";
import { motion } from "motion/react";
import { User, Mail, Phone, School, Ticket, Sparkles, Check, ChevronRight, AlertTriangle } from "lucide-react";
import { Registration } from "../types";

interface RegistrationFormProps {
  onComplete: (reg: Registration) => void;
}

export default function RegistrationForm({ onComplete }: RegistrationFormProps) {
  const [step, setStep] = useState<number>(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    college: "",
    hostelNeeded: false,
    diet: "regular",
    experience: "intermediate",
    agreed: false
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateStep1 = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Full Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email Address is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone Number is required";
    } else if (!/^\+?[0-9\s-]{8,15}$/.test(formData.phone)) {
      newErrors.phone = "Please enter a valid phone number";
    }
    if (!formData.college.trim()) newErrors.college = "College/Affiliation is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1) {
      if (validateStep1()) {
        setStep(2);
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.agreed) {
      setErrors({ ...errors, agreed: "You must accept the safety regulations and code of conduct" });
      return;
    }

    // Create a complete Registration object
    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let randomCode = "APEX-";
    for (let i = 0; i < 4; i++) {
      randomCode += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    randomCode += "-X" + Math.floor(Math.random() * 10);

    // Random row/seat allocation
    const rows = ["A", "B", "C", "D", "E", "F"];
    const randomRow = rows[Math.floor(Math.random() * rows.length)];
    const randomSeat = Math.floor(Math.random() * 30) + 1;

    const registration: Registration = {
      id: `reg-${Date.now()}`,
      attendeeName: formData.name,
      attendeeEmail: formData.email,
      attendeePhone: formData.phone,
      attendeeCollege: formData.college,
      registeredEvents: [], // Empty initially, users register on the cards
      ticketCode: randomCode,
      seatAssignment: `Row ${randomRow}, Seat ${randomSeat}`,
      registrationDate: new Date().toLocaleDateString()
    };

    onComplete(registration);
  };

  return (
    <div className="max-w-xl mx-auto bg-[#121214] border border-zinc-800 rounded overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.6)]" id="registration-wizard">
      {/* Wizard Header Status Bar */}
      <div className="bg-[#0A0A0B]/50 border-b border-zinc-900 px-6 py-5 flex items-center justify-between" id="wizard-header">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-brand-500">
            <Ticket className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-display font-bold text-white text-base">Onboarding Portal</h3>
            <p className="text-xs text-zinc-400 font-mono">Step {step} of 2 · {step === 1 ? "Credential verification" : "Customization details"}</p>
          </div>
        </div>
        
        {/* Step dots */}
        <div className="flex gap-1.5">
          <div className={`h-2 w-8 rounded transition-all duration-300 ${step >= 1 ? "bg-brand-500" : "bg-zinc-850"}`} />
          <div className={`h-2 w-8 rounded transition-all duration-300 ${step >= 2 ? "bg-brand-500" : "bg-zinc-850"}`} />
        </div>
      </div>

      {/* Main Wizard Form body */}
      <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6" id="wizard-form-body">
        {step === 1 ? (
          <div className="space-y-4" id="wizard-step-1">
            <div className="space-y-1">
              <h4 className="font-display font-semibold text-lg text-white">Attendee Credentials</h4>
              <p className="text-xs text-zinc-400">Please provide valid academic credentials for registration validation.</p>
            </div>

            {/* Name Input */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono text-zinc-400 uppercase tracking-wide">Full Name (Academic Name)</label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-zinc-500 h-4 w-4" />
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Alex Mercer"
                  className={`w-full bg-[#0A0A0B] border rounded pl-11 pr-4 py-3 text-sm text-zinc-200 placeholder-zinc-650 focus:outline-none focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/20 ${
                    errors.name ? "border-red-900/50 focus:border-red-500/40" : "border-zinc-800"
                  }`}
                />
              </div>
              {errors.name && <p className="text-[10px] text-red-400 font-mono">{errors.name}</p>}
            </div>

            {/* Email Input */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono text-zinc-400 uppercase tracking-wide">Primary Student Email</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-zinc-500 h-4 w-4" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="e.g. alex.mercer@university.edu"
                  className={`w-full bg-[#0A0A0B] border rounded pl-11 pr-4 py-3 text-sm text-zinc-200 placeholder-zinc-650 focus:outline-none focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/20 ${
                    errors.email ? "border-red-900/50 focus:border-red-500/40" : "border-zinc-800"
                  }`}
                />
              </div>
              {errors.email && <p className="text-[10px] text-red-400 font-mono">{errors.email}</p>}
            </div>

            {/* Phone Input */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono text-zinc-400 uppercase tracking-wide">Contact Cell Phone</label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-zinc-500 h-4 w-4" />
                <input
                  type="text"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="e.g. +1 (555) 019-2834"
                  className={`w-full bg-[#0A0A0B] border rounded pl-11 pr-4 py-3 text-sm text-zinc-200 placeholder-zinc-650 focus:outline-none focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/20 ${
                    errors.phone ? "border-red-900/50 focus:border-red-500/40" : "border-zinc-800"
                  }`}
                />
              </div>
              {errors.phone && <p className="text-[10px] text-red-400 font-mono">{errors.phone}</p>}
            </div>

            {/* College/Affiliation Input */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono text-zinc-400 uppercase tracking-wide">Academic Institution</label>
              <div className="relative">
                <School className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-zinc-500 h-4 w-4" />
                <input
                  type="text"
                  value={formData.college}
                  onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                  placeholder="e.g. Stanford University"
                  className={`w-full bg-[#0A0A0B] border rounded pl-11 pr-4 py-3 text-sm text-zinc-200 placeholder-zinc-650 focus:outline-none focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/20 ${
                    errors.college ? "border-red-900/50 focus:border-red-500/40" : "border-zinc-800"
                  }`}
                />
              </div>
              {errors.college && <p className="text-[10px] text-red-400 font-mono">{errors.college}</p>}
            </div>
          </div>
        ) : (
          <div className="space-y-5" id="wizard-step-2">
            <div className="space-y-1">
              <h4 className="font-display font-semibold text-lg text-white">Customization & Preferences</h4>
              <p className="text-xs text-zinc-400">Tailor your festival experience. This can be edited later.</p>
            </div>

            {/* Hostel accommodation toggle */}
            <div className="bg-[#0A0A0B]/30 border border-zinc-800 p-4 rounded flex items-start gap-3">
              <input
                type="checkbox"
                id="hostelNeeded"
                checked={formData.hostelNeeded}
                onChange={(e) => setFormData({ ...formData, hostelNeeded: e.target.checked })}
                className="mt-1 h-4 w-4 rounded border-zinc-800 text-brand-500 focus:ring-brand-500/20 bg-black accent-brand-500 cursor-pointer"
              />
              <div className="space-y-1 cursor-pointer select-none">
                <label htmlFor="hostelNeeded" className="text-xs font-bold text-zinc-200 cursor-pointer">
                  Request Outstation Hostel Accommodation (+$15/Day)
                </label>
                <p className="text-[11px] text-zinc-400 leading-normal">
                  Required if you reside outside the municipal zone. Hostel blocks include complimentary Wi-Fi, laundry facilities, and general bedding services.
                </p>
              </div>
            </div>

            {/* Diet Plan radio */}
            <div className="space-y-2">
              <label className="text-xs font-mono text-zinc-400 uppercase tracking-wide block">Dietary Selection (Complimentary Meals)</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { value: "regular", label: "Standard / Normal" },
                  { value: "vegetarian", label: "Vegetarian" },
                  { value: "vegan", label: "Strict Vegan" },
                  { value: "glutenfree", label: "Gluten Free" }
                ].map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setFormData({ ...formData, diet: item.value })}
                    className={`px-4 py-2.5 rounded border text-xs font-mono font-bold text-left transition-all duration-150 cursor-pointer flex items-center justify-between ${
                      formData.diet === item.value
                        ? "bg-brand-500/10 border-brand-500 text-brand-500"
                        : "bg-[#0A0A0B]/20 border-zinc-850 text-zinc-450 hover:border-zinc-700 hover:text-zinc-200"
                    }`}
                  >
                    {item.label}
                    {formData.diet === item.value && <Check className="h-3.5 w-3.5 text-brand-500 shrink-0" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Experience level selection */}
            <div className="space-y-2">
              <label className="text-xs font-mono text-zinc-400 uppercase tracking-wide block">Technical Experience Scale</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { value: "beginner", label: "Beginner", desc: "First tech fest" },
                  { value: "intermediate", label: "Intermediate", desc: "Know basic code" },
                  { value: "advanced", label: "Advanced", desc: "Deep hackathons" }
                ].map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setFormData({ ...formData, experience: item.value })}
                    className={`p-3 rounded border text-left transition-all duration-150 cursor-pointer flex flex-col space-y-1 ${
                      formData.experience === item.value
                        ? "bg-brand-500/10 border-brand-500 text-brand-500 font-mono font-bold"
                        : "bg-[#0A0A0B]/20 border-zinc-850 text-zinc-450 hover:border-zinc-700 hover:text-zinc-200"
                    }`}
                  >
                    <span className="text-xs font-bold font-mono">{item.label}</span>
                    <span className="text-[9px] text-zinc-500 font-mono">{item.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Agreement check */}
            <div className="space-y-2 pt-2 border-t border-zinc-900">
              <div className="flex items-start gap-2.5">
                <input
                  type="checkbox"
                  id="agreed"
                  checked={formData.agreed}
                  onChange={(e) => setFormData({ ...formData, agreed: e.target.checked })}
                  className="mt-1 h-4 w-4 rounded border-zinc-850 text-brand-500 focus:ring-brand-500/20 bg-[#0A0A0B] accent-brand-500 cursor-pointer"
                />
                <label htmlFor="agreed" className="text-xs text-zinc-400 leading-relaxed cursor-pointer select-none font-sans">
                  I certify that I will abide by the festival's official Code of Conduct, safety guidelines, and cyber security ethics regulations.
                </label>
              </div>
              {errors.agreed && (
                <div className="flex items-center gap-1.5 text-red-400 font-mono text-[10px] bg-red-950/20 p-2.5 rounded border border-red-900/30">
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                  {errors.agreed}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Wizard Footer Navigation Controls */}
        <div className="pt-4 border-t border-zinc-900/80 flex items-center justify-between" id="wizard-navigation-footer">
          {step === 2 && (
            <button
              type="button"
              onClick={() => setStep(1)}
              className="text-xs font-mono text-zinc-400 hover:text-white px-4 py-2 border border-zinc-800 rounded hover:bg-zinc-900 transition-all cursor-pointer"
            >
              Back to Credentials
            </button>
          )}

          <div className="ml-auto">
            {step === 1 ? (
              <button
                type="button"
                onClick={handleNext}
                className="bg-[#0A0A0B] hover:bg-zinc-800 border border-zinc-850 text-zinc-300 hover:text-white font-mono font-bold text-xs px-5 py-2.5 rounded cursor-pointer flex items-center gap-2"
                id="next-step-btn"
              >
                Configure Preferences
                <ChevronRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="submit"
                className="bg-brand-500 hover:bg-brand-600 text-black font-mono font-bold text-xs px-6 py-2.5 rounded cursor-pointer shadow-[0_0_12px_rgba(0,255,102,0.25)] transition-all flex items-center gap-2"
                id="generate-pass-btn"
              >
                <Sparkles className="h-4 w-4" />
                Complete Registration
              </button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}
