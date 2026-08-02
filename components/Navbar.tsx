"use client";

import { useState, useEffect } from "react";
import { Menu, X, Sparkles, Wallet } from "lucide-react";

const navLinks = [
  { label: "How It Works", href: "#how-it-works" },
  { label: "Supporter Wall", href: "#wall" },
  { label: "Send a Tip", href: "#donate" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [connecting, setConnecting] = useState(false);

  const connectWallet = async () => {
    if (typeof window !== "undefined" && (window as any).ethereum) {
      try {
        setConnecting(true);
        const accounts = await (window as any).ethereum.request({
          method: "eth_requestAccounts",
        });
        if (accounts.length > 0) {
          setWalletAddress(accounts[0]);
        }
      } catch (err) {
        console.error("Wallet connection failed:", err);
      } finally {
        setConnecting(false);
      }
    } else {
      alert("MetaMask is not installed. Please install it to connect your wallet.");
    }
  };

  const truncateAddress = (addr: string) =>
    `${addr.slice(0, 6)}...${addr.slice(-4)}`;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "glass shadow-premium py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-indigo flex items-center justify-center shadow-lg group-hover:shadow-primary/30 transition-shadow">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span
            className={`text-xl font-bold tracking-tight transition-colors ${
              scrolled ? "text-heading" : "text-white"
            }`}
          >
            Praise<span className="gradient-text">Board</span>
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                scrolled ? "text-body" : "text-white/80 hover:text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#"
            className={`text-sm font-semibold px-5 py-2.5 rounded-full transition-all ${
              scrolled
                ? "text-primary hover:bg-primary/5"
                : "text-white/90 hover:text-white"
            }`}
          >
            Log In
          </a>

          {/* Connect Wallet Button */}
          <button
            onClick={connectWallet}
            className={`flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-full transition-all border cursor-pointer ${
              walletAddress
                ? "bg-success/10 border-success/30 text-success hover:bg-success/20"
                : scrolled
                  ? "border-primary/30 text-primary hover:bg-primary/5"
                  : "border-white/30 text-white/90 hover:bg-white/10"
            }`}
          >
            <Wallet className="w-4 h-4" />
            <span>
              {connecting
                ? "Connecting..."
                : walletAddress
                  ? truncateAddress(walletAddress)
                  : "Connect Wallet"}
            </span>
            {walletAddress && (
              <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
            )}
          </button>

          <a
            href="#"
            className="btn-gradient text-sm font-semibold text-white px-6 py-2.5 rounded-full shadow-lg hover:shadow-primary/30 transition-all"
          >
            <span>Get Started</span>
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`md:hidden p-2 rounded-lg transition-colors ${
            scrolled ? "text-heading" : "text-white"
          }`}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden glass mt-2 mx-4 rounded-2xl p-6 shadow-premium-lg fade-in-up">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-heading font-medium text-base py-2 hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="border-t border-border pt-4 flex flex-col gap-3">
              <a href="#" className="text-primary font-semibold text-center py-2">
                Log In
              </a>

              {/* Mobile Connect Wallet */}
              <button
                onClick={() => { connectWallet(); setMobileOpen(false); }}
                className={`flex items-center justify-center gap-2 font-semibold text-center py-3 rounded-full border cursor-pointer transition-all ${
                  walletAddress
                    ? "bg-success/10 border-success/30 text-success"
                    : "border-primary/30 text-primary hover:bg-primary/5"
                }`}
              >
                <Wallet className="w-4 h-4" />
                {connecting
                  ? "Connecting..."
                  : walletAddress
                    ? truncateAddress(walletAddress)
                    : "Connect Wallet"}
                {walletAddress && (
                  <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
                )}
              </button>

              <a
                href="#"
                className="btn-gradient text-white font-semibold text-center py-3 rounded-full"
              >
                <span>Get Started</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
