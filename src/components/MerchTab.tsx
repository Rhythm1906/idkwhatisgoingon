import React, { useState } from "react";
import { ShoppingBag, Check, Sparkles, Tag, Shirt, ShieldCheck, ShoppingCart } from "lucide-react";
import { Registration } from "../types";

interface MerchItem {
  id: string;
  name: string;
  price: number;
  image: string;
  tag: string;
  colors: string[];
  sizes: string[];
}

const MERCH_ITEMS: MerchItem[] = [
  {
    id: "jersey-01",
    name: "siNUsoid Official Hack-Jersey",
    price: 499,
    image: "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?auto=format&fit=crop&w=400&q=80", // dark gaming style t-shirt/jersey
    tag: "BEST SELLER",
    colors: ["#0A0A0B", "#FACC15"],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: "hoodie-02",
    name: "Cyber Overlord Neon Hoodie",
    price: 799,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=400&q=80", // dark cool hoodie
    tag: "LIMITED RUN",
    colors: ["#121214", "#A855F7"],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: "glasses-03",
    name: "Smart HUD Cyber-Glasses",
    price: 299,
    image: "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=400&q=80", // neon/future glasses or accessories
    tag: "COLLECTOR'S ITEM",
    colors: ["#FACC15"],
    sizes: ["OS"]
  },
  {
    id: "stickers-04",
    name: "Holographic Decal Sticker Pack",
    price: 99,
    image: "https://images.unsplash.com/photo-1572375995301-40164f1fd0db?auto=format&fit=crop&w=400&q=80", // stickers/decals
    tag: "PACK OF 12",
    colors: ["Multi-chromic"],
    sizes: ["OS"]
  }
];

export default function MerchTab({ registration, onOpenRegister }: { registration: Registration | null; onOpenRegister: () => void }) {
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({
    "jersey-01": "L",
    "hoodie-02": "L"
  });
  const [quantities, setQuantities] = useState<Record<string, number>>({
    "jersey-01": 1,
    "hoodie-02": 1,
    "glasses-03": 1,
    "stickers-04": 1
  });
  
  // Successful voucher code state
  const [activeVoucher, setActiveVoucher] = useState<{
    code: string;
    itemName: string;
    size: string;
    qty: number;
    total: number;
  } | null>(null);

  const handleSizeSelect = (itemId: string, size: string) => {
    setSelectedSizes(prev => ({ ...prev, [itemId]: size }));
  };

  const handleQtyChange = (itemId: string, diff: number) => {
    setQuantities(prev => {
      const current = prev[itemId] || 1;
      const next = Math.max(1, current + diff);
      return { ...prev, [itemId]: next };
    });
  };

  const handleClaimMerch = (item: MerchItem) => {
    if (!registration) {
      onOpenRegister();
      return;
    }

    const qty = quantities[item.id] || 1;
    const size = selectedSizes[item.id] || "OS";
    const total = item.price * qty;
    const randCode = `SINU-MRCH-${Math.floor(1000 + Math.random() * 9000)}-${registration.ticketCode.split("-")[1] || "NU"}`;

    // Create a voucher and set as active
    setActiveVoucher({
      code: randCode,
      itemName: item.name,
      size,
      qty,
      total
    });
  };

  return (
    <div className="space-y-12 animate-fade-in" id="merch-tab-container">
      {/* Intro and subtitle */}
      <div className="space-y-2 text-left border-b border-zinc-850 pb-6">
        <h2 className="font-logo font-black text-2xl sm:text-4xl text-white uppercase tracking-widest">
          CYBERNETIC MERCH BAR
        </h2>
        <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest leading-relaxed">
          Unlock limited edition siNUsoid apparel & technical collectibles. Claim with your registration.
        </p>
      </div>

      {activeVoucher && (
        <div className="bg-[#080310] border-2 border-yellow-400 p-6 rounded-lg max-w-xl mx-auto space-y-4 shadow-[0_0_25px_rgba(250,204,21,0.25)] relative text-left">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-yellow-400/10 border border-yellow-400/20 text-yellow-400 mb-2">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <h3 className="font-logo font-black text-lg text-white uppercase tracking-wider">
            VOUCHER SECURED SUCCESSFULLY!
          </h3>
          <p className="text-xs text-zinc-400 leading-relaxed font-mono">
            We have generated a digital voucher and linked it to your registration <span className="text-yellow-400 font-semibold">{registration?.ticketCode}</span>.
            Present this code at the **Campus Merch Desk (Ground Level, Block C)** during the festival to pay and pick up your gear.
          </p>

          <div className="bg-zinc-950 p-4 rounded border border-zinc-800 font-mono space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-zinc-500">ITEM:</span>
              <span className="text-zinc-200 font-bold uppercase">{activeVoucher.itemName}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-zinc-500">SIZE / QUANTITY:</span>
              <span className="text-zinc-200 uppercase">{activeVoucher.size} / {activeVoucher.qty} Unit(s)</span>
            </div>
            <div className="flex justify-between text-xs border-t border-zinc-900 pt-2">
              <span className="text-zinc-500">TOTAL DUE (INR):</span>
              <span className="text-yellow-400 font-black">₹{activeVoucher.total}</span>
            </div>
            <div className="flex flex-col items-center justify-center bg-yellow-400/5 border border-dashed border-yellow-400/30 p-3 mt-4 rounded">
              <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-1">CLAIM VOUCHER CODE</span>
              <span className="text-lg font-black text-yellow-400 tracking-wider">{activeVoucher.code}</span>
            </div>
          </div>

          <button
            onClick={() => setActiveVoucher(null)}
            className="w-full py-2.5 bg-zinc-900 border border-zinc-800 hover:border-zinc-700 rounded text-xs font-mono font-bold text-zinc-300 hover:text-white transition-all cursor-pointer uppercase text-center"
          >
            Keep Browsing Store
          </button>
        </div>
      )}

      {/* Merch Catalog Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {MERCH_ITEMS.map((item) => {
          const sizeSelected = selectedSizes[item.id] || "L";
          const qty = quantities[item.id] || 1;
          const isMultisize = item.sizes.length > 1;

          return (
            <div 
              key={item.id} 
              className="bg-[#121214] border border-zinc-850 hover:border-yellow-400/20 transition-all duration-300 rounded overflow-hidden flex flex-col justify-between group shadow-xl"
              id={`merch-card-${item.id}`}
            >
              {/* Image container */}
              <div className="w-full h-56 relative overflow-hidden bg-zinc-950">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121214] via-transparent to-transparent opacity-40" />
                <span className="absolute top-3 left-3 text-[8px] font-mono uppercase font-black tracking-widest px-2.5 py-1 rounded bg-yellow-400 text-black shadow font-bold">
                  {item.tag}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4 text-left">
                <div className="space-y-1">
                  <h3 className="font-logo font-black text-sm uppercase tracking-wider text-white group-hover:text-yellow-400 transition-colors line-clamp-1">
                    {item.name}
                  </h3>
                  <p className="text-yellow-400 font-mono font-black text-sm">
                    ₹{item.price} <span className="text-[10px] text-zinc-500 font-normal font-sans">incl. GST</span>
                  </p>
                </div>

                {/* Size select (if multi-size) */}
                {isMultisize && (
                  <div className="space-y-1.5">
                    <span className="text-[9px] font-mono text-zinc-500 font-bold uppercase tracking-widest">Select Size</span>
                    <div className="flex gap-2">
                      {item.sizes.map((sz) => (
                        <button
                          key={sz}
                          onClick={() => handleSizeSelect(item.id, sz)}
                          className={`h-7 w-7 rounded border text-[10px] font-mono font-bold flex items-center justify-center transition-all cursor-pointer ${
                            sizeSelected === sz
                              ? "bg-yellow-400 border-yellow-400 text-black shadow-md"
                              : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white"
                          }`}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Qty and Actions */}
                <div className="space-y-3 pt-2 border-t border-zinc-850/50">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-zinc-500 font-mono uppercase font-bold">Quantity</span>
                    <div className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 rounded px-1.5 py-0.5">
                      <button 
                        onClick={() => handleQtyChange(item.id, -1)}
                        className="text-zinc-500 hover:text-white px-1.5 font-bold cursor-pointer"
                      >
                        -
                      </button>
                      <span className="font-mono text-zinc-200 px-1 font-bold">{qty}</span>
                      <button 
                        onClick={() => handleQtyChange(item.id, 1)}
                        className="text-zinc-500 hover:text-white px-1.5 font-bold cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={() => handleClaimMerch(item)}
                    className="w-full py-2.5 bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 hover:border-yellow-400/30 text-zinc-200 hover:text-yellow-400 rounded text-xs font-mono font-bold transition-all cursor-pointer uppercase text-center flex items-center justify-center gap-2"
                  >
                    <ShoppingCart className="h-3.5 w-3.5 shrink-0" />
                    {registration ? "Add to Cart" : "Register to Pre-order"}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
