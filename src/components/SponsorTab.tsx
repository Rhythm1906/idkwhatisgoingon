import React, { useState } from "react";
import { Sparkles, Trophy, ShieldCheck, Mail, ArrowUpRight, Send, CheckCircle } from "lucide-react";

interface Sponsor {
  name: string;
  logo: string;
  tier: "alpha" | "beta" | "gamma";
  desc: string;
}

const SPONSORS: Sponsor[] = [
  // Alpha
  {
    name: "NVIDIA",
    logo: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=150&q=80", // creative pattern representation
    tier: "alpha",
    desc: "AI Computing and high-performance ray-traced graphics platforms."
  },
  {
    name: "Intel",
    logo: "https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?auto=format&fit=crop&w=150&q=80",
    tier: "alpha",
    desc: "Next-gen silicon processing and multi-threaded cloud architectures."
  },
  {
    name: "Asus ROG",
    logo: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=150&q=80",
    tier: "alpha",
    desc: "Elite esports machinery and tournament hardware configurations."
  },
  // Beta
  {
    name: "GitHub",
    logo: "https://images.unsplash.com/photo-1618401471353-b98aedd07871?auto=format&fit=crop&w=150&q=80",
    tier: "beta",
    desc: "The home of open source developers and modern DevOps workbenches."
  },
  {
    name: "Red Bull",
    logo: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=150&q=80",
    tier: "beta",
    desc: "Giving wings to hackers, developers, and esports athletes nationwide."
  },
  {
    name: "Razorpay",
    logo: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=150&q=80",
    tier: "beta",
    desc: "Providing instant financial conduits and digital gateway pipelines."
  }
];

export default function SponsorTab() {
  const [formData, setFormData] = useState({
    companyName: "",
    contactEmail: "",
    tierInterest: "alpha",
    proposalText: ""
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.companyName || !formData.contactEmail) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({
        companyName: "",
        contactEmail: "",
        tierInterest: "alpha",
        proposalText: ""
      });
    }, 1200);
  };

  return (
    <div className="space-y-16 animate-fade-in text-left" id="sponsor-tab-container">
      {/* Tab Header */}
      <div className="space-y-2 text-left border-b border-zinc-850 pb-6">
        <h2 className="font-logo font-black text-2xl sm:text-4xl text-white uppercase tracking-widest">
          SPONSOR CONDUITS
        </h2>
        <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest leading-relaxed">
          Elite tech giants and community networks powering the siNUsoid vX computational playground.
        </p>
      </div>

      {/* Symmetrical Grid of Sponsors */}
      <div className="space-y-12">
        {/* ALPHA SPONSORS (Trophy / Title style) */}
        <div className="space-y-6">
          <div className="flex items-center gap-3 border-b border-zinc-900 pb-2.5">
            <Trophy className="h-4.5 w-4.5 text-yellow-400" />
            <h3 className="font-logo font-black text-sm sm:text-base text-zinc-200 uppercase tracking-widest">
              ALPHA CO-HOSTS <span className="text-zinc-500 text-[10px] font-mono lowercase font-normal">(/premium sponsors)</span>
            </h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SPONSORS.filter(s => s.tier === "alpha").map((sponsor, index) => (
              <div 
                key={index} 
                className="bg-[#121214] border-2 border-yellow-400/20 rounded-lg p-6 flex flex-col items-center text-center space-y-4 hover:border-yellow-400/40 transition-all duration-300 shadow-xl relative overflow-hidden group"
              >
                {/* Visual badge top right */}
                <span className="absolute top-3 right-3 text-[8px] font-mono font-bold tracking-widest text-yellow-400 bg-yellow-400/5 px-2 py-0.5 rounded border border-yellow-400/20 uppercase">
                  ALPHA
                </span>

                <div className="h-20 w-20 rounded bg-zinc-950 border border-zinc-850 overflow-hidden group-hover:scale-105 transition-transform">
                  <img 
                    src={sponsor.logo} 
                    alt={sponsor.name} 
                    className="h-full w-full object-cover filter grayscale contrast-125 hover:grayscale-0 transition-all duration-300"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                <div className="space-y-1.5">
                  <h4 className="font-logo font-black text-lg text-white uppercase tracking-wide">
                    {sponsor.name}
                  </h4>
                  <p className="text-xs text-zinc-400 leading-relaxed font-mono px-2">
                    {sponsor.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* BETA SPONSORS */}
        <div className="space-y-6">
          <div className="flex items-center gap-3 border-b border-zinc-900 pb-2.5">
            <ShieldCheck className="h-4.5 w-4.5 text-zinc-400" />
            <h3 className="font-logo font-black text-sm sm:text-base text-zinc-200 uppercase tracking-widest">
              BETA CHAMPIONS <span className="text-zinc-500 text-[10px] font-mono lowercase font-normal">(/tier 2 partners)</span>
            </h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SPONSORS.filter(s => s.tier === "beta").map((sponsor, index) => (
              <div 
                key={index} 
                className="bg-[#121214] border border-zinc-850 rounded-lg p-6 flex flex-col items-center text-center space-y-4 hover:border-zinc-700 transition-all shadow-lg relative overflow-hidden group"
              >
                <span className="absolute top-3 right-3 text-[8px] font-mono font-bold tracking-widest text-zinc-400 bg-zinc-800/40 px-2 py-0.5 rounded border border-zinc-700 uppercase">
                  BETA
                </span>

                <div className="h-16 w-16 rounded bg-zinc-950 border border-zinc-850 overflow-hidden group-hover:scale-105 transition-transform">
                  <img 
                    src={sponsor.logo} 
                    alt={sponsor.name} 
                    className="h-full w-full object-cover filter grayscale"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                <div className="space-y-1.5">
                  <h4 className="font-logo font-black text-base text-zinc-100 uppercase tracking-wide">
                    {sponsor.name}
                  </h4>
                  <p className="text-xs text-zinc-400 leading-relaxed font-mono px-1">
                    {sponsor.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sponsor Enquiry Form */}
      <div className="bg-[#0E0E10] border border-zinc-850 rounded-lg p-8 max-w-2xl mx-auto space-y-6 shadow-xl relative">
        <div className="space-y-2 text-center max-w-md mx-auto">
          <span className="text-[9px] font-mono font-bold tracking-widest text-yellow-400 bg-yellow-400/5 px-2.5 py-1 rounded border border-yellow-400/15 uppercase inline-block">
            CO-DEVELOP WITH US
          </span>
          <h3 className="font-logo font-black text-xl text-white uppercase tracking-wider">
            BECOME A SPONSOR PARTNER
          </h3>
          <p className="text-zinc-500 font-mono text-[10px] uppercase leading-relaxed">
            Boost your company's student developer clout. Fill out the proposal and our partnership desk will reach out.
          </p>
        </div>

        {submitSuccess ? (
          <div className="bg-yellow-400/5 border border-yellow-400/20 p-6 rounded text-center space-y-4 animate-fade-in">
            <div className="h-10 w-10 bg-yellow-400/10 border border-yellow-400/20 text-yellow-400 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <p className="font-logo font-black text-sm uppercase tracking-wider text-white">Inquiry Forwarded Successfully!</p>
              <p className="text-[11px] text-zinc-400 font-mono">Our Corporate Liaison team will respond via email within 24 hours.</p>
            </div>
            <button
              onClick={() => setSubmitSuccess(false)}
              className="px-4 py-2 bg-zinc-900 hover:bg-zinc-800 rounded border border-zinc-800 text-[10px] font-mono font-bold text-zinc-300 uppercase cursor-pointer"
            >
              Submit Another Request
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[9px] font-mono text-zinc-500 font-bold uppercase tracking-widest">Company / Org Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Acme Tech Corp"
                  value={formData.companyName}
                  onChange={(e) => setFormData(prev => ({ ...prev, companyName: e.target.value }))}
                  className="w-full bg-zinc-950 border border-zinc-850 rounded px-3.5 py-2.5 text-xs font-mono text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-yellow-400/50"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[9px] font-mono text-zinc-500 font-bold uppercase tracking-widest">Contact Email *</label>
                <input
                  type="email"
                  required
                  placeholder="e.g. rep@acme.com"
                  value={formData.contactEmail}
                  onChange={(e) => setFormData(prev => ({ ...prev, contactEmail: e.target.value }))}
                  className="w-full bg-zinc-950 border border-zinc-850 rounded px-3.5 py-2.5 text-xs font-mono text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-yellow-400/50"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[9px] font-mono text-zinc-500 font-bold uppercase tracking-widest">Target Sponsor Tier</label>
              <select
                value={formData.tierInterest}
                onChange={(e) => setFormData(prev => ({ ...prev, tierInterest: e.target.value }))}
                className="w-full bg-zinc-950 border border-zinc-850 rounded px-3.5 py-2.5 text-xs font-mono text-zinc-200 focus:outline-none focus:border-yellow-400/50"
              >
                <option value="alpha">Alpha Level Co-Host (₹1.5 Lakhs+)</option>
                <option value="beta">Beta Level Sponsor (₹75k+)</option>
                <option value="gamma">Gamma Level Partner (₹35k+)</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-[9px] font-mono text-zinc-500 font-bold uppercase tracking-widest">Inquiry Message / Special Requests</label>
              <textarea
                rows={3}
                placeholder="Let us know what tracks you're interested in sponsoring or specific branding placements you would like."
                value={formData.proposalText}
                onChange={(e) => setFormData(prev => ({ ...prev, proposalText: e.target.value }))}
                className="w-full bg-zinc-950 border border-zinc-850 rounded px-3.5 py-2.5 text-xs font-mono text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-yellow-400/50 resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 bg-yellow-400 hover:bg-yellow-500 text-black text-xs font-mono font-black rounded uppercase tracking-widest transition-all cursor-pointer flex items-center justify-center gap-2 shadow-[0_4px_12px_rgba(250,204,21,0.15)] disabled:opacity-50"
            >
              {isSubmitting ? (
                <span>ROUTING INQUIRY...</span>
              ) : (
                <>
                  <Send className="h-3.5 w-3.5 shrink-0" />
                  <span>Submit Sponsor Proposal</span>
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
