"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.config = void 0;
exports.config = {
    excludeFolders: ['Spam', 'Trash', 'Junk', 'Deleted Items', 'Archive'],
    concurrency: 3,
    maxEmailsToScan: 200,
    delayBetweenFoldersMs: 2000,
    delayBetweenEmailsMs: 500,
    dbPath: './scanner_results.db',
    rpcUrls: {
        eth: 'https://mainnet.infura.io/v3/YOUR_INFURA_KEY',
        bsc: 'https://bsc-dataseed.binance.org/',
        polygon: 'https://polygon-rpc.com/',
        avalanche: 'https://api.avax.network/ext/bc/C/rpc',
        arbitrum: 'https://arb1.arbitrum.io/rpc',
        optimism: 'https://mainnet.optimism.io/',
        base: 'https://mainnet.base.org/',
        cronos: 'https://evm.cronos.org/',
        fantom: 'https://rpc.ftm.tools/',
        gnosis: 'https://rpc.gnosischain.com/'
    },
    coingeckoApi: 'https://api.coingecko.com/api/v3/simple/price',
    minBalanceUsd: 0.01,
    bypass: {
        useTor: false,
        torHost: '127.0.0.1',
        torPort: 9050,
        useProxyRotation: false,
        proxyList: [],
        proxyRotationInterval: 60000,
        randomUserAgent: true,
        useRetries: true,
        maxRetries: 3,
        retryDelay: 2000
    }
};
