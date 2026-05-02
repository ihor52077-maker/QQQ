// patterns.ts - 10+ актуальных криптовалют + ключи

// Приватные ключи
export const PRIVATE_KEY_PATTERNS = {
    ETH_PRIV_HEX: /\b(?:0x)?[a-fA-F0-9]{64}\b/gi,
    WIF_KEY: /\b[5KL][1-9A-HJ-NP-Za-km-z]{50,52}\b/g,
    PKCS8: /-----BEGIN PRIVATE KEY-----[\s\S]*?-----END PRIVATE KEY-----/g
};

// Адреса криптовалют (ТОП-15 актуальных)
export const ADDRESS_PATTERNS = {
    // Bitcoin
    BTC_LEGACY: /\b[13][a-km-zA-HJ-NP-Z1-9]{25,34}\b/g,
    BTC_SEGWIT: /\bbc1[ac-hj-np-z02-9]{11,71}\b/g,
    BTC_TAPROOT: /\bbc1p[ac-hj-np-z02-9]{11,71}\b/g,
    
    // Ethereum + EVM (все в одном формате 0x...)
    ETH_ADDR: /\b0x[a-fA-F0-9]{40}\b/gi,
    
    // Solana
    SOLANA: /\b[1-9A-HJ-NP-Za-km-z]{32,44}\b/g,
    
    // TRON
    TRON: /\bT[A-Za-z1-9]{33}\b/g,
    
    // Ripple (XRP)
    XRP: /\br[rpshnaf39wBUDNEGHJKLM4PQRST7VWXYZ2bcdeCg65jkm8oFqi1tuvAxyz]{25,34}\b/g,
    
    // Cardano
    CARDANO: /\baddr1[0-9a-z]{38,100}\b/gi,
    CARDANO_BYRON: /\b[A-E][2-9A-HJ-NP-Z]{1,92}\b/g,
    
    // Dogecoin
    DOGECOIN: /\bD[5-9A-HJ-NP-U]{1,9}[0-9a-km-zA-HJ-NP-Z]{23,33}\b/g,
    
    // Polkadot
    POLKADOT: /\b[1-9A-HJ-NP-Za-km-z]{47,48}\b/g,
    
    // Litecoin
    LITECOIN: /\b[LM][a-km-zA-HJ-NP-Z1-9]{26,33}\b/g,
    
    // Cosmos экосистема
    COSMOS: /\bcosmos1[ac-hj-np-z02-9]{38,45}\b/g,
    OSMOSIS: /\bosmo1[ac-hj-np-z02-9]{38,45}\b/g,
    
    // TON
    TON: /\bEQ[A-Za-z0-9_-]{40,48}\b/g,
    
    // Near
    NEAR: /\b[a-f0-9]{64}\b/g,
    
    // Aptos / Sui
    APTOS_SUI: /\b0x[0-9a-f]{64}\b/gi,
    
    // ICP (Internet Computer)
    ICP: /\b[a-zA-Z0-9-]{5,63}\.icp\b/g
};

// Seed фразы (мнемоники)
export const SEED_PATTERNS = {
    SEED_12: /\b(?:[a-z]{3,8}\s+){11}[a-z]{3,8}\b/gi,
    SEED_24: /\b(?:[a-z]{3,8}\s+){23}[a-z]{3,8}\b/gi,
    SEED_WITH_COMMA: /\b(?:[a-z]{3,8},\s*){11}[a-z]{3,8}\b/gi,
    SEED_WITH_NUMBERS: /\b(?:[0-9]+\.\s*[a-z]{3,8}\s+){11}[0-9]+\.\s*[a-z]{3,8}\b/gi
};

// API ключи и токены
export const TOKEN_PATTERNS = {
    API_KEY: /(?i)(?:api[_-]?key|apikey)[\s:=]+["']?([a-zA-Z0-9]{32,64})["']?/g,
    JWT: /eyJ[a-zA-Z0-9_-]{10,}\.eyJ[a-zA-Z0-9_-]{10,}\.[a-zA-Z0-9_-]{10,}/g,
    WEBHOOK_URL: /https?:\/\/discord(?:app)?\.com\/api\/webhooks\/[0-9]+\/[a-zA-Z0-9_-]+/g
};

// Исключения (ложные срабатывания)
export const EXCLUDE_PATTERNS = [
    /example\.com/i,
    /test wallet/i,
    /do not share/i,
    /never share/i,
    /sample key/i,
    /placeholder/i,
    /your address here/i,
    /dictionary word/i,
    /mnemonic code/i
];

// Все паттерны вместе для удобного перебора
export const ALL_PATTERNS = {
    ...PRIVATE_KEY_PATTERNS,
    ...ADDRESS_PATTERNS,
    ...SEED_PATTERNS,
    ...TOKEN_PATTERNS
};