
import React from 'react';

interface Props {
  isLit: boolean;
  onLight: () => void;
}

const Cake: React.FC<Props> = ({ isLit, onLight }) => {
  return (
    <div className="relative flex flex-col items-center justify-center mt-10 mb-20 z-10">
      {/* Candle */}
      <div 
        className="relative w-4 h-16 bg-gradient-to-b from-yellow-50 to-yellow-200 rounded-t-full cursor-pointer transition-all hover:scale-110 z-20"
        onClick={onLight}
      >
        <div className="absolute top-[-5px] left-1/2 -translate-x-1/2 w-1 h-4 bg-gray-600"></div>
        {isLit && (
          <div className="absolute top-[-35px] left-1/2 -translate-x-1/2 w-8 h-12 bg-orange-500 rounded-full animate-flicker shadow-[0_0_30px_rgba(255,165,0,0.9)]">
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-4 h-7 bg-yellow-300 rounded-full opacity-90 animate-flame-inner"></div>
            <div className="absolute top-1 left-1/2 -translate-x-1/2 w-1.5 h-3 bg-white rounded-full blur-[1px]"></div>
          </div>
        )}
      </div>

      {/* Cake Tiers with Breathing Animation */}
      <div className="w-48 h-12 bg-pink-200 rounded-t-lg shadow-md relative overflow-hidden animate-pulse-tier">
        <div className="absolute top-0 w-full h-4 bg-pink-300/50 flex justify-around">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="w-6 h-6 bg-white rounded-full -mt-3 shadow-inner"></div>
          ))}
        </div>
      </div>
      <div className="w-64 h-16 bg-pink-300 rounded-t-lg shadow-md relative overflow-hidden animate-pulse-tier delay-150">
        <div className="absolute top-0 w-full h-4 bg-pink-400/50 flex justify-around">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="w-8 h-8 bg-white rounded-full -mt-4 shadow-inner"></div>
          ))}
        </div>
      </div>
      
      {/* Plate */}
      <div className="w-72 h-6 bg-gradient-to-b from-gray-50 to-gray-200 rounded-full shadow-2xl border-b-4 border-gray-300"></div>

      {!isLit && (
        <p className="absolute -bottom-16 text-pink-600 font-bold animate-bounce bg-white/50 backdrop-blur-sm px-4 py-1 rounded-full border border-pink-100">
          Tap the candle to start the song! 🎵
        </p>
      )}

      <style>{`
        @keyframes flicker {
          0%, 100% { transform: translateX(-50%) scale(1) rotate(-1deg); filter: blur(1px); }
          25% { transform: translateX(-50%) scale(1.1) rotate(2deg); filter: blur(0px); }
          50% { transform: translateX(-50%) scale(1.05) rotate(-3deg); filter: blur(2px); }
          75% { transform: translateX(-50%) scale(1.2) rotate(1deg); filter: blur(1px); }
        }
        @keyframes flame-inner {
          0%, 100% { transform: translateX(-50%) scale(0.9); opacity: 0.8; }
          50% { transform: translateX(-50%) scale(1.1); opacity: 1; }
        }
        @keyframes pulse-tier {
          0%, 100% { transform: scaleX(1) scaleY(1); }
          50% { transform: scaleX(1.03) scaleY(0.98); }
        }
        .animate-flicker {
          animation: flicker 0.2s infinite;
        }
        .animate-flame-inner {
          animation: flame-inner 0.3s infinite;
        }
        .animate-pulse-tier {
          animation: pulse-tier 3s ease-in-out infinite;
        }
        .delay-150 { animation-delay: 150ms; }
      `}</style>
    </div>
  );
};

export default Cake;
