# Sui Coin Flip dApp

A decentralized coin flip game built on the Sui blockchain.

## Setup Instructions

### Prerequisites

- Node.js (v18 or higher)
- pnpm package manager
- Sui wallet with testnet SUI tokens

### Installation

1. Clone the repository and navigate to the project directory

2. Install dependencies for all components:

```bash
# Install frontend dependencies
cd frontend
pnpm install

# Install script dependencies
cd ../scripts
pnpm install
```

### Configuration

1. Find your Sui private key at: `~/.sui/sui_config/sui.keystore`

2. Create a `.env` file in the `scripts` directory and add your private key:

```
KEY=your_private_key_here
```

### Smart Contract Information

- **PACKAGE_ID**: `0x81d946aac21c23f5b59fd6913d0336fe515aaa080668a19750163e2b9f76479c`
- **UPGRADE_CAP**: `0x5dae18b392a3bf00bc3d69a58122371864bf0d55efda79c4c2ba684d4b43d9e4`
- **ADMIN**: `0x35459d02f89bfa601becf8037ccbb0060321eaf1ea173e5613e962e170d829bd`
- **HOUSE**: `0x0a6e376317d2b4782101995e2118c112f8d7c0b36c8147685eca1bd8ad21cd29`

### Running the Application

1. Start the frontend development server:

```bash
cd frontend
pnpm dev
```

2. Open your browser and navigate to the displayed URL (typically `http://localhost:5173`)

3. Connect your Sui wallet and start playing!

### Scripts

You can also interact with the smart contract directly using the provided scripts:

```bash
# Add funds to the house
cd scripts
pnpm run add

# Execute a coin flip
pnpm run flip
```

### Credits

This project is based on the original work by [joseCerqueira](https://github.com/joseCerqueira). You can find the original repository [here](https://github.com/joseCerqueira/sui-coin-flip).

### Project Structure

- `frontend/` - React frontend application
- `scripts/` - TypeScript scripts for direct contract interaction
- `coin_flip/` - Move smart contract source code

### How to Play

1. Connect your Sui wallet
2. Enter the amount of SUI you want to bet
3. Click "Flip" to execute the transaction
4. Win or lose based on the random outcome!

The game uses Sui's native randomness for fair coin flips.
