import { Routes, Route, useLocation } from "react-router-dom";
import Nav from "./components/Nav";
import Home from "./pages/Home";
import { Events } from "./pages/Events";
import Technical from "./events/Technical.jsx";
import Cultural from "./events/Cultural.jsx";
import Esports from "./events/Esports.jsx";
import ArtCraft from "./events/ArtCraft.jsx";
import FrameFocus from "./events/FrameFocus.jsx";
import { Core } from "./pages/Core.jsx";
import { Footer } from "./components/Footer.jsx";
import {
  AboutUs,
  ContactUs,
  PrivacyPolicy,
  RefundPolicy,
  TermsAndConditions,
} from "./pages/BusinessPages.jsx";
import Devs from "./pages/Devs";
import Timeline from "./pages/Timeline";
import Archives from "./pages/Archives";
import { useEffect } from "react";
import { pageview } from "./analytics";
import TransitionComponent from "./components/Transition.jsx";
import { TransitionProvider } from "./context/transition.jsx";
import { PopupProvider } from "./context/popup.jsx";
import Lenis from "@studio-freight/lenis";

function App() {
  const location = useLocation();
  const routes = [
    { path: "/", Component: Home },
    { path: "/events", Component: Events },
    { path: "/technical", Component: Technical },
    { path: "/cultural", Component: Cultural },
    { path: "/art-craft", Component: ArtCraft },
    { path: "/frame-focus", Component: FrameFocus },
    { path: "/esports", Component: Esports },
    { path: "/core", Component: Core },
    { path: "/timeline", Component: Timeline },
    { path: "/archives", Component: Archives },
    { path: "/devs", Component: Devs },
    { path: "/about-us", Component: AboutUs },
    { path: "/contact-us", Component: ContactUs },
    { path: "/privacy-policy", Component: PrivacyPolicy },
    { path: "/terms-and-conditions", Component: TermsAndConditions },
    { path: "/refund-policy", Component: RefundPolicy },
  ];

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
      smoothTouch: false,
      lerp: 0.08,
    });

    let frameId;

    const raf = (time) => {
      lenis.raf(time);
      frameId = requestAnimationFrame(raf);
    };

    frameId = requestAnimationFrame(raf);

    return () => {
      if (frameId) {
        cancelAnimationFrame(frameId);
      }
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    pageview(location.pathname);
  }, [location]);

  return (
    <>
      <PopupProvider>
        <Nav />
          <TransitionProvider>
            <Routes>
              {routes.map(({ path, Component }) => (
                <Route
                  key={path}
                  path={path}
                  element={
                    <TransitionComponent>
                      <>
                        <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-[9999] overflow-hidden">
                          <img
                            src="/images/left-door.jpg"
                            className="absolute top-0 left-0 w-[50vw] h-full object-cover object-right door left-door translate-x-[-100%]"
                          />
                          <img
                            src="/images/right-door.jpg"
                            className="absolute top-0 left-[50%] w-[50vw] h-full object-cover object-left door right-door translate-x-[100%]"
                          />
                        </div>
                        {Component && <Component />}
                      </>
                    </TransitionComponent>
                  }
                />
              ))}
            </Routes>
          </TransitionProvider>
          <Footer />
      </PopupProvider>
    </>
  );
}

export default App;
