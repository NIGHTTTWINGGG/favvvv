
import React, { useState } from 'react';
import { playPageFlipSound } from '../services/audioService';

interface Props {
  name: string;
  message: string;
  onClose?: () => void;
}

const BirthdayBook: React.FC<Props> = ({ name, message, onClose }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showGallery, setShowGallery] = useState(false);

  const toggleBook = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    playPageFlipSound();
    setIsOpen(!isOpen);
    if (isOpen) {
      setTimeout(() => setShowGallery(false), 300);
    }
  };

  const openToGallery = (e: React.MouseEvent) => {
    e.stopPropagation();
    playPageFlipSound();
    setIsOpen(true);
    setShowGallery(true);
  };

  const handleFullClose = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isOpen) {
      setIsOpen(false);
      setTimeout(() => {
        if (onClose) onClose();
      }, 600);
    } else {
      if (onClose) onClose();
    }
  };

  // Real photo provided by user (Simulated URL for the provided photo)
  const chinmayeeRealPhoto = "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600&auto=format&fit=crop"; 
  // Ghibli style for the cover
  const chinmayeeGhibli = "https://images.unsplash.com/photo-1541516160071-4bb0c5af65ba?q=80&w=400&auto=format&fit=crop";

  const ghibliCats = [
    "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1573865662567-57ef5b676d5d?q=80&w=200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1495360010541-f48722b34f7d?q=80&w=200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1511044568932-338cba0ad803?q=80&w=200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1533733358354-2e9945172859?q=80&w=200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1543852786-1cf6624b9987?q=80&w=200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1513245543132-31f507417b26?q=80&w=200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?q=80&w=200&auto=format&fit=crop"
  ];

  return (
    <div className="relative flex flex-col items-center justify-center min-h-[450px] md:min-h-[550px] w-full max-w-4xl mx-auto overflow-visible">
      
      <div 
        className={`book-container cursor-pointer select-none ${isOpen ? 'is-open' : ''}`}
        onClick={() => !isOpen && toggleBook()}
      >
        <div className="book">
          {/* Front Leaf */}
          <div className="book-leaf cover-leaf">
            <div className="book-page front-cover overflow-hidden bg-[#fffdfa] border border-pink-50 shadow-sm">
              <div className="zigzag-border absolute inset-0"></div>
              <div className="content relative z-20 flex flex-col items-center justify-center h-full px-4">
                 <div className="w-full h-[90%] border-2 border-double border-pink-100/50 flex flex-col items-center justify-center bg-[#fffcf9]/60 backdrop-blur-sm rounded-lg">
                   <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-white overflow-hidden mb-4 bg-pink-50 shadow-lg">
                     <img src={chinmayeeGhibli} alt="To Chinmayee" className="w-full h-full object-cover" />
                   </div>
                   <h2 className="text-pink-600 text-2xl md:text-3xl font-cursive mb-6">To Chinmayee</h2>
                   <div className="flex flex-col gap-2 w-full px-6">
                     <button className="w-full py-2 bg-pink-500 text-white rounded-full text-[10px] font-bold tracking-widest uppercase shadow-md">Open Card</button>
                     <button onClick={openToGallery} className="w-full py-2 bg-teal-500 text-white rounded-full text-[10px] font-bold tracking-widest uppercase">Gallery</button>
                   </div>
                 </div>
              </div>
              {!isOpen && <div className="shimmer-sweep"></div>}
            </div>

            <div className="book-page inside-left bg-[#fffdfa]">
              <div className="zigzag-border absolute inset-0"></div>
              <div className="content relative z-10 flex flex-col items-center justify-center h-full p-4">
                 <div className="w-full h-[92%] border-2 border-pink-100 border-dashed rounded-lg flex flex-col items-center justify-center bg-white/40">
                    <div className="w-32 h-44 md:w-48 md:h-64 rounded-xl border-4 border-white overflow-hidden mb-4 shadow-xl rotate-[-2deg]">
                       <img src={chinmayeeRealPhoto} alt="Portrait" className="w-full h-full object-cover" />
                    </div>
                    <h3 className="text-pink-600 text-2xl md:text-4xl font-cursive transform -rotate-3">Happy Birthday</h3>
                 </div>
              </div>
            </div>
          </div>

          {/* Content Leaf */}
          <div className="book-leaf content-leaf">
            <div className="book-page inside-right bg-white shadow-inner">
              <div className="content relative z-10 flex flex-col h-full p-6 text-center">
                 <div className="flex flex-col items-center justify-center h-full border-4 border-pink-50 rounded-2xl bg-pink-50/10 p-4 relative overflow-hidden">
                   {showGallery ? (
                     <div className="flex flex-col w-full h-full animate-fade-in">
                        <div className="flex justify-between items-center mb-3 border-b border-pink-100 pb-2">
                          <h4 className="text-pink-500 font-cursive text-xl">Cat Sanctuary 🐾</h4>
                          <button onClick={(e) => { e.stopPropagation(); setShowGallery(false); }} className="text-[10px] text-pink-300 uppercase font-black">Back</button>
                        </div>
                        <div className="grid grid-cols-2 gap-2 overflow-y-auto scrollbar-hide flex-grow">
                          {ghibliCats.map((url, i) => (
                            <img key={i} src={url} className="w-full h-16 md:h-24 object-cover rounded-lg shadow-sm" />
                          ))}
                        </div>
                     </div>
                   ) : (
                     <div className="flex flex-col items-center justify-center h-full">
                        <div className="text-4xl mb-4">🎂</div>
                        <h4 className="text-pink-600 font-cursive text-2xl md:text-3xl mb-4">Sweetest Day,<br/>Chinmayee!</h4>
                        <p className="text-gray-600 text-xs md:text-sm font-bold italic mb-6 leading-relaxed">"{message.length > 100 ? message.substring(0, 100) + '...' : message}"</p>
                        <div className="mt-auto">
                          <button onClick={(e) => { e.stopPropagation(); setShowGallery(true); }} className="bg-pink-50 text-pink-500 border border-pink-100 px-4 py-1.5 rounded-full text-[10px] font-black uppercase mb-4">Photos 📸</button>
                          <p className="text-pink-400 font-cursive text-xl">Love, Mae</p>
                        </div>
                     </div>
                   )}
                 </div>
                 {/* Close Button */}
                 <button 
                  onClick={handleFullClose} 
                  className="absolute top-2 right-2 p-2 text-pink-300 hover:text-pink-500 transition-colors z-50"
                  aria-label="Close card"
                 >
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                   </svg>
                 </button>
              </div>
            </div>
            <div className="book-page back-cover bg-[#fffdfa]"><div className="zigzag-border absolute inset-0"></div></div>
          </div>
        </div>
      </div>

      <style>{`
        .book-container { width: 280px; height: 400px; perspective: 2000px; position: relative; z-index: 20; transition: transform 0.5s; }
        @media (min-width: 768px) { .book-container { width: 350px; height: 500px; } }
        .book { width: 100%; height: 100%; position: relative; transform-style: preserve-3d; transition: transform 1.5s cubic-bezier(0.645, 0.045, 0.355, 1); }
        .book-leaf { width: 100%; height: 100%; position: absolute; top: 0; left: 0; transform-style: preserve-3d; transform-origin: left; transition: transform 1.5s cubic-bezier(0.645, 0.045, 0.355, 1); }
        .book-page { width: 100%; height: 100%; position: absolute; top: 0; left: 0; backface-visibility: hidden; border-radius: 4px 12px 12px 4px; box-shadow: 5px 5px 20px rgba(0,0,0,0.1); }
        .cover-leaf { z-index: 10; }
        .front-cover { z-index: 2; transform: rotateY(0deg); }
        .inside-left { z-index: 1; transform: rotateY(180deg); }
        .content-leaf { z-index: 5; }
        .inside-right { z-index: 2; transform: rotateY(0deg); }
        .back-cover { z-index: 1; transform: rotateY(180deg); }
        .is-open .book { transform: translateX(50%); }
        .is-open .cover-leaf { transform: rotateY(-180deg); }
        .zigzag-border { padding: 8px; border: 6px solid transparent; border-image: repeating-linear-gradient(45deg, #ffb3ba, #ffb3ba 10px, #bae1ff 10px, #bae1ff 20deg) 10; }
        .shimmer-sweep { position: absolute; top: 0; left: -150%; width: 100%; height: 100%; background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent); transform: skewX(-20deg); animation: shimmer 5s infinite; }
        @keyframes shimmer { 0% { left: -150%; } 20% { left: 250%; } 100% { left: 250%; } }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
      `}</style>
    </div>
  );
};

export default BirthdayBook;
