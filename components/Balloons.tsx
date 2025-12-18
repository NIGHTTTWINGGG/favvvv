
import React from 'react';

const Balloons: React.FC = () => {
  const balloonColors = ['bg-pink-400', 'bg-red-400', 'bg-yellow-300', 'bg-purple-400', 'bg-blue-300'];
  
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Bottom Balloons */}
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={`bottom-${i}`}
          className={`absolute bottom-[-100px] w-12 h-16 rounded-full ${balloonColors[i % balloonColors.length]} opacity-60`}
          style={{
            left: `${Math.random() * 100}%`,
            animation: `float-up ${12 + Math.random() * 8}s linear infinite`,
            animationDelay: `${Math.random() * 5}s`,
          }}
        >
          <div className="absolute bottom-[-20px] left-1/2 w-0.5 h-20 bg-gray-300/30 transform -translate-x-1/2"></div>
        </div>
      ))}

      {/* Side Balloons - Left */}
      {Array.from({ length: 4 }).map((_, i) => (
        <div
          key={`left-${i}`}
          className={`absolute left-[-100px] w-14 h-18 rounded-full ${balloonColors[(i + 1) % balloonColors.length]} opacity-50`}
          style={{
            top: `${10 + Math.random() * 70}%`,
            animation: `float-right ${10 + Math.random() * 10}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 8}s`,
          }}
        >
           <div className="absolute bottom-[-20px] left-1/2 w-0.5 h-24 bg-gray-300/20 transform -translate-x-1/2 rotate-45"></div>
        </div>
      ))}

      {/* Side Balloons - Right */}
      {Array.from({ length: 4 }).map((_, i) => (
        <div
          key={`right-${i}`}
          className={`absolute right-[-100px] w-14 h-18 rounded-full ${balloonColors[(i + 2) % balloonColors.length]} opacity-50`}
          style={{
            top: `${10 + Math.random() * 70}%`,
            animation: `float-left ${10 + Math.random() * 10}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 8}s`,
          }}
        >
           <div className="absolute bottom-[-20px] left-1/2 w-0.5 h-24 bg-gray-300/20 transform -translate-x-1/2 -rotate-45"></div>
        </div>
      ))}

      <style>{`
        @keyframes float-up {
          0% { transform: translateY(0) rotate(0deg); opacity: 0; }
          10% { opacity: 0.6; }
          90% { opacity: 0.6; }
          100% { transform: translateY(-120vh) rotate(20deg); opacity: 0; }
        }
        @keyframes float-right {
          0% { transform: translateX(0) translateY(0) rotate(0deg); opacity: 0; }
          10% { opacity: 0.5; }
          100% { transform: translateX(110vw) translateY(-20vh) rotate(45deg); opacity: 0; }
        }
        @keyframes float-left {
          0% { transform: translateX(0) translateY(0) rotate(0deg); opacity: 0; }
          10% { opacity: 0.5; }
          100% { transform: translateX(-110vw) translateY(-20vh) rotate(-45deg); opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export default Balloons;
