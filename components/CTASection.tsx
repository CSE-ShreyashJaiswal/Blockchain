import { ArrowRight, Heart } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-24 md:py-32 px-6 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 gradient-bg opacity-95" />
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-10 left-10 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-teal/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-5 py-2 mb-8 border border-white/20">
          <Heart className="w-4 h-4 text-teal-light" />
          <span className="text-white/90 text-sm font-medium">
            Every tip lives on the blockchain forever
          </span>
        </div>

        <h2 className="text-3xl md:text-6xl font-black text-white mb-6 leading-tight">
          Ready to Support
          <br />
          Ifeoma&apos;s Work?
        </h2>
        <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10">
          No account needed. No platform fees. Just connect your wallet,
          send a tip, and watch your name appear on the wall.
        </p>

        {/* Dual CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#donate"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white text-primary font-bold text-lg px-8 py-4 rounded-full shadow-2xl hover:shadow-white/20 hover:bg-white/95 transition-all group"
          >
            Send a Tip
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#wall"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur text-white font-bold text-lg px-8 py-4 rounded-full border border-white/30 hover:bg-white/20 transition-all"
          >
            View the Wall
          </a>
        </div>

        {/* Trust line */}
        <p className="text-white/30 text-sm mt-8">
          Deployed on Sepolia · Powered by Ethereum · Fully open source
        </p>
      </div>
    </section>
  );
}
