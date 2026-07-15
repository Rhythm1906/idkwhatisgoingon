import React, { useState, useEffect } from "react";
import { 
  Calendar, MapPin, Ticket, Sparkles, Trophy, Code2, Cpu, Clock, 
  ArrowUpRight, ShieldCheck, Info, Play, Instagram, Youtube, Linkedin, Phone, Mail,
  Search, Users, CheckCircle, Award, ShieldAlert, X, ChevronRight, AlertTriangle, Menu,
  User, School, Printer, Trash2
} from "lucide-react";
import { TechEvent, Registration, EventRegistrationDetails } from "./types";
import { EVENTS } from "./data";

// Import custom components
import EventModal from "./components/EventModal";
import RegistrationForm from "./components/RegistrationForm";
import TicketPass from "./components/TicketPass";
import InteractiveBlackhole from "./components/InteractiveBlackhole";
import EventRegisterForm from "./components/EventRegisterForm";
import Schedule from "./components/Schedule";
import MapGuide from "./components/MapGuide";

// Import new tab components
import AboutTab from "./components/AboutTab";
import MerchTab from "./components/MerchTab";
import SponsorTab from "./components/SponsorTab";
import AccomodationTab from "./components/AccomodationTab";

import { motion, AnimatePresence } from "motion/react";

const TARGET_DATE = new Date("2026-11-19T19:30:00").getTime();

// Helper components to support custom footer code
const Link = ({ children, href, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
  <a href={href} {...props}>{children}</a>
);

const Image = ({ src, alt, className, width, height, ...props }: React.ImgHTMLAttributes<HTMLImageElement>) => (
  <img src={src} alt={alt} className={className} width={width} height={height} {...props} />
);

// Font styling proxies to support Next.js font class names
const londrinaSolid = { className: "font-londrina-solid" };
const londrinaSketch = { className: "font-londrina-sketch" };

// Footer links and social data
const footerSocialLinks = [
  { label: "Instagram", href: "https://instagram.com/sinusoid.niit", icon: "instagram" },
  { label: "Discord", href: "https://discord.gg/sinusoid", icon: "discord" },
  { label: "LinkedIn", href: "https://linkedin.com", icon: "linkedin" },
  { label: "YouTube", href: "https://youtube.com", icon: "youtube" }
];

const footerQuickLinks = [
  { label: "Home", href: "#hero-banner", active: true },
  { label: "Events", href: "#content-section", active: true },
  { label: "Merch", href: "#", active: false },
  { label: "Sponsor", href: "#", active: false },
  { label: "Accomodation", href: "#", active: false }
];

const SocialLogo = ({ icon }: { icon: string }) => {
  switch (icon) {
    case "instagram":
      return <Instagram className="h-6 w-6" />;
    case "discord":
      return (
        <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" id="discord-icon-svg">
          <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.03c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.03A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.873-.894.077.077 0 0 1-.008-.128c.126-.093.252-.19.372-.287a.075.075 0 0 1 .077-.011c3.92 1.793 8.18 1.793 12.061 0a.073.073 0 0 1 .078.009c.12.099.246.195.373.289a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.156-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.156 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.156-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.156 2.418z" />
        </svg>
      );
    case "linkedin":
      return <Linkedin className="h-6 w-6" />;
    case "youtube":
      return <Youtube className="h-6 w-6" />;
    default:
      return null;
  }
};

export default function App() {
  const [registration, setRegistration] = useState<Registration | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<TechEvent | null>(null);
  const [isEventModalOpen, setIsEventModalOpen] = useState(false);
  const [isRegistrationModalOpen, setIsRegistrationModalOpen] = useState(false);
  const [isPassModalOpen, setIsPassModalOpen] = useState(false);
  
  // Specific Event registration states
  const [eventRegistrations, setEventRegistrations] = useState<Record<string, EventRegistrationDetails>>({});
  const [isEventRegFormOpen, setIsEventRegFormOpen] = useState(false);
  const [eventForRegistration, setEventForRegistration] = useState<TechEvent | null>(null);
  
  // Filtering & Search states
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("offline");
  const [activeTab, setActiveTab] = useState<"about" | "events" | "merch" | "sponsor" | "accomodation">("events");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Real-time Countdown State
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  // Load registration from localStorage on mount
  useEffect(() => {
    const savedReg = localStorage.getItem("apex_fest_registration");
    if (savedReg) {
      try {
        setRegistration(JSON.parse(savedReg));
      } catch (err) {
        console.error("Failed to parse saved registration", err);
      }
    }

    const savedEventRegs = localStorage.getItem("apex_event_registrations");
    if (savedEventRegs) {
      try {
        setEventRegistrations(JSON.parse(savedEventRegs));
      } catch (err) {
        console.error("Failed to parse saved event registrations", err);
      }
    }
  }, []);

  // Countdown timer logic
  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date().getTime();
      const distance = TARGET_DATE - now;

      if (distance < 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  // Handle successful pass generation
  const handleRegistrationComplete = (reg: Registration) => {
    setRegistration(reg);
    localStorage.setItem("apex_fest_registration", JSON.stringify(reg));
    setIsRegistrationModalOpen(false);
    setIsPassModalOpen(true);
  };

  // Reset registration (Cancel pass)
  const handleResetRegistration = () => {
    if (window.confirm("Are you sure you want to cancel your Tech Fest Registration Pass? This will release all booked event seats.")) {
      setRegistration(null);
      localStorage.removeItem("apex_fest_registration");
      setIsPassModalOpen(false);
    }
  };

  // Trigger opening of registration form for a specific event
  const handleOpenEventRegistrationForm = (event: TechEvent) => {
    setEventForRegistration(event);
    setIsEventRegFormOpen(true);
  };

  // Handle successful completion of a specific event registration
  const handleEventRegistrationComplete = (details: EventRegistrationDetails) => {
    const updatedRegs = {
      ...eventRegistrations,
      [details.eventId]: details
    };
    setEventRegistrations(updatedRegs);
    localStorage.setItem("apex_event_registrations", JSON.stringify(updatedRegs));

    // Proactively sync general registration as well
    let updatedRegistration = registration;
    if (!updatedRegistration) {
      // Create a master pass on the fly so the attendee has full ticketing
      const randomTicketCode = `APEX-${Math.floor(1000 + Math.random() * 9000)}-${String.fromCharCode(65 + Math.floor(Math.random() * 26))}${Math.floor(1 + Math.random() * 9)}`;
      const randomRow = String.fromCharCode(65 + Math.floor(Math.random() * 8));
      const randomSeat = Math.floor(1 + Math.random() * 40);

      updatedRegistration = {
        id: `reg-${Date.now()}`,
        attendeeName: details.registrantName,
        attendeeEmail: details.registrantEmail,
        attendeePhone: details.registrantPhone,
        attendeeCollege: details.registrantCollege,
        registeredEvents: [details.eventId],
        ticketCode: randomTicketCode,
        seatAssignment: `Row ${randomRow}, Seat ${randomSeat}`,
        registrationDate: details.registrationDate
      };
    } else {
      if (!updatedRegistration.registeredEvents.includes(details.eventId)) {
        updatedRegistration = {
          ...updatedRegistration,
          registeredEvents: [...updatedRegistration.registeredEvents, details.eventId]
        };
      }
    }

    setRegistration(updatedRegistration);
    localStorage.setItem("apex_fest_registration", JSON.stringify(updatedRegistration));

    const targetEvt = EVENTS.find((e) => e.id === details.eventId);
    if (targetEvt) {
      targetEvt.registeredCount += 1;
    }

    setIsEventRegFormOpen(false);
    setIsEventModalOpen(false);
    setEventForRegistration(null);
  };

  // Cancel registration for a specific event
  const handleCancelEventRegistration = (eventId: string) => {
    const updatedRegs = { ...eventRegistrations };
    delete updatedRegs[eventId];
    setEventRegistrations(updatedRegs);
    localStorage.setItem("apex_event_registrations", JSON.stringify(updatedRegs));

    if (registration) {
      const updatedEventsList = registration.registeredEvents.filter(id => id !== eventId);
      const updatedRegistration = {
        ...registration,
        registeredEvents: updatedEventsList
      };
      setRegistration(updatedRegistration);
      localStorage.setItem("apex_fest_registration", JSON.stringify(updatedRegistration));
    }

    const targetEvt = EVENTS.find((e) => e.id === eventId);
    if (targetEvt && targetEvt.registeredCount > 0) {
      targetEvt.registeredCount -= 1;
    }

    setIsEventModalOpen(false);
  };

  // Keep compatibility for existing callbacks
  const handleToggleEventRegistration = (eventId: string) => {
    const isEnrolled = !!eventRegistrations[eventId];
    if (isEnrolled) {
      if (window.confirm("Are you sure you want to cancel your seat registration for this event?")) {
        handleCancelEventRegistration(eventId);
      }
    } else {
      const targetEvt = EVENTS.find(e => e.id === eventId);
      if (targetEvt) {
        handleOpenEventRegistrationForm(targetEvt);
      }
    }
  };

  const handleOpenEventModal = (event: TechEvent) => {
    setSelectedEvent(event);
    setIsEventModalOpen(true);
  };

  const handleCloseEventModal = () => {
    setSelectedEvent(null);
    setIsEventModalOpen(false);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const headerOffset = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  // Filter events based on search query and active category (now stage types)
  const filteredEvents = EVENTS.filter(evt => {
    const matchesSearch = evt.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          evt.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (!activeCategory) return false;
    
    return evt.type === activeCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#080310] text-zinc-300 flex flex-col font-sans selection:bg-brand-500 selection:text-black" id="sinusoid-app-root">
      
      {/* Persistent yellow border framing the entire website viewport */}
      <div className="fixed inset-0 border-4 md:border-[6px] border-yellow-400 pointer-events-none z-50 shadow-[inset_0_0_30px_rgba(250,204,21,0.15)]" />

      {/* Floating Accent Background Glows */}
      <div className="fixed top-[-10%] left-[20%] w-[500px] h-[500px] bg-brand-500/5 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="fixed bottom-[-15%] right-[10%] w-[600px] h-[600px] bg-purple-500/3 rounded-full blur-[140px] pointer-events-none z-0" />

      {/* Visor-inspired framing container */}
      <div className="flex-1 flex flex-col relative" id="sinusoid-inner-frame">

      {/* NAVBAR: PREMIUM VISOR DESIGN */}
      <header className="sticky top-0 z-40 w-full bg-gradient-to-b from-black/95 to-zinc-950/95 backdrop-blur-md border-b border-yellow-400/20 shrink-0 h-16 flex items-stretch select-none" id="sinusoid-header">
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 grid grid-cols-3 md:grid-cols-[1fr_auto_1fr] items-stretch relative">
          
          {/* Column 1: Left (Desktop Menu / Mobile Hamburger) */}
          <div className="flex items-center justify-start h-full">
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-4 lg:gap-8 xl:gap-10 h-full">
              {[
                { id: "about" as const, label: "ABOUT" },
                { id: "events" as const, label: "EVENTS" },
                { id: "merch" as const, label: "MERCH" }
              ].map((tab) => {
                const isActive = tab.id === "events";
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      if (tab.id === "events") {
                        scrollToSection("content-section");
                      }
                    }}
                    className={`relative h-full px-1 text-xs font-sans font-black tracking-widest uppercase transition-all duration-300 flex items-center ${
                      tab.id === "events" ? "cursor-pointer" : "cursor-default"
                    } ${
                      isActive 
                        ? "text-yellow-400 font-extrabold scale-105" 
                        : "text-zinc-500 hover:text-zinc-500"
                    }`}
                  >
                    <span>{tab.label}</span>
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-yellow-400 shadow-[0_0_12px_#facc15]" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Mobile Hamburger Menu Trigger */}
            <div className="md:hidden flex items-center h-full">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="flex items-center justify-center p-2 rounded border border-yellow-400/25 text-yellow-400 hover:text-white hover:bg-yellow-400/10 cursor-pointer h-10 w-10 transition-colors"
                aria-label="Toggle Navigation"
              >
                {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Column 2: Center (Desktop Visor Logo / Mobile Brand Text) */}
          <div className="flex items-stretch justify-center h-full">
            {/* Desktop Visor Logo */}
            <div 
              className="hidden md:flex relative w-[340px] h-full group items-center justify-center select-none"
            >
              {/* Symmetrical Trapezoid SVG Background with thick yellow border */}
              <svg className="absolute inset-0 w-full h-full text-yellow-400 fill-current" viewBox="0 0 340 64" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="chromeGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="42%" stopColor="#E5E7EB" />
                    <stop offset="45%" stopColor="#25052B" />
                    <stop offset="48%" stopColor="#4A154B" />
                    <stop offset="55%" stopColor="#8A2E8D" />
                    <stop offset="100%" stopColor="#FBBF24" />
                  </linearGradient>
                </defs>
                <polygon points="4,4 37,60 303,60 336,4" fill="#0E0E10" />
                <polyline points="4,4 37,60 303,60 336,4" fill="none" stroke="#FBBF24" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>

              {/* Stylized Logo Text overlying the SVG */}
              <div 
                className="relative z-20 flex items-center justify-center pt-1 transform group-hover:scale-102 transition-transform duration-300"
                style={{
                  filter: "drop-shadow(0 2px 6px rgba(245, 158, 81, 0.35))",
                }}
              >
                <span 
                  className="font-logo font-black text-3xl tracking-tight italic select-none px-4 py-1"
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 900,
                    background: "linear-gradient(to bottom, #FBC381 0%, #E28E6B 50%, #5E237C 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  siNUsoid vX
                </span>
              </div>
            </div>

            {/* Mobile Brand Text */}
            <div 
              className="md:hidden flex items-center justify-center h-full"
              style={{
                filter: "drop-shadow(0 2px 4px rgba(245, 158, 81, 0.35))",
              }}
            >
              <span 
                className="font-logo font-black text-xl italic tracking-tight select-none px-2 py-1"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  background: "linear-gradient(to bottom, #FBC381 0%, #E28E6B 50%, #5E237C 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                siNUsoid vX
              </span>
            </div>
          </div>

          {/* Column 3: Right (Desktop Menu & Profile / Mobile Profile) */}
          <div className="flex items-center justify-end h-full">
            {/* Desktop Menu & Profile */}
            <div className="hidden md:flex items-center gap-4 lg:gap-8 xl:gap-10 h-full justify-end">
              {[
                { id: "sponsor" as const, label: "SPONSOR" },
                { id: "accomodation" as const, label: "ACCOMODATION" }
              ].map((tab) => {
                const isActive = false;
                return (
                  <button
                    key={tab.id}
                    className="relative h-full px-1 text-xs font-sans font-black tracking-widest uppercase transition-all duration-300 cursor-default flex items-center text-zinc-500 hover:text-zinc-500"
                  >
                    <span>{tab.label}</span>
                  </button>
                );
              })}

              {/* User profile picture with a gold border */}
              <div className="flex items-center pl-4 lg:pl-6 border-l border-zinc-800/60 h-8 self-center">
                <div 
                  className="relative h-9 w-9 rounded-full overflow-hidden border-2 border-yellow-400 shadow-[0_0_15px_rgba(250,204,21,0.25)] duration-200"
                  title="Profile"
                >
                  <img 
                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80" 
                    alt="User Profile" 
                    className="h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  {registration && (
                    <div className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-yellow-400 border border-black shadow-[0_0_4px_#facc15]" />
                  )}
                </div>
              </div>
            </div>

            {/* Mobile Actions section */}
            <div className="md:hidden flex items-center">
              <div 
                className="relative h-9 w-9 rounded-full overflow-hidden border-2 border-yellow-400 flex-shrink-0"
              >
                <img 
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80" 
                  alt="Profile Sunset" 
                  className="h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />
                {registration && (
                  <div className="absolute bottom-0 right-0 h-2 w-2 rounded-full bg-yellow-400 border border-black" />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer Dropdown */}
        <div className={`md:hidden absolute top-16 left-0 right-0 overflow-hidden transition-all duration-300 bg-black/95 backdrop-blur-2xl border-b border-yellow-400/20 shadow-[0_8px_30px_rgb(0,0,0,0.95)] z-30 ${isMobileMenuOpen ? "max-h-[350px] opacity-100 py-3" : "max-h-0 opacity-0 pointer-events-none py-0"}`}>
          <div className="flex flex-col gap-1 px-4">
            {[
              { id: "about" as const, label: "About" },
              { id: "events" as const, label: "Events" },
              { id: "merch" as const, label: "Merch" },
              { id: "sponsor" as const, label: "Sponsor" },
              { id: "accomodation" as const, label: "Accomodation" }
            ].map((tab) => {
              const isActive = tab.id === "events";
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    if (tab.id === "events") {
                      setIsMobileMenuOpen(false);
                      scrollToSection("content-section");
                    }
                  }}
                  className={`w-full text-left px-4 py-3 rounded text-xs font-mono uppercase tracking-wider transition-all duration-200 ${
                    tab.id === "events" ? "cursor-pointer" : "cursor-default"
                  } ${
                    isActive 
                      ? "text-yellow-400 font-black bg-white/5 border-l-2 border-yellow-400" 
                      : "text-zinc-500 hover:text-zinc-500 border-l-2 border-transparent"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
            
            {/* Mobile Pass Action inside mobile menu */}
            <div className="pt-2 border-t border-zinc-900/50 mt-1">
              {registration ? (
                <div
                  className="w-full flex items-center justify-between px-4 py-2.5 bg-yellow-400/5 border border-yellow-400/20 text-yellow-400 text-xs font-mono rounded"
                >
                  <span className="font-bold tracking-wider">YOUR PASS</span>
                  <span className="font-black px-2 py-0.5 bg-yellow-400/15 rounded text-yellow-400">{registration.ticketCode}</span>
                </div>
              ) : (
                <div
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-yellow-400 text-black text-xs font-mono font-black rounded uppercase shadow-[0_4px_12px_rgba(250,204,21,0.2)]"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Register Now</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* HERO SECTION WITH IMAGE BACKGROUND */}
      <section className="relative h-[65vh] min-h-[480px] w-full flex items-center justify-center overflow-hidden" id="hero-banner">
        {/* Interactive realistic 3D Blackhole background using custom shaders */}
        <div className="absolute inset-0 z-0">
          <InteractiveBlackhole />
          {/* Ambient Dark overlays to blend the blackhole canvas beautifully with the rest of the dark UI */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#080310] via-transparent to-[#080310]/85 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#080310]/40 via-transparent to-[#080310]/40 pointer-events-none" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-6">

          <div className="space-y-4">
            <h1 className="font-condensed font-black text-6xl sm:text-8xl lg:text-9xl text-white tracking-tight uppercase leading-none drop-shadow-2xl">
              EVENT PAGE
            </h1>
          </div>

          {/* Countdown timer styled as technical hud */}
          <div className="inline-grid grid-cols-4 gap-3 bg-[#0A0A0B]/90 px-6 py-3 border border-zinc-800 rounded-lg shadow-2xl relative" id="hud-timer">
            {[
              { label: "DAYS", val: timeLeft.days },
              { label: "HOURS", val: timeLeft.hours },
              { label: "MINS", val: timeLeft.minutes },
              { label: "SECS", val: timeLeft.seconds }
            ].map((unit, index) => (
              <div key={index} className="flex flex-col items-center px-3">
                <span className="text-xl sm:text-2xl font-black text-brand-500 font-mono tracking-tight">
                  {String(unit.val).padStart(2, '0')}
                </span>
                <span className="text-[8px] text-zinc-500 font-bold tracking-widest font-mono">{unit.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* MAIN EVENTS SECTION */}
      <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 z-10" id="content-section">
        
        {activeTab === "about" && (
          <AboutTab />
        )}

        {activeTab === "events" && (
          <>
            {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-zinc-800 pb-6">
          <div className="space-y-1 text-left">
            <h2 className="font-logo font-black text-2xl sm:text-4xl text-white uppercase tracking-widest">
              TOURNAMENTS & STAGES
            </h2>
            <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest leading-relaxed">
              Divided into Offline, Online, and Hybrid stages. Reserve your arena slots below.
            </p>
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-zinc-500 h-4 w-4" />
            <input
              type="text"
              placeholder="Search tournaments..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#0E0E10] border border-zinc-800 rounded pl-9 pr-4 py-2.5 text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-brand-500/50 font-mono"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-zinc-500 hover:text-white text-xs font-mono"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Category Filters row */}
        <div className="flex items-center gap-2.5 overflow-x-auto pb-3 scrollbar-none" id="categories-row">
          {[
            { id: "offline", label: "OFFLINE STAGES" },
            { id: "online", label: "ONLINE STAGES" },
            { id: "hybrid", label: "HYBRID STAGES" }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded text-[10px] font-mono font-bold tracking-widest uppercase transition-all whitespace-nowrap cursor-pointer border ${
                activeCategory === cat.id 
                  ? "border-brand-500 text-brand-500 bg-[#080310]/80" 
                  : "bg-[#121214]/50 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-white"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Categorized Events Displays */}
        {!activeCategory ? (
          <div className="border border-zinc-800 bg-[#0E0E10]/40 rounded-lg p-12 text-center max-w-xl mx-auto space-y-4" id="select-stage-cta">
            <div className="h-10 w-10 rounded bg-brand-500/10 border border-brand-500/20 text-brand-500 flex items-center justify-center mx-auto animate-pulse">
              <Search className="h-5 w-5" />
            </div>
            <p className="font-logo font-black text-sm uppercase tracking-widest text-white">Select a Stage Type</p>
            <p className="text-zinc-500 font-mono text-[10px] uppercase leading-relaxed max-w-xs mx-auto">
              Click on Offline, Online, or Hybrid above to browse and filter the active tournaments.
            </p>
          </div>
        ) : filteredEvents.length > 0 ? (
          <div className="space-y-12">
            
            {/* 1. OFFLINE EVENTS SECTION */}
            {filteredEvents.filter(e => e.type === "offline").length > 0 && (
              <div className="space-y-4" id="offline-events-section">
                <div className="flex items-center gap-2 border-b border-zinc-900 pb-2">
                  <div className="h-2 w-2 rounded-full bg-amber-500 shadow-[0_0_8px_#F59E0B]" />
                  <h3 className="font-logo font-black text-sm sm:text-base text-zinc-200 uppercase tracking-widest">
                    Offline Tournaments <span className="text-zinc-500 text-xs font-mono lowercase font-normal">({filteredEvents.filter(e => e.type === "offline").length} events)</span>
                  </h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredEvents.filter(e => e.type === "offline").map((evt) => {
                    const isRegistered = !!eventRegistrations[evt.id];
                    return (
                      <div 
                        key={evt.id}
                        className="bg-[#121214] border border-zinc-850 hover:border-brand-500/30 transition-all duration-300 rounded overflow-hidden flex flex-col justify-between group shadow-xl hover:shadow-[0_12px_32px_rgba(0,0,0,0.5)]"
                        id={`event-card-${evt.id}`}
                      >
                        {/* Banner picture container */}
                        <div className="w-full h-44 relative overflow-hidden bg-zinc-950">
                          <img 
                            src={evt.bannerUrl} 
                            alt={evt.title} 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                            referrerPolicy="no-referrer" 
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#121214] via-transparent to-transparent opacity-60" />
                          <span className="absolute top-3 left-3 text-[9px] font-mono uppercase font-bold tracking-wider px-2 py-0.5 rounded border bg-amber-950/90 text-amber-400 border-amber-900/40 shadow">
                            {evt.type}
                          </span>
                          <span className="absolute top-3 right-3 text-[9px] font-mono uppercase font-bold tracking-wider bg-black/80 text-zinc-400 px-2 py-0.5 rounded border border-zinc-800">
                            {evt.category}
                          </span>
                        </div>

                        {/* Card Body */}
                        <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
                          <div className="space-y-1">
                            <h3 className="font-logo font-black text-sm sm:text-base text-white group-hover:text-brand-500 transition-colors uppercase tracking-tight leading-tight line-clamp-1">
                              {evt.title}
                            </h3>
                            <p className="text-zinc-500 text-[10px] font-mono uppercase tracking-widest">
                              Arena Capacity: {evt.registeredCount}/{evt.capacity} claimed
                            </p>
                          </div>

                          {/* Control actions */}
                          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-zinc-850/50">
                            <button
                              onClick={() => handleOpenEventModal(evt)}
                              className="text-[10px] font-mono font-bold text-zinc-400 hover:text-white px-2.5 py-2 bg-zinc-900 hover:bg-zinc-800 rounded border border-zinc-800 transition-all cursor-pointer uppercase text-center"
                            >
                              View Details
                            </button>

                            {isRegistered ? (
                              <button
                                onClick={() => handleOpenEventModal(evt)}
                                className="text-[10px] font-mono font-bold text-brand-100 px-2.5 py-2 bg-[#804A8A]/15 rounded border border-[#804A8A]/35 transition-all cursor-pointer uppercase text-center flex items-center justify-center gap-1"
                              >
                                <CheckCircle className="h-3.5 w-3.5 shrink-0 text-brand-100" />
                                Registered
                              </button>
                            ) : (
                              <button
                                onClick={() => handleOpenEventRegistrationForm(evt)}
                                className="text-[10px] font-mono font-black text-black px-2.5 py-2 bg-brand-500 hover:bg-brand-600 rounded shadow-[0_0_8px_rgba(245,158,81,0.15)] hover:shadow-[0_0_15px_rgba(245,158,81,0.3)] transition-all cursor-pointer uppercase text-center font-bold"
                              >
                                Register Now
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 2. ONLINE EVENTS SECTION */}
            {filteredEvents.filter(e => e.type === "online").length > 0 && (
              <div className="space-y-4" id="online-events-section">
                <div className="flex items-center gap-2 border-b border-zinc-900 pb-2">
                  <div className="h-2 w-2 rounded-full bg-sky-500 shadow-[0_0_8px_#0EA5E9]" />
                  <h3 className="font-logo font-black text-sm sm:text-base text-zinc-200 uppercase tracking-widest">
                    Online Stages <span className="text-zinc-500 text-xs font-mono lowercase font-normal">({filteredEvents.filter(e => e.type === "online").length} events)</span>
                  </h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredEvents.filter(e => e.type === "online").map((evt) => {
                    const isRegistered = !!eventRegistrations[evt.id];
                    return (
                      <div 
                        key={evt.id}
                        className="bg-[#121214] border border-zinc-850 hover:border-brand-500/30 transition-all duration-300 rounded overflow-hidden flex flex-col justify-between group shadow-xl hover:shadow-[0_12px_32px_rgba(0,0,0,0.5)]"
                        id={`event-card-${evt.id}`}
                      >
                        {/* Banner picture container */}
                        <div className="w-full h-44 relative overflow-hidden bg-zinc-950">
                          <img 
                            src={evt.bannerUrl} 
                            alt={evt.title} 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                            referrerPolicy="no-referrer" 
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#121214] via-transparent to-transparent opacity-60" />
                          <span className="absolute top-3 left-3 text-[9px] font-mono uppercase font-bold tracking-wider px-2 py-0.5 rounded border bg-sky-950/90 text-sky-400 border-sky-900/40 shadow">
                            {evt.type}
                          </span>
                          <span className="absolute top-3 right-3 text-[9px] font-mono uppercase font-bold tracking-wider bg-black/80 text-zinc-400 px-2 py-0.5 rounded border border-zinc-800">
                            {evt.category}
                          </span>
                        </div>

                        {/* Card Body */}
                        <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
                          <div className="space-y-1">
                            <h3 className="font-logo font-black text-sm sm:text-base text-white group-hover:text-brand-500 transition-colors uppercase tracking-tight leading-tight line-clamp-1">
                              {evt.title}
                            </h3>
                            <p className="text-zinc-500 text-[10px] font-mono uppercase tracking-widest">
                              Attendee Capacity: {evt.registeredCount}/{evt.capacity} claimed
                            </p>
                          </div>

                          {/* Control actions */}
                          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-zinc-850/50">
                            <button
                              onClick={() => handleOpenEventModal(evt)}
                              className="text-[10px] font-mono font-bold text-zinc-400 hover:text-white px-2.5 py-2 bg-zinc-900 hover:bg-zinc-800 rounded border border-zinc-800 transition-all cursor-pointer uppercase text-center"
                            >
                              View Details
                            </button>

                            {isRegistered ? (
                              <button
                                onClick={() => handleOpenEventModal(evt)}
                                className="text-[10px] font-mono font-bold text-brand-100 px-2.5 py-2 bg-[#804A8A]/15 rounded border border-[#804A8A]/35 transition-all cursor-pointer uppercase text-center flex items-center justify-center gap-1"
                              >
                                <CheckCircle className="h-3.5 w-3.5 shrink-0 text-brand-100" />
                                Registered
                              </button>
                            ) : (
                              <button
                                onClick={() => handleOpenEventRegistrationForm(evt)}
                                className="text-[10px] font-mono font-black text-black px-2.5 py-2 bg-brand-500 hover:bg-brand-600 rounded shadow-[0_0_8px_rgba(245,158,81,0.15)] hover:shadow-[0_0_15px_rgba(245,158,81,0.3)] transition-all cursor-pointer uppercase text-center font-bold"
                              >
                                Register Now
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 3. HYBRID EVENTS SECTION */}
            {filteredEvents.filter(e => e.type === "hybrid").length > 0 && (
              <div className="space-y-4" id="hybrid-events-section">
                <div className="flex items-center gap-2 border-b border-zinc-900 pb-2">
                  <div className="h-2 w-2 rounded-full bg-purple-500 shadow-[0_0_8px_#A855F7]" />
                  <h3 className="font-logo font-black text-sm sm:text-base text-zinc-200 uppercase tracking-widest">
                    Hybrid Tournaments <span className="text-zinc-500 text-xs font-mono lowercase font-normal">({filteredEvents.filter(e => e.type === "hybrid").length} events)</span>
                  </h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredEvents.filter(e => e.type === "hybrid").map((evt) => {
                    const isRegistered = !!eventRegistrations[evt.id];
                    return (
                      <div 
                        key={evt.id}
                        className="bg-[#121214] border border-zinc-850 hover:border-brand-500/30 transition-all duration-300 rounded overflow-hidden flex flex-col justify-between group shadow-xl hover:shadow-[0_12px_32px_rgba(0,0,0,0.5)]"
                        id={`event-card-${evt.id}`}
                      >
                        {/* Banner picture container */}
                        <div className="w-full h-44 relative overflow-hidden bg-zinc-950">
                          <img 
                            src={evt.bannerUrl} 
                            alt={evt.title} 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                            referrerPolicy="no-referrer" 
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#121214] via-transparent to-transparent opacity-60" />
                          <span className="absolute top-3 left-3 text-[9px] font-mono uppercase font-bold tracking-wider px-2 py-0.5 rounded border bg-purple-950/90 text-purple-400 border-purple-900/40 shadow">
                            {evt.type}
                          </span>
                          <span className="absolute top-3 right-3 text-[9px] font-mono uppercase font-bold tracking-wider bg-black/80 text-zinc-400 px-2 py-0.5 rounded border border-zinc-800">
                            {evt.category}
                          </span>
                        </div>

                        {/* Card Body */}
                        <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
                          <div className="space-y-1">
                            <h3 className="font-logo font-black text-sm sm:text-base text-white group-hover:text-brand-500 transition-colors uppercase tracking-tight leading-tight line-clamp-1">
                              {evt.title}
                            </h3>
                            <p className="text-zinc-500 text-[10px] font-mono uppercase tracking-widest">
                              Capacity Allocation: {evt.registeredCount}/{evt.capacity} claimed
                            </p>
                          </div>

                          {/* Control actions */}
                          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-zinc-850/50">
                            <button
                              onClick={() => handleOpenEventModal(evt)}
                              className="text-[10px] font-mono font-bold text-zinc-400 hover:text-white px-2.5 py-2 bg-zinc-900 hover:bg-zinc-800 rounded border border-zinc-800 transition-all cursor-pointer uppercase text-center"
                            >
                              View Details
                            </button>

                            {isRegistered ? (
                              <button
                                onClick={() => handleOpenEventModal(evt)}
                                className="text-[10px] font-mono font-bold text-brand-100 px-2.5 py-2 bg-[#804A8A]/15 rounded border border-[#804A8A]/35 transition-all cursor-pointer uppercase text-center flex items-center justify-center gap-1"
                              >
                                <CheckCircle className="h-3.5 w-3.5 shrink-0 text-brand-100" />
                                Registered
                              </button>
                            ) : (
                              <button
                                onClick={() => handleOpenEventRegistrationForm(evt)}
                                className="text-[10px] font-mono font-black text-black px-2.5 py-2 bg-brand-500 hover:bg-brand-600 rounded shadow-[0_0_8px_rgba(245,158,81,0.15)] hover:shadow-[0_0_15px_rgba(245,158,81,0.3)] transition-all cursor-pointer uppercase text-center font-bold"
                              >
                                Register Now
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

          </div>
        ) : (
          <div className="bg-[#121214] border border-dashed border-zinc-850 rounded-xl p-12 text-center text-zinc-500 font-mono text-sm max-w-xl mx-auto space-y-2" id="no-active-matches">
            <Info className="h-6 w-6 text-zinc-600 mx-auto" />
            <p className="font-bold uppercase tracking-tight text-zinc-300">No active matches found</p>
            <p className="text-xs text-zinc-500">Try revising your tournament search string or pick a different category.</p>
          </div>
        )}
          </>
        )}

        {activeTab === "merch" && (
          <MerchTab registration={registration} onOpenRegister={() => setIsRegistrationModalOpen(true)} />
        )}

        {activeTab === "sponsor" && (
          <SponsorTab />
        )}

        {activeTab === "accomodation" && (
          <AccomodationTab registration={registration} onRegisterPass={() => setIsRegistrationModalOpen(true)} />
        )}
      </section>

      {/* DETAILED MODAL EVENT VIEWER */}
      <EventModal
        event={selectedEvent}
        isOpen={isEventModalOpen}
        onClose={handleCloseEventModal}
        isUserRegisteredForFest={!!registration}
        isRegisteredForEvent={!!(selectedEvent && eventRegistrations[selectedEvent.id])}
        onToggleEventRegistration={handleToggleEventRegistration}
        onRequestOpenFestRegistration={() => {
          setIsEventModalOpen(false);
          setIsRegistrationModalOpen(true);
        }}
        eventRegistration={selectedEvent ? eventRegistrations[selectedEvent.id] || null : null}
        onOpenRegisterForm={() => {
          if (selectedEvent) {
            handleOpenEventRegistrationForm(selectedEvent);
          }
        }}
        onCancelRegistration={handleCancelEventRegistration}
      />

      {/* INDIVIDUAL EVENT REGISTRATION WIZARD */}
      <EventRegisterForm
        event={eventForRegistration}
        isOpen={isEventRegFormOpen}
        onClose={() => {
          setIsEventRegFormOpen(false);
          setEventForRegistration(null);
        }}
        onRegisterComplete={handleEventRegistrationComplete}
      />

      {/* POPUP: REGISTER FOR PASS (WIZARD FORM) */}
      {isRegistrationModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/95 backdrop-blur-md" onClick={() => setIsRegistrationModalOpen(false)} />
          <div className="relative z-10 w-full max-w-lg">
            <button 
              onClick={() => setIsRegistrationModalOpen(false)}
              className="absolute -top-3 -right-3 h-8 w-8 rounded bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white flex items-center justify-center z-20 cursor-pointer shadow-lg"
            >
              <X className="h-4 w-4" />
            </button>
            <RegistrationForm onComplete={handleRegistrationComplete} />
          </div>
        </div>
      )}

      {/* POPUP: PASS VIEW OVERLAY */}
      {isPassModalOpen && registration && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/95 backdrop-blur-md" onClick={() => setIsPassModalOpen(false)} />
          <div className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setIsPassModalOpen(false)}
              className="absolute top-4 right-4 h-8 w-8 rounded bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white flex items-center justify-center z-20 cursor-pointer shadow-lg"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="bg-[#121214] border border-zinc-850 p-6 rounded shadow-2xl">
              <TicketPass 
                registration={registration} 
                onReset={handleResetRegistration} 
                onOpenEventModal={handleOpenEventModal}
              />
            </div>
          </div>
        </div>
      )}

      {/* CUSTOM FOOTER */}
      <footer className="relative z-10 bg-[#171515] px-5 py-9 text-white sm:px-8 border-t border-zinc-900/40" id="footer">
        <div className="mx-auto grid w-full max-w-6xl gap-10 md:grid-cols-[1.05fr_1fr_1fr] md:items-start">
          <div className="flex flex-col items-center gap-9 md:items-start">
            <Link aria-label="siNUsoid vX home" href="#content-section">
              {/* Scalable vector logo reproducing "siNUsoid vX" with vertical gradient matching the attached image */}
              <svg 
                viewBox="0 -15 576 115" 
                className="h-auto w-64 object-contain sm:w-72 select-none transform origin-left transition-all duration-200 hover:scale-102" 
                id="footer-logo-svg"
                aria-label="siNUsoid vX"
              >
                <defs>
                  <linearGradient id="footerLogoGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FBC381" />
                    <stop offset="50%" stopColor="#E28E6B" />
                    <stop offset="100%" stopColor="#5E237C" />
                  </linearGradient>
                </defs>
                <text 
                  x="20" 
                  y="75" 
                  fontFamily="'Space Grotesk', sans-serif" 
                  fontSize="72" 
                  fontWeight="900" 
                  fontStyle="italic" 
                  fill="url(#footerLogoGradient)"
                  letterSpacing="-0.02em"
                >
                  siNUsoid vX
                </text>
              </svg>
            </Link>

            <div className="flex items-center gap-8 text-white">
              {footerSocialLinks.map((link) => (
                <a
                  aria-label={link.label}
                  className="transition hover:-translate-y-1 hover:text-[#F8D299]"
                  href={link.href}
                  key={link.label}
                  rel="noreferrer"
                  target="_blank"
                >
                  <SocialLogo icon={link.icon} />
                </a>
              ))}
            </div>
          </div>

          <div className="text-center md:text-left">
            <h2 className={`${londrinaSolid.className} text-5xl font-black uppercase leading-none tracking-wide text-white sm:text-6xl`}>
              Quick Links
            </h2>
            <nav className={`${londrinaSketch.className} mt-5 flex flex-col items-center md:items-start gap-y-3.5 text-2xl uppercase leading-none text-white/90`}>
              {footerQuickLinks.map((link) => {
                if (link.active) {
                  return (
                    <a 
                      className="underline decoration-white/60 underline-offset-2 transition hover:text-[#F8D299]" 
                      href={link.href} 
                      key={link.label}
                    >
                      {link.label}
                    </a>
                  );
                } else {
                  return (
                    <span 
                      className="text-zinc-500 cursor-default select-none transition-colors duration-200" 
                      key={link.label}
                    >
                      {link.label}
                    </span>
                  );
                }
              })}
            </nav>
          </div>

          <div className="text-center md:text-left">
            <h2 className={`${londrinaSolid.className} text-5xl font-black uppercase leading-none tracking-wide text-white sm:text-6xl`}>
              Contact Us
            </h2>
            <div className={`${londrinaSketch.className} mt-5 space-y-3 text-2xl leading-none text-white/90`}>
              <a className="flex items-center justify-center gap-3 underline decoration-white/60 underline-offset-2 transition hover:text-[#F8D299] md:justify-start" href="tel:+910000000000">
                <Phone className="h-6 w-6 shrink-0" strokeWidth={2.2} />
                <span>Lakshay (Executive Head)</span>
              </a>
              <a className="flex items-center justify-center gap-3 underline decoration-white/60 underline-offset-2 transition hover:text-[#F8D299] md:justify-start" href="tel:+910000000001">
                <Phone className="h-6 w-6 shrink-0" strokeWidth={2.2} />
                <span>Arka (Event Curation)</span>
              </a>
              <a className="flex items-center justify-center gap-3 underline decoration-white/60 underline-offset-2 transition hover:text-[#F8D299] md:justify-start" href="mailto:sinusoid@st.niituniversity.in">
                <Mail className="h-6 w-6 shrink-0" strokeWidth={2.2} />
                <span>sinusoid@st.niituniversity.in</span>
              </a>
            </div>
          </div>
        </div>
      </footer>


      </div>

    </div>
  );
}
