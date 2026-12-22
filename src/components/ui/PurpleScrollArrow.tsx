import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowDown } from "lucide-react";

export default function PurpleScrollArrow() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 24,
    restDelta: 0.001,
  });

  const [percent, setPercent] = useState(0);
  const [isNearBottom, setIsNearBottom] = useState(false);

  useEffect(() => {
    const unsubscribe = smoothProgress.on("change", (latest) => {
      const p = Math.round(latest * 100);
      setPercent(p);
      setIsNearBottom(latest > 0.88);
    });
    return () => unsubscribe();
  }, [smoothProgress]);

  // Position along vertical track
  const trackTop = useTransform(
    smoothProgress,
    [0, 1],
    ["0%", "calc(100% - 48px)"]
  );

  // Rotation from 0deg (pointing down) to 180deg (pointing up near bottom)
  const arrowRotation = useTransform(smoothProgress, [0, 0.85, 0.98], [0, 0, 180]);

  const handleClick = () => {
    if (isNearBottom) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      window.scrollBy({ top: window.innerHeight * 0.8, behavior: "smooth" });
    }
  };

  return (
    <aside
      aria-label="Scroll Progress Indicator"
      className="fixed right-3 sm:right-6 top-24 bottom-24 z-50 flex items-center pointer-events-none select-none"
    >
      {/* Vertical Rail / Track Line */}
      <div className="relative h-full w-2 flex justify-center items-center">
        {/* Track background */}
        <div className="absolute inset-y-0 w-1 bg-purple-950/20 dark:bg-purple-900/30 rounded-full border border-purple-500/20 backdrop-blur-xs" />
        
        {/* Active vibrant purple fill trail */}
        <motion.div
          className="absolute top-0 w-1 bg-gradient-to-b from-purple-400 via-purple-600 to-indigo-600 rounded-full shadow-[0_0_10px_rgba(124,58,237,0.7)]"
          style={{ height: trackTop }}
        />

        {/* Vibrant Purple Floating Arrow Badge */}
        <motion.div
          className="absolute left-1/2 -translate-x-1/2 pointer-events-auto"
          style={{ top: trackTop }}
        >
          <button
            onClick={handleClick}
            type="button"
            title={isNearBottom ? "Scroll back to top" : "Scroll down"}
            className="group relative flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-violet-500 via-purple-600 to-indigo-700 text-white shadow-[0_0_24px_rgba(124,58,237,0.65),0_4px_16px_rgba(0,0,0,0.25)] ring-2 ring-purple-300/40 hover:ring-purple-200 hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer focus:outline-none focus:ring-4 focus:ring-purple-400/50"
          >
            {/* Ambient Purple Glow / Pulse Effect */}
            <span className="absolute -inset-1 rounded-full bg-purple-500/35 blur-md group-hover:bg-purple-400/55 transition-all duration-300 animate-pulse pointer-events-none" />

            {/* Percentage Badge Tooltip */}
            <span className="absolute right-full mr-3 px-2.5 py-1 text-xs font-medium font-[family-name:var(--font-body)] tracking-wide rounded-[var(--radius-button)] bg-purple-950/90 text-purple-100 border border-purple-500/30 shadow-xl backdrop-blur-md whitespace-nowrap opacity-0 group-hover:opacity-100 sm:opacity-90 transition-opacity duration-200 pointer-events-none">
              {percent}% {isNearBottom ? "• Top" : ""}
            </span>

            {/* Rotating Vibrant Purple Arrow Icon */}
            <motion.div
              style={{ rotate: arrowRotation }}
              className="relative z-10 flex items-center justify-center text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]"
            >
              <ArrowDown className="w-5 h-5 stroke-[2.5]" />
            </motion.div>
          </button>
        </motion.div>
      </div>
    </aside>
  );
}
