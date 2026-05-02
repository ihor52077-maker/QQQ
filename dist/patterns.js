"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EXCLUDE_PATTERNS = exports.SEED_PATTERNS = exports.ADDRESS_PATTERNS = exports.PRIVATE_KEY_PATTERNS = void 0;
exports.PRIVATE_KEY_PATTERNS = {
    ETH_PRIV_HEX: /\b(?:0x)?[a-fA-F0-9]{64}\b/gi,
    WIF_KEY: /\b[5KL][1-9A-HJ-NP-Za-km-z]{50,52}\b/g
};
exports.ADDRESS_PATTERNS = {
    BTC_LEGACY: /\b[13][a-km-zA-HJ-NP-Z1-9]{25,34}\b/g,
    BTC_SEGWIT: /\bbc1[ac-hj-np-z02-9]{11,71}\b/g,
    ETH_ADDR: /\b0x[a-fA-F0-9]{40}\b/gi,
    SOLANA: /\b[1-9A-HJ-NP-Za-km-z]{32,44}\b/g,
    TRON: /\bT[A-Za-z1-9]{33}\b/g
};
exports.SEED_PATTERNS = {
    SEED_12: /\b(?:[a-z]{3,8}\s+){11}[a-z]{3,8}\b/gi,
    SEED_24: /\b(?:[a-z]{3,8}\s+){23}[a-z]{3,8}\b/gi
};
exports.EXCLUDE_PATTERNS = [
    /example\.com/i,
    /test wallet/i,
    /do not share/i
];
