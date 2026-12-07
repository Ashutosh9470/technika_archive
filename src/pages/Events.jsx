
import React, { useState } from "react";
import { motion as Motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import BrowserWarningModal from "../components/BrowserWarningModal.jsx";

const heroes = [
  {
    id: 1,
    name: "Technical",
    img: "https://i.ibb.co/sBzJtz7/Technical-Events-1.png",
    route: "/technical",
  },
  {
    id: 2,
    name: "Cultural",
    img: "https://i.ibb.co/ycVs5kVY/Cultural-Events-1.png",
    route: "/cultural",
  },
  {
    id: 3,
    name: "Art & Craft",
    img: "https://i.ibb.co/Dg1Kt2Dq/Art-Craft-1.png",
    route: "/art-craft",
  },
  {
    id: 4,
    name: "Frame & Focus",
    img: "https://i.ibb.co/gZD2XGcq/Frame-focous-1.png",
    route: "/frame-focus",
  },
  {
    id: 5,
    name: "Esports",
    img: "https://i.ibb.co/5g8T7CKZ/Esports-1.png",
    route: "/esports",
  },
];
export function Events() {
  const [active, setActive] = useState(null);
  const navigate = useNavigate();

  return (
    <>
      <BrowserWarningModal />
      <div className="min-h-screen bg-black px-6 pt-24 max-md:mt-8">
        <div>
          <div className="mx-auto max-w-6xl w-full rounded-2xl overflow-hidden border border-red-500/20 bg-black/60 shadow-[0_0_40px_rgba(239,68,68,0.45)]">
            <div className="marquee py-2.5">
              <div className="marquee__track">
                <div className="marquee__content px-6 text-xs sm:text-sm uppercase tracking-[0.35em] text-white/85">
                  Prize Pool of Events: 5 Lakhs+ <span className="mx-6 text-white/30">•</span> Prize Pool of Events: 5 Lakhs+ <span className="mx-6 text-white/30">•</span> Prize Pool of Events: 5 Lakhs+
                </div>
                <div
                  className="marquee__content px-6 text-xs sm:text-sm uppercase tracking-[0.35em] text-white/85"
                  aria-hidden="true"
                >
                  Prize Pool of Events: 5 Lakhs+ <span className="mx-6 text-white/30">•</span> Prize Pool of Events: 5 Lakhs+ <span className="mx-6 text-white/30">•</span> Prize Pool of Events: 5 Lakhs+
                </div>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-4 text-center text-sm text-white/55">
          Select an event to view its details and available rules. Separate
          downloadable rulebook files are not available on this website.
        </p>

        <div className="flex items-center justify-center">
          <div className="max-w-6xl w-full mt-12">
            <h1 className="text-white text-4xl font-bold mb-12 tracking-wide text-center">Events</h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-10 justify-items-center mt-12 perspective-1000">
              {heroes.map((hero) => (
                <Motion.div
                  key={hero.id}
                  onClick={() => {
                    navigate(hero.route);
                  }}
                  initial={{ opacity: 0, y: 80, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 0, duration: 0.1 }}
                  whileHover={{
                    scale: 1,
                    y: -22,
                    rotateX: 10,
                    boxShadow: "0 0 45px rgba(239,68,68,0.65)",
                  }}
                  onHoverStart={() => setActive(hero.id)}
                  onHoverEnd={() => setActive(null)}
                  className={`relative w-full max-w-[240px] h-[380px] rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 transform-gpu lg:col-span-2 ${
                    active === hero.id
                      ? "ring-4 ring-red-500/80 shadow-[0_0_40px_rgba(239,68,68,0.45)] scale-105"
                      : "opacity-85"
                  } ${
                    hero.id === 4
                      ? "lg:col-start-2"
                      : hero.id === 5
                        ? "lg:col-start-4"
                        : ""
                  }`}
                >
                  <div className="absolute -inset-3 bg-red-800/10 blur-2xl rounded-3xl -z-10" />
                  <img
                    src={hero.img}
                    alt={hero.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                  <div className="absolute bottom-6 left-6">
                    <h2 className="text-white text-lg font-semibold tracking-wide">{hero.name}</h2>
                  </div>
                </Motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
