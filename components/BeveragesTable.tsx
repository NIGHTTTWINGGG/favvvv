
import React from 'react';

const BeveragesTable: React.FC = () => {
  return (
    <div className="relative w-64 h-48 flex flex-col items-center justify-end">
      {/* Table Top */}
      <div className="w-56 h-4 bg-[#f3e5ab] rounded-full shadow-md z-10 border-b-2 border-[#d4c38d]"></div>
      {/* Table Leg */}
      <div className="w-4 h-24 bg-[#d4c38d] -mt-1 shadow-inner"></div>
      {/* Table Base */}
      <div className="w-24 h-3 bg-[#c2b280] rounded-full shadow-lg"></div>

      {/* Drinks on the table */}
      <div className="absolute top-4 left-10 z-20 flex gap-6 items-end">
        {/* Tea Pot */}
        <div className="relative w-16 h-14 bg-pink-100 rounded-2xl border-2 border-pink-200 shadow-sm flex flex-col items-center">
            <div className="absolute -top-3 w-8 h-4 bg-pink-100 border-2 border-pink-200 rounded-t-full"></div>
            <div className="absolute -right-4 top-2 w-6 h-8 border-4 border-pink-200 rounded-full border-l-0"></div>
            <div className="absolute -left-4 top-4 w-6 h-2 bg-pink-200 rounded-full transform -rotate-45"></div>
            <div className="mt-4 text-[8px] text-pink-400 font-bold uppercase">TEA</div>
        </div>

        {/* Two Cups for Besties */}
        <div className="flex gap-2 items-end">
            <div className="relative w-8 h-10 bg-white border border-pink-100 rounded-b-lg flex flex-col items-center pt-2 shadow-sm">
                <div className="absolute -right-2 top-2 w-3 h-4 border-2 border-pink-100 rounded-full border-l-0"></div>
                <div className="w-5 h-1 bg-brown-400/20 rounded-full"></div>
                <div className="mt-1 text-[10px]">☕</div>
                {/* Steam */}
                <div className="absolute -top-4 text-xs animate-bounce opacity-40">~</div>
            </div>
            <div className="relative w-8 h-10 bg-white border border-blue-100 rounded-b-lg flex flex-col items-center pt-2 shadow-sm">
                <div className="absolute -left-2 top-2 w-3 h-4 border-2 border-blue-100 rounded-full border-r-0"></div>
                <div className="w-5 h-1 bg-brown-400/20 rounded-full"></div>
                <div className="mt-1 text-[10px]">🍵</div>
                {/* Steam */}
                <div className="absolute -top-4 text-xs animate-bounce opacity-40 delay-300">~</div>
            </div>
        </div>
      </div>
      
      {/* Some Flowers on table */}
      <div className="absolute top-0 right-12 z-20 text-xl animate-pulse">🌸</div>
    </div>
  );
};

export default BeveragesTable;
