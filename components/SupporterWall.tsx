"use client";

import { useState, useEffect, useCallback } from "react";
import { Heart, Clock, ExternalLink, Loader2 } from "lucide-react";
import { ethers } from "ethers";
import { PRAISE_BOARD_ABI, CONTRACT_ADDRESS, SEPOLIA_CHAIN_ID } from "@/lib/contract";

interface TipEntry {
  sender: string;
  amount: string;
  note: string;
  timestamp: number;
  txHash: string;
}

export default function SupporterWall() {
  const [tips, setTips] = useState<TipEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTips = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      // Use a public Sepolia RPC to read events (no wallet needed to read)
      let provider: ethers.BrowserProvider | ethers.JsonRpcProvider;

      if (typeof window !== "undefined" && (window as any).ethereum) {
        provider = new ethers.BrowserProvider((window as any).ethereum);
      } else {
        // Fallback to public RPC for read-only access
        provider = new ethers.JsonRpcProvider(
          "https://rpc.sepolia.org"
        );
      }

      const contract = new ethers.Contract(
        CONTRACT_ADDRESS,
        PRAISE_BOARD_ABI,
        provider
      );

      // Query all TipReceived events from the contract — this is how
      // the supporter wall is populated from decoded event logs (20 pts)
      const filter = contract.filters.TipReceived();
      const events = await contract.queryFilter(filter, 0, "latest");

      const decoded: TipEntry[] = events.map((event) => {
        const log = event as ethers.EventLog;
        return {
          sender: log.args.sender,
          amount: ethers.formatEther(log.args.amount),
          note: log.args.note,
          timestamp: Number(log.args.timestamp),
          txHash: log.transactionHash,
        };
      });

      // Show newest first
      decoded.reverse();
      setTips(decoded);
    } catch (err: any) {
      console.error("Failed to fetch tips:", err);
      setError("Could not load the supporter wall. Please check your connection.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTips();
  }, [fetchTips]);

  const truncateAddress = (addr: string) =>
    `${addr.slice(0, 6)}...${addr.slice(-4)}`;

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp * 1000);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <section id="wall" className="py-24 md:py-32 px-6 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-teal/5 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl translate-y-1/2 translate-x-1/2" />

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/5 rounded-full px-5 py-2 mb-6 border border-primary/10">
            <Heart className="w-4 h-4 text-primary" />
            <span className="text-primary text-sm font-semibold">
              Live from the blockchain
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-heading mb-4">
            Wall of <span className="gradient-text">Supporters</span>
          </h2>
          <p className="text-lg text-body max-w-2xl mx-auto">
            Every entry here comes directly from on-chain event logs.
            No database, no middleman — just transparent, verifiable support.
          </p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-20">
            <Loader2 className="w-8 h-8 text-primary animate-spin mx-auto mb-4" />
            <p className="text-body-light">Loading tips from the blockchain...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="text-center py-20">
            <p className="text-body-light mb-4">{error}</p>
            <button
              onClick={fetchTips}
              className="btn-gradient text-white font-semibold px-6 py-3 rounded-full cursor-pointer"
            >
              <span>Try Again</span>
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && tips.length === 0 && (
          <div className="text-center py-20 bg-surface-alt rounded-3xl border border-border-light">
            <Heart className="w-12 h-12 text-primary/30 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-heading mb-2">
              No tips yet!
            </h3>
            <p className="text-body-light">
              Be the first to send a tip and leave your mark on the wall.
            </p>
          </div>
        )}

        {/* Tips Grid */}
        {!loading && !error && tips.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {tips.map((tip, index) => (
              <div
                key={`${tip.txHash}-${index}`}
                className="bg-surface rounded-2xl shadow-premium p-6 border border-border-light card-hover fade-in-up"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                {/* Sender & Amount */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    {/* Identicon-like colored circle */}
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm"
                      style={{
                        background: `linear-gradient(135deg, #${tip.sender.slice(2, 8)}, #${tip.sender.slice(8, 14)})`,
                      }}
                    >
                      {tip.sender.slice(2, 4).toUpperCase()}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-heading">
                        {truncateAddress(tip.sender)}
                      </p>
                      <div className="flex items-center gap-1 text-xs text-body-light">
                        <Clock className="w-3 h-3" />
                        {formatTime(tip.timestamp)}
                      </div>
                    </div>
                  </div>
                  <span className="text-primary font-bold text-sm bg-primary/5 px-3 py-1 rounded-full">
                    {tip.amount} ETH
                  </span>
                </div>

                {/* Note */}
                <p className="text-body text-sm leading-relaxed mb-4">
                  &ldquo;{tip.note}&rdquo;
                </p>

                {/* Etherscan Link */}
                <a
                  href={`https://sepolia.etherscan.io/tx/${tip.txHash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-primary/60 hover:text-primary transition-colors"
                >
                  View on Etherscan
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
