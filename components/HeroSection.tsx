import { Heart, ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 gradient-bg" />

      {/* Decorative Circles */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-white/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal/10 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/5 rounded-full blur-3xl" />

      {/* Floating Tip Cards */}
      {[
        { amount: "0.01 ETH", note: "Love the timetables!", position: "top-24 left-8 md:left-16" },
        { amount: "0.05 ETH", note: "Keep it up! 🚌", position: "top-40 right-8 md:right-20" },
        { amount: "0.005 ETH", note: "Saved me today!", position: "bottom-32 left-12 md:left-32" },
        { amount: "0.02 ETH", note: "Thank you Ifeoma 💜", position: "bottom-24 right-12 md:right-36" },
      ].map((card, i) => (
        <div
          key={card.note}
          className={`absolute ${card.position} hidden lg:flex items-center gap-2 glass rounded-full pl-3 pr-5 py-2 shadow-lg ${
            i % 2 === 0 ? "float" : "float-delay-2"
          }`}
        >
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
            <Heart className="w-4 h-4 text-white" />
          </div>
          <div>
            <p className="text-white text-xs font-semibold">{card.amount}</p>
            <p className="text-white/60 text-[10px]">{card.note}</p>
          </div>
        </div>
      ))}

      {/* Main Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center pt-32 pb-20">
        <div className="fade-in-up">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-5 py-2 mb-8 border border-white/20">
            <span className="w-2 h-2 rounded-full bg-teal animate-pulse" />
            <span className="text-white/90 text-sm font-medium">
              Transparent tipping — powered by Ethereum
            </span>
          </div>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-white leading-tight mb-6 fade-in-up fade-in-up-delay-1">
          The Praise Board
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-light via-white to-primary-light">
            Support What Matters
          </span>
        </h1>

        <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-10 fade-in-up fade-in-up-delay-2">
          Ifeoma keeps her city&apos;s bus timetables online for 9,000 daily commuters.
          Connect your wallet, send a tip with a note, and watch your name appear
          on the live wall of supporters. No middleman. No platform fee.
        </p>

        {/* CTA Buttons */}
        <div className="fade-in-up fade-in-up-delay-3 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#donate"
            className="btn-gradient text-white font-semibold px-8 py-4 rounded-full flex items-center gap-2 shadow-lg hover:shadow-primary/40 transition-all text-lg"
          >
            <Heart className="w-5 h-5" />
            <span>Send a Tip</span>
            <ArrowRight className="w-5 h-5" />
          </a>
          <a
            href="#wall"
            className="bg-white/10 backdrop-blur text-white font-semibold px-8 py-4 rounded-full border border-white/20 hover:bg-white/20 transition-all text-lg"
          >
            View Supporter Wall
          </a>
        </div>

        {/* Trust Tags */}
        <div className="flex flex-wrap justify-center gap-3 mt-10 fade-in-up fade-in-up-delay-4">
          {["On-chain Events", "Sepolia Testnet", "MetaMask", "No Fees", "Open Source"].map((tag) => (
            <span
              key={tag}
              className="text-sm text-white/70 bg-white/10 px-3 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-bg to-transparent" />
    </section>
  );
}
