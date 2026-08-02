"use client";

import { useState } from "react";
import { Heart, Sparkles, Users, TrendingUp, ArrowRight } from "lucide-react";

const presetAmounts = [0.01, 0.05, 0.1, 0.5];

const scholars = [
  {
    name: "Ananya R.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ananya",
    goal: "Learning React & Web3",
    raised: 0.42,
    target: 0.5,
  },
  {
    name: "David K.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=david",
    goal: "Data Science Bootcamp",
    raised: 0.28,
    target: 1.0,
  },
  {
    name: "Mei L.",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=mei",
    goal: "UI/UX Design Mentorship",
    raised: 0.15,
    target: 0.3,
  },
];

export default function DonateSection() {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(0.05);
  const [customAmount, setCustomAmount] = useState("");

  const handlePreset = (amount: number) => {
    setSelectedAmount(amount);
    setCustomAmount("");
  };

  const handleCustom = (value: string) => {
    const num = value.replace(/[^0-9.]/g, "");
    setCustomAmount(num);
    setSelectedAmount(null);
  };

  const activeAmount = selectedAmount ?? (parseFloat(customAmount) || 0);

  return (
    <section id="donate" className="py-24 md:py-32 px-6 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-teal/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/5 rounded-full px-5 py-2 mb-6 border border-primary/10">
            <Heart className="w-4 h-4 text-primary" />
            <span className="text-primary text-sm font-semibold">
              Fund a Scholar
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-heading mb-4">
            Sponsor Someone&apos;s{" "}
            <span className="gradient-text">Learning Journey</span>
          </h2>
          <p className="text-lg text-body max-w-2xl mx-auto">
            Not everyone can afford mentorship. Donate ETH to help aspiring
            learners access world-class guidance and change their lives.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* ---- Left: Donation Card ---- */}
          <div className="bg-surface rounded-3xl shadow-premium-lg p-8 md:p-10 border border-border-light relative overflow-hidden">
            {/* Shimmer stripe */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-teal to-primary shimmer" />

            <h3 className="text-xl font-bold text-heading mb-2">
              Make a Donation
            </h3>
            <p className="text-body-light text-sm mb-8">
              Choose an amount in ETH. Every bit helps a learner reach their dream.
            </p>

            {/* Preset Amount Buttons */}
            <div className="grid grid-cols-4 gap-3 mb-6">
              {presetAmounts.map((amt) => (
                <button
                  key={amt}
                  onClick={() => handlePreset(amt)}
                  className={`py-3 rounded-xl font-bold text-sm transition-all duration-200 cursor-pointer ${
                    selectedAmount === amt
                      ? "btn-gradient text-white shadow-lg shadow-primary/25 scale-105"
                      : "bg-surface-alt text-heading border border-border hover:border-primary/30 hover:bg-primary/5"
                  }`}
                >
                  <span>{amt} ETH</span>
                </button>
              ))}
            </div>

            {/* Custom Amount */}
            <div className="relative mb-8">
              <input
                type="text"
                value={customAmount}
                onChange={(e) => handleCustom(e.target.value)}
                placeholder="Or enter custom amount"
                className="w-full px-5 py-4 rounded-xl bg-surface-alt border border-border text-heading placeholder-body-light/50 outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all text-base"
              />
              <span className="absolute right-5 top-1/2 -translate-y-1/2 text-body-light font-semibold text-sm">
                ETH
              </span>
            </div>

            {/* Donate Button */}
            <button
              className="w-full btn-gradient text-white font-bold text-lg py-4 rounded-xl shadow-lg hover:shadow-primary/30 transition-all flex items-center justify-center gap-3 cursor-pointer group"
            >
              <Heart className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span>Donate {activeAmount > 0 ? `${activeAmount} ETH` : ""}</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            {/* Trust indicators */}
            <div className="flex items-center justify-center gap-6 mt-6 text-xs text-body-light">
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-success" />
                100% goes to learners
              </span>
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-success" />
                On-chain transparent
              </span>
            </div>
          </div>

          {/* ---- Right: Scholars Needing Funding ---- */}
          <div className="space-y-5">
            <h3 className="text-lg font-bold text-heading mb-2">
              Scholars Seeking Support
            </h3>

            {scholars.map((scholar) => {
              const pct = Math.round((scholar.raised / scholar.target) * 100);
              return (
                <div
                  key={scholar.name}
                  className="bg-surface rounded-2xl shadow-premium p-6 border border-border-light card-hover"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <img
                      src={scholar.avatar}
                      alt={scholar.name}
                      className="w-12 h-12 rounded-full bg-surface-alt border-2 border-primary/20"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-heading text-base">
                        {scholar.name}
                      </p>
                      <p className="text-body-light text-sm truncate">
                        {scholar.goal}
                      </p>
                    </div>
                    <span className="text-primary font-bold text-sm whitespace-nowrap">
                      {pct}%
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full h-2 bg-surface-alt rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-primary to-teal transition-all duration-700"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="flex justify-between mt-2 text-xs text-body-light">
                    <span>{scholar.raised} ETH raised</span>
                    <span>Goal: {scholar.target} ETH</span>
                  </div>
                </div>
              );
            })}

            {/* Impact Stats */}
            <div className="grid grid-cols-3 gap-3 pt-4">
              {[
                { icon: Heart, label: "Total Donated", value: "12.5 ETH" },
                { icon: Users, label: "Scholars Funded", value: "48" },
                { icon: TrendingUp, label: "Avg. Impact", value: "94%" },
              ].map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="text-center bg-surface-alt rounded-xl p-4 border border-border-light"
                >
                  <Icon className="w-5 h-5 text-primary mx-auto mb-2" />
                  <p className="text-heading font-bold text-lg">{value}</p>
                  <p className="text-body-light text-xs">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
