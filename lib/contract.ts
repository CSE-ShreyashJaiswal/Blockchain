// Contract ABI — only the functions/events we use on the frontend
export const PRAISE_BOARD_ABI = [
  // tip function
  {
    inputs: [{ internalType: "string", name: "_note", type: "string" }],
    name: "tip",
    outputs: [],
    stateMutability: "payable",
    type: "function",
  },
  // withdraw function
  {
    inputs: [],
    name: "withdraw",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  // getBalance view
  {
    inputs: [],
    name: "getBalance",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  // totalTips view
  {
    inputs: [],
    name: "totalTips",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  // owner view
  {
    inputs: [],
    name: "owner",
    outputs: [{ internalType: "address", name: "", type: "address" }],
    stateMutability: "view",
    type: "function",
  },
  // MAX_NOTE_LENGTH constant
  {
    inputs: [],
    name: "MAX_NOTE_LENGTH",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  // TipReceived event
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: "address", name: "sender", type: "address" },
      { indexed: false, internalType: "uint256", name: "amount", type: "uint256" },
      { indexed: false, internalType: "string", name: "note", type: "string" },
      { indexed: false, internalType: "uint256", name: "timestamp", type: "uint256" },
    ],
    name: "TipReceived",
    type: "event",
  },
] as const;

// The deployed contract address on Sepolia — update after deployment
export const CONTRACT_ADDRESS =
  process.env.NEXT_PUBLIC_CONTRACT_ADDRESS || "0x0000000000000000000000000000000000000000";

// Sepolia chain ID
export const SEPOLIA_CHAIN_ID = 11155111;
