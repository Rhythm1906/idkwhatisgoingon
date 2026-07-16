"use client";
/* eslint-disable @next/next/no-img-element */
// The history-section logo cards load real static files from /public/history-logos
// (previously these were ~360KB of base64 PNGs embedded directly in this file,
// which bloated the JS bundle and couldn't be cached or lazy-loaded by the
// browser). Plain <img> tags are kept because these slides are built and
// swapped imperatively by the Swiper library, not re-rendered by React.

import { useEffect } from "react";
import { ABOUT_CSS } from "./styles";
import { loadScript, initSceneScripts, initHistoryCarousel } from "./scene";

const THREE_SRC = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";
const SWIPER_SRC = "https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js";

export default function AboutClient() {
  useEffect(() => {
    let cancelled = false;
    let stopScene: (() => void) | undefined;
    let stopCarousel: (() => void) | undefined;
    let carouselObserver: IntersectionObserver | undefined;

    // three.js is needed immediately for the hero mascot, so load it right away.
    loadScript(THREE_SRC).then(() => {
      if (cancelled) return;
      stopScene = initSceneScripts();
    });

    // Swiper (~150KB+) is only needed once the person scrolls down to the
    // history carousel, so defer downloading/parsing/executing it until that
    // section is about to enter the viewport instead of blocking it on mount.
    const historyEl = document.getElementById("history");
    const startCarousel = () => {
      loadScript(SWIPER_SRC).then(() => {
        if (cancelled) return;
        stopCarousel = initHistoryCarousel();
      });
    };

    if (historyEl && "IntersectionObserver" in window) {
      carouselObserver = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            carouselObserver?.disconnect();
            startCarousel();
          }
        },
        { rootMargin: "600px 0px" } // start loading well before it's on screen
      );
      carouselObserver.observe(historyEl);
    } else {
      startCarousel();
    }

    return () => {
      cancelled = true;
      carouselObserver?.disconnect();
      stopScene?.();
      stopCarousel?.();
    };
  }, []);

  return (
    <>
      <link
        rel="stylesheet"
        href="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Inter:wght@300;400;600&display=swap"
        rel="stylesheet"
      />
      <style>{ABOUT_CSS}</style>

      <canvas id="c"></canvas>

      <section className="hero" id="hero">
        <iframe className="hero-bg" src="https://my.spline.design/cybermannequin-s2WWrkan4DTjugZuz5ocYNYG/" frameBorder="0" width="100%" height="100%" title="Hero 3D background"></iframe>
        <div className="hero-content">
          <a className="hero-cta" href="#history">Explore Our Journey</a>
        </div>
      </section>

      {/* HISTORY OF SINUSOID SECTION */}
      <div className="history-atmosphere" id="history">
      <canvas id="starfield-canvas"></canvas>
      <section className="history-section">
        <canvas id="lightfall-canvas"></canvas>
        <div className="history-inner">
          <div className="hist-swiper-wrap">
            <div className="swiper hist-swiper">
              <div className="swiper-wrapper">
                <div className="swiper-slide"><div className="hist-card"><div className="hist-card-logo-wrap"><img className="hist-card-logo-img" src="/history-logos/logo-1.webp" width="150" height="88" alt="siNUsoid V1 logo" loading="lazy" decoding="async" /></div><div className="hist-card-dot"></div><div className="hist-card-ver">V1</div></div></div>
                <div className="swiper-slide"><div className="hist-card"><div className="hist-card-logo-wrap"><img className="hist-card-logo-img" src="/history-logos/logo-2.webp" width="150" height="88" alt="siNUsoid V2 logo" loading="lazy" decoding="async" /></div><div className="hist-card-dot"></div><div className="hist-card-ver">V2</div></div></div>
                <div className="swiper-slide"><div className="hist-card"><div className="hist-card-logo-wrap"><img className="hist-card-logo-img" src="/history-logos/logo-3.webp" width="150" height="88" alt="siNUsoid V3 logo" loading="lazy" decoding="async" /></div><div className="hist-card-dot"></div><div className="hist-card-ver">V3</div></div></div>
                <div className="swiper-slide"><div className="hist-card"><div className="hist-card-logo-wrap"><img className="hist-card-logo-img" src="/history-logos/logo-4.webp" width="150" height="88" alt="siNUsoid V4 logo" loading="lazy" decoding="async" /></div><div className="hist-card-dot"></div><div className="hist-card-ver">V4</div></div></div>
                <div className="swiper-slide"><div className="hist-card"><div className="hist-card-logo-wrap"><img className="hist-card-logo-img" src="/history-logos/logo-5.webp" width="150" height="88" alt="siNUsoid V5 logo" loading="lazy" decoding="async" /></div><div className="hist-card-dot"></div><div className="hist-card-ver">V5</div></div></div>
                <div className="swiper-slide"><div className="hist-card"><div className="hist-card-logo-wrap"><img className="hist-card-logo-img" src="/history-logos/logo-6.webp" width="150" height="88" alt="siNUsoid V6 logo" loading="lazy" decoding="async" /></div><div className="hist-card-dot"></div><div className="hist-card-ver">V6</div></div></div>
                <div className="swiper-slide"><div className="hist-card"><div className="hist-card-logo-wrap"><img className="hist-card-logo-img" src="/history-logos/logo-7.webp" width="150" height="88" alt="siNUsoid V7 logo" loading="lazy" decoding="async" /></div><div className="hist-card-dot"></div><div className="hist-card-ver">V7</div></div></div>
                <div className="swiper-slide"><div className="hist-card"><div className="hist-card-logo-wrap"><img className="hist-card-logo-img" src="/history-logos/logo-8.webp" width="150" height="88" alt="siNUsoid V8 logo" loading="lazy" decoding="async" /></div><div className="hist-card-dot"></div><div className="hist-card-ver">V8</div></div></div>
                <div className="swiper-slide"><div className="hist-card"><div className="hist-card-logo-wrap"><img className="hist-card-logo-img" src="/history-logos/logo-9.webp" width="150" height="88" alt="siNUsoid V9 logo" loading="lazy" decoding="async" /></div><div className="hist-card-dot"></div><div className="hist-card-ver">V9</div></div></div>
                <div className="swiper-slide"><div className="hist-card"><div className="hist-card-logo-wrap"><img className="hist-card-logo-img" src="/history-logos/logo-10.webp" width="150" height="88" alt="siNUsoid vX logo" loading="lazy" decoding="async" /></div><div className="hist-card-dot"></div><div className="hist-card-ver">vX</div></div></div>
              </div>
              <div className="swiper-pagination"></div>
            </div>
          </div>
          <div className="history-text">
            <h2>HISTORY OF SINUSOID</h2>
            <p>siNUsoid isn&apos;t just a tech fest. It&apos;s a celebration of innovation, creativity, and community — a place where bright minds, future leaders, and tech enthusiasts unite. With thrilling competitions, engaging workshops and new ideas every year, siNUsoid v10 promises to be bigger and better than ever. Whether you&apos;re here to explore, learn or just enjoy, this is your chance to step into the world of technology and create memories you will never forget.</p>
          </div>
        </div>
      </section>
      </div>


      {/* Meet the Core */}
      <section className="tc-section" id="core">
        <canvas className="tc-antigravity-canvas" id="tcAntiGravityCanvas"></canvas>
        <div className="tc-header">
          <h2>MEET THE <span className="g">CORE</span></h2>
          <p>Please join us in congratulating the siNUsoid v10 Core Team — nine departments, one mission: to bring siNUsoid v10 to life.</p>
        </div>
        <div className="tc-grid-wrap">
          <div className="tc-grid" id="tcGrid"></div>
        </div>
      </section>
    </>
  );
}
