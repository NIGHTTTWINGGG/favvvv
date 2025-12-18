
import React, { useState, useEffect, useCallback } from 'react';
import ConfettiEffect from './components/ConfettiEffect';
import BirthdayBook from './components/BirthdayBook';
import Balloons from './components/Balloons';
import Cake from './components/Cake';
import HangingText from './components/HangingText';
import BeveragesTable from './components/BeveragesTable';
import { generateBirthdayContent } from './services/geminiService';
import { playBirthdayMelody } from './services/audioService';

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [wish, setWish] = useState('');
  
  const [surpriseReady, setSurpriseReady] = useState(false);
  const [revealElements, setRevealElements] = useState(false);
  const [candleLit, setCandleLit] = useState(false);
  const [showBook, setShowBook] = useState(false);

  const name = "Chinmayee";

  const fetchContent = useCallback(async () => {
    try {
      setLoading(true);
      const data = await generateBirthdayContent(name);
      setWish(data.wish || `Wishing you a birthday as bright and beautiful as you are, ${name}!`);
    } catch (err) {
      setWish(`Wishing you the happiest of birthdays, ${name}! May your day be filled with endless laughter and all the cute cats in the world! 🐾✨`);
    } finally {
      setLoading(false);
    }
  }, [name]);

  useEffect(() => {
    fetchContent();
  }, [fetchContent]);

  const handleReveal = () => {
    setSurpriseReady(true);
    setTimeout(() => {
      setRevealElements(true);
    }, 500);
  };

  const handleLightCandle = () => {
    if (!candleLit) {
      setCandleLit(true);
      playBirthdayMelody();
      setTimeout(() => {
        setShowBook(true);
      }, 1200);
    }
  };

  const handleCloseCard = () => {
    setShowBook(false);
  };

  if (!surpriseReady) {
    return (
      <div className="fixed inset-0 bg-[#fff9fb] flex flex-col items-center justify-center z-[100] px-4 text-center">
        <div className="relative mb-8 flex flex-col items-center">
            <div className="w-64 h-64 bg-pink-100 rounded-full blur-[100px] opacity-60 animate-pulse absolute"></div>
            <button 
              onClick={handleReveal}
              className="group relative px-10 py-5 bg-white border-2 border-pink-200 rounded-full overflow-hidden transition-all hover:border-pink-400 shadow-xl"
            >
              <span className="relative z-10 text-pink-500 group-hover:text-white text-lg md:text-2xl font-bold tracking-[0.2em] transition-colors font-cursive uppercase">
                To Your Surprise, Chinmayee! 🎁
              </span>
              <div className="absolute inset-0 bg-pink-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500"></div>
            </button>
        </div>
        <p className="text-pink-300 font-cursive text-xl animate-pulse mt-4">Magical moments loading...</p>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-[#fffcfd] flex flex-col items-center relative overflow-x-hidden transition-all duration-1000 ${revealElements ? 'opacity-100' : 'opacity-0'}`}>
      
      {revealElements && (
        <>
          <ConfettiEffect />
          <Balloons />
          {/* Compressed hanging text to avoid overlaps */}
          <div className="w-full flex justify-center pt-2 md:pt-4 z-20 animate-fade-in-down scale-[0.5] sm:scale-[0.7] md:scale-90 lg:scale-100 origin-top">
             <HangingText />
          </div>
        </>
      )}

      <main className="w-full max-w-7xl mx-auto flex flex-col items-center z-10 flex-grow px-2 relative mt-0">
        {loading ? (
          <div className="flex flex-col items-center justify-center min-h-[50vh]">
            <div className="w-10 h-10 rounded-full border-2 border-pink-400 border-t-transparent animate-spin"></div>
            <p className="mt-4 text-pink-300 font-bold animate-pulse text-[10px] uppercase">Weaving magic...</p>
          </div>
        ) : (
          <div className="relative w-full flex flex-col items-center justify-center min-h-[450px] md:min-h-[600px]">
            
            <div className="relative w-full h-[450px] md:h-[550px] flex items-center justify-center overflow-visible">
              
              {/* Background: Beverages Table (Z-index 5, pushed back) */}
              <div className={`absolute left-1/2 -translate-x-1/2 bottom-5 transition-all duration-1000 transform z-5 ${showBook ? 'opacity-20 scale-50' : 'opacity-100 scale-75 md:scale-100'}`}>
                 <BeveragesTable />
              </div>

              {/* Left: Balloons Bouquet (Z-index 20) */}
              <div className={`absolute left-2 md:left-20 bottom-10 md:bottom-20 transition-all duration-1000 transform z-20 ${showBook ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-64 pointer-events-none'}`}>
                 <div className="scale-[0.4] sm:scale-[0.6] md:scale-100 origin-bottom-left flex flex-col items-center">
                    <div className="flex gap-[-20px] items-end mb-[-30px]">
                      <div className="w-14 h-20 bg-pink-400 rounded-full opacity-90 -rotate-12 animate-float shadow-lg"></div>
                      <div className="w-14 h-20 bg-purple-400 rounded-full opacity-90 rotate-12 animate-float delay-500 shadow-lg"></div>
                      <div className="w-14 h-20 bg-yellow-300 rounded-full opacity-90 -rotate-6 animate-float delay-1000 shadow-lg"></div>
                    </div>
                    <div className="w-1 h-40 bg-gray-400/30 rounded-full"></div>
                 </div>
              </div>

              {/* Center: Birthday Book (Z-index 30) */}
              <div className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-1000 transform z-30 ${showBook ? 'opacity-100 scale-[0.65] sm:scale-[0.85] md:scale-100' : 'opacity-0 scale-50 pointer-events-none'}`}>
                 <BirthdayBook name={name} message={wish} onClose={handleCloseCard} />
              </div>

              {/* Right: The Cake (Z-index 40) */}
              <div className={`absolute transition-all duration-1000 transform z-40 ${showBook ? 'right-2 md:right-20 bottom-10 md:bottom-20 translate-x-0 translate-y-0 scale-[0.45] sm:scale-[0.65] md:scale-[0.85] opacity-100' : 'left-1/2 bottom-1/2 -translate-x-1/2 translate-y-1/2 scale-110 md:scale-150'}`}>
                 <Cake isLit={candleLit} onLight={handleLightCandle} />
              </div>

            </div>

            {candleLit && !showBook && (
              <div className="absolute bottom-10 text-center animate-bounce z-50">
                <p className="text-pink-500 font-cursive text-lg md:text-2xl bg-white/60 backdrop-blur-sm px-6 py-2 rounded-full border border-pink-100 shadow-sm">
                  Tap the surprise card! ✨
                </p>
              </div>
            )}
            
            {showBook && (
              <div className="fixed bottom-4 md:bottom-10 text-center z-50 px-4 w-full flex justify-center">
                <p className="text-[10px] md:text-xl font-cursive text-pink-400 font-bold bg-white/80 backdrop-blur-md py-1.5 md:py-3 px-8 rounded-full border border-pink-100 shadow-sm">
                  ✨ Wishing you a world of magic, Chinmayee! ✨
                </p>
              </div>
            )}
          </div>
        )}
      </main>

      <footer className="w-full py-4 text-pink-200 text-[8px] md:text-[10px] font-bold z-10 uppercase tracking-[0.6em] opacity-40 text-center mt-auto">
        Forever Besties • Chinmayee • {new Date().getFullYear()}
      </footer>

      <style>{`
        @keyframes float { 0%, 100% { transform: translateY(0) rotate(0deg); } 50% { transform: translateY(-15px) rotate(5deg); } }
        .float-animation { animation: float 5s ease-in-out infinite; }
        .animate-float { animation: float 4s ease-in-out infinite; }
        .animate-fade-in-down { animation: fade-in-down 1s ease-out forwards; }
        @keyframes fade-in-down { from { opacity: 0; transform: translateY(-40px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  );
};

export default App;
