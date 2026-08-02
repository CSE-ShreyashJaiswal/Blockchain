"use client";

import { useState } from "react";
import { Clock, Video, Star } from "lucide-react";

const sessionTypes = [
  { duration: "30 min", price: 40, label: "Quick Chat" },
  { duration: "60 min", price: 75, label: "Deep Dive", popular: true },
  { duration: "90 min", price: 100, label: "Workshop" },
];

export default function BookingWidget({ mentorName }: { mentorName: string }) {
  const [selected, setSelected] = useState(1);

  return (
    <div className="bg-white rounded-3xl shadow-premium-lg border border-border-light p-7 sticky top-24">
      {/* Header */}
      <div className="flex items-center gap-2 mb-6">
        <Video className="w-5 h-5 text-primary" />
        <h2 className="text-lg font-bold text-heading">
          Book a Session with {mentorName}
        </h2>
      </div>

      {/* Session Type Selector */}
      <div className="space-y-3 mb-6">
        {sessionTypes.map((session, i) => (
          <button
            key={session.duration}
            onClick={() => setSelected(i)}
            className={`w-full flex items-center justify-between p-4 rounded-2xl border-2 transition-all ${
              selected === i
                ? "border-primary bg-primary/5 shadow-md"
                : "border-border-light hover:border-primary/30 bg-white"
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  selected === i ? "bg-primary text-white" : "bg-surface-alt text-body-light"
                }`}
              >
                <Clock className="w-5 h-5" />
              </div>
              <div className="text-left">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-heading text-sm">
                    {session.label}
                  </span>
                  {session.popular && (
                    <span className="text-[10px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                      POPULAR
                    </span>
                  )}
                </div>
                <span className="text-xs text-body-light">{session.duration}</span>
              </div>
            </div>
            <span className="text-lg font-black text-heading">
              ${session.price}
            </span>
          </button>
        ))}
      </div>

      {/* Date Selection Hint */}
      <div className="bg-surface-alt rounded-2xl p-4 mb-6">
        <p className="text-sm text-body-light text-center">
          📅 Next available: <span className="font-semibold text-heading">Tomorrow, 2:00 PM</span>
        </p>
      </div>

      {/* Message Input */}
      <textarea
        placeholder="What would you like to discuss? (optional)"
        rows={3}
        className="w-full px-4 py-3 rounded-2xl bg-surface-alt border border-border-light focus:outline-none focus:bg-white focus:border-primary/30 transition-colors resize-none text-sm mb-6"
      />

      {/* Book Button */}
      <button className="w-full btn-gradient text-white font-bold text-lg py-4 rounded-2xl shadow-lg hover:shadow-primary/30 transition-all shimmer">
        <span className="flex items-center justify-center gap-2">
          Book Session · ${sessionTypes[selected].price}
        </span>
      </button>

      {/* Trust Signals */}
      <div className="flex items-center justify-center gap-4 mt-5 text-xs text-body-light">
        <div className="flex items-center gap-1">
          <Star className="w-3 h-3 text-star fill-star" />
          <span>4.9 avg rating</span>
        </div>
        <span>·</span>
        <span>Free cancellation</span>
      </div>
    </div>
  );
}
