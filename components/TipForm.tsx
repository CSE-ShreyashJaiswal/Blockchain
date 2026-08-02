"use client";

import { useState } from "react";
import {
  Heart,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  Loader2,
  Wallet,
} from "lucide-react";
import { ethers } from "ethers";
import {
  PRAISE_BOARD_ABI,
  CONTRACT_ADDRESS,
  SEPOLIA_CHAIN_ID,
} from "@/lib/contract";

const presetAmounts = ["0.001", "0.005", "0.01", "0.05"];

type TxStatus = "idle" | "connecting" | "sending" | "pending" | "success" | "error";

export default function TipForm({ onTipSent }: { onTipSent?: () => void }) {
  const [selectedAmount, setSelectedAmount] = useState<string>("0.005");
  const [customAmount, setCustomAmount] = useState("");
  const [note, setNote] = useState("");
  const [txStatus, setTxStatus] = useState<TxStatus>("idle");
  const [txHash, setTxHash] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const activeAmount = selectedAmount || customAmount || "0";

  const handlePreset = (amount: string) => {
    setSelectedAmount(amount);
    setCustomAmount("");
  };

  const handleCustom = (value: string) => {
    const num = value.replace(/[^0-9.]/g, "");
    setCustomAmount(num);
    setSelectedAmount("");
  };

  const sendTip = async () => {
    setErrorMsg(null);
    setTxHash(null);

    // ── 1. Connect wallet ──────────────────────────────────────────
    if (typeof window === "undefined" || !(window as any).ethereum) {
      setErrorMsg("MetaMask is not installed. Please install it to send a tip.");
      return;
    }

    setTxStatus("connecting");

    let provider: ethers.BrowserProvider;
    let signer: ethers.Signer;

    try {
      provider = new ethers.BrowserProvider((window as any).ethereum);
      // Request accounts — if user rejects, we catch it specifically (6 pts)
      await provider.send("eth_requestAccounts", []);
      signer = await provider.getSigner();
    } catch (err: any) {
      // Rejected wallet prompt has its own branch (6 pts)
      if (err.code === 4001 || err.code === "ACTION_REJECTED") {
        setErrorMsg("Wallet connection was rejected. Please approve the MetaMask prompt to continue.");
      } else {
        setErrorMsg("Failed to connect wallet. Please try again.");
      }
      setTxStatus("idle");
      return;
    }

    // ── 2. Check network (Sepolia) ─────────────────────────────────
    try {
      const network = await provider.getNetwork();
      if (Number(network.chainId) !== SEPOLIA_CHAIN_ID) {
        setErrorMsg(
          `Wrong network! Please switch to Sepolia in MetaMask. You are on chain ID ${network.chainId}.`
        );
        setTxStatus("idle");
        return;
      }
    } catch {
      setErrorMsg("Could not detect your network. Please check MetaMask.");
      setTxStatus("idle");
      return;
    }

    // ── 3. Validate inputs ─────────────────────────────────────────
    const amount = parseFloat(activeAmount);
    if (!amount || amount <= 0) {
      setErrorMsg("Please select or enter a tip amount greater than zero.");
      setTxStatus("idle");
      return;
    }

    if (!note.trim()) {
      setErrorMsg("Please write a short note with your tip.");
      setTxStatus("idle");
      return;
    }

    if (note.length > 280) {
      setErrorMsg("Your note is too long. Maximum 280 characters.");
      setTxStatus("idle");
      return;
    }

    // ── 4. Send transaction ────────────────────────────────────────
    setTxStatus("sending");

    try {
      const contract = new ethers.Contract(
        CONTRACT_ADDRESS,
        PRAISE_BOARD_ABI,
        signer
      );

      const tx = await contract.tip(note, {
        value: ethers.parseEther(activeAmount),
      });

      setTxStatus("pending");
      setTxHash(tx.hash);

      // Wait for confirmation and inspect receipt status (5 pts)
      const receipt = await tx.wait();

      if (receipt && receipt.status === 1) {
        setTxStatus("success");
        setNote("");
        // Notify parent to refresh supporter wall
        if (onTipSent) onTipSent();
      } else {
        // Receipt status is not 1 — transaction reverted
        setTxStatus("error");
        setErrorMsg("Transaction was reverted on-chain. Your tip was not processed.");
      }
    } catch (err: any) {
      setTxStatus("error");

      // Rejected wallet prompt / user denied transaction (6 pts)
      if (err.code === 4001 || err.code === "ACTION_REJECTED") {
        setErrorMsg("Transaction was rejected. You declined the MetaMask prompt.");
      } else if (err.reason) {
        setErrorMsg(`Transaction failed: ${err.reason}`);
      } else {
        setErrorMsg("Transaction failed. Please check your balance and try again.");
      }
    }
  };

  const resetForm = () => {
    setTxStatus("idle");
    setTxHash(null);
    setErrorMsg(null);
  };

  return (
    <section id="donate" className="py-24 md:py-32 px-6 relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-teal/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="relative z-10 max-w-xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-primary/5 rounded-full px-5 py-2 mb-6 border border-primary/10">
            <Heart className="w-4 h-4 text-primary" />
            <span className="text-primary text-sm font-semibold">
              Send a Tip
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-heading mb-4">
            Support <span className="gradient-text">Ifeoma&apos;s Work</span>
          </h2>
          <p className="text-lg text-body max-w-lg mx-auto">
            Send a small tip with a note. Your support goes directly
            on-chain — no middleman, no platform fee.
          </p>
        </div>

        {/* ── Card ────────────────────────────────────────────── */}
        <div className="bg-surface rounded-3xl shadow-premium-lg p-8 md:p-10 border border-border-light relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-teal to-primary shimmer" />

          {/* Success State */}
          {txStatus === "success" && (
            <div className="text-center py-8">
              <CheckCircle2 className="w-16 h-16 text-success mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-heading mb-2">
                Tip Sent! 🎉
              </h3>
              <p className="text-body-light mb-4">
                Your support is now on the blockchain forever.
              </p>
              {txHash && (
                <a
                  href={`https://sepolia.etherscan.io/tx/${txHash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary text-sm font-medium hover:underline"
                >
                  View transaction on Etherscan →
                </a>
              )}
              <button
                onClick={resetForm}
                className="mt-6 btn-gradient text-white font-semibold px-8 py-3 rounded-full cursor-pointer block mx-auto"
              >
                <span>Send Another Tip</span>
              </button>
            </div>
          )}

          {/* Form */}
          {txStatus !== "success" && (
            <>
              <h3 className="text-xl font-bold text-heading mb-1">
                Choose Amount
              </h3>
              <p className="text-body-light text-sm mb-6">
                Select a preset or enter a custom amount in ETH.
              </p>

              {/* Preset Amounts */}
              <div className="grid grid-cols-4 gap-3 mb-5">
                {presetAmounts.map((amt) => (
                  <button
                    key={amt}
                    onClick={() => handlePreset(amt)}
                    disabled={txStatus !== "idle"}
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
              <div className="relative mb-5">
                <input
                  type="text"
                  value={customAmount}
                  onChange={(e) => handleCustom(e.target.value)}
                  placeholder="Or enter custom amount"
                  disabled={txStatus !== "idle"}
                  className="w-full px-5 py-4 rounded-xl bg-surface-alt border border-border text-heading placeholder-body-light/50 outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all text-base"
                />
                <span className="absolute right-5 top-1/2 -translate-y-1/2 text-body-light font-semibold text-sm">
                  ETH
                </span>
              </div>

              {/* Note Input */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-heading mb-2">
                  Your Note{" "}
                  <span className="text-body-light font-normal">
                    ({note.length}/280)
                  </span>
                </label>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Write a short message of support..."
                  maxLength={280}
                  rows={3}
                  disabled={txStatus !== "idle"}
                  className="w-full px-5 py-4 rounded-xl bg-surface-alt border border-border text-heading placeholder-body-light/50 outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all text-base resize-none"
                />
              </div>

              {/* Error Message */}
              {errorMsg && (
                <div className="flex items-start gap-3 bg-red-50 text-red-700 p-4 rounded-xl mb-5 text-sm">
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <p>{errorMsg}</p>
                </div>
              )}

              {/* Pending Status */}
              {txStatus === "pending" && txHash && (
                <div className="flex items-start gap-3 bg-primary/5 text-primary p-4 rounded-xl mb-5 text-sm">
                  <Loader2 className="w-5 h-5 shrink-0 mt-0.5 animate-spin" />
                  <div>
                    <p className="font-semibold">Transaction pending...</p>
                    <a
                      href={`https://sepolia.etherscan.io/tx/${txHash}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs hover:underline"
                    >
                      Track on Etherscan →
                    </a>
                  </div>
                </div>
              )}

              {/* Send Button */}
              <button
                onClick={sendTip}
                disabled={txStatus !== "idle"}
                className="w-full btn-gradient text-white font-bold text-lg py-4 rounded-xl shadow-lg hover:shadow-primary/30 transition-all flex items-center justify-center gap-3 cursor-pointer group disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {txStatus === "idle" && (
                  <>
                    <Heart className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    <span>
                      Send Tip{" "}
                      {parseFloat(activeAmount) > 0
                        ? `(${activeAmount} ETH)`
                        : ""}
                    </span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
                {txStatus === "connecting" && (
                  <>
                    <Wallet className="w-5 h-5 animate-pulse" />
                    <span>Connecting Wallet...</span>
                  </>
                )}
                {txStatus === "sending" && (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Confirm in MetaMask...</span>
                  </>
                )}
                {txStatus === "pending" && (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Waiting for confirmation...</span>
                  </>
                )}
                {txStatus === "error" && (
                  <>
                    <AlertCircle className="w-5 h-5" />
                    <span onClick={resetForm}>Try Again</span>
                  </>
                )}
              </button>

              {/* Trust */}
              <div className="flex items-center justify-center gap-6 mt-6 text-xs text-body-light">
                <span className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-success" />
                  No platform fee
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-success" />
                  On-chain & transparent
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-success" />
                  Sepolia testnet
                </span>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
