import React from "react";
import { Award, ShieldCheck, Sparkles, Trophy, Calendar, Users, Cpu, Rocket } from "lucide-react";

export default function AboutTab() {
  const stats = [
    { label: "EXCITING CONTESTS", val: "30+", desc: "Across 4 core technical tracks", icon: Trophy, color: "text-yellow-400" },
    { label: "CASH PRIZE POOL", val: "₹5,00,000+", desc: "Recognizing outstanding tech solutions", icon: Award, color: "text-yellow-400" },
    { label: "NATIONAL ATTENDEES", val: "1,500+", desc: "From premier technical universities", icon: Users, color: "text-yellow-400" },
    { label: "DAYS OF INTENSITY", val: "3 DAYS", desc: "Starting November 19, 2026", icon: Calendar, color: "text-yellow-400" }
  ];

  const highlights = [
    {
      title: "Mega LAN Gaming Arena",
      desc: "Prepare to battle in high-intensity titles including Valorant, BGMI, and Tekken with massive screens and spectators cheering.",
      tag: "Esports Arena",
      icon: Cpu
    },
    {
      title: "ByteCraft 36-Hour Hackathon",
      desc: "Form your dream team, brainstorm innovative solutions, and code relentlessly for 36 hours straight with elite industry mentors.",
      tag: "Development",
      icon: Sparkles
    },
    {
      title: "RoboRumble Combat Stage",
      desc: "Watch high-torque custom-built metal titans clash inside our secure poly-carbonate arena for the ultimate championship cup.",
      tag: "Robotics",
      icon: Rocket
    },
    {
      title: "Advanced CTF & Cybersecurity",
      desc: "Penetrate target boxes, decrypt hidden codes, and secure vulnerable systems in a realistic jeopardy-style cyber battlefield.",
      tag: "Security",
      icon: ShieldCheck
    }
  ];

  return (
    <div className="space-y-16 animate-fade-in" id="about-tab-container">
      {/* Intro block with side borders */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-12 items-center">
        <div className="space-y-6 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-yellow-400/10 border border-yellow-400/20 rounded text-[10px] font-mono text-yellow-400 font-bold tracking-widest uppercase">
            <Sparkles className="h-3 w-3 animate-pulse" />
            NIIT UNIVERSITY'S PREMIER TECH FESTIVAL
          </div>
          <h2 className="font-logo font-black text-3xl sm:text-5xl text-white uppercase tracking-tight leading-tight">
            THE DIGITAL <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-amber-500">SANDBOX</span> OF TOMORROW
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            Welcome to <span className="text-yellow-400 font-semibold font-mono">siNUsoid vX</span>, the flagship annual national tech-fest of NIIT University. 
            Designed as an immersive sandbox where engineering grit meets computational artistry, siNUsoid brings together 
            coders, designers, ethical hackers, and robotics engineers from all corners of the country.
          </p>
          <p className="text-zinc-500 text-xs sm:text-sm leading-relaxed">
            Over three action-packed days, our desert campus in Neemrana, Rajasthan transforms into a high-octane 
            digital hub. From combat arenas to cloud hackathons, we challenge the conventional and provide a launchpad 
            for the next wave of innovators.
          </p>

          <div className="pt-4 flex flex-wrap gap-4">
            <a
              href="#content-section"
              className="px-6 py-3 rounded text-xs font-mono font-black text-black bg-yellow-400 hover:bg-yellow-500 transition-all uppercase tracking-widest shadow-[0_0_15px_rgba(250,204,21,0.25)] hover:scale-102 cursor-pointer"
            >
              Explore Events
            </a>
          </div>
        </div>

        {/* Video Card / Image placeholder with cyber layout */}
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-amber-500 rounded-lg blur opacity-10 group-hover:opacity-15 transition-opacity" />
          <div className="relative bg-[#0E0E10] border-2 border-zinc-800 rounded-lg overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80" 
              alt="Tech Fest Crowd" 
              className="w-full h-64 object-cover opacity-80"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent flex flex-col justify-end p-6 text-left space-y-2">
              <span className="text-[9px] font-mono font-bold tracking-widest text-yellow-400 bg-yellow-400/10 px-2 py-0.5 rounded border border-yellow-400/20 self-start">
                NEEMRANA, RAJASTHAN
              </span>
              <p className="font-logo font-black text-lg text-white uppercase tracking-wider leading-tight">
                NIIT UNIVERSITY CAMPUS HUB
              </p>
              <p className="text-zinc-400 text-xs font-mono">
                A sustainable, green tech-oasis nested in the scenic Aravali hills.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Numerical statistics widgets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-[#121214] border border-zinc-850 p-6 rounded-lg text-left relative overflow-hidden group shadow-lg">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-15 transition-opacity">
              <stat.icon className="h-16 w-16 text-yellow-400" />
            </div>
            <div className="space-y-2">
              <span className="text-[9px] font-mono text-zinc-500 font-bold tracking-widest uppercase">{stat.label}</span>
              <p className={`text-4xl font-extrabold tracking-tight ${stat.color} font-mono`}>{stat.val}</p>
              <p className="text-xs text-zinc-400 leading-relaxed font-mono">{stat.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Program Tracks / Core highlights */}
      <div className="space-y-8">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <h3 className="font-logo font-black text-2xl text-white uppercase tracking-widest">
            CORE FESTIVAL HIGHLIGHTS
          </h3>
          <div className="h-0.5 w-16 bg-yellow-400 mx-auto" />
          <p className="text-zinc-500 font-mono text-[10px] uppercase tracking-widest">
            Handpicked arenas designed to push your limits and ignite collaborative breakthrough.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {highlights.map((item, idx) => (
            <div key={idx} className="bg-[#0E0E10] border border-zinc-850 hover:border-yellow-400/30 transition-all duration-300 p-6 rounded-lg text-left flex gap-5 group">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded bg-yellow-400/10 border border-yellow-400/20 text-yellow-400 group-hover:bg-yellow-400 group-hover:text-black transition-colors duration-300 shadow">
                <item.icon className="h-6 w-6" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-[9px] font-mono font-bold text-yellow-400 tracking-wider bg-yellow-400/5 border border-yellow-400/15 px-2 py-0.5 rounded uppercase">
                    {item.tag}
                  </span>
                </div>
                <h4 className="font-logo font-black text-base text-zinc-100 group-hover:text-yellow-400 transition-colors uppercase">
                  {item.title}
                </h4>
                <p className="text-zinc-400 text-xs leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
