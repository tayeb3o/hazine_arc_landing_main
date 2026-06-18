import React, { useState, useEffect } from 'react';

const assetDatabase = {
  textile: {
    classLabel: "ASSET CLASS: TEXTILE EXTRACTOR FRAMEWORK",
    arabic: "كُلُّ قَرْضٍ صَدَقَةٌ",
    english: '"Every benevolent loan given is recorded as a charity."',
    ref: "// SOURCE_REF: HADITH_AL-MU'JAM_AL-AWSAT //",
    svgCode: `
      <svg viewBox="0 0 100 100" class="hologram-svg">
        <circle cx="50" cy="50" r="46" class="outer-hud-ring" />
        <circle cx="50" cy="50" r="42" class="outer-hud-ring-ticks" />
        <g class="girih-star-group">
          <line x1="20" y1="50" x2="80" y2="50" class="star-poly-1" />
          <line x1="50" y1="20" x2="50" y2="80" class="star-poly-1" />
          <polygon points="50,25 75,50 50,75 25,50" class="star-poly-2" />
          <polygon points="50,33 67,50 50,67 33,50" class="star-poly-1" />
          <circle cx="50" cy="50" r="6" class="core-ring-inner" />
          <circle cx="50" cy="50" r="2" class="core-node" />
        </g>
      </svg>`
  },
  farming: {
    classLabel: "ASSET CLASS: HYDRO ROTARY EXPANSION ARRAY",
    arabic: "يَمْحَقُ اللَّهُ الرِّبَا وَيُرْبِي الصَّدَقَاتِ",
    english: '"Allah destroys interest and gives increase for charities."',
    ref: "// SOURCE_REF: QURAN_AL-BAQARAH_[2:276] //",
    svgCode: `
      <svg viewBox="0 0 100 100" class="hologram-svg">
        <circle cx="50" cy="50" r="46" class="outer-hud-ring" />
        <circle cx="50" cy="50" r="42" class="outer-hud-ring-ticks" />
        <g class="girih-star-group">
          <path d="M50,10 L50,90 M10,50 L90,50 M22,22 L78,78 M22,78 L78,22" class="star-poly-2" stroke-dasharray="2,4" />
          <circle cx="50" cy="50" r="30" class="star-poly-1" />
          <circle cx="50" cy="50" r="18" class="star-poly-2" />
          <circle cx="50" cy="50" r="5" class="core-ring-inner" />
          <circle cx="50" cy="50" r="2" class="core-node" />
        </g>
      </svg>`
  },
  tailoring: {
    classLabel: "ASSET CLASS: HEAVY INDUSTRIAL FABRICATOR MESH",
    arabic: "لَا تَظْلِمُونَ وَلَا تُظْلَمُونَ",
    english: '"You do no wrong, nor are you wronged."',
    ref: "// SOURCE_REF: QURAN_AL-BAQARAH_[2:279] //",
    svgCode: `
      <svg viewBox="0 0 100 100" class="hologram-svg">
        <circle cx="50" cy="50" r="46" class="outer-hud-ring" />
        <circle cx="50" cy="50" r="42" class="outer-hud-ring-ticks" />
        <g class="girih-star-group">
          <polygon points="50,15 80,65 20,65" class="star-poly-1" />
          <polygon points="50,85 20,35 80,35" class="star-poly-2" />
          <circle cx="50" cy="50" r="14" class="outer-hud-ring" stroke-dasharray="4,2" />
          <circle cx="50" cy="50" r="7" class="core-ring-inner" />
          <circle cx="50" cy="50" r="2" class="core-node" />
        </g>
      </svg>`
  }
};

const sectors = [
  {
    id: 'textile',
    num: '01',
    title: 'Handloom Core Consortium',
    desc: 'Allocation for bulk yarn procurement and manual loom scalability',
    req: '15,000 BDT Base',
    repay: '24 Weeks Core',
    mode: 'Qard al-Hasan (Benevolent Loop)'
  },
  {
    id: 'farming',
    num: '02',
    title: 'Independent Farming Network',
    desc: 'Capital deployment for active micro-irrigation systems',
    req: '22,000 BDT Base',
    repay: '32 Weeks Sprint',
    mode: 'Mudarabah (Trust Share)'
  },
  {
    id: 'tailoring',
    num: '03',
    title: 'Industrial Tailoring Syndicate',
    desc: 'Hardware acquisition (heavy industrial sewing infrastructure)',
    req: '50,000 BDT Base',
    repay: '16 Weeks Fixed',
    mode: 'Murabaha Trade Allocation'
  }
];

export const IslamicMicrofinanceNetwork = () => {
  const [activeAsset, setActiveAsset] = useState<keyof typeof assetDatabase>('textile');
  const [isGlitching, setIsGlitching] = useState(false);
  const [displayData, setDisplayData] = useState(assetDatabase.textile);

  const handleSelect = (id: keyof typeof assetDatabase) => {
    setActiveAsset((current) => {
      if (current === id || isGlitching) return current;
      setIsGlitching(true);
      setTimeout(() => {
        setDisplayData(assetDatabase[id]);
        setIsGlitching(false);
      }, 180);
      return id;
    });
  };

  useEffect(() => {
    const keys = Object.keys(assetDatabase) as Array<keyof typeof assetDatabase>;
    const timer = setInterval(() => {
      setActiveAsset((curr) => {
        const nextIndex = (keys.indexOf(curr) + 1) % keys.length;
        const nextId = keys[nextIndex];
        setIsGlitching(true);
        setTimeout(() => {
          setDisplayData(assetDatabase[nextId]);
          setIsGlitching(false);
        }, 180);
        return nextId;
      });
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="hazine-dashboard-row scale-[0.85] sm:scale-90 md:scale-100 origin-center">
      <style dangerouslySetInnerHTML={{ __html: `
        .hazine-dashboard-row {
          display: flex;
          background: transparent;
          align-items: center;
          justify-content: center;
          font-family: monospace;
          user-select: none;
          max-width: 100%;
          width: 100%;
        }
      
        .hologram-container {
          background: #040408;
          border: 1px solid rgba(188, 52, 250, 0.15);
          width: 100%;
          max-width: 460px;
          height: 440px;
          position: relative;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          overflow: hidden;
          box-shadow: inset 0 0 30px rgba(188, 52, 250, 0.05);
          border-radius: 8px;
          margin: 0 auto;
        }
      
        .hud-bracket { position: absolute; width: 12px; height: 12px; border: 2px solid rgba(188, 52, 250, 0.5); }
        .top-left { top: 12px; left: 12px; border-right: none; border-bottom: none; }
        .top-right { top: 12px; right: 12px; border-left: none; border-bottom: none; }
        .bottom-left { bottom: 12px; left: 12px; border-right: none; border-top: none; }
        .bottom-right { bottom: 12px; right: 12px; border-left: none; border-top: none; }
      
        .hud-status {
          position: absolute;
          top: 15px;
          left: 20px;
          color: rgba(0, 255, 170, 0.85);
          font-size: 9px;
          letter-spacing: 1.2px;
          text-shadow: 0 0 8px rgba(0, 255, 170, 0.4);
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .pulse-dot { animation: statusPulse 1.5s ease-in-out infinite; color: #00ffaa; }
      
        .wireframe-asset { width: 160px; height: 160px; animation: floatingEffect 5s ease-in-out infinite; transition: all 0.18s ease; }
        .hologram-svg { width: 100%; height: 100%; overflow: visible; }
        
        .outer-hud-ring { fill: none; stroke: rgba(188, 52, 250, 0.2); stroke-width: 0.5; }
        .outer-hud-ring-ticks {
          fill: none; stroke: rgba(188, 52, 250, 0.4); stroke-width: 1; stroke-dasharray: 2, 6;
          transform-origin: center; animation: counterRotate 25s linear infinite;
        }
        .girih-star-group { transform-origin: center; animation: slowRotate 20s linear infinite; }
      
        .star-poly-1, .star-poly-2 {
          fill: none; stroke: #bc34fa; stroke-width: 0.8; stroke-dasharray: 3, 2;
          filter: drop-shadow(0 0 4px rgba(188, 52, 250, 0.4));
        }
        .star-poly-2 { stroke: rgba(188, 52, 250, 0.6); stroke-dasharray: 1, 3; }
        .core-ring-inner { fill: none; stroke: rgba(188, 52, 250, 0.5); stroke-width: 0.5; }
        .core-node { fill: #ffcc00; filter: drop-shadow(0 0 6px #ffcc00); }
      
        .floating-text {
          margin-top: 25px;
          text-align: center;
          animation: floatingEffect 5s ease-in-out infinite alternate;
          transition: opacity 0.18s ease-in-out, transform 0.18s cubic-bezier(0.19, 1, 0.22, 1);
          opacity: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        
        .system-glitch { opacity: 0.05; transform: scale(0.97) translateY(4px); filter: blur(1px); }
      
        .arabic {
          display: block; color: rgba(255, 255, 255, 0.9); font-size: 18px;
          margin-bottom: 6px; text-shadow: 0 0 12px rgba(255, 255, 255, 0.25);
        }
        .english {
          display: block; color: #8a8aa3; font-size: 10px; text-transform: uppercase;
          letter-spacing: 0.8px; max-width: 340px; line-height: 1.4; margin-bottom: 8px;
        }
        .hud-reference {
          display: inline-block; color: rgba(188, 52, 250, 0.7); font-size: 8px;
          letter-spacing: 1.5px; border-top: 1px dashed rgba(188, 52, 250, 0.25); padding-top: 4px;
        }
      
        @keyframes slowRotate { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes counterRotate { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
        @keyframes floatingEffect { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-8px); } }
        @keyframes statusPulse { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
      `}} />

      <div className="hologram-container">
        <div className="hud-bracket top-left"></div>
        <div className="hud-bracket top-right"></div>
        <div className="hud-bracket bottom-left"></div>
        <div className="hud-bracket bottom-right"></div>

        {/* Crisp digital HUD controllers */}
        <div className="absolute top-[45px] flex items-center gap-2.5 z-10 bg-black/80 px-4 py-1.5 border border-purple-950/40 rounded-full shadow-[0_0_15px_rgba(188,52,250,0.1)]">
          {(Object.keys(assetDatabase) as Array<keyof typeof assetDatabase>).map((key, i) => (
            <button
              key={key}
              onClick={() => handleSelect(key)}
              className={`w-6 h-6 flex items-center justify-center text-[10px] font-mono border rounded-full transition-all duration-300 cursor-pointer ${
                activeAsset === key
                  ? "bg-[#bc34fa]/20 border-[#bc34fa] text-white shadow-[0_0_8px_rgba(188,52,250,0.4)] font-bold"
                  : "bg-black/40 border-gray-800 text-gray-500 hover:text-gray-300 hover:border-gray-700"
              }`}
            >
              0{i + 1}
            </button>
          ))}
        </div>

        <div className={`wireframe-asset ${isGlitching ? 'system-glitch' : ''}`} dangerouslySetInnerHTML={{ __html: displayData.svgCode }} />

        <div className={`floating-text ${isGlitching ? 'system-glitch' : ''}`}>
          <span className="arabic">{displayData.arabic}</span>
          <span className="english">{displayData.english}</span>
          <span className="hud-reference">{displayData.ref}</span>
        </div>
      </div>
    </div>
  );
};
