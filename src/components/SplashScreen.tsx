import React, { useEffect, useState, useRef } from "react";
import { GraduationCap } from "lucide-react";

interface SplashScreenProps {
  onComplete: () => void;
  isAuthenticated?: boolean;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete, isAuthenticated }) => {
  const [fadeOut, setFadeOut] = useState(false);
  const onCompleteRef = useRef(onComplete);
  const isAuthenticatedRef = useRef(isAuthenticated);

  // Keep refs updated with latest props without re-triggering timers
  useEffect(() => {
    onCompleteRef.current = onComplete;
    isAuthenticatedRef.current = isAuthenticated;
  }, [onComplete, isAuthenticated]);

  useEffect(() => {
    console.log("[Splash] mounted");
    console.log("[Splash] starting authentication check");

    const initialAuth = isAuthenticatedRef.current;
    console.log("[Splash] authentication result:", initialAuth ? "authenticated" : "unauthenticated");

    // Fade out animation at 1.4 seconds
    const fadeTimer = setTimeout(() => {
      setFadeOut(true);
    }, 1400);

    // Guaranteed splash completion at 1.8 seconds timeout
    const completeTimer = setTimeout(() => {
      console.log("[Splash] timeout reached");
      const currentAuth = isAuthenticatedRef.current;
      if (currentAuth) {
        console.log("[Splash] navigating to main application");
      } else {
        console.log("[Splash] navigating to login");
      }

      if (onCompleteRef.current) {
        onCompleteRef.current();
      }
    }, 1800);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(completeTimer);
    };
  }, []); // Run ONCE on mount so timers are never cancelled or stuck by re-renders

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0B1220] text-[#F8FAFC] p-6 transition-all duration-500 font-sans selection:bg-[#2563EB] selection:text-white ${
        fadeOut ? "opacity-0 scale-98 pointer-events-none" : "opacity-100 scale-100"
      }`}
    >
      {/* Background Soft Ambient Blue Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#3B82F6]/15 blur-[120px] rounded-full pointer-events-none" />

      {/* Centered Brand Content */}
      <div className="relative z-10 flex flex-col items-center text-center space-y-5">
        {/* Logo Badge */}
        <div className="p-4 bg-gradient-to-tr from-[#1D4ED8] to-[#2563EB] rounded-2xl shadow-xl shadow-[#2563EB]/25 border border-[#60A5FA]/30 text-white">
          <GraduationCap className="h-10 w-10 stroke-[2]" />
        </div>

        {/* Brand Title & Tagline */}
        <div className="space-y-1.5">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F8FAFC] flex items-center justify-center gap-2">
            Data<span className="text-[#3B82F6]">Stride</span>
          </h1>
          <p className="text-[#60A5FA] text-xs font-semibold tracking-widest uppercase">
            Analyze to Actualize
          </p>
        </div>

        {/* Minimal Pulse Line Indicator */}
        <div className="w-16 h-0.5 bg-[#1E293B] rounded-full overflow-hidden mt-3">
          <div className="w-full h-full bg-[#3B82F6] animate-pulse" />
        </div>
      </div>
    </div>
  );
};
