# Solana Cli Commands

## Prerequisites

### Install Solana CLI by running:

sh -c "$(curl -sSfL https://release.anza.xyz/stable/install)"

After installation, close and reopen your terminal. Verify it’s working:

solana --version

If the command is not found, add it to your PATH:

export PATH="$HOME/.local/share/solana/install/active_release/bin:$PATH"

For more details, see the official installation guide. (https://solana.com/docs/intro/installation/dependencies)

### Then set up a CLI wallet and configure it for devnet:

solana-keygen new
solana config set --url devnet
To view your wallet address:

solana address

### Open a terminal and query your devnet wallet’s balance using the Solana CLI:

solana balance --url devnet
That gives you SOL. Now get the raw lamport value:

solana balance --url devnet --lamports
Then confirm the math. Multiply the SOL value by 1,000,000,000. The two numbers should match exactly.

If your balance is zero, request an airdrop first:

solana airdrop 2 --url devnet
> Note: The devnet airdrop can sometimes fail due to rate limiting. If this happens, try a smaller amount (solana airdrop 1 --url devnet) or use the web faucet instead. You can find your address by running solana address.

Next, look up the most recent transaction on your account:

solana transaction-history $(solana address) --url devnet --limit 1
Take the transaction signature from the output and inspect it:

solana confirm SIGNATURE_HERE -v --url devnet
Find the fee field in that output. It’s in lamports. Divide by LAMPORTS_PER_SOL (1,000,000,000) to see what you paid in SOL. For a simple transaction, it should be 0.000005 SOL, or five thousand lamports.