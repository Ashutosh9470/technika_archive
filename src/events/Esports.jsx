import { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getEventKeyById } from "../lib/eventIds.js";

const events = [
  {
    key: "real_cricket",
    title: "Real Cricket 24",
    desc: "Online & On-site event — Organized directly by Krafton. Experience the thrill of cricket on your mobile screen. On-spot registration available. Venue: As per schedule.",
    img: "https://i.ibb.co/TxYBp5RS/real-cricket.png",
    participation: "Solo",
    fee: "Free to Register",
    allowedModes: ["solo"],
  },
  {
    key: "bgmi",
    title: "BGMI",
    desc: "Online & On-site event — Organized directly by Krafton. Battle it out with your squad. On-spot registration available. Venue: As per schedule.",
    img: "https://i.ibb.co/TDFZ0Ynh/bgmi.png",
    participation: "Team (2–4 participants)",
    fee: "Free to Register",
    allowedModes: ["group"],
    groupMinTotal: 2,
    groupMaxTotal: 4,
  },
  {
    key: "valorant",
    title: "Valorant",
    desc: "Online event — Compete in Valorant with your team and dominate the bracket with crisp aim and smart utility. Venue: As per schedule.",
    img: "https://i.ibb.co/XxsNk7TB/valo.png",
    participation: "Team (2–5 participants)",
    fee: "₹249 per team",
    allowedModes: ["group"],
    groupMinTotal: 2,
    groupMaxTotal: 5,
  },
  {
    key: "fifa",
    title: "FIFA",
    desc: "Offline event — FIFA matches. On-site registration. Venue: As per schedule.",
    img: "https://i.ibb.co/FkdFRmMS/fifa.png",
    participation: "On-Spot (Solo)",
    fee: "On-spot",
    allowedModes: ["solo"],
    onSiteRegistration: true,
  },
  {
    key: "tekken",
    title: "Tekken",
    desc: "Offline event — Tekken matches. On-site registration. Venue: As per schedule.",
    img: "https://i.ibb.co/6cXDVn7L/tekken.png",
    participation: "On-Spot (Solo)",
    fee: "On-spot",
    allowedModes: ["solo"],
    onSiteRegistration: true,
  },
];

export default function Esports() {
  const [active, setActive] = useState(0);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const sliderRef = useRef(null);
  const cardRef = useRef(null);

  useEffect(() => {
    const keyParam = searchParams.get("eventKey");
    const idParam = searchParams.get("eventId");
    const resolvedKey = keyParam || getEventKeyById(idParam);
    if (!resolvedKey) return;

    const idx = events.findIndex((e) => e.key === resolvedKey);
    if (idx >= 0 && idx !== active) setActive(idx);
  }, [active, searchParams]);

  useEffect(() => {
    if (!sliderRef.current || !cardRef.current) return;

    const slider = sliderRef.current;
    const activeCard = slider.children[active];

    const sliderWidth = slider.offsetWidth;
    const cardWidth = activeCard.offsetWidth;
    const cardLeft = activeCard.offsetLeft;

    const scrollPosition = cardLeft - sliderWidth / 2 + cardWidth / 2;

    slider.scrollTo({
      left: scrollPosition,
      behavior: "smooth",
    });
  }, [active]);

  const next = () => {
    setActive((prev) => (prev + 1) % events.length);
  };

  const prev = () => {
    setActive((prev) => (prev === 0 ? events.length - 1 : prev - 1));
  };

  return (
    <div
      className="min-h-screen text-white px-6 py-12 overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: "url('./images/events.png')",
      }}
    >
      <button
        onClick={() => navigate("/events")}
        className="fixed 
        top-30 left-4        
        sm:top-6 sm:left-6  
        lg:top-20 lg:left-20
        z-50 
        flex items-center gap-2 
        hover:bg-black 
        text-white bg-black/30 backdrop-blur-xl
        px-3 py-2 sm:px-4 sm:py-2 
        rounded-lg 
        transition-all duration-250 shadow-md
        text-sm sm:text-base cursor-pointer active:scale-95 active:opacity-90 hover:border-red-500/70 border border-transparent"
      >
        ← Back
      </button>

      <h1 className="text-4xl font-bold mt-20 text-center text-white-500 mb-16">
        ESPORTS EVENTS
      </h1>

      <div className="mt-10 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center bg-black/80 rounded-3xl p-8">
        <div className="rounded-2xl overflow-hidden">
          <AnimatePresence mode="wait">
            <Motion.img
              key={events[active].img}
              src={events[active].img}
              alt={events[active].title}
              className="w-full h-[260px] object-cover"
              initial={{ opacity: 0.4, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
              loading="lazy"
              decoding="async"
            />
          </AnimatePresence>
        </div>

        <AnimatePresence mode="wait">
          <Motion.div
            key={events[active].title}
            className="h-full flex flex-col"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <h2 className="text-3xl text-white font-bold mb-3">{events[active].title}</h2>

            <div className="flex-1 overflow-y-auto pr-2">

              <p className="text-white mb-10">
                {events[active].desc
                  .replace(/\s*On-(?:site|spot) registration[^.]*\./gi, "")
                  .split(/\s+Venue:\s*/i)[0]
                  .trim()}
              </p>

            </div>

            <div className="flex items-center justify-end gap-6">
              <div className="flex items-center justify-between gap-6 w-full sm:w-auto">
                <div className="flex items-end gap-2 text-white/60">
                  <span className="text-xl font-semibold text-white">
                    {String(active + 1).padStart(2, "0")}
                  </span>
                  <span className="text-xs uppercase tracking-[0.3em]">
                    / {String(events.length).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={prev}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/10 backdrop-blur transition hover:bg-white hover:text-black cursor-pointer hover:shadow-[0_0_18px_rgba(255,255,255,0.55)] active:scale-95 active:opacity-90"
                    aria-label="Previous event"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    onClick={next}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-red-500/70 bg-red-600/90 backdrop-blur transition hover:bg-red-500 hover:shadow-[0_0_18px_rgba(255,0,64,0.55)] cursor-pointer active:scale-95 active:opacity-90"
                    aria-label="Next event"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </Motion.div>
        </AnimatePresence>
      </div>

      <div className="relative flex justify-center max-w-7xl mx-auto mb-24">
        <div
          ref={sliderRef}
          className="flex gap-6 px-6 sm:px-10 lg:px-20 overflow-hidden items-center h-[300px] scroll-smooth"
        >
          {events.map((event, index) => {
            const isActive = index === active;

            return (
              <div
                key={event.key}
                ref={isActive ? cardRef : null}
                onClick={() => setActive(index)}
                className={`relative cursor-pointer transition-all duration-300 rounded-xl overflow-hidden flex-shrink-0
                ${isActive
                    ? "scale-110 z-20 shadow-[0_0_35px_#ff0000]"
                    : "scale-90 opacity-50"
                  }
                w-[170px] h-[240px]`}
              >
                <img
                  src={event.img}
                  alt={event.title}
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />

                <div className="absolute bottom-0 w-full p-2 bg-black/40">
                  <h2 className="text-s font-bold text-white">{event.title}</h2>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
