import { Sparkles, Mail } from "lucide-react";

const footerLinks = {
  Navigate: ["How It Works", "Supporter Wall", "Send a Tip"],
  Resources: ["Sepolia Faucet", "MetaMask", "Etherscan", "QuickNode"],
  Project: ["GitHub Repo", "Smart Contract", "Open Source"],
};

export default function Footer() {
  return (
    <footer className="bg-heading text-white/70 pt-20 pb-8 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Newsletter Section */}
        <div className="bg-white/5 rounded-3xl p-8 md:p-12 mb-16 border border-white/10">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                Stay in the loop
              </h3>
              <p className="text-white/50">
              Get weekly tips on mentorship, career growth, and new mentor
                spotlights — stay updated about this project.
              </p>
            </div>
            <div className="w-full md:w-auto flex gap-3">
              <div className="flex-1 md:w-72 relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full bg-white/10 border border-white/20 rounded-xl py-3.5 pl-12 pr-4 text-white placeholder-white/30 outline-none focus:border-primary/50 transition-colors"
                />
              </div>
              <button className="btn-gradient text-white font-semibold px-6 py-3.5 rounded-xl shadow-lg hover:shadow-primary/30 transition-all shrink-0">
                <span>Subscribe</span>
              </button>
            </div>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-16">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <a href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-indigo flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold text-white">PraiseBoard</span>
            </a>
            <p className="text-sm text-white/40 leading-relaxed">
              A transparent, on-chain tip jar. No middleman, no fees —
              just pure support for Ifeoma.
            </p>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-white/40 hover:text-white transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/30">
            © 2026 The Praise Board. Built on Ethereum Sepolia.
          </p>
          <div className="flex items-center gap-6">
            {["Twitter", "LinkedIn", "GitHub", "Discord"].map((social) => (
              <a
                key={social}
                href="#"
                className="text-sm text-white/30 hover:text-white transition-colors"
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
