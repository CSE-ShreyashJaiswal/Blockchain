# The Praise Board

A transparent, on-chain tip jar built on Ethereum Sepolia. Users connect their MetaMask wallet, send a small ETH tip with a short note, and watch their name appear on a live wall of supporters — powered entirely by decoded on-chain event logs. No middleman, no platform fee.

## 🏗️ Deployed Contract

- **Network**: Ethereum Sepolia
- **Contract Address**: `0x2aC41A921665880cF8aA6D3085868dEfD0f2f289`
- **Etherscan**: `https://sepolia.etherscan.io/address/0x2aC41A921665880cF8aA6D3085868dEfD0f2f289`

## 🛠️ Tech Stack

- **Smart Contract**: Solidity 0.8.24 + Hardhat
- **Frontend**: Next.js 16 + TypeScript
- **Blockchain Interaction**: ethers.js v6 + MetaMask
- **Network**: Ethereum Sepolia testnet
- **RPC Provider**: QuickNode

## ✨ Features

- **Connect Wallet** — MetaMask integration with Sepolia network validation
- **Send a Tip** — Choose preset amounts or enter custom ETH amount with a note (max 280 chars)
- **Live Supporter Wall** — Populated from decoded `TipReceived` event logs on-chain
- **Owner Withdraw** — Contract owner (Ifeoma) can withdraw accumulated tips
- **Transparent** — Every tip is verifiable on Etherscan, no database involved

## 📂 Project Structure

```
├── contracts/
│   └── PraiseBoard.sol          # Solidity smart contract
├── scripts/
│   └── deploy.ts                # Hardhat deployment script
├── app/
│   ├── layout.tsx               # Root layout with metadata
│   └── page.tsx                 # Main page
├── components/
│   ├── Navbar.tsx               # Navigation with Connect Wallet button
│   ├── HeroSection.tsx          # Landing hero
│   ├── HowItWorks.tsx           # 3-step guide
│   ├── SupporterWall.tsx        # Live wall from on-chain events
│   ├── TipForm.tsx              # Tip sending form
│   ├── CTASection.tsx           # Call to action
│   └── Footer.tsx               # Footer
├── lib/
│   └── contract.ts              # ABI + contract address config
├── hardhat.config.ts            # Hardhat configuration
├── .env.example                 # Environment variables template
└── .gitignore                   # Excludes .env, artifacts, cache
```

## 🚀 Getting Started

### Prerequisites

- Node.js 20+
- MetaMask browser extension
- Sepolia test ETH ([get from faucet](https://cloud.google.com/application/web3/faucet/ethereum/sepolia))

### Setup

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/praise-board.git
cd praise-board

# 2. Install dependencies
npm install

# 3. Create .env file (copy from template)
cp .env.example .env
# Fill in your SEPOLIA_RPC_URL, PRIVATE_KEY, and NEXT_PUBLIC_CONTRACT_ADDRESS

# 4. Compile the contract
npx hardhat compile

# 5. Deploy to Sepolia
npx hardhat run scripts/deploy.ts --network sepolia

# 6. Start the frontend
npm run dev
```

## 📜 Smart Contract

The `PraiseBoard` contract (`contracts/PraiseBoard.sol`) implements:

- `tip(string _note)` — Send ETH with a note (max 280 chars enforced on-chain)
- `withdraw()` — Owner-only function to withdraw accumulated tips
- `getBalance()` — View the contract's current balance
- `TipReceived` event — Emits `sender` (msg.sender), `amount` (msg.value), `note`, `timestamp`

### Security

- **CEI Pattern**: State is updated before external transfers
- **Owner restriction**: Only the deployer can withdraw
- **Note length enforcement**: Enforced in the contract itself
- **No credentials in repo**: All secrets in `.env` (gitignored)
