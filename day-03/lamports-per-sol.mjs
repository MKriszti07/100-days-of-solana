import { LAMPORTS_PER_SOL } from "@solana/web3.js";

const solAmount = 1.5;
const lamportsAmount = solAmount * LAMPORTS_PER_SOL;

console.log(`${solAmount} SOL is equal to ${lamportsAmount} lamports.`);