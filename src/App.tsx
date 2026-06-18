import React, { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useMotionTemplate,
  useTransform,
} from "motion/react";
import {
  ArrowRight,
  Upload,
  CheckCircle,
  Shield,
  Coins,
  Layers,
  Globe,
  ChevronRight,
  Compass,
  Check,
  Mail,
  Send,
  ArrowUp,
  Menu,
  X,
  Trash2,
  Database,
  Briefcase,
  Users,
  Percent,
  Award,
  Handshake,
} from "lucide-react";

import { IslamicMicrofinanceNetwork } from "./components/IslamicMicrofinanceNetwork";
import ParticleBackground from "./components/ParticleBackground";

import imgHazineWearLogo from "./assets/images/hazine_wear_logo.png";
import imgRwaTech from "./assets/images/rwa_tech_1781601416172.jpg";
import imgRwaCoaching from "./assets/images/rwa_coaching_1781601482038.jpg";
import imgRwaAgri from "./assets/images/rwa_agri_1781601430277.jpg";
import imgRwaLivestock from "./assets/images/rwa_livestock_1781601445697.jpg";
import imgRwaRetail from "./assets/images/rwa_retail_1781601462796.jpg";
import imgCyberpunkBlueMosque from "./assets/images/cyberpunk_blue_mosque_1781697164489.jpg";

// --- INTERACTIVE GEOMETRIC PLACEHOLDER UTILITY ---
// Allows clicking or dragging to upload custom artwork inside placeholders for live previewing!
const AnimatedCounter = ({
  value,
  prefix = "",
  suffix = "",
  duration = 0.8,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp = -1;
    let animationFrameId: number;

    const step = (timestamp: number) => {
      if (startTimestamp === -1) startTimestamp = timestamp;
      const progress = Math.min(
        (timestamp - startTimestamp) / (duration * 1000),
        1,
      );
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeProgress * value));

      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(step);
      } else {
        setCount(value);
      }
    };

    animationFrameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(animationFrameId);
  }, [value, duration]);

  return (
    <span>
      {prefix}
      {count}
      {suffix}
    </span>
  );
};

const GeometricPlaceholder = ({
  label,
  id,
  className = "",
  aspectRatio = "aspect-square",
}: {
  label: string;
  id: string;
  className?: string;
  aspectRatio?: string;
}) => {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setImageSrc(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const clearImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImageSrc(null);
  };

  return (
    <div
      id={`placeholder-${id}`}
      className={`relative rounded-xl overflow-hidden cursor-pointer select-none transition-all duration-500 bg-neutral-950/90 border border-purple-500/10 hover:border-purple-500/40 group flex flex-col justify-center items-center p-6 animate-hologram-pulse will-change-[transform,opacity] ${aspectRatio} ${className}`}
      onClick={() => fileInputRef.current?.click()}
    >
      {/* Scanline Overlay Effect */}
      <div className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-30 animate-scanline pointer-events-none z-20"></div>

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />

      {imageSrc ? (
        <div className="absolute inset-0 w-full h-full">
          <img
            src={imageSrc}
            alt="Client custom artwork mockup"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-neutral-950/40 group-hover:bg-neutral-950/20 transition-all duration-300" />
          <div className="absolute top-3 right-3 flex gap-2">
            <span className="bg-black/95 text-[9px] text-purple-300 border border-purple-500/30 px-2 py-1 rounded font-mono uppercase">
              PREVIEW ACTIVE
            </span>
            <button
              onClick={clearImage}
              className="px-2 py-1 bg-black/90 rounded border border-red-500/30 hover:border-red-500 text-[9px] text-red-200 transition-colors"
            >
              Reset
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* SVG Geometric Mesh */}
          <div className="absolute inset-0 pointer-events-none opacity-25 group-hover:opacity-40 transition-opacity overflow-hidden">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern
                  id={`grid-${id}`}
                  width="24"
                  height="24"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 24 0 L 0 0 0 24"
                    fill="none"
                    stroke="rgba(139, 92, 246, 0.08)"
                    strokeWidth="0.5"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill={`url(#grid-${id})`} />

              {/* Polar meshes matching premium visual style */}
              <circle
                cx="50%"
                cy="50%"
                r="35%"
                fill="none"
                stroke="rgba(139, 92, 246, 0.08)"
                strokeWidth="1"
                strokeDasharray="4,4"
              />
              <circle
                cx="50%"
                cy="50%"
                r="18%"
                fill="none"
                stroke="rgba(212, 175, 55, 0.06)"
                strokeWidth="1.5"
              />
              <line
                x1="10%"
                y1="10%"
                x2="90%"
                y2="90%"
                stroke="rgba(212, 175, 55, 0.04)"
                strokeWidth="1"
              />
              <line
                x1="90%"
                y1="10%"
                x2="10%"
                y2="90%"
                stroke="rgba(212, 175, 55, 0.04)"
                strokeWidth="1"
              />
            </svg>
          </div>

          <div className="z-10 text-center flex flex-col items-center">
            {/* Tech metadata grids */}
            <div className="absolute top-3 left-4 font-mono text-[9px] text-purple-400/30 tracking-wider">
              ASSET_REF: {id.toUpperCase()}
            </div>
            <div className="absolute top-3 right-4 font-mono text-[9px] text-blue-500/30 tracking-wider">
              HAZINE ARC
            </div>

            <div className="relative w-14 h-14 rounded-full border border-purple-500/10 flex items-center justify-center my-3 bg-neutral-900/60 group-hover:border-purple-500/30 group-hover:scale-105 transition-all duration-500 shadow-[inset_0_0_12px_rgba(139,92,246,0.03)] group-hover:shadow-[0_0_20px_rgba(139,92,246,0.1)]">
              <Upload className="w-5 h-5 text-purple-400/50 group-hover:text-purple-400 transition-colors" />
            </div>

            <p
              className="font-display font-medium text-xs text-neutral-300 tracking-wide mt-2 px-4 shadow-sm bg-neutral-950/50 py-1"
              style={{ borderRadius: "0.25rem" }}
            >
              {label}
            </p>
            <p className="font-mono text-[9px] text-blue-500/50 tracking-wider uppercase mt-1">
              [ 🖼️ IMAGE PLACEHOLDER ]
            </p>
          </div>
        </>
      )}
    </div>
  );
};

const HolographicAsset = ({ profileIndex }: { profileIndex: number }) => {
  return (
    <div className="relative w-full h-full min-h-[250px] flex items-center justify-center border border-purple-900/40 bg-black/40 rounded-lg p-6 overflow-hidden group animate-hologram-pulse shadow-[inset_0_0_50px_rgba(168,85,247,0.05)]">
      {/* Scanline Overlay Effect */}
      <div className="absolute left-0 right-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-30 animate-vector-scan z-10 pointer-events-none"></div>

      {/* Dynamic 3D effect background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/20 via-transparent to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-1000"></div>

      {/* Holographic Wireframe SVG */}
      <motion.svg
        viewBox="0 0 200 200"
        className="w-48 h-48 drop-shadow-[0_0_15px_rgba(168,85,247,0.4)] transition-all duration-700"
        animate={{
          rotateY: [0, 10, -10, 0],
          rotateX: [0, 5, -5, 0],
        }}
        transition={{
          duration: 10,
          ease: "linear",
          repeat: Infinity,
        }}
      >
        {/* Dynamic shape based on index */}
        {profileIndex === 0 /* Handloom */ && (
          <g stroke="none" fill="none" opacity="0.8">
            <motion.path
              d="M30,150 L170,150 L150,50 L50,50 Z"
              stroke="#a855f7"
              strokeWidth="2"
              fill="rgba(168,85,247,0.05)"
              animate={{
                strokeDasharray: ["10 10", "20 5", "10 10"],
                strokeDashoffset: [0, 100],
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            />
            <path
              d="M50,50 L50,150 M150,50 L150,150"
              stroke="#c084fc"
              strokeWidth="1"
              strokeDasharray="4,4"
            />
            <path d="M40,100 L160,100" stroke="#fcd34d" strokeWidth="1" />
            <circle
              cx="100"
              cy="100"
              r="20"
              fill="none"
              stroke="#a855f7"
              strokeWidth="2"
            />
            <circle cx="100" cy="100" r="5" fill="#fcd34d" />
          </g>
        )}
        {profileIndex === 1 /* Irrigation Kit */ && (
          <g stroke="none" fill="none" opacity="0.8">
            <motion.circle
              cx="100"
              cy="100"
              r="60"
              stroke="#a855f7"
              strokeWidth="2"
              fill="rgba(168,85,247,0.02)"
              animate={{ r: [60, 65, 60] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            <path
              d="M100,40 L100,160 M40,100 L160,100 M60,60 L140,140 M60,140 L140,60"
              stroke="#c084fc"
              strokeWidth="1"
              strokeDasharray="4,4"
            />
            <circle
              cx="100"
              cy="100"
              r="30"
              fill="none"
              stroke="#fcd34d"
              strokeWidth="1"
            />
            <motion.circle
              cx="100"
              cy="100"
              r="5"
              fill="#fcd34d"
              animate={{ scale: [1, 1.5, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </g>
        )}
        {profileIndex === 2 /* Sewing Machine */ && (
          <g stroke="none" fill="none" opacity="0.8">
            <motion.path
              d="M40,140 L160,140 L160,120 L100,120 L100,60 L40,60 Z"
              stroke="#a855f7"
              strokeWidth="2"
              fill="rgba(168,85,247,0.05)"
              animate={{ strokeOpacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <circle
              cx="140"
              cy="100"
              r="15"
              fill="none"
              stroke="#c084fc"
              strokeWidth="1"
              strokeDasharray="2,2"
            />
            <path
              d="M60,60 L60,140"
              stroke="#fcd34d"
              strokeWidth="1"
              strokeDasharray="4,4"
            />
            <motion.line
              x1="60"
              y1="120"
              x2="60"
              y2="135"
              stroke="#fcd34d"
              strokeWidth="2"
              animate={{ y1: [110, 130, 110], y2: [120, 140, 120] }}
              transition={{ duration: 0.5, repeat: Infinity }}
            />
          </g>
        )}
      </motion.svg>

      {/* Floating data streams */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute left-[20%] w-[1px] h-32 bg-gradient-to-b from-transparent via-purple-400 to-transparent opacity-20"
          animate={{ top: ["-20%", "120%"] }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear",
            delay: 0.5,
          }}
        />
        <motion.div
          className="absolute left-[80%] w-[1px] h-32 bg-gradient-to-b from-transparent via-blue-400 to-transparent opacity-20"
          animate={{ top: ["-20%", "120%"] }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "linear",
            delay: 1,
          }}
        />
        <motion.div
          className="absolute left-[50%] w-[1px] h-20 bg-gradient-to-b from-transparent via-purple-300 to-transparent opacity-20"
          animate={{ top: ["-20%", "120%"] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "linear",
            delay: 0,
          }}
        />
      </div>

      <div className="absolute top-4 left-4 font-mono text-[9px] text-purple-400/60 uppercase">
        Real-time Asset Rendering
      </div>
      <div className="absolute top-4 right-4 flex items-center gap-1.5">
        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
        <span className="font-mono text-[9px] text-emerald-500/80 uppercase">
          Active Hologram
        </span>
      </div>

      <div className="absolute bottom-4 left-0 w-full text-center">
        <div className="inline-block px-3 py-1 bg-purple-900/20 border border-purple-500/30 rounded uppercase font-mono text-[8px] text-purple-200 backdrop-blur-md">
          {profileIndex === 0 && "Asset Class: Textile Extractor Framework"}
          {profileIndex === 1 && "Asset Class: Bio-Irrigation Micro-Array"}
          {profileIndex === 2 && "Asset Class: Industrial Output Synthesizer"}
        </div>
      </div>
    </div>
  );
};

function GlowPillarCard({ index, pillar, neonColor, onClick, children }: any) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const neonColorValue =
    neonColor && neonColor.includes("indigo") ? "#6366f1" : "#10b981";

  function handleMouseMove({
    currentTarget,
    clientX,
    clientY,
  }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  const hoverBorder =
    index % 2 === 0
      ? "group-hover:border-[#6366f1]"
      : "group-hover:border-[#10b981]";

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.6,
        delay: 0.1 + index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -5 }}
      onMouseMove={handleMouseMove}
      onClick={onClick}
      className={`relative p-5 md:p-6 rounded-3xl bg-[#0d0d11] border border-gray-800/50 group transition-colors duration-300 ease-out ${hoverBorder} flex flex-col sm:flex-row gap-6 items-stretch select-none cursor-pointer will-change-[transform,opacity] overflow-hidden`}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100 mix-blend-screen"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              400px circle at ${mouseX}px ${mouseY}px,
              ${neonColorValue}30,
              transparent 80%
            )
          `,
        }}
      />
      {children}
    </motion.div>
  );
}

function HologramHUD() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isGlitching, setIsGlitching] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const holyTexts = [
    {
      arabic: "يَمْحَقُ اللَّهُ الرِّبَا وَيُرْبِي الصَّدَقَاتِ",
      english: '"Allah destroys interest and gives increase for charities."',
      ref: "// SOURCE_REF: QURAN_AL-BAQARAH_[2:276] //",
    },
    {
      arabic: "كُلُّ قَرْضٍ صَدَقَةٌ",
      english: '"Every benevolent loan given is recorded as a charity."',
      ref: "// SOURCE_REF: HADITH_AL-MU'JAM_AL-AWSAT //",
    },
    {
      arabic: "فَأْذَنُوا بِحَرْبٍ مِّنَ اللَّهِ وَرَسُولِهِ",
      english: '"Then be informed of a war from Allah and His Messenger."',
      ref: "// SOURCE_REF: QURAN_AL-BAQARAH_[2:279] //",
    },
    {
      arabic: "لَا تَظْلِمُونَ وَلَا تُظْلَمُونَ",
      english: '"You do no wrong, nor are you wronged."',
      ref: "// SOURCE_REF: QURAN_AL-BAQARAH_[2:279] //",
    },
  ];

  const triggerSync = () => {
    setIsGlitching(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % holyTexts.length);
      setIsGlitching(false);
    }, 250);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      triggerSync();
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  function handleMouseMove({
    currentTarget,
    clientX,
    clientY,
  }: React.MouseEvent) {
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const x = (clientX - left - width / 2) / (width / 2);
    const y = (clientY - top - height / 2) / (height / 2);
    mouseX.set(x);
    mouseY.set(y);
  }

  function handleMouseEnter() {
    setIsHovered(true);
  }

  function handleMouseLeave() {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  }

  const rotateX = useTransform(mouseY, [-1, 1], [15, -15]);
  const rotateY = useTransform(mouseX, [-1, 1], [-15, 15]);

  return (
    <motion.div
      className="relative flex flex-col items-center justify-center w-full max-w-[450px] aspect-square bg-[#040408] border border-[#bc34fa]/20 shadow-[inset_0_0_30px_rgba(188,52,250,0.05)] overflow-hidden rounded-3xl group"
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      style={{ perspective: 1000 }}
    >
      {/* Sync Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          triggerSync();
        }}
        className="absolute top-6 left-6 z-20 text-[#bc34fa] border border-[#bc34fa]/40 hover:bg-[#bc34fa]/20 hover:border-[#bc34fa] px-3 py-1 font-mono text-[9px] tracking-widest uppercase transition-all flex items-center gap-2 rounded-sm"
      >
        <span className="w-1.5 h-1.5 bg-[#00ffaa] rounded-full animate-pulse"></span>
        SYNC
      </button>

      <motion.div
        style={{ rotateX, rotateY }}
        className="w-full h-full flex flex-col items-center justify-center pointer-events-none transition-transform duration-75 ease-out relative"
      >
        {/* HUD Brackets (Staggered Entrance) */}
        <motion.div
          initial={{ opacity: 0, scale: 1.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-[#bc34fa]/60 transition-transform duration-300"
        />
        <motion.div
          initial={{ opacity: 0, scale: 1.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-[#bc34fa]/60 transition-transform duration-300"
        />
        <motion.div
          initial={{ opacity: 0, scale: 1.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-[#bc34fa]/60 transition-transform duration-300"
        />
        <motion.div
          initial={{ opacity: 0, scale: 1.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-[#bc34fa]/60 transition-transform duration-300"
        />

        {/* Ticker Updates */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="absolute top-6 right-6 text-[#00ffaa]/85 text-[8px] sm:text-[9px] tracking-[1.5px] font-mono drop-shadow-[0_0_8px_rgba(0,255,170,0.5)] flex items-center"
        >
          <motion.span
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="mr-1.5"
          >
            ●
          </motion.span>
          ACTIVE HOLOGRAM // MATRIX_STABLE // ERR_0%
        </motion.div>

        {/* Diagnostic Data Overlay */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, filter: "blur(4px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.9, filter: "blur(4px)" }}
              className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#040408]/60 backdrop-blur-sm pointer-events-none"
            >
              <div className="border border-[#00ffaa]/30 bg-[#00ffaa]/5 p-4 rounded-lg shadow-[0_0_20px_rgba(0,255,170,0.1)] flex flex-col gap-3 min-w-[200px]">
                <h4 className="text-[#00ffaa] font-mono text-[10px] tracking-widest border-b border-[#00ffaa]/30 pb-1 mb-1">
                  SYS_DIAGNOSTICS
                </h4>

                <div className="flex justify-between items-center text-[9px] font-mono tracking-widest">
                  <span className="text-gray-400">YIELD_FREQ</span>
                  <span className="text-white">QTR_WATERFALL</span>
                </div>

                <div className="flex justify-between items-center text-[9px] font-mono tracking-widest">
                  <span className="text-gray-400">SHARIAH_INDEX</span>
                  <span className="text-[#bc34fa]">1.00_ASSET_BACKED</span>
                </div>

                <div className="flex justify-between items-center text-[9px] font-mono tracking-widest">
                  <span className="text-gray-400">ACTIVE_NODES</span>
                  <span className="text-white">74_SECURE</span>
                </div>

                {/* Glitching Bar */}
                <div className="w-full h-[2px] bg-[#00ffaa]/20 overflow-hidden mt-1">
                  <motion.div
                    animate={{ x: ["-100%", "200%"] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="w-1/3 h-full bg-[#00ffaa] shadow-[0_0_5px_#00ffaa]"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 3D Wireframe Graphic */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="w-[180px] h-[180px] mt-6 md:w-[200px] md:h-[200px] mb-6 relative"
        >
          <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
            {/* Outer Counter-Rotating Diagnostic Ring */}
            <motion.circle
              initial={{ opacity: 0, pathLength: 0 }}
              animate={{ opacity: 1, pathLength: 1 }}
              transition={{ delay: 0.2, duration: 1.5 }}
              cx="50"
              cy="50"
              r="46"
              fill="none"
              stroke="rgba(188,52,250,0.25)"
              strokeWidth="0.5"
            />
            <motion.circle
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, rotate: [-360, 0] }}
              transition={{
                opacity: { delay: 0.6, duration: 1 },
                rotate: { duration: 25, repeat: Infinity, ease: "linear" },
              }}
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke="rgba(188,52,250,0.5)"
              strokeWidth="1"
              strokeDasharray="2, 8"
              style={{ originX: "50px", originY: "50px" }}
            />

            {/* Clockwise Rotating Girih Star Matrix */}
            <motion.g
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1, rotate: [0, 360] }}
              transition={{
                opacity: { delay: 0.8, duration: 1 },
                scale: { delay: 0.8, type: "spring", stiffness: 100 },
                rotate: { duration: 20, repeat: Infinity, ease: "linear" },
              }}
              style={{ originX: "50px", originY: "50px" }}
            >
              <polygon
                points="50,5 63,37 95,50 63,63 50,95 37,63 5,50 37,37"
                fill="none"
                stroke="#bc34fa"
                strokeWidth="0.8"
                strokeDasharray="3, 2"
                className="drop-shadow-[0_0_4px_rgba(188,52,250,0.4)]"
              />
              <polygon
                points="50,15 60,40 85,50 60,60 50,85 40,60 15,50 40,40"
                fill="none"
                stroke="rgba(188,52,250,0.6)"
                strokeWidth="0.8"
                strokeDasharray="1, 3"
                className="drop-shadow-[0_0_4px_rgba(188,52,250,0.4)]"
              />
              {/* Center Core Tracking Elements */}
              <circle
                cx="50"
                cy="50"
                r="14"
                fill="none"
                stroke="rgba(188,52,250,0.3)"
                strokeWidth="0.5"
                strokeDasharray="4, 2"
              />
              <circle
                cx="50"
                cy="50"
                r="8"
                fill="none"
                stroke="rgba(188,52,250,0.5)"
                strokeWidth="0.5"
              />
              <circle
                cx="50"
                cy="50"
                r="3"
                fill="#00ffaa"
                className="drop-shadow-[0_0_6px_#00ffaa]"
              />
            </motion.g>
          </svg>
        </motion.div>

        {/* Floating Text Module */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{
            opacity: isGlitching ? 0.05 : 1,
            y: isGlitching ? 3 : 0,
            scale: isGlitching ? 0.98 : 1,
            filter: isGlitching ? "blur(1px)" : "blur(0px)",
          }}
          transition={{
            opacity: { duration: 0.1, delay: isGlitching ? 0 : 1.2 },
            y: { duration: 0.1 },
            scale: { duration: 0.1 },
            filter: { duration: 0.1 },
          }}
          className="text-center transition-all px-6 py-2 pb-6 max-w-[340px]"
        >
          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <span
              className="block text-white/90 text-[16px] md:text-[18px] tracking-wide mb-2 drop-shadow-[0_0_12px_rgba(255,255,255,0.25)]"
              dir="rtl"
            >
              {holyTexts[currentIndex].arabic}
            </span>
            <span className="block text-[#8a8aa3] text-[9px] md:text-[10px] uppercase tracking-[0.8px] leading-[1.4] mb-3">
              {holyTexts[currentIndex].english}
            </span>
            <span className="inline-block text-[#bc34fa]/70 text-[8px] md:text-[9px] tracking-[1.5px] border-t border-dashed border-[#bc34fa]/25 pt-2 font-mono">
              {holyTexts[currentIndex].ref}
            </span>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

function DefaultLogoSVG({ className = "w-full h-full" }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="hazine-cyan-blue" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00ffcc" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
        <filter id="hazine-glow" x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>
      
      {/* Outer rounded container wrapper inside the SVG */}
      <rect
        x="6"
        y="6"
        width="108"
        height="108"
        rx="24"
        fill="#05030a"
        stroke="#3b82f6"
        strokeWidth="2.5"
        strokeOpacity="0.4"
      />
      
      {/* Stylized Futuristic "H" Emblem */}
      {/* Left post */}
      <path
        d="M38 34 V86"
        stroke="url(#hazine-cyan-blue)"
        strokeWidth="10"
        strokeLinecap="round"
        filter="url(#hazine-glow)"
      />
      {/* Right post */}
      <path
        d="M82 34 V86"
        stroke="url(#hazine-cyan-blue)"
        strokeWidth="10"
        strokeLinecap="round"
        filter="url(#hazine-glow)"
      />
      {/* Center crossbar with a modern offset step or split */}
      <path
        d="M38 60 H82"
        stroke="url(#hazine-cyan-blue)"
        strokeWidth="8"
        strokeLinecap="round"
        filter="url(#hazine-glow)"
      />
      {/* Tiny clean structural accent dot */}
      <circle cx="60" cy="42" r="4.5" fill="#00ffcc" className="animate-pulse" />
      
      {/* Subtle modern lines decoration */}
      <path
        d="M48 76 H72"
        stroke="#3b82f6"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeOpacity="0.6"
      />
    </svg>
  );
}

export default function App() {
  // Navigation & Page Highlight tracking based on simple visual anchor selection
  const [activeTab, setActiveTab] = useState<string>("hero");
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [language, setLanguage] = useState<string>(() => {
    try {
      return localStorage.getItem("hazine_lang") || "EN";
    } catch {
      return "EN";
    }
  });

  const [isScrolling, setIsScrolling] = useState(false);
  const [isIndicatorHovered, setIsIndicatorHovered] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    let scrollTimeout: NodeJS.Timeout;
    const handleScrollState = () => {
      setIsScrolling(true);
      
      // Calculate scroll percentage
      const scrolled = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = (scrolled / docHeight) * 100;
      setShowScrollTop(scrollPercent > 80);

      // Handle nav visibility primarily for mobile (can apply to desktop too for a cleaner look)
      if (scrolled < 100) {
        setNavVisible(true);
      } else if (scrolled > lastScrollYRef.current + 10) {
        // Scrolling down
        setNavVisible(false);
      } else if (scrolled < lastScrollYRef.current - 10) {
        // Scrolling up
        setNavVisible(true);
      }
      lastScrollYRef.current = scrolled;

      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        setIsScrolling(false);
      }, 1500);
    };
    window.addEventListener("scroll", handleScrollState, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScrollState);
      clearTimeout(scrollTimeout);
    };
  }, []);

  useEffect(() => {
    document.documentElement.dir = "ltr";
    try {
      localStorage.setItem("hazine_lang", language);
    } catch {}
  }, [language]);

  const [greetingText, setGreetingText] = useState("INITIALIZING...");

  useEffect(() => {
    const hour = new Date().getHours();
    let text = "SYSTEM ONLINE";
    if (hour >= 5 && hour < 12) {
      text = "GOOD MORNING // SECURE CONNECTION";
    } else if (hour >= 12 && hour < 16) {
      text = "GOOD NOON // ECOSYSTEM ACTIVE";
    } else if (hour >= 16 && hour < 19) {
      text = "GOOD EVENING // TERMINAL READY";
    } else {
      text = "GOOD NIGHT // ENCRYPTION ACTIVE";
    }
    setGreetingText(text);
  }, []);

  const [calcViewTab, setCalcViewTab] = useState<"slider" | "converter">("slider");
  const [partnerAmount, setPartnerAmount] = useState<string>("250");
  const [partnerCurrency, setPartnerCurrency] = useState<string>("USD");

  const SECTIONS = [
    {
      label:
        language === "BN"
          ? "নির্বাহী ভিত্তি"
          : language === "AR"
            ? "المؤسسة التنفيذية"
            : "Executive Foundation",
      id: "hero",
    },
    {
      label:
        language === "BN"
          ? "ক্ষুদ্রঋণ"
          : language === "AR"
            ? "التمويل الأصغر"
            : "Microfinance",
      id: "microfinance",
    },
    {
      label:
        language === "BN"
          ? "ক্যাপিটাল ম্যাট্রিক্স"
          : language === "AR"
            ? "مصفوفة رأس المال"
            : "Capital Matrix",
      id: "calculator",
    },
    {
      label:
        language === "BN"
          ? "প্রাতিষ্ঠানিক কাঠামো"
          : language === "AR"
            ? "الإطار المؤسسي"
            : "Institutional Framework",
      id: "framework",
    },
    {
      label:
        language === "BN"
          ? "রিয়েল-ওয়ার্ল্ড সম্পদ"
          : language === "AR"
            ? "الأصول الحقيقية"
            : "Real-World Assets",
      id: "pillars",
    },
    {
      label:
        language === "BN"
          ? "প্রদর্শনী"
          : language === "AR"
            ? "معرض"
            : "Showcase",
      id: "showcase",
    },
    {
      label:
        language === "BN"
          ? "মৈত্রী"
          : language === "AR"
            ? "التحالف"
            : "Alliance",
      id: "inquiry",
    },
  ];

  // Shariah Contracts Info State (Section 2)
  const [selectedContract, setSelectedContract] = useState<string>("mudarabah");

  // Microfinance interactive profile selection state (Section 4)
  const [selectedMicroProfile, setSelectedMicroProfile] = useState<number>(0);

  const MICRO_PROFILES = [
    {
      title: "Handloom Core Consortium",
      need: "Allocation for bulk yarn procurement and manual loom scalability",
      size: "15,000 BDT Base",
      repay: "24 Weeks Core",
      repaymentMode: "Qard al-Hasan (Benevolent Loop)",
      impactScore: "98% Retained Revenue multiplier in local district",
      multiplierIcon: Layers,
    },
    {
      title: "Independent Farming Network",
      need: "Capital deployment for active micro-irrigation systems",
      size: "25,000 BDT Base",
      repay: "32 Weeks Core",
      repaymentMode: "Murabaha Asset-Backed Sales",
      impactScore: "2.4x Regional Harvest Yield improvement",
      multiplierIcon: Coins,
    },
    {
      title: "Industrial Tailoring Syndicate",
      need: "Hardware acquisition (heavy industrial sewing infrastructure)",
      size: "45,000 BDT Base",
      repay: "40 Weeks Core",
      repaymentMode: "Diminishing Musharakah structure",
      impactScore: "Accelerates local supply-chain employment",
      multiplierIcon: Globe,
    },
  ];

  // Investor BDT tier Calculator state
  const [calcAmount, setCalcAmount] = useState<number>(25000);
  const [tierFlash, setTierFlash] = useState<boolean>(false);
  const [exchangeRates, setExchangeRates] = useState<Record<string, number>>({
    USD: 117.5,
    EUR: 126.0,
    GBP: 149.2,
    SAR: 31.3,
    AED: 32.0,
    INR: 1.4,
    TRY: 3.6,
    CAD: 85.2
  });

  useEffect(() => {
    // Fetch live currency using a free public reliable API
    const fetchRates = async () => {
      try {
        const response = await fetch('https://open.er-api.com/v6/latest/BDT');
        const data = await response.json();
        if (data && data.rates) {
          // BDT is base, so 1 USD = (1 / data.rates.USD) BDT
          setExchangeRates({
            USD: 1 / data.rates.USD,
            EUR: 1 / data.rates.EUR,
            GBP: 1 / data.rates.GBP,
            SAR: 1 / data.rates.SAR,
            AED: 1 / data.rates.AED,
            INR: 1 / data.rates.INR,
            TRY: 1 / (data.rates.TRY || data.rates.TRL || 0.03),
            CAD: 1 / data.rates.CAD
          });
        }
      } catch (err) {
        console.error("Failed to fetch live rates, using fallbacks");
      }
    };
    fetchRates();
  }, []);

  // Detailed Modal inspect states for Core pillars (Section 3)
  const [selectedPillarIndex, setSelectedPillarIndex] = useState<number | null>(
    null,
  );

  // Contact / Inquiry Form States (Section 6 - Beautiful Website addition)
  const [inquiryName, setInquiryName] = useState<string>("");
  const [inquiryEmail, setInquiryEmail] = useState<string>("");
  const [inquiryClass, setInquiryClass] = useState<string>("Class B");
  const [inquiryCategory, setInquiryCategory] = useState<string>(
    "Strategic Microfinance",
  );
  const [inquiryMessage, setInquiryMessage] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitSuccess, setSubmitSuccess] = useState<boolean>(false);
  const [transactionStamp, setTransactionStamp] = useState<string>("");

  // Admin and Showcase States
  const [isAdminAuth, setIsAdminAuth] = useState<boolean>(false);
  const [showAdminDashboard, setShowAdminDashboard] = useState<boolean>(false);
  const [showcaseProjects, setShowcaseProjects] = useState<Array<{
    id: string;
    title: string;
    tagline?: string;
    description: string;
    status: string;
    sector: string;
    image: string;
    instagramUrl?: string;
    facebookUrl?: string;
    tiktokUrl?: string;
    websiteUrl?: string;
  }>>([
    {
      id: "1",
      title: "Hazine Wear",
      tagline: "Own Your Identity. Wear the Legacy.",
      description: "An elite garments production and premium retail brand operating structurally under our Shariah-compliant real-world asset (RWA) portfolio.\n\nMerging high-end street culture with automated inventory tracking, localized smart-contract sales capabilities, and cross-border digital scaling to ensure sustainable capital growth.",
      status: "Active & Scaling",
      sector: "Retail & E-Commerce",
      image: imgHazineWearLogo,
      instagramUrl: "https://www.instagram.com/hazine.wear?igsh=MWFnYm9mcDB4YWp6aA==",
      facebookUrl: "https://www.facebook.com/share/1dLS6bJ9D7/",
      tiktokUrl: "https://www.tiktok.com/@hazine.wear?_r=1&_t=ZS-97JAiu9VNfp",
      websiteUrl: "https://www.hazinewear.com",
    }
  ]);
  const [showcaseFilter, setShowcaseFilter] = useState<"All" | "Active" | "Scaling">("All");

  // Skeleton loading for Hero metrics
  const [metricsLoading, setMetricsLoading] = useState<boolean>(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setMetricsLoading(false);
    }, 1500); // 1.5s simulated loading for visual feedback
    return () => clearTimeout(timer);
  }, []);

  // Scroll spy to highlight active nav link on standard scrolling
  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "hero",
        "microfinance",
        "calculator",
        "framework",
        "pillars",
        "showcase",
        "inquiry",
      ];
      const scrollPosition = window.scrollY + 150;

      // Show scroll to top button if scrolled past 500px or past hero section
      const heroEl = document.getElementById("hero");
      const heroBottom = heroEl ? heroEl.offsetHeight : 500;
      setShowScrollTop(window.scrollY > heroBottom * 0.5);

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveTab(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setActiveTab(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const handleInquirySubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!inquiryName || !inquiryEmail) return;

    setIsSubmitting(true);
    
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);

    fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(formData as any).toString(),
    })
      .then(() => {
        const stamp = `HAZINE-TX-${Math.floor(100000 + Math.random() * 900000)}-${new Date().getFullYear()}`;
        setTransactionStamp(stamp);
        setIsSubmitting(false);
        setSubmitSuccess(true);
        // reset fields
        setInquiryMessage("");
      })
      .catch((error) => {
        setIsSubmitting(false);
        alert("Transmission error, please try again.");
      });
  };

  // Helper calculate current tier corresponding class details
  const getShareholderClass = (amount: number) => {
    if (amount >= 50000) {
      return {
        tier: "Class C",
        label: "Strategic Asset Backers",
        rights: "Economic & active voting rights.",
        min: "50,000 BDT",
        color: "from-blue-400 to-blue-600",
        badge: "Institutional Grid",
      };
    } else if (amount >= 20000) {
      return {
        tier: "Class B",
        label: "Premium Private Partners",
        rights: "Economic & active voting rights.",
        min: "20,000 BDT",
        color: "from-purple-400 to-purple-600",
        badge: "Partner Status",
      };
    } else if (amount >= 2000) {
      return {
        tier: "Class A",
        label: "Retail Backers",
        rights: "Economic rights only.",
        min: "2,000 BDT",
        color: "from-neutral-300 to-neutral-500",
        badge: "Retail Level",
      };
    } else {
      return {
        tier: "Micro Contributor",
        label: "Grassroots Access",
        rights: "Standard economic pooling.",
        min: "Under 2,000 BDT",
        color: "from-red-300 to-red-500",
        badge: "Preliminary Entry Needed",
      };
    }
  };

  const currentTier = getShareholderClass(calcAmount);

  // Trigger flash on tier change
  useEffect(() => {
    setTierFlash(true);
    const flashTimer = setTimeout(() => setTierFlash(false), 150);
    return () => clearTimeout(flashTimer);
  }, [currentTier.tier]);

  const RWA_PILLARS = [
    {
      title: "Technology & Innovation",
      desc: "Investing in scalable tech infrastructure, software solutions, and digital disruption platforms.",
      details:
        "Focusing on rapid-growth tech enterprises, enterprise tooling, and infrastructure optimization that provide substantial venture returns without riba-based debt cycles.",
      badge: "Tech & Dev",
      id: "rwa-1",
      image: imgRwaTech,
    },
    {
      title: "Business Coaching & Education",
      desc: "Deploying capital to empower entrepreneurs through mentorship, skill accreditation, and high-level strategy.",
      details:
        "Investing in human capital by funding specialized academies, B2B coaching networks, and educational frameworks designed to elevate the commercial landscape of emerging markets.",
      badge: "Education",
      id: "rwa-2",
      image: imgRwaCoaching,
    },
    {
      title: "Agriculture & Farming",
      desc: "Active oversight of staple food cultivation, systematic crop planning, and advanced farming networks.",
      details:
        "Sourcing and managing high-demand food supply grids. Utilizing non-interest financing structures (Salam) to support sustainable farming networks.",
      badge: "Agro-Grids",
      id: "rwa-3",
      image: imgRwaAgri,
    },
    {
      title: "Livestock & Food Processing",
      desc: "Acquiring processed agricultural products and supporting ethical animal husbandry systems.",
      details:
        "Providing structural capital to livestock breeders and modern food processing facilities that adhere strictly to halal and ethical consumption standards.",
      badge: "Livestock",
      id: "rwa-4",
      image: imgRwaLivestock,
    },
    {
      title: "Retail & E-Commerce",
      desc: "Managing integrated garment distribution, digital storefronts, and diversified retail supply chains.",
      details:
        "Leveraging robust B2B and B2C channels, ensuring secure inventory procurement and localized electronic sales hubs designed for peak capital retention.",
      badge: "E-Commerce",
      id: "rwa-5",
      image: imgRwaRetail,
    },
  ];

  // Foundation Metrics data
  const FOUNDATION_METRICS = [
    {
      value: 1,
      suffix: "M+ BDT",
      label:
        language === "AR"
          ? "تجمع رأس المال الأولي"
          : language === "BN"
            ? "সীড ক্যাপিটাল পুল"
            : "Seed Capital Pool",
    },
    {
      value: 15,
      suffix: "+",
      label:
        language === "AR"
          ? "القطاعات التشغيلية"
          : language === "BN"
            ? "অপারেশনাল সেক্টর"
            : "Operational Sectors",
    },
    {
      value: 4,
      suffix: "",
      label:
        language === "AR"
          ? "فئات المستثمرين"
          : language === "BN"
            ? "বিনিয়োগকারী শ্রেণী"
            : "Investor Classes",
    },
    {
      value: 25,
      prefix: "18-",
      suffix: "%",
      label:
        language === "AR"
          ? "العائد الأساسي المستهدف"
          : language === "BN"
            ? "লক্ষ্যমাত্রা বেসলাইন এপিআর"
            : "Target Baseline APR",
    },
  ];

  return (
    <div className="relative min-h-screen bg-transparent text-white selection:bg-purple-500/30 selection:text-purple-100">
      {/* --- ROYAL DARK PURPLE BACKGROUND ACCENTS --- */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 bg-radial-[circle_at_center,rgba(139,92,246,0.15)_10%,transparent_100%] opacity-90" />

      {/* --- TOP FIXED HEADER FLOATING DOCK --- */}
      <header 
        className={`fixed left-1/2 -translate-x-1/2 w-[94%] max-w-5xl z-50 bg-[#05030a]/80 backdrop-filter backdrop-blur-xl border border-[#3b82f6]/30 px-3 md:px-5 py-2 rounded-full flex items-center justify-between transition-all duration-500 shadow-[0_5px_30px_rgba(59,130,246,0.15),0_0_15px_rgba(217,70,239,0.15)] hover:shadow-[0_8px_40px_rgba(59,130,246,0.25),0_0_20px_rgba(217,70,239,0.25)] ${
          navVisible ? "top-3 opacity-100 translate-y-0" : "-top-24 opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        {/* Brand/Identity Segment */}
        <div
          onClick={() => scrollToSection("hero")}
          className="flex items-center gap-2 md:gap-3 cursor-pointer group transition-transform duration-300 shrink-0 select-none"
          id="brand-logo"
        >
          <span 
            className="text-[14px] md:text-lg font-black tracking-widest uppercase whitespace-nowrap antialiased transition-colors duration-300"
            style={{ fontFamily: "'Mokoto', 'Orbitron', 'JetBrains Mono', sans-serif", WebkitFontSmoothing: "antialiased" }}
          >
            <span className="text-white">HAZINE</span> <span className="text-[#3b82f6]">ARC</span>
          </span>
        </div>

        {/* --- DOCK NAVIGATION NODES --- */}
        <nav className="flex items-center gap-1 sm:gap-1.5 px-2 py-1 rounded-full bg-black/40 border border-neutral-800/40 backdrop-blur-md max-w-[170px] xs:max-w-[200px] sm:max-w-none overflow-x-auto overflow-y-hidden scrollbar-none touch-pan-x" style={{ scrollBehavior: 'smooth', WebkitOverflowScrolling: 'touch' }}>
          {SECTIONS.map((item) => {
            const isActive = activeTab === item.id;
            const getSectionIcon = (id: string) => {
              switch (id) {
                case "hero":
                  return <Compass className="w-3.5 h-3.5 sm:w-[15px] sm:h-[15px]" />;
                case "framework":
                  return <Layers className="w-3.5 h-3.5 sm:w-[15px] sm:h-[15px]" />;
                case "pillars":
                  return <Coins className="w-3.5 h-3.5 sm:w-[15px] sm:h-[15px]" />;
                case "microfinance":
                  return <Users className="w-3.5 h-3.5 sm:w-[15px] sm:h-[15px]" />;
                case "calculator":
                  return <Percent className="w-3.5 h-3.5 sm:w-[15px] sm:h-[15px]" />;
                case "showcase":
                  return <Award className="w-3.5 h-3.5 sm:w-[15px] sm:h-[15px]" />;
                case "inquiry":
                  return <Handshake className="w-3.5 h-3.5 sm:w-[15px] sm:h-[15px]" />;
                default:
                  return <Compass className="w-3.5 h-3.5 sm:w-[15px] sm:h-[15px]" />;
              }
            };

            return (
              <div key={item.id} className={`relative group shrink-0 transition-all duration-300 ${isActive ? 'order-first sm:order-none' : ''}`}>
                <motion.button
                  onClick={() => scrollToSection(item.id)}
                  whileHover={{
                    scale: 1.15,
                    filter: "brightness(1.25)",
                    transition: { type: "spring", stiffness: 450, damping: 15 },
                  }}
                  whileTap={{ scale: 0.93 }}
                  className={`w-7 h-7 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-all duration-300 border cursor-pointer focus:outline-none relative overflow-visible ${
                    isActive
                      ? "border-[#3b82f6]/50 bg-[#3b82f6]/10 text-[#3b82f6]"
                      : "border-transparent bg-transparent text-neutral-400 hover:text-white hover:bg-white/5 hover:border-neutral-800"
                  }`}
                  aria-label={item.label}
                >
                  <span className="relative z-10">{getSectionIcon(item.id)}</span>
                  
                  {/* Soft pulsating ring glow behind active selected node */}
                  {isActive && (
                    <motion.span
                      layoutId="activeDockIndicator"
                      className="absolute inset-0 bg-[#3b82f6]/5 rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  
                  {isActive && (
                    <motion.span
                      className="absolute inset-[-2px] rounded-full border border-[#3b82f6]/40 pointer-events-none"
                      animate={{ scale: [1, 1.25, 1], opacity: [0.6, 0.15, 0.6] }}
                      transition={{
                        duration: 2.2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                  )}
                </motion.button>

                {/* Elegant Hover Tooltip - Temporarily visible on scroll for active section */}
                <div className={`absolute top-11 left-1/2 -translate-x-1/2 scale-90 transition-all duration-300 pointer-events-none z-50 ${(isActive && isScrolling) ? "opacity-100 scale-100 block" : "opacity-0 group-hover:scale-100 group-hover:opacity-100 hidden sm:block"}`}>
                  <div className="bg-neutral-950/95 border border-neutral-800 text-[9px] font-mono uppercase tracking-widest text-[#3b82f6] px-2.5 py-1 rounded shadow-[0_8px_32px_rgba(0,0,0,0.8)] whitespace-nowrap font-bold">
                    {item.label}
                  </div>
                </div>
              </div>
            );
          })}
        </nav>

        {/* --- DOCK ACTIONS (LANG) --- */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <div className="relative group shrink-0">
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="appearance-none bg-black/50 border border-neutral-800 hover:border-[#3b82f6] text-[10px] sm:text-xs font-mono text-gray-300 py-1 sm:py-1.5 pl-2 sm:pl-3 pr-6 sm:pr-8 rounded-full cursor-pointer outline-none transition-colors"
            >
              <option value="EN">EN</option>
              <option value="BN">BN</option>
              <option value="AR">AR</option>
              <option value="TR">TR</option>
              <option value="ZH">ZH</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-1.5 sm:px-2 text-gray-400 group-hover:text-[#3b82f6]">
              <svg
                className="fill-current h-2.5 w-2.5 sm:h-3 sm:w-3"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
              >
                <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
              </svg>
            </div>
          </div>
        </div>
      </header>

      {/* --- Full Screen Mobile Navigation Menu --- */}
      <AnimatePresence>
        {isMobileNavOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[55] bg-[#000000]/95 backdrop-blur-xl flex flex-col justify-center px-10"
          >
            {/* Elegant Modern Close/Exit Button in mobile navigation menu */}
            <div className="absolute top-6 right-6 z-[60]">
              <button
                onClick={() => setIsMobileNavOpen(false)}
                className="w-12 h-12 rounded-full bg-neutral-900/80 border border-neutral-800 hover:border-red-500/40 text-gray-400 hover:text-white flex items-center justify-center cursor-pointer transition-all duration-300 shadow-[0_0_20px_rgba(0,0,0,0.8)] group"
                aria-label="Close menu"
              >
                <X size={22} className="group-hover:rotate-90 transition-transform duration-300 group-hover:scale-110" />
              </button>
            </div>

            <nav className="flex flex-col gap-6 md:gap-8 mt-12">
              {SECTIONS.map((item, idx) => (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * idx }}
                  key={item.id}
                >
                  <button
                    onClick={() => {
                      setIsMobileNavOpen(false);
                      scrollToSection(item.id);
                    }}
                    className={`text-2xl md:text-5xl font-black uppercase tracking-widest text-left w-full transition-all duration-300 ${
                      activeTab === item.id
                        ? "text-transparent bg-clip-text bg-gradient-to-r from-[#3b82f6] to-[#d946ef]"
                        : "text-gray-500 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </button>
                </motion.div>
              ))}
            </nav>
            {/* Cyberpunk ambient lines */}
            <div className="absolute left-10 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-[#3b82f6]/20 to-transparent pointer-events-none" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- Scroll-to-Top Action Button --- */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 30 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed right-6 bottom-8 z-50 p-3 rounded-full bg-[#10b981]/10 border border-[#10b981]/30 backdrop-blur-md shadow-[0_0_15px_rgba(16,185,129,0.2)] text-[#10b981] hover:bg-[#10b981]/20 hover:border-[#10b981]/50 hover:text-white transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#10b981]/50 group"
            aria-label="Scroll to top"
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className="h-5 w-5 md:h-6 md:w-6 transition-transform duration-300 group-hover:-translate-y-1" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor" 
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 11l7-7 7 7M5 19l7-7 7 7" />
            </svg>
          </motion.button>
        )}
      </AnimatePresence>



      {/* --- Vertical Side Sticky Navigation / Scroll Progress --- */}
      <div className="fixed right-4 md:right-8 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-4 items-center">
        {SECTIONS.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <div key={item.id} className="relative group flex items-center justify-end">
              {/* Tooltip Label */}
              <div className="absolute right-6 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 pointer-events-none">
                <div className="bg-neutral-900 border border-neutral-800 text-[10px] font-mono uppercase tracking-widest text-gray-300 px-2 py-1 flex items-center gap-2 rounded whitespace-nowrap shadow-[0_0_15px_rgba(0,0,0,0.5)]">
                  {item.label}
                  <span className="text-[#3b82f6]">&rsaquo;</span>
                </div>
              </div>
              {/* Indicator Dot */}
              <button
                onClick={() => scrollToSection(item.id)}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-500 relative cursor-pointer ${
                  isActive 
                    ? 'bg-[#3b82f6] shadow-[0_0_12px_rgba(59,130,246,0.8)] h-4' 
                    : 'bg-neutral-600 hover:bg-neutral-400 hover:h-3'
                }`}
                aria-label={`Scroll to ${item.label}`}
              >
                {isActive && (
                   <span className="absolute inset-[-4px] rounded-full border border-[#3b82f6]/40 animate-ping opacity-75" style={{ animationDuration: '3s' }} />
                )}
              </button>
            </div>
          );
        })}
      </div>

      {/* --- CONTINUOUS WEB PAGE BODY CONTAINER --- */}
      <main className="relative pt-24 pb-12 bg-black overflow-hidden">
        {/* ======================================= */}
        {/* SECTION 1: HERO (THE HOOK)              */}
        {/* ======================================= */}
        <section
          id="hero"
          className="relative min-h-[90vh] w-full flex items-center justify-center bg-[#000000]/30 backdrop-blur-[1px] px-6 md:px-12 py-16 md:py-24 select-text overflow-hidden"
        >
          {/* Subtle performance-optimized dynamic particle background */}
          <ParticleBackground />

          {/* Ambient Background Radar */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden flex items-center justify-center z-0">
            <svg
              className="animate-slow-spin opacity-10 min-w-full min-h-full max-w-none mix-blend-screen"
              viewBox="0 0 1000 1000"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                cx="500"
                cy="500"
                r="450"
                fill="none"
                stroke="#6366f1"
                strokeWidth="2"
                strokeDasharray="4 12"
              />
              <circle
                cx="500"
                cy="500"
                r="350"
                fill="none"
                stroke="#10b981"
                strokeWidth="1"
              />
              <circle
                cx="500"
                cy="500"
                r="250"
                fill="none"
                stroke="#6366f1"
                strokeWidth="1"
                strokeDasharray="20 10 5 10"
              />
            </svg>
          </div>

          <div className="max-w-4xl w-full mx-auto flex flex-col items-center justify-center text-center z-10 pb-6">
            {/* Centered Narrative Block */}
            <motion.div 
              className="flex flex-col items-center justify-center max-w-3xl"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.15,
                    delayChildren: 0.1,
                  }
                }
              }}
            >
              <div className="flex flex-col items-center">
                {/* Cyberpunk Greeting Element */}
                <motion.div
                  variants={{
                    hidden: { opacity: 0, scale: 0.9, y: -10 },
                    visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 200 } }
                  }}
                  id="cyber-greeting"
                  className="inline-flex items-center gap-2 bg-[#00ffcc]/5 border border-[#00ffcc]/20 px-3 py-1 rounded-full font-mono text-[11px] tracking-[1.5px] text-[#00ffcc] shadow-[0_0_5px_rgba(0,255,204,0.3)] mb-[15px] select-none"
                  style={{ textShadow: "0 0 5px #00ffcc" }}
                >
                  <span className="w-1.5 h-1.5 bg-[#00ffcc] rounded-full shadow-[0_0_8px_#00ffcc] animate-pulse" />
                  <span id="greeting-text">{greetingText}</span>
                </motion.div>

                <motion.span 
                  variants={{
                    hidden: { opacity: 0, y: 10 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
                  }}
                  className="text-xs uppercase tracking-widest text-[#10b981] font-bold"
                >
                  {language === "AR"
                    ? "شركة أصول متوافقة مع الشريعة"
                    : language === "BN"
                      ? "শরিয়া-সম্মত সম্পদ ব্যবস্থাপনা"
                      : "SHARIAH-COMPLIANT ASSET FIRM"}
                </motion.span>

                {/* Company Title */}
                <motion.h1 
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
                  }}
                  className="text-6xl md:text-8xl font-black tracking-tight mt-3 mb-4 leading-none text-white antialiased"
                  style={{ fontFamily: "'Mokoto', 'Orbitron', 'JetBrains Mono', sans-serif", WebkitFontSmoothing: "antialiased" }}
                >
                  HAZINE ARC
                </motion.h1>

                {/* Tagline */}
                <motion.p 
                  variants={{
                    hidden: { opacity: 0, y: 10 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
                  }}
                  className="text-[#10b981] italic text-xl font-light"
                >
                  {language === "AR"
                    ? "حيث تلتقي الرؤية بالقيمة"
                    : language === "BN"
                      ? "যেখানে রূপকল্পের সাথে মূল্যের মেলবন্ধন"
                      : "Where Vision Meets Value"}
                </motion.p>

                <motion.p 
                  variants={{
                    hidden: { opacity: 0 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
                  }}
                  className="font-sans text-neutral-400 text-base md:text-lg leading-relaxed mt-6 max-w-xl mx-auto"
                >
                  {language === "AR"
                    ? "كيان قابض حديث متوافق مع الشريعة الإسلامية وشركة تشغيل تقود القيمة المستدامة عبر أنابيب التمويل الأصغر السريعة وأسواق الأصول الملموسة في بنغلاديش."
                    : language === "BN"
                      ? "বাংলাদেশের উচ্চ-গতির ক্ষুদ্রঋণ এবং বাস্তব সম্পদ বাজারে টেকসই মূল্যের বিকাশ ঘটাতে একটি আধুনিক, শরিয়া-সম্মত হোল্ডিং এন্টিটি এবং হাইব্রিড ফাইন্যান্স ফার্ম।"
                      : "A modern, Shariah-compliant holding entity and hybrid finance firm driving sustainable value across high-velocity microfinance pipelines and tangible asset markets in Bangladesh."}
                </motion.p>
              </div>

              {/* Floating Metrics Section */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-12 w-full">
                {FOUNDATION_METRICS.slice(0, 4).map((item, i) => {
                  // Alternate neon colors for metric cards
                  const shadowColor =
                    i % 2 === 0
                      ? "shadow-[0_0_30px_rgba(99,102,241,0.25)]"
                      : "shadow-[0_0_30px_rgba(16,185,129,0.25)]";
                  return (
                    <div
                      key={i}
                      className={`animate-fade-up stagger-${(i % 4) + 1} p-6 border border-gray-900 bg-[#0d0d11] rounded-2xl ${shadowColor} text-center`}
                    >
                      {metricsLoading ? (
                        <div className="h-8 md:h-9 bg-gray-800 rounded animate-pulse w-3/4 mx-auto mb-1 border border-gray-700"></div>
                      ) : (
                        <p className="font-display font-bold text-3xl md:text-4xl text-white block tracking-tighter">
                          <AnimatedCounter
                            value={item.value}
                            prefix={item.prefix}
                            suffix={item.suffix}
                          />
                        </p>
                      )}
                      <p className="font-mono text-[10px] text-gray-500 uppercase tracking-widest mt-2">
                        {item.label}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Dual Presentation CTA Trigger */}
              <motion.div 
                variants={{
                  hidden: { opacity: 0, scale: 0.95 },
                  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" } }
                }}
                className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12 w-full sm:w-auto"
              >
                <button
                  onClick={() => scrollToSection("microfinance")}
                  className="cursor-pointer w-full sm:w-auto flex items-center justify-center gap-3 bg-[#6366f1] hover:bg-indigo-400 text-white px-8 py-4 rounded-xl text-sm font-bold tracking-wide transition-all group duration-300 shadow-[0_0_20px_rgba(99,102,241,0.4)]"
                >
                  {language === "AR"
                    ? "استكشف التمويل الأصغر"
                    : language === "BN"
                      ? "ক্ষুদ্রঋণ হাব এক্সপ্লোর করুন"
                      : "Explore Microfinance Hub"}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </button>
                <button
                  onClick={() => scrollToSection("calculator")}
                  className="cursor-pointer w-full sm:w-auto flex items-center justify-center gap-2 bg-[#0d0d11] border border-gray-800 hover:border-[#10b981] text-gray-300 hover:text-white px-8 py-4 rounded-xl text-sm font-medium tracking-wide transition-all duration-300"
                >
                  {language === "AR"
                    ? "مصفوفة رأس المال"
                    : language === "BN"
                      ? "ক্যাপিটাল ম্যাট্রিক্স"
                      : "Capital Matrix"}
                </button>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ======================================= */}
        {/* SECTION 02: ISLAMIC MICROFINANCE HUB    */}
        {/* ======================================= */}
        <section
          id="microfinance"
          className="relative w-full border-t border-gray-900/40 bg-[#000000]/40 backdrop-blur-[1px] px-6 md:px-12 py-20 md:py-28 select-text"
        >
          {/* Ambience dots backdrop */}
          <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.04)_1.5px,transparent_1.5px)] bg-[size:24px_24px] pointer-events-none" />

          <div className="max-w-6xl w-full mx-auto z-10 relative">
            <div className="text-center mb-16">
              <div className="inline-flex items-center justify-center gap-2 mb-3">
                <span className="font-mono text-xs text-[#d946ef] uppercase tracking-widest font-bold">
                  SECTION 02
                </span>
                <span className="h-[1px] w-8 bg-[#d946ef]/40" />
                <span className="font-mono text-xs text-gray-500">
                  GRASSROOTS ECONOMICS
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4">
                Islamic{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d946ef] to-[#6366f1]">
                  Microfinance Hub
                </span>
              </h2>
              <p className="font-sans text-gray-400 text-sm md:text-base mt-2 max-w-2xl mx-auto">
                Transforming the socioeconomic baseline by providing essential,
                non-usury micro-capital to independent tradespeople.
              </p>
            </div>

            {/* Ambient Illustration - Generated visual representation of the Hub */}
            <div className="relative mt-8 mb-16 max-w-3xl mx-auto rounded-2xl overflow-hidden border border-gray-800 shadow-[0_0_30px_rgba(217,70,239,0.15)] group">
              <img
                src={imgCyberpunkBlueMosque}
                alt="Blue Mosque Futuristic Cyberpunk Render"
                className="w-full h-auto aspect-[16/9] object-cover filter brightness-[0.8] hover:brightness-[0.95] hover:scale-[1.01] transition-all duration-500 rounded-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center z-10 font-mono text-[9px] text-gray-500 tracking-wider">
                <span className="text-[#d946ef] font-bold block">
                  Interactive Terminal Render
                </span>
                <span>Hazine Arc Digital Core Console</span>
              </div>
            </div>

            {/* Hub interactive UI */}
            <div className="w-full flex items-center justify-center relative mt-6">
              <IslamicMicrofinanceNetwork />
            </div>
          </div>
        </section>

        {/* ======================================= */}
        {/* SECTION 03: CAPITAL MATRIX              */}
        {/* ======================================= */}
        <section
          id="calculator"
          className="relative w-full border-t border-gray-900/40 bg-[#000000]/40 backdrop-blur-[1px] px-6 md:px-12 py-20 md:py-28 select-text overflow-hidden"
        >
          {/* Subtle dots background - satisfies "MAKE IS SIMPLE, JUST ADD SOME DOTS" */}
          <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.04)_1.5px,transparent_1.5px)] bg-[size:24px_24px] pointer-events-none" />

          <div className="max-w-4xl w-full mx-auto flex flex-col justify-between h-full z-10 relative">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 mb-3">
                <span className="font-mono text-xs text-[#10b981] uppercase tracking-widest font-bold">
                  SECTION 03
                </span>
                <span className="h-[1px] w-8 bg-[#10b981]/40" />
                <span className="font-mono text-xs text-gray-500">
                  PARTNER CLASSIFICATIONS
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4">
                Capital Matrix{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#10b981] to-[#3b82f6]">
                  Configurator
                </span>
              </h2>
              <p className="font-sans text-gray-400 text-sm md:text-base mt-2 max-w-2xl mx-auto">
                Analyze co-investment metrics with our BDT simulation matrix or riba-free international currency equivalent converter.
              </p>
            </div>

            <div className="p-8 md:p-12 rounded-3xl bg-[#0d0d11] border border-gray-800 shadow-[0_0_40px_rgba(99,102,241,0.15)] text-center relative">
              <div className="absolute top-0 right-1/4 w-[200px] h-[200px] bg-indigo-500/10 rounded-full filter blur-3xl pointer-events-none" />

              {/* CLEAN DOTS GRID OVERLAY */}
              <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.03)_1.5px,transparent_1.5px)] bg-[size:16px_16px] pointer-events-none opacity-40 rounded-3xl" />

              {/* View toggle */}
              <div className="relative z-10 flex justify-center mb-8">
                <div className="inline-flex p-1 bg-black/60 rounded-xl border border-gray-800">
                  <button
                    onClick={() => setCalcViewTab("slider")}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-mono font-bold tracking-wider uppercase transition-all duration-300 ${calcViewTab === "slider" ? "bg-gradient-to-r from-[#10b981] to-[#3b82f6] text-white shadow-md shadow-emerald-500/20" : "text-gray-400 hover:text-white"}`}
                  >
                    <Percent size={13} />
                    BDT Slider Matrix
                  </button>
                  <button
                    onClick={() => setCalcViewTab("converter")}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-mono font-bold tracking-wider uppercase transition-all duration-300 ${calcViewTab === "converter" ? "bg-gradient-to-r from-[#10b981] to-[#3b82f6] text-white shadow-md shadow-emerald-500/20" : "text-gray-400 hover:text-white"}`}
                  >
                    <Coins size={13} />
                    Partner Currency Converter
                  </button>
                </div>
              </div>

              {calcViewTab === "slider" ? (
                <div className="relative z-10">
                  <h3 className="font-mono text-xs text-[#6366f1] font-bold uppercase tracking-widest mb-8 border-b border-gray-800 pb-4 inline-block">
                    Interactive Tier Assessment
                  </h3>

                  <div className="mb-12 mt-4 flex items-center justify-center">
                    <div className="text-6xl md:text-7xl font-black text-white tracking-tighter transition-all duration-100 transform active:scale-95 drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                      {calcAmount.toLocaleString()}{" "}
                      <span className="text-2xl md:text-3xl text-gray-600 font-medium">
                        BDT
                      </span>
                    </div>
                  </div>

                  {/* Slider Input / Pulling Line */}
                  <div className="relative w-full max-w-xl mx-auto mb-16 px-4">
                    <input
                      type="range"
                      min="500"
                      max="100000"
                      step="500"
                      value={calcAmount}
                      onChange={(e) => setCalcAmount(parseInt(e.target.value))}
                      className="w-full h-1.5 bg-gray-900 rounded-lg appearance-none cursor-pointer outline-none border border-gray-800 focus:border-[#6366f1]/50 transition-all duration-150 active:scale-y-150 accent-[#6366f1]"
                    />

                    {/* Visual ticks */}
                    <div className="flex justify-between items-center mt-6 px-1 text-[10px] font-mono text-gray-500 uppercase tracking-wider font-bold">
                      <span>Micro</span>
                      <span>2K (Retail)</span>
                      <span>20K (Partner)</span>
                      <span>50K+ (Strategic)</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="relative z-10 max-w-xl mx-auto text-left">
                  <h3 className="font-mono text-xs text-[#10b981] font-bold uppercase tracking-widest mb-6 border-b border-gray-800 pb-4 block text-center">
                    Riba-Free International Co-investment Equivalent
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                    {/* Select Currency */}
                    <div>
                      <label className="block font-mono text-[9px] text-gray-500 uppercase font-bold mb-2">
                        Foreign Currency
                      </label>
                      <select
                        value={partnerCurrency}
                        onChange={(e) => setPartnerCurrency(e.target.value)}
                        className="w-full bg-[#050507] border border-gray-800 text-white rounded-xl py-3.5 px-4 text-xs font-mono outline-none focus:border-[#10b981] transition-colors"
                      >
                        <option value="USD">USD - United States Dollar ({(exchangeRates.USD || 117.5).toFixed(1)} BDT)</option>
                        <option value="EUR">EUR - Euro ({(exchangeRates.EUR || 126.0).toFixed(1)} BDT)</option>
                        <option value="GBP">GBP - British Pound ({(exchangeRates.GBP || 149.2).toFixed(1)} BDT)</option>
                        <option value="CAD">CAD - Canadian Dollar ({(exchangeRates.CAD || 85.2).toFixed(1)} BDT)</option>
                        <option value="SAR">SAR - Saudi Riyal ({(exchangeRates.SAR || 31.3).toFixed(1)} BDT)</option>
                        <option value="AED">AED - UAE Dirham ({(exchangeRates.AED || 32.0).toFixed(1)} BDT)</option>
                        <option value="TRY">TRY - Turkish Lira ({(exchangeRates.TRY || 3.6).toFixed(1)} BDT)</option>
                        <option value="INR">INR - Indian Rupee ({(exchangeRates.INR || 1.4).toFixed(1)} BDT)</option>
                      </select>
                    </div>

                    {/* Input field */}
                    <div>
                      <label className="block font-mono text-[9px] text-gray-500 uppercase font-bold mb-2">
                        Amount (Local Currency)
                      </label>
                      <div className="relative rounded-xl border border-gray-800 focus-within:border-[#10b981] transition-all bg-[#050507]">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-xs font-mono font-bold">
                          {partnerCurrency === "USD" ? "$" : partnerCurrency === "EUR" ? "€" : partnerCurrency === "GBP" ? "£" : partnerCurrency === "CAD" ? "C$" : partnerCurrency === "SAR" ? "SR" : partnerCurrency === "AED" ? "د.إ" : partnerCurrency === "TRY" ? "₺" : "₹"}
                        </span>
                        <input
                          type="text"
                          inputMode="numeric"
                          value={partnerAmount}
                          onChange={(e) => {
                            const val = e.target.value.replace(/[^0-9.]/g, "");
                            setPartnerAmount(val);
                            const num = parseFloat(val);
                            if (!isNaN(num) && num > 0) {
                              const bdtVal = Math.round(num * (exchangeRates[partnerCurrency] || 117.5));
                              setCalcAmount(Math.min(100000, Math.max(500, bdtVal)));
                            }
                          }}
                          className="w-full pl-10 pr-4 py-3.5 text-xs font-mono font-bold bg-transparent border-0 text-white focus:ring-0 outline-none select-text"
                          placeholder="e.g. 250"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Calculations */}
                  <div className="p-5 rounded-2xl bg-[#060609] border border-gray-800/40 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <span className="block font-mono text-[9px] text-gray-500 uppercase font-bold mb-1">
                        Calculated Equivalent Value
                      </span>
                      <div className="text-3xl font-black text-white font-mono flex items-baseline gap-1.55">
                        {Math.round(
                          (parseFloat(partnerAmount) || 0) * (exchangeRates[partnerCurrency] || 117.5)
                        ).toLocaleString()}{" "}
                        <span className="text-xs text-[#10b981] font-bold">BDT</span>
                      </div>
                    </div>
                    <div className="text-xs text-gray-500 font-sans max-w-[250px] leading-relaxed">
                      This calculation tracks current direct valuation benchmarks for physical asset co-ownership placement.
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 text-[10px] font-mono text-gray-500 uppercase font-bold border-t border-gray-800/60 pt-4">
                    <span className="text-amber-500/80 flex items-center gap-1.5">
                      ⚖️ Shariah Compliant (Zero-Riba) Ratio
                    </span>
                    <span>No conversion fees applied</span>
                  </div>
                </div>
              )}

              {/* Result Data Card */}
              <motion.div
                key={currentTier.tier}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`grid grid-cols-1 md:grid-cols-3 gap-6 text-left max-w-2xl mx-auto border bg-[#080808] rounded-2xl p-8 transition-colors duration-200 relative z-10 ${tierFlash ? "border-[#10b981] shadow-[0_0_30px_rgba(16,185,129,0.3)]" : "border-gray-800/50 hover:border-gray-700"}`}
              >
                <div>
                  <span className="block font-mono text-[9px] text-gray-500 uppercase font-bold mb-2">
                    Assigned Class
                  </span>
                  <span
                    className={`text-xl font-bold bg-gradient-to-r ${currentTier.color} bg-clip-text text-transparent uppercase tracking-tight`}
                  >
                    {currentTier.tier}
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-[9px] text-gray-500 uppercase font-bold mb-2">
                    Profile Category
                  </span>
                  <span className="text-white font-bold text-sm tracking-wide">
                    {currentTier.label}
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-[9px] text-gray-500 uppercase font-bold mb-2">
                    Authority & Rights
                  </span>
                  <span className="text-gray-400 text-sm leading-snug">
                    {currentTier.rights}
                  </span>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ======================================= */}
        {/* SECTION 4: INSTITUTIONAL FRAMEWORK      */}
        {/* ======================================= */}
        <section
          id="framework"
          className="relative w-full border-t border-gray-900/40 bg-[#000000]/40 backdrop-blur-[1px] px-6 md:px-12 py-20 md:py-28 select-text"
        >
          {/* Subtle decoration vector */}
          <div className="absolute top-0 right-1/4 w-[300px] h-[300px] bg-indigo-900/10 rounded-full filter blur-3xl pointer-events-none" />

          <div className="max-w-6xl w-full mx-auto flex flex-col justify-between h-full z-10">
            {/* Header elements */}
            <div className="mb-12 text-left">
              <div className="inline-flex items-center gap-2 mb-3">
                <span className="font-mono text-xs text-indigo-500 uppercase tracking-widest font-bold">
                  SECTION 04
                </span>
                <span className="h-[1px] w-8 bg-indigo-500/40" />
                <span className="font-mono text-xs text-gray-500">
                  FOUNDATIONAL ETHICS
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4">
                Institutional{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d946ef] to-indigo-500">
                  Governance
                </span>
              </h2>
              <p className="font-sans text-gray-400 text-sm md:text-base mt-2 max-w-2xl">
                Operating under rigorous Shariah advisory structures to
                establish absolute trust, operational transparency, and
                sustainable compliance.
              </p>
            </div>

            {/* Core 3-Column Profile Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-12">
              {/* Card 1: Ethical Governance */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.6,
                  delay: 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="border border-indigo-900/40 bg-[#0d0d11] p-8 rounded-[2rem] hover:border-[#6366f1] transition-colors duration-300 hover:shadow-[0_0_30px_rgba(99,102,241,0.25)] flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#6366f1]/20 border border-[#6366f1]/40 flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(99,102,241,0.2)]">
                    <Shield className="w-6 h-6 text-[#6366f1]" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 tracking-tight">
                    Ethical Governance
                  </h3>
                  <p className="font-sans text-gray-400 text-sm leading-relaxed mb-6">
                    Operating out of Bangladesh, Hazine Arc strictly adheres to
                    non-interest Islamic finance principles, ensuring operations
                    are completely free from usury (riba), absolute uncertainty
                    (gharar), and non-ethical trades.
                  </p>
                </div>
                <div className="pt-4 border-t border-gray-800/50 flex justify-between items-center text-gray-500">
                  <span className="font-mono text-[10px] uppercase tracking-wider font-semibold">
                    Zero Interest
                  </span>
                  <CheckCircle className="w-4 h-4 text-[#10b981]" />
                </div>
              </motion.div>

              {/* Card 2: The Mission */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.6,
                  delay: 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="border border-[#10b981]/20 bg-[#0d0d11] p-8 rounded-[2rem] hover:border-[#10b981] transition-colors duration-300 hover:shadow-[0_0_30px_rgba(16,185,129,0.25)] flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#10b981]/10 border border-[#10b981]/30 flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
                    <Compass className="w-6 h-6 text-[#10b981]" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 tracking-tight">
                    The Mission
                  </h3>
                  <p className="font-sans text-gray-400 text-sm leading-relaxed mb-6">
                    To provide secure, Shariah-certified, highly diversified
                    investment opportunities while maintaining operational
                    excellence and long-term stakeholder value creation.
                  </p>
                </div>
                <div className="pt-4 border-t border-gray-800/50 flex justify-between items-center text-gray-500">
                  <span className="font-mono text-[10px] uppercase tracking-wider font-semibold">
                    Asset Focus
                  </span>
                  <CheckCircle className="w-4 h-4 text-[#10b981]" />
                </div>
              </motion.div>

              {/* Card 3: Capital Architecture */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.6,
                  delay: 0.3,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="border border-[#d946ef]/30 bg-[#0d0d11] p-8 rounded-[2rem] hover:border-[#d946ef] transition-colors duration-300 hover:shadow-[0_0_30px_rgba(217,70,239,0.25)] flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#d946ef]/10 border border-[#d946ef]/30 flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(217,70,239,0.2)]">
                    <Coins className="w-6 h-6 text-[#d946ef]" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 tracking-tight">
                    Capital Architecture
                  </h3>
                  <p className="font-sans text-gray-400 text-sm leading-relaxed mb-6">
                    Established with a strong, resilient foundation built upon
                    an internal seed capital pool allocation model of 100,000+
                    BDT.
                  </p>
                </div>
                <div className="pt-4 border-t border-gray-800/50 flex justify-between items-center text-gray-500">
                  <span className="font-mono text-[10px] uppercase tracking-wider font-semibold">
                    100K+ Baseline
                  </span>
                  <CheckCircle className="w-4 h-4 text-[#10b981]" />
                </div>
              </motion.div>
            </div>

            {/* --- EXTRA VALUE: SHARIAH COMPLIANCE DRILLDOWN TABS --- */}
            <div className="border border-neutral-900 rounded-xl bg-neutral-950/60 p-6 md:p-8">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-6">
                <div>
                  <h4 className="font-display font-medium text-base text-white">
                    Shariah Governance Contracts Layout
                  </h4>
                  <p className="font-sans text-[11px] md:text-xs text-neutral-400">
                    Sovereign non-interest agreements utilized by Hazine Arc to
                    securely route structural capital.
                  </p>
                </div>
                {/* Tabs selection */}
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: "mudarabah", label: "Mudarabah (Trust Financing)" },
                    {
                      id: "musharakah",
                      label: "Musharakah (Diminishing Partnership)",
                    },
                    { id: "wakalah", label: "Wakalah (Agency Agreement)" },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setSelectedContract(tab.id)}
                      className={`cursor-pointer px-4 py-2 rounded-md text-xs font-mono tracking-wider transition-all duration-300 ${
                        selectedContract === tab.id
                          ? "bg-[#3b82f6] text-black font-semibold"
                          : "bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800"
                      }`}
                    >
                      {tab.label.split(" (")[0]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tab Display Content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedContract}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.2 }}
                  className="bg-black/40 rounded-lg p-5 border border-dashed border-neutral-800 flex flex-col md:flex-row justify-between gap-6 items-start"
                >
                  <div className="flex-1">
                    <p className="font-display font-bold text-blue-100 text-sm tracking-wide mb-1.5 uppercase">
                      {selectedContract === "mudarabah" &&
                        "Mudarabah (Trust Financing)"}
                      {selectedContract === "musharakah" &&
                        "Musharakah (Diminishing Partnership)"}
                      {selectedContract === "wakalah" &&
                        "Wakalah (Agency Agreement)"}
                    </p>
                    <p className="font-sans text-neutral-400 text-xs md:text-sm leading-relaxed max-w-3xl">
                      {selectedContract === "mudarabah" &&
                        "Investors act as Rab-ul-Maal (Capital Providers) and Hazine Arc acts as the Mudarib (Managing Partner). Net divisible profits are split according to individual project structures, typically allocating 40% to 50% to the investing partners."}
                      {selectedContract === "musharakah" &&
                        "Joint ownership arrangements where partners contribute capital proportionally and share profits/losses based on agreed ratios. Ownership transfers progressively to the operating partner over the contract term."}
                      {selectedContract === "wakalah" &&
                        "Joint ventures established on pro-rata capital contribution models, or agency agreements where Hazine Arc acts as a professional agent for a predefined fee layout."}
                    </p>
                  </div>
                  <div className="flex shrink-0 gap-2 items-center text-xs font-mono bg-neutral-950 border border-neutral-800 rounded px-3 py-1.5">
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    <span className="text-neutral-400">
                      ACTIVE REGISTERED STANDARD
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* ======================================= */}
        {/* SECTION 3: CORE OPERATIONAL & RWAs      */}
        {/* ======================================= */}
        <section
          id="pillars"
          className="relative w-full border-t border-gray-900/40 bg-[#000000]/40 backdrop-blur-[1px] px-6 md:px-12 py-20 md:py-28 select-text"
        >
          {/* Subtle Background grids */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#0c0c0c_1px,transparent_1px),linear-gradient(to_bottom,#0c0c0c_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none opacity-40" />

          <div className="max-w-6xl w-full mx-auto flex flex-col justify-between h-full z-10">
            {/* Header narrative block */}
            <div className="mb-12 text-left">
              <div className="inline-flex items-center gap-2 mb-3">
                <span className="font-mono text-xs text-[#10b981] uppercase tracking-widest font-bold">
                  SECTION 05
                </span>
                <span className="h-[1px] w-8 bg-[#10b981]/40" />
                <span className="font-mono text-xs text-gray-500">
                  TANGIBLE ECONOMICS
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4">
                Real-World{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#10b981] to-[#3b82f6]">
                  Asset Pipelines
                </span>
              </h2>
              <p className="font-sans text-gray-400 text-sm md:text-base mt-2 max-w-2xl">
                Strategic structural divisions allocating pooled capital
                directly to high-utility asset operations across key Bangladesh
                economic corridors.
              </p>
            </div>

            {/* Core RWA 2x2 Grid with Placeholders adjacent to texts */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {RWA_PILLARS.map((pillar, index) => {
                const neonColor =
                  index % 2 === 0 ? "rgba(99,102,241,1)" : "rgba(16,185,129,1)";

                return (
                  <GlowPillarCard
                    key={index}
                    index={index}
                    pillar={pillar}
                    neonColor={index % 2 === 0 ? "indigo" : "emerald"}
                    onClick={() => setSelectedPillarIndex(index)}
                  >
                    {/* Square Image Placeholder Card */}
                    <div className="sm:w-1/3 shrink-0 flex items-stretch relative z-10">
                      <img
                        src={pillar.image}
                        alt={pillar.title}
                        className="w-full object-cover border border-gray-800 rounded-2xl bg-[#000000]"
                      />
                    </div>

                    {/* Meta Narrative Column */}
                    <div className="flex-1 flex flex-col justify-between text-left relative z-10 pointer-events-none">
                      <div>
                        {/* Tags */}
                        <div className="flex justify-between items-center mb-4">
                          <span className="font-mono text-[9px] text-gray-500 tracking-wider font-bold">
                            RWA PILLAR _0{index + 1}
                          </span>
                          <span className="text-[9px] bg-gray-900 border border-t-[rgba(255,255,255,0.1)] border-b-[rgba(0,0,0,1)] text-gray-300 px-3 py-1 rounded-full font-mono uppercase font-semibold">
                            {pillar.badge}
                          </span>
                        </div>
                        {/* Title */}
                        <h3 className="text-xl font-bold text-white mb-2 transition-colors">
                          {pillar.title}
                        </h3>
                        {/* Description */}
                        <p className="font-sans text-gray-400 text-sm leading-relaxed line-clamp-3">
                          {pillar.desc}
                        </p>
                      </div>

                      {/* Click to inspect detail row */}
                      <div className="mt-6 pt-4 border-t border-gray-800 flex items-center justify-between font-mono text-[10px] text-gray-500 group-hover:text-white transition-colors">
                        <span>DETAILED OPERATION DEPLOYMENT</span>
                        <div className="flex items-center justify-center w-6 h-6 rounded-full bg-gray-800/50 group-hover:bg-indigo-500/20 group-hover:text-indigo-400 transition-all duration-300 transform group-hover:translate-x-2">
                          <ArrowRight className="w-3 h-3" />
                        </div>
                      </div>
                    </div>
                  </GlowPillarCard>
                );
              })}
            </div>

            {/* --- INTERACTIVE PILLAR CORE DETAIL DRAWER/MODAL --- */}
            <AnimatePresence>
              {selectedPillarIndex !== null && (
                <div
                  className="fixed inset-0 z-[100] flex sm:items-center items-end justify-center p-0 sm:p-6 bg-[#000000]/90 backdrop-filter backdrop-blur-xl"
                  onClick={() => setSelectedPillarIndex(null)}
                >
                  <motion.div
                    initial={{ opacity: 0, y: "100%" }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: "100%" }}
                    transition={{ type: "spring", damping: 25, stiffness: 200 }}
                    drag="y"
                    dragConstraints={{ top: 0, bottom: 0 }}
                    dragElastic={{ top: 0, bottom: 1 }}
                    onDragEnd={(e, info) => {
                      if (info.offset.y > 100 || info.velocity.y > 500) {
                        setSelectedPillarIndex(null);
                      }
                    }}
                    className="relative w-full max-w-3xl h-[85vh] sm:h-auto sm:max-h-[90vh] flex flex-col bg-[#050505] sm:border border-[#3b82f6]/40 border-t-[#3b82f6]/40 border-l-transparent border-r-transparent border-b-transparent p-0 sm:p-6 md:p-10 text-left shadow-[0_0_80px_rgba(59,130,246,0.15)] rounded-t-3xl sm:rounded-none overflow-hidden"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {/* Mobile drag handle */}
                    <div className="w-12 h-1.5 bg-gray-700/50 rounded-full mx-auto mt-4 mb-2 sm:hidden shrink-0 cursor-grab active:cursor-grabbing" />
                    
                    {/* Scrollable Container */}
                    <div className="flex-1 overflow-y-auto px-6 pb-12 sm:p-0 scrollbar-thin scrollbar-thumb-[#3b82f6]/20 relative">
                      {/* Cyberpunk Scanline overlay */}
                      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] z-0" />
  
                      {/* Glowing corners (desktop only) */}
                      <div className="hidden sm:block absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#3b82f6] shadow-[0_0_10px_rgba(59,130,246,0.8)] z-10" />
                      <div className="hidden sm:block absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#d946ef] shadow-[0_0_10px_rgba(217,70,239,0.8)] z-10" />
                      <div className="hidden sm:block absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#d946ef] shadow-[0_0_10px_rgba(217,70,239,0.8)] z-10" />
                      <div className="hidden sm:block absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#3b82f6] shadow-[0_0_10px_rgba(59,130,246,0.8)] z-10" />
  
                      <div className="relative z-10">
                        <div className="flex justify-between items-start md:items-end mb-6 md:mb-8 border-b border-gray-800 pb-4">
                          <div className="pr-4">
                            <span className="inline-block px-2 py-1 mb-2 bg-[#3b82f6]/10 text-[#3b82f6] border border-[#3b82f6]/30 text-[10px] font-mono rounded-none font-bold uppercase tracking-widest shadow-[0_0_10px_rgba(59,130,246,0.2)]">
                              SYS.AUDIT // ACTIVE
                            </span>
                            <h3 className="text-2xl md:text-4xl font-black text-white tracking-tighter uppercase font-mono">
                              {RWA_PILLARS[selectedPillarIndex].title}
                            </h3>
                          </div>
                          <button
                            onClick={() => setSelectedPillarIndex(null)}
                            className="px-3 py-1.5 md:px-4 md:py-2 bg-[#000000] hover:bg-[#3b82f6]/20 text-xs text-[#3b82f6] hover:text-white border border-[#3b82f6]/50 transition-all font-mono tracking-widest shadow-[0_0_15px_rgba(59,130,246,0.2)] shrink-0 mt-1 md:mt-0"
                          >
                            CLOSE
                          </button>
                        </div>
  
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                          <div className="md:col-span-8 space-y-6">
                            <div className="p-5 bg-gradient-to-r from-[#0d0d11] to-transparent border-l-2 border-[#d946ef]">
                              <h4 className="font-mono text-[10px] text-[#d946ef] font-bold uppercase tracking-widest mb-2">
                                System Overview_
                              </h4>
                              <p className="font-mono text-gray-300 text-xs leading-relaxed">
                                {RWA_PILLARS[selectedPillarIndex].desc}
                              </p>
                            </div>
  
                            <div className="p-5 bg-gradient-to-r from-[#0d0d11] to-transparent border-l-2 border-[#3b82f6]">
                              <h4 className="font-mono text-[10px] text-[#3b82f6] font-bold uppercase tracking-widest mb-2">
                                Capital Mechanics // Yield
                              </h4>
                              <p className="font-mono text-gray-300 text-xs leading-relaxed">
                                {RWA_PILLARS[selectedPillarIndex].details}
                              </p>
                            </div>
                          </div>
  
                          <div className="md:col-span-4 space-y-4">
                            <div className="p-4 border border-gray-800 bg-[#080808] relative overflow-hidden group">
                              <div className="absolute top-0 right-0 w-full h-[1px] bg-gradient-to-r from-transparent to-[#10b981] opacity-50 group-hover:opacity-100 transition-opacity" />
                              <span className="block text-gray-500 font-mono text-[9px] uppercase tracking-widest mb-1">
                                RECONCILIATION
                              </span>
                              <span className="text-[#10b981] font-mono text-xs font-bold uppercase block">
                                Quarterly Waterfall
                              </span>
                            </div>
                            <div className="p-4 border border-gray-800 bg-[#080808] relative overflow-hidden group">
                              <div className="absolute top-0 right-0 w-full h-[1px] bg-gradient-to-r from-transparent to-[#6366f1] opacity-50 group-hover:opacity-100 transition-opacity" />
                              <span className="block text-gray-500 font-mono text-[9px] uppercase tracking-widest mb-1">
                                SHARIAH METRIC
                              </span>
                              <span className="text-[#6366f1] text-xs font-mono font-bold uppercase block">
                                100% Asset-Backed
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>

            {/* ADMIN DASHBOARD MODAL */}
            <AnimatePresence>
              {showAdminDashboard && (
                <div
                  className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6 bg-[#000000]/90 backdrop-filter backdrop-blur-xl"
                  onClick={() => setShowAdminDashboard(false)}
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#050505] border border-[#d946ef]/50 p-6 md:p-10 text-left shadow-[0_0_80px_rgba(217,70,239,0.2)] scrollbar-thin scrollbar-thumb-[#d946ef]/20"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-[#3b82f6] via-[#d946ef] to-[#10b981]" />
                    <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#d946ef] shadow-[0_0_10px_rgba(217,70,239,0.8)] z-10" />
                    <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#d946ef] shadow-[0_0_10px_rgba(217,70,239,0.8)] z-10" />
                    <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#d946ef] shadow-[0_0_10px_rgba(217,70,239,0.8)] z-10" />

                    <div className="flex justify-between items-start md:items-end mb-6 md:mb-8 border-b border-gray-800 pb-4 relative z-10">
                      <div className="pr-4">
                        <span className="inline-block px-2 py-1 mb-2 bg-[#d946ef]/10 text-[#d946ef] border border-[#d946ef]/30 text-[10px] font-mono rounded-none font-bold uppercase tracking-widest shadow-[0_0_10px_rgba(217,70,239,0.2)]">
                          SYS.ADMIN // OVERRIDE
                        </span>
                        <h3 className="text-2xl md:text-4xl font-black text-white tracking-tighter uppercase font-mono">
                          Command Center
                        </h3>
                      </div>
                      <button
                        onClick={() => setShowAdminDashboard(false)}
                        className="px-3 py-1.5 md:px-4 md:py-2 bg-[#000000] hover:bg-[#d946ef]/20 text-xs text-[#d946ef] hover:text-white border border-[#d946ef]/50 transition-all font-mono tracking-widest shadow-[0_0_15px_rgba(217,70,239,0.2)] shrink-0 mt-1 md:mt-0"
                      >
                        CLOSE
                      </button>
                    </div>

                    <div className="space-y-8 relative z-10">
                      <div className="flex justify-between items-center">
                        <h4 className="text-[#3b82f6] text-lg font-bold font-mono tracking-widest uppercase">Project Showcase Management</h4>
                        <button 
                          onClick={() => setShowcaseProjects([...showcaseProjects, { id: Date.now().toString(), title: "New Project", description: "Project Description", status: "Active & Scaling", sector: "New Sector", image: "" }])}
                          className="px-3 py-1.5 bg-[#3b82f6]/10 hover:bg-[#3b82f6]/30 text-[#3b82f6] border border-[#3b82f6]/50 transition-colors font-mono text-[10px] tracking-widest uppercase cursor-pointer"
                        >
                          + Add Project
                        </button>
                      </div>

                      <div className="flex flex-col gap-6">
                        {showcaseProjects.map((project, idx) => (
                          <div key={project.id} className="p-5 border border-gray-800 bg-[#080808] relative group">
                            <button 
                              onClick={() => {
                                const newProj = showcaseProjects.filter((_, i) => i !== idx);
                                setShowcaseProjects(newProj);
                              }}
                              className="absolute top-4 right-4 text-gray-600 hover:text-red-500 transition-colors z-20 cursor-pointer"
                              title="Delete Project"
                            >
                              <X className="w-5 h-5" />
                            </button>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div>
                                <label className="block text-[9px] font-mono text-gray-500 uppercase tracking-widest mb-1">Project Title</label>
                                <input 
                                  value={project.title}
                                  onChange={(e) => {
                                    const updated = [...showcaseProjects];
                                    updated[idx].title = e.target.value;
                                    setShowcaseProjects(updated);
                                  }}
                                  className="w-full bg-[#000000] border border-gray-800 text-white p-2.5 text-xs font-mono outline-none focus:border-[#3b82f6] transition-colors"
                                />
                              </div>
                              <div className="pr-8">
                                <label className="block text-[9px] font-mono text-gray-500 uppercase tracking-widest mb-1">Project Status</label>
                                <input 
                                  value={project.status}
                                  onChange={(e) => {
                                    const updated = [...showcaseProjects];
                                    updated[idx].status = e.target.value;
                                    setShowcaseProjects(updated);
                                  }}
                                  className="w-full bg-[#000000] border border-gray-800 text-white p-2.5 text-xs font-mono outline-none focus:border-[#3b82f6] transition-colors"
                                />
                              </div>
                              <div className="md:col-span-2">
                                <label className="block text-[9px] font-mono text-gray-500 uppercase tracking-widest mb-1">Project Description</label>
                                <textarea 
                                  value={project.description}
                                  onChange={(e) => {
                                    const updated = [...showcaseProjects];
                                    updated[idx].description = e.target.value;
                                    setShowcaseProjects(updated);
                                  }}
                                  className="w-full bg-[#000000] border border-gray-800 text-white p-2.5 text-xs font-mono outline-none focus:border-[#3b82f6] min-h-[80px] transition-colors resize-y"
                                />
                              </div>
                              <div>
                                <label className="block text-[9px] font-mono text-gray-500 uppercase tracking-widest mb-1">Sector Allocation</label>
                                <input 
                                  value={project.sector}
                                  onChange={(e) => {
                                    const updated = [...showcaseProjects];
                                    updated[idx].sector = e.target.value;
                                    setShowcaseProjects(updated);
                                  }}
                                  className="w-full bg-[#000000] border border-gray-800 text-white p-2.5 text-xs font-mono outline-none focus:border-[#3b82f6] transition-colors"
                                />
                              </div>
                              <div>
                                <label className="block text-[9px] font-mono text-gray-500 uppercase tracking-widest mb-1">Image URL (Optional)</label>
                                <input 
                                  value={project.image}
                                  onChange={(e) => {
                                    const updated = [...showcaseProjects];
                                    updated[idx].image = e.target.value;
                                    setShowcaseProjects(updated);
                                  }}
                                  placeholder="Leave empty for default logo..."
                                  className="w-full bg-[#000000] border border-gray-800 text-white p-2.5 text-xs font-mono outline-none focus:border-[#3b82f6] transition-colors"
                                />
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* ======================================= */}
        {/* SECTION 6: ACTIVE PROJECT SHOWCASE      */}
        {/* ======================================= */}
        <section
          id="showcase"
          className="relative w-full border-t border-gray-900/40 bg-[#000000]/40 backdrop-blur-[1px] px-6 md:px-12 py-20 md:py-28 select-text"
        >
          <div className="max-w-6xl w-full mx-auto flex flex-col justify-between h-full z-10 relative">
            <div className="mb-12 text-left">
              <div className="inline-flex items-center gap-2 mb-3">
                <span className="font-mono text-xs text-[#3b82f6] uppercase tracking-widest font-bold">
                  SECTION 06
                </span>
                <span className="h-[1px] w-8 bg-[#3b82f6]/40" />
                <span className="font-mono text-xs text-gray-500">
                  ACTIVE DEPLOYMENT
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4">
                Active <span className="text-[#a78bfa]">Project</span> Showcase
              </h2>
              <p className="font-sans text-gray-400 text-sm md:text-base mt-2 max-w-2xl">
                Highlighting successful active deployments structurally
                operating under the Hazine Arc portfolio.
              </p>

              <div className="flex items-center gap-3 mt-8 flex-wrap">
                {(["All", "Active", "Scaling"] as const).map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setShowcaseFilter(filter)}
                    className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
                      showcaseFilter === filter
                        ? "bg-[#3b82f6] text-white shadow-[0_0_15px_rgba(59,130,246,0.6)]"
                        : "bg-transparent text-gray-500 border border-gray-800 hover:border-gray-600 hover:text-white"
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-8">
              {showcaseProjects.filter((p) => {
                  if (showcaseFilter === "All") return true;
                  return p.status.toLowerCase().includes(showcaseFilter.toLowerCase());
                }).length === 0 ? (
                <div className="w-full p-12 bg-[#0d0d11] border border-gray-800 rounded-3xl text-center">
                  <p className="text-gray-400 font-mono text-xs tracking-widest uppercase mb-4">No Matching Projects</p>
                  <button onClick={() => setShowcaseFilter("All")} className="text-[#3b82f6] text-xs font-bold hover:underline">
                    Clear Filters
                  </button>
                </div>
              ) : showcaseProjects
                .filter((p) => {
                  if (showcaseFilter === "All") return true;
                  return p.status.toLowerCase().includes(showcaseFilter.toLowerCase());
                })
                .map((project, idx) => (
                <motion.div 
                  key={project.id || idx} 
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.7, delay: idx * 0.15, ease: "easeOut" }}
                  className="bg-[#0d0d11] border border-gray-800 rounded-3xl overflow-hidden flex flex-col lg:flex-row shadow-[0_0_50px_rgba(59,130,246,0.15)]"
                >
                  <div className="lg:w-1/2 p-6 md:p-10 flex items-center justify-center bg-[#080808]">
                    {project.image ? (
                        <div className="relative w-full h-full min-h-[300px] md:min-h-[450px] flex items-center justify-center p-4 bg-black rounded-2xl border border-[#3b82f6]/20 shadow-[0_0_30px_rgba(59,130,246,0.15)] overflow-hidden">
                          <img
                            src={project.image}
                            alt={project.title}
                            className="max-w-full max-h-full object-contain"
                          />
                        </div>
                    ) : (
                      <div className="relative w-full h-full min-h-[300px] md:min-h-[450px] flex items-center justify-center p-8 overflow-hidden rounded-2xl border border-[#3b82f6]/20 bg-gradient-to-b from-[#0a0a0f] to-[#050508] shadow-[0_0_50px_rgba(59,130,246,0.1),inset_0_0_80px_rgba(0,0,0,0.8)] group">
                        {/* Glowing Background Elements */}
                        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.15)_0%,transparent_70%)] opacity-50 group-hover:opacity-100 transition-opacity duration-700" />
                        
                        {/* Luxury Frame */}
                        <div className="absolute inset-4 border border-white/5 rounded-xl z-10 pointer-events-none" />
                        <div className="absolute inset-x-8 top-8 h-[1px] bg-gradient-to-r from-transparent via-[#3b82f6]/50 to-transparent z-10" />
                        <div className="absolute inset-x-8 bottom-8 h-[1px] bg-gradient-to-r from-transparent via-[#3b82f6]/50 to-transparent z-10" />
                        
                        <div className="relative z-20 flex flex-col items-center justify-center text-center">
                          <h3 className="font-bold text-4xl md:text-5xl uppercase tracking-[0.15em] mb-4 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)] transition-transform duration-500 group-hover:scale-105" style={{ fontFamily: "'Mokoto', 'Orbitron', 'JetBrains Mono', sans-serif" }}>
                            <span className="text-white">{project.title.split(' ')[0]}</span><br/>
                            <span className="text-[#3b82f6] text-[0.8em]">{project.title.split(' ').slice(1).join(' ') || 'ARC'}</span>
                          </h3>
                          <div className="w-12 h-[1px] bg-[#3b82f6]/50 mb-6" />
                          <div className="flex flex-col gap-2 font-mono text-[9px] sm:text-[10px] text-[#3b82f6]/70 uppercase tracking-[0.3em]">
                            <span>Premium Apparel</span>
                            <span>Real-World Asset Backed</span>
                            <span>Global Retail Expansion</span>
                            <span className="mt-4 text-white/50 bg-black/50 px-2 py-1 rounded inline-block mx-auto">[ 🖼️ IMAGE PLACEHOLDER ]</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="lg:w-1/2 p-8 md:p-12 border-t lg:border-t-0 lg:border-l border-gray-800 flex flex-col justify-center relative bg-[#09090c]">
                    <h3 className="text-2xl md:text-4xl font-bold text-white mb-2 tracking-tight">
                      {project.title}
                    </h3>
                    {project.tagline && (
                      <p className="text-[#3b82f6]/80 text-sm md:text-base font-light tracking-[0.2em] uppercase mb-6 drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]">
                        {project.tagline}
                      </p>
                    )}
                    <div className="font-sans text-gray-400 text-sm leading-relaxed mb-6 space-y-4">
                      {project.description.split('\n\n').map((para, i) => (
                        <p key={i}>{para}</p>
                      ))}
                    </div>

                    {(project.instagramUrl || project.facebookUrl || project.tiktokUrl || project.websiteUrl) && (
                      <div className="flex flex-wrap gap-4 mb-8">
                        {project.instagramUrl && (
                          <a href={project.instagramUrl} target="_blank" rel="noopener noreferrer" className="px-5 py-2.5 rounded-full bg-white/5 border border-[#3b82f6]/30 text-white/90 text-xs font-mono font-bold tracking-wider hover:-translate-y-0.5 hover:bg-white/10 hover:border-[#3b82f6]/60 hover:shadow-[0_0_20px_rgba(59,130,246,0.3),_0_0_40px_rgba(217,70,239,0.15)] transition-all duration-300 backdrop-blur-md flex items-center gap-2 group">
                            Instagram <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                          </a>
                        )}
                        {project.facebookUrl && (
                          <a href={project.facebookUrl} target="_blank" rel="noopener noreferrer" className="px-5 py-2.5 rounded-full bg-white/5 border border-[#3b82f6]/30 text-white/90 text-xs font-mono font-bold tracking-wider hover:-translate-y-0.5 hover:bg-white/10 hover:border-[#3b82f6]/60 hover:shadow-[0_0_20px_rgba(59,130,246,0.3),_0_0_40px_rgba(217,70,239,0.15)] transition-all duration-300 backdrop-blur-md flex items-center gap-2 group">
                            Facebook <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                          </a>
                        )}
                        {project.tiktokUrl && (
                          <a href={project.tiktokUrl} target="_blank" rel="noopener noreferrer" className="px-5 py-2.5 rounded-full bg-white/5 border border-[#3b82f6]/30 text-white/90 text-xs font-mono font-bold tracking-wider hover:-translate-y-0.5 hover:bg-white/10 hover:border-[#3b82f6]/60 hover:shadow-[0_0_20px_rgba(59,130,246,0.3),_0_0_40px_rgba(217,70,239,0.15)] transition-all duration-300 backdrop-blur-md flex items-center gap-2 group">
                            TikTok <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                          </a>
                        )}
                        {project.websiteUrl && (
                          <a href={project.websiteUrl} target="_blank" rel="noopener noreferrer" className="px-5 py-2.5 rounded-full bg-white/5 border border-[#3b82f6]/30 text-white/90 text-xs font-mono font-bold tracking-wider hover:-translate-y-0.5 hover:bg-white/10 hover:border-[#3b82f6]/60 hover:shadow-[0_0_20px_rgba(59,130,246,0.3),_0_0_40px_rgba(217,70,239,0.15)] transition-all duration-300 backdrop-blur-md flex items-center gap-2 group">
                            Website <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                          </a>
                        )}
                      </div>
                    )}

                    <div className="flex flex-col gap-3 font-mono text-[10px] text-gray-500 mb-8 p-5 bg-[#000000] rounded-xl border border-gray-800 font-bold tracking-widest uppercase">
                      <div className="flex justify-between items-center pb-3 border-b border-gray-800">
                        <span>Status:</span>
                        <span className="text-[#10b981] flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#10b981] shadow-[0_0_10px_rgba(16,185,129,0.8)]"></div>{" "}
                          {project.status}
                        </span>
                      </div>
                      <div className="flex justify-between items-center pt-2">
                        <span>Sector allocation:</span>
                        <span className="text-[#3b82f6] text-right">{project.sector}</span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-4 mt-auto">
                      <a
                        href="#inquiry"
                        className="w-full text-center bg-[#3b82f6] hover:bg-blue-400 text-white text-xs font-bold tracking-widest uppercase py-4 rounded-xl transition-all duration-300 transform active:scale-95 shadow-[0_0_20px_rgba(59,130,246,0.3)]"
                      >
                        Inquire For Access &rarr;
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ======================================= */}
        {/* SECTION 7: SOVEREIGN INQUIRY (NEW PORTAL)*/}
        {/* ======================================= */}
        <section
          id="inquiry"
          className="relative w-full border-t border-gray-900/40 bg-[#000000]/40 backdrop-blur-[1px] px-6 md:px-12 py-20 md:py-28 select-text"
        >
          <div className="absolute inset-0 bg-radial-[circle_at_bottom,rgba(217,70,239,0.08)_10%,transparent_100%] pointer-events-none" />

          <div className="max-w-4xl w-full mx-auto z-10 relative">
            {/* Header Content */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center gap-2 mb-3">
                <span className="font-mono text-xs text-[#d946ef] uppercase tracking-widest font-bold">
                  SECTION 07
                </span>
                <span className="h-[1px] w-6 bg-[#d946ef]/40" />
                <span className="font-mono text-xs text-gray-500">
                  SECURE CONVERSION PORTAL
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4">
                Sovereign Inquiry &{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d946ef] to-[#6366f1]">
                  Alliance
                </span>
              </h2>
              <p className="font-sans text-gray-400 text-sm md:text-base mt-2 max-w-2xl mx-auto">
                Connect with our advisory board to explore partner class
                eligibility, microfinance allocation loops, or physical asset
                backing program opportunities.
              </p>
            </div>

            {/* Form & Simulated Feedback */}
            <div className="p-8 md:p-12 rounded-3xl bg-[#0d0d11] border border-[#d946ef]/20 shadow-[0_0_40px_rgba(217,70,239,0.15)] relative">
              <div className="absolute top-0 right-0 w-[150px] h-[150px] bg-[#d946ef]/10 rounded-full filter blur-3xl pointer-events-none" />

              {!submitSuccess ? (
                <form
                  onSubmit={handleInquirySubmit}
                  name="sovereign-inquiry"
                  data-netlify="true"
                  className="space-y-6 text-left relative z-10"
                >
                  <input type="hidden" name="form-name" value="sovereign-inquiry" />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Name */}
                    <div>
                      <label className="block text-xs font-mono text-gray-500 uppercase font-bold mb-2">
                        Your Full Name / Entity *
                      </label>
                      <input
                        type="text"
                        name="Full_Name"
                        required
                        value={inquiryName}
                        onChange={(e) => setInquiryName(e.target.value)}
                        placeholder="e.g. Kazi Abdul Tayeb"
                        className="w-full bg-[#080808] border border-gray-800 focus:border-[#d946ef] focus:shadow-[0_0_10px_rgba(217,70,239,0.3)] text-white rounded-xl px-5 py-4 text-sm outline-none transition-all duration-300 placeholder-gray-700"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-mono text-gray-500 uppercase font-bold mb-2">
                        Contact Email Address *
                      </label>
                      <input
                        type="email"
                        name="Contact_Email"
                        required
                        value={inquiryEmail}
                        onChange={(e) => setInquiryEmail(e.target.value)}
                        placeholder="name@corporation.com"
                        className="w-full bg-[#080808] border border-gray-800 focus:border-[#d946ef] focus:shadow-[0_0_10px_rgba(217,70,239,0.3)] text-white rounded-xl px-5 py-4 text-sm outline-none transition-all duration-300 placeholder-gray-700"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Prospective Class selection */}
                    <div>
                      <label className="block text-xs font-mono text-gray-500 uppercase font-bold mb-2">
                        Prospective Backer Class
                      </label>
                      <select
                        name="Prospective_Backer_Class"
                        value={inquiryClass}
                        onChange={(e) => setInquiryClass(e.target.value)}
                        className="w-full bg-[#080808] border border-gray-800 focus:border-[#d946ef] focus:shadow-[0_0_10px_rgba(217,70,239,0.3)] text-white rounded-xl px-5 py-4 text-sm outline-none transition-all duration-300 appearance-none cursor-pointer"
                      >
                        <option value="Class A">
                          Class A (Retail - Capital under 2k BDT)
                        </option>
                        <option value="Class B">
                          Class B (Private partner - Capital 20k to 50k BDT)
                        </option>
                        <option value="Class C">
                          Class C (Strategic - Capital 50k+ BDT)
                        </option>
                        <option value="Microfinance Loop">
                          Microfinance Grassroots Loop Candidate
                        </option>
                      </select>
                    </div>

                    {/* Department / Category of Interest */}
                    <div>
                      <label className="block text-xs font-mono text-gray-500 uppercase font-bold mb-2">
                        Primary System Interest
                      </label>
                      <select
                        name="Primary_System_Interest"
                        value={inquiryCategory}
                        onChange={(e) => setInquiryCategory(e.target.value)}
                        className="w-full bg-[#080808] border border-gray-800 focus:border-[#d946ef] focus:shadow-[0_0_10px_rgba(217,70,239,0.3)] text-white rounded-xl px-5 py-4 text-sm outline-none transition-all duration-300 appearance-none cursor-pointer"
                      >
                        <option value="Strategic Microfinance">
                          Strategic Microfinance Backing
                        </option>
                        <option value="E-Commerce Real-World Operations">
                          E-Commerce Real-World Operations
                        </option>
                        <option value="Real Estate Infrastructure backing">
                          Real Estate Infrastructure Backing
                        </option>
                        <option value="Agricultural Food Salam grids">
                          Agricultural Food Salam Grids
                        </option>
                        <option value="Sovereign Ledger Partnership">
                          Sovereign Ledger Partnership
                        </option>
                      </select>
                    </div>
                  </div>

                  {/* Message body */}
                  <div>
                    <label className="block text-xs font-mono text-gray-500 uppercase font-bold mb-2">
                      Inquiry Memo / Alliance Proposal Message
                    </label>
                    <textarea
                      name="Inquiry_Memo"
                      rows={4}
                      value={inquiryMessage}
                      onChange={(e) => setInquiryMessage(e.target.value)}
                      placeholder="Detail your request, target timelines, or investment inquiries cleanly..."
                      className="w-full bg-[#080808] border border-gray-800 focus:border-[#d946ef] focus:shadow-[0_0_10px_rgba(217,70,239,0.3)] text-white rounded-xl px-5 py-4 text-sm outline-none transition-all duration-300 resize-none placeholder-gray-700"
                    />
                  </div>

                  {/* Anti-Riba Commitment Checkbox */}
                  <div className="flex items-start gap-4 p-5 rounded-2xl bg-[#000000] border border-[#10b981]/20">
                    <input
                      type="checkbox"
                      name="Terms_Acknowledged"
                      required
                      id="ethics-check"
                      className="mt-0.5 w-4 h-4 rounded border-gray-700 bg-gray-900 cursor-pointer accent-[#10b981]"
                    />
                    <label
                      htmlFor="ethics-check"
                      className="font-sans text-xs text-gray-400 select-none cursor-pointer leading-relaxed"
                    >
                      I acknowledge Hazine Arc's commitment to interest-free
                      Shariah operational codes. I guarantee that my prospective
                      transactions align with the ethical constraints outlined
                      by the board.
                    </label>
                  </div>

                  {/* Submit Button */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={isSubmitting}
                    className="group relative w-full overflow-hidden bg-[#0d0d11] border border-[#d946ef]/60 text-white font-bold py-5 rounded-xl text-xs tracking-widest uppercase transition-all duration-300 disabled:opacity-50 mt-8 shadow-[0_0_20px_rgba(217,70,239,0.15)] hover:shadow-[0_0_30px_rgba(217,70,239,0.4)]"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-[#d946ef]/0 via-[#d946ef]/20 to-[#d946ef]/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out" />
                    
                    <div className="relative flex items-center justify-center gap-3 z-10">
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-[#d946ef] border-t-transparent rounded-full animate-spin" />
                          <span className="hidden sm:inline text-[#d946ef]">Verifying Non-Interest Compliance...</span>
                          <span className="sm:hidden text-[#d946ef]">Verifying...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4 text-[#d946ef] group-hover:text-white transition-colors" />
                          <span className="hidden sm:inline text-gray-200 group-hover:text-white transition-colors">Submit Sovereign Application</span>
                          <span className="sm:hidden text-gray-200 group-hover:text-white transition-colors">Submit Application</span>
                        </>
                      )}
                    </div>
                  </motion.button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10 space-y-6"
                >
                  <div className="w-20 h-20 rounded-full bg-[#10b981]/10 border border-[#10b981]/30 flex items-center justify-center mx-auto my-4 text-[#10b981] shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                    <CheckCircle className="w-10 h-10" />
                  </div>

                  <div>
                    <h3 className="text-3xl font-black text-white tracking-tight mb-2">
                      Application Logged Successfully
                    </h3>
                    <p className="font-sans text-gray-400 text-sm mt-2 max-w-md mx-auto leading-relaxed">
                      Thank you,{" "}
                      <strong className="text-white font-semibold">
                        {inquiryName}
                      </strong>
                      . Your ethical alliance request has been filed in the
                      non-usury secure ledger system.
                    </p>
                  </div>

                  {/* Cryptographic Proof card */}
                  <div className="max-w-md mx-auto p-5 rounded-2xl bg-[#000000] border border-gray-800 text-left font-mono text-xs space-y-3">
                    <div className="text-[#6366f1] font-bold border-b border-gray-800 pb-3 flex justify-between items-center text-[10px]">
                      <span>SHARIAH LEDGER TRANSACTION RECEIPT</span>
                      <span className="text-[9px] bg-[#6366f1]/20 px-2 py-1 rounded text-[#6366f1] border border-[#6366f1]/30">
                        LOGGED
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-[10px] pt-1">
                      <span className="text-gray-500 font-bold">PROOFTAG:</span>
                      <span className="text-white col-span-2 select-all font-semibold font-mono">
                        {transactionStamp}
                      </span>

                      <span className="text-gray-500 font-bold">
                        APPLICANT:
                      </span>
                      <span className="text-gray-300 col-span-2 truncate">
                        {inquiryName}
                      </span>

                      <span className="text-gray-500 font-bold">EMAIL:</span>
                      <span className="text-gray-300 col-span-2">
                        {inquiryEmail}
                      </span>

                      <span className="text-gray-500 font-bold">
                        QUALIFIER:
                      </span>
                      <span className="text-[#d946ef] col-span-2 font-semibold">
                        {inquiryClass}
                      </span>

                      <span className="text-neutral-500">SYSTEM CO:</span>
                      <span className="text-purple-300 col-span-2">
                        {inquiryCategory}
                      </span>
                    </div>
                    <div className="pt-2 border-t border-neutral-900 text-[9px] text-neutral-600">
                      Timestamp: {new Date().toLocaleString()} | Board registry
                      queue active.
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setSubmitSuccess(false);
                      setInquiryName("");
                      setInquiryEmail("");
                    }}
                    className="cursor-pointer bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 hover:text-white px-5 py-2.5 rounded-lg text-xs font-mono transition-colors"
                  >
                    Submit Another Inquiry
                  </button>
                </motion.div>
              )}
            </div>
          </div>
        </section>

        {/* ======================================= */}
        {/* SECTION 8: PARTNER TESTIMONIALS         */}
        {/* ======================================= */}
        <section
          id="testimonials"
          className="relative w-full border-t border-gray-900/40 bg-[#000000]/40 backdrop-blur-[1px] px-6 md:px-12 py-20 md:py-28 select-text"
        >
          <div className="max-w-6xl w-full mx-auto z-10 relative">
            <div className="text-center mb-16">
              <div className="inline-flex items-center justify-center gap-2 mb-3">
                <span className="font-mono text-xs text-[#10b981] uppercase tracking-widest font-bold">
                  SECTION 08
                </span>
                <span className="h-[1px] w-6 bg-[#10b981]/40" />
                <span className="font-mono text-xs text-gray-500">
                  MARKET VALIDATION
                </span>
              </div>
              <h2 className="text-3xl md:text-5xl font-black text-white mb-6 tracking-tight uppercase">
                Stakeholder Insights
              </h2>
              <p className="font-sans text-gray-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
                Reflections from our trusted structural partners and holding associates operating within the Hazine Arc strategic ecosystem.
              </p>
            </div>

            <div className="flex items-center justify-center py-12">
              <div className="border border-gray-800 bg-[#080808] px-8 py-6 rounded-2xl flex flex-col items-center shadow-[0_0_40px_rgba(16,185,129,0.05)]">
                <span className="text-[#10b981] font-mono text-xs uppercase tracking-[0.3em] font-bold mb-3 block">
                  Coming Soon
                </span>
                <p className="text-gray-400 font-sans text-sm text-center max-w-sm">
                  Stakeholder testimonials and partner insights will be available in the upcoming structural update phase.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ======================================= */}
        {/* SECTION 9: OFFICIAL DIGITAL PRESENCE    */}
        {/* ======================================= */}
        <section className="relative w-full border-t border-gray-900 bg-[#000000] px-6 md:px-12 py-16">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12 z-10 relative">
            <div className="text-left max-w-xl">
              <div className="inline-flex items-center gap-2 mb-3">
                <span className="font-mono text-xs text-[#3b82f6] uppercase tracking-widest font-bold">
                  OFFICIAL OUTLETS
                </span>
                <span className="h-[1px] w-6 bg-[#3b82f6]/40" />
              </div>
              <h3 className="text-3xl font-black text-white mb-2 uppercase tracking-tight">
                Connect With Hazine Arc
              </h3>
              <p className="font-sans text-gray-400 text-sm">
                Follow our official structural updates and portfolio
                announcements directly.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              {[
                {
                  name: "Facebook",
                  url: "https://www.facebook.com/share/1TNTte7yM9/",
                },
                { name: "X (Twitter)", url: "https://x.com/HazineArc" },
                { name: "Instagram", url: "https://www.instagram.com/hazine.arc?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" },
                { name: "Threads", url: "https://www.threads.com/@hazine.arc" },
                {
                  name: "LinkedIn",
                  url: "https://linkedin.com/company/hazinearc",
                },
              ].map((slink) => (
                <a
                  key={slink.name}
                  href={slink.url}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-[#000000] border border-gray-800 hover:border-[#6366f1]/50 hover:bg-[#0d0d11] px-6 py-4 rounded-xl text-center group transition-all duration-300 min-w-[140px] shadow-[0_5px_15px_rgba(0,0,0,0.3)] hover:shadow-[0_0_20px_rgba(99,102,241,0.2)]"
                >
                  <span className="block font-bold text-gray-300 group-hover:text-white transition-colors uppercase tracking-wider text-sm mb-1">
                    {slink.name}
                  </span>
                  <span className="font-mono text-[9px] text-[#3b82f6] tracking-widest uppercase font-bold">
                    Verified Outlet
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ======================================= */}
        {/* THE VERY BOTTOM CENTERED FOOTER BLOCK     */}
        {/* ======================================= */}
        <footer className="w-full pt-16 border-t border-gray-900 z-10 text-center px-6 md:px-12 bg-[#000000]">
          <div className="max-w-6xl mx-auto flex flex-col gap-12">
            {/* Top row of footer */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 text-left items-start pb-8 border-b border-gray-900">
              {/* Brand and Tag */}
              <div className="md:col-span-5 space-y-4">
                <div className="flex items-center gap-3">
                  <h3 className="font-bold text-base uppercase tracking-wider" style={{ fontFamily: "'Mokoto', 'Orbitron', 'JetBrains Mono', sans-serif" }}>
                    <span className="text-white">HAZINE</span> <span className="text-[#3b82f6]">ARC</span>
                  </h3>
                </div>
                <p className="font-sans text-gray-400 text-xs leading-relaxed max-w-sm">
                  Partnering with high-octane local enterprises to scale
                  zero-interest economic infrastructure in commerce, logistics,
                  and grassroots microfinance sectors.
                </p>
              </div>

              {/* Quick links columns */}
              <div className="md:col-span-3 space-y-3">
                <h4 className="font-mono text-xs text-[#3b82f6] uppercase tracking-widest font-bold">
                  Sectors & Pillars
                </h4>
                <ul className="text-xs text-gray-400 space-y-2">
                  <li>
                    <button
                      onClick={() => scrollToSection("framework")}
                      className="hover:text-white transition-colors"
                    >
                      Compliance Advisory
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => scrollToSection("pillars")}
                      className="hover:text-white transition-colors"
                    >
                      E-Commerce & Garments
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => scrollToSection("pillars")}
                      className="hover:text-white transition-colors"
                    >
                      Infrastructure Real Estate
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => scrollToSection("pillars")}
                      className="hover:text-white transition-colors"
                    >
                      Salam Food Agrogorids
                    </button>
                  </li>
                </ul>
              </div>

              {/* Location Office Info */}
              <div className="md:col-span-4 space-y-3">
                <h4 className="font-mono text-xs text-[#3b82f6] uppercase tracking-widest font-bold">
                  Corporate Advisory Offices
                </h4>
                <p className="font-sans text-xs text-gray-400 leading-relaxed">
                  Principal Registry Area & Holding Secretariat Layout
                  <br />
                  House #ka-212/14, Namapara Khilkhet, Dhaka-1229.
                </p>
                <div className="pt-2 flex items-center gap-2 text-xs font-mono text-gray-300">
                  <Mail className="w-3.5 h-3.5 text-[#10b981]" />
                  <a href="mailto:hazinearc@gmail.com" className="hover:text-white transition-colors">hazinearc@gmail.com</a>
                </div>
              </div>
            </div>

            {/* Bottom identity row */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-xs font-mono text-gray-500 pb-12">
              {/* Digital identity */}
              <div className="flex flex-col md:flex-row items-center gap-3 md:gap-8">
                <a
                  href="https://www.hazinearc.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white font-bold hover:text-[#10b981] transition-colors"
                >
                  www.hazinearc.com
                </a>
                <span className="hidden md:inline text-gray-800">|</span>
                <span className="text-gray-400">
                  Digital Identity:{" "}
                  <strong className="text-white font-normal">
                    @hazine.arc
                  </strong>
                </span>
                <span className="hidden md:inline text-gray-800">|</span>
                <span className="text-[10px] bg-gray-900 text-gray-500 border border-gray-800 px-3 py-1 rounded font-sans tracking-wide">
                  COMPLIANCE STANDARDS DOCUMENTATION 2026
                </span>
              </div>

              {/* Row of social links exactly as requested */}
              <div className="flex flex-wrap justify-center items-center gap-4 text-[10px] tracking-wider uppercase font-bold text-gray-400">
                {[
                  {
                    name: "Instagram",
                    url: "https://www.instagram.com/hazine.arc?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
                  },
                  {
                    name: "Email",
                    url: "mailto:hazinearc@gmail.com",
                  },
                  {
                    name: "Facebook",
                    url: "https://www.facebook.com/share/1TNTte7yM9/",
                  },
                  { name: "X", url: "https://x.com/HazineArc" },
                  {
                    name: "Threads",
                    url: "https://www.threads.com/@hazine.arc",
                  },
                  {
                    name: "LinkedIn",
                    url: "https://linkedin.com/company/hazinearc",
                  },
                ].map((slink, idx) => (
                  <React.Fragment key={slink.name}>
                    <a
                      href={slink.url}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-white transition-all text-gray-400 flex items-center gap-1"
                    >
                      {slink.name}{" "}
                      <ArrowRight className="w-3 h-3 text-[#3b82f6]/60" />
                    </a>
                    {idx < 5 && <span className="text-gray-800">|</span>}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Copyright block */}
            <div className="flex items-center justify-center gap-4 pb-8 opacity-60 hover:opacity-100 transition-opacity">
              <p className="font-mono text-[9px] text-gray-600 select-none">
                All rights reserved by Hazine Arc holding firm. Ethical
                non-interest Shariah-guided framework certification. Confidential
                documentation structure.
              </p>
              
              <button 
                onClick={() => {
                  if (isAdminAuth) {
                     setShowAdminDashboard(true);
                     return;
                  }
                  const id = prompt("SYS_ADMIN: Enter Authorization ID");
                  if (id === "hazinearc@gmail.com") {
                    const pwd = prompt("SYS_ADMIN: Enter Passcode");
                    if (pwd === "Decidable7%Refreeze9@Situation8") {
                      setIsAdminAuth(true);
                      setShowAdminDashboard(true);
                    } else {
                      alert("Authorization Failed: Invalid Passcode.");
                    }
                  } else {
                    if (id) alert("Authorization Failed: Unrecognized Identity.");
                  }
                }}
                className="p-1.5 text-[#d946ef] border border-[#d946ef]/20 rounded-full hover:bg-[#d946ef]/10 transition-colors cursor-pointer"
                aria-label="Admin Access"
                title="Admin Core"
              >
                <div className="relative w-4 h-4 flex items-center justify-center rounded-full bg-current">
                  <div className="absolute inset-x-1/2 w-[1.5px] h-2 bg-black" />
                  <div className="absolute inset-y-1/2 h-[1.5px] w-2 bg-black" />
                  <div className="w-1 h-1 rounded-full border border-black absolute z-10" />
                </div>
              </button>
            </div>
          </div>
        </footer>
      </main>

      {/* --- PLATFORM CUSTOM BRANDING CONTROL HUB (AnimatePresence) --- */}

    </div>
  );
}
