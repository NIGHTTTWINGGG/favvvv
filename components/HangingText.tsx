
import React from 'react';

const HangingText: React.FC = () => {
  const text = "HAPPY BIRTHDAY";
  return (
    <div className="flex justify-center gap-2 md:gap-4 mt-8 mb-12 flex-wrap px-4">
      {text.split("").map((char, i) => (
        <div 
          key={i} 
          className={`relative group flex flex-col items-center ${char === ' ' ? 'w-4 md:w-8' : ''}`}
        >
          {char !== ' ' && (
            <>
              <div className="w-px h-12 bg-gray-400/50 origin-top animate-swing"></div>
              <div className="w-10 h-12 md:w-14 md:h-16 bg-pink-500 rounded-b-lg flex items-center justify-center text-white text-xl md:text-3xl font-black shadow-lg transform -mt-1 group-hover:scale-110 transition-transform">
                {char}
              </div>
            </>
          )}
        </div>
      ))}
      <style>{`
        @keyframes swing {
          0%, 100% { transform: rotate(-5deg); }
          50% { transform: rotate(5deg); }
        }
        .animate-swing {
          animation: swing 3s ease-in-out infinite;
          animation-delay: calc(var(--i, 0) * 0.1s);
        }
      `}</style>
    </div>
  );
};

export default HangingText;
