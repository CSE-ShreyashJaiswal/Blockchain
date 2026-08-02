"use client";

import { useState } from "react";
import { Heart } from "lucide-react";

export default function SupportWidget({ creatorName }: { creatorName: string }) {
  const [coffeeCount, setCoffeeCount] = useState(1);
  const coffeePrice = 5;

  return (
    <div className="bg-white rounded-2xl shadow-[0_0_20px_rgba(0,0,0,0.05)] border border-gray-100 p-6 sticky top-6">
      <h2 className="text-xl font-bold text-gray-900 mb-4">
        Buy <span className="text-gray-900">{creatorName}</span> a coffee
      </h2>

      {/* Coffee Counter */}
      <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl mb-4 border border-blue-100">
        <span className="text-2xl">☕</span>
        <span className="font-semibold text-gray-700">x</span>
        <div className="flex gap-2">
          {[1, 3, 5].map((num) => (
            <button
              key={num}
              onClick={() => setCoffeeCount(num)}
              className={`w-10 h-10 rounded-full font-bold flex items-center justify-center transition-all ${
                coffeeCount === num
                  ? "bg-[#FFDD00] border-2 border-[#FFDD00]"
                  : "bg-white border-2 border-gray-200 hover:border-[#FFDD00]"
              }`}
            >
              {num}
            </button>
          ))}
          <input
            type="number"
            value={coffeeCount}
            onChange={(e) => setCoffeeCount(Math.max(1, parseInt(e.target.value) || 1))}
            className="w-16 h-10 rounded-full border-2 border-gray-200 text-center font-bold focus:outline-none focus:border-[#FFDD00]"
            min="1"
          />
        </div>
      </div>

      {/* Input Fields */}
      <div className="space-y-3 mb-6">
        <input
          type="text"
          placeholder="Name or @twitter (optional)"
          className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:bg-white focus:border-[#FFDD00] transition-colors"
        />
        <textarea
          placeholder="Say something nice..."
          rows={3}
          className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:bg-white focus:border-[#FFDD00] transition-colors resize-none"
        ></textarea>
      </div>

      {/* Submit Button */}
      <button className="w-full bg-[#FFDD00] hover:bg-[#F2D100] text-gray-900 font-bold text-lg py-4 rounded-full transition-colors flex items-center justify-center gap-2">
        Support ${coffeeCount * coffeePrice}
      </button>
    </div>
  );
}