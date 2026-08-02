import { Wallet, Heart, Eye } from "lucide-react";

const steps = [
  {
    icon: Wallet,
    step: "01",
    title: "Connect Your Wallet",
    description:
      "Click 'Connect Wallet' in the top bar to link your MetaMask. Make sure you're on the Sepolia test network — we'll warn you if you're not.",
    color: "from-primary to-indigo",
    bgColor: "bg-primary/5",
  },
  {
    icon: Heart,
    step: "02",
    title: "Send a Tip with a Note",
    description:
      "Choose an amount in ETH and write a short note of support. Your tip goes directly to the contract — no middleman, no platform fee.",
    color: "from-indigo to-teal",
    bgColor: "bg-indigo/5",
  },
  {
    icon: Eye,
    step: "03",
    title: "See It On the Wall",
    description:
      "Your tip appears instantly on the live wall of supporters, pulled straight from on-chain event logs. Transparent and trustworthy.",
    color: "from-teal to-primary",
    bgColor: "bg-teal/5",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-primary bg-primary/5 px-4 py-1.5 rounded-full mb-4">
            Simple Process
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-heading mb-4">
            How It Works
          </h2>
          <p className="text-lg text-body-light max-w-2xl mx-auto">
            Three simple steps to support Ifeoma and leave your mark on the
            blockchain forever.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="relative group"
              >
                {/* Connector Line (between cards on desktop) */}
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-16 left-[calc(50%+60px)] w-[calc(100%-120px)] h-[2px] bg-gradient-to-r from-primary/20 to-indigo/20 z-0" />
                )}

                <div className="relative bg-white rounded-3xl p-8 shadow-premium card-hover border border-border-light">
                  {/* Step Number */}
                  <div className={`absolute -top-3 -right-3 w-10 h-10 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg`}>
                    <span className="text-white text-xs font-bold">{item.step}</span>
                  </div>

                  {/* Icon */}
                  <div className={`w-16 h-16 rounded-2xl ${item.bgColor} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-8 h-8 text-primary" />
                  </div>

                  <h3 className="text-xl font-bold text-heading mb-3">
                    {item.title}
                  </h3>
                  <p className="text-body-light leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
