// config.ts - Все настройки с поддержкой TOR и прокси

import { BypassConfig, ProxyConfig } from './types';

export const config = {
    // Папки для исключения
    excludeFolders: ['Spam', 'Trash', 'Junk', 'Deleted Items', 'Archive'],
    
    // Количество потоков (с учётом TOR - меньше)
    concurrency: 3,
    
    // Максимум писем за 1 цикл
    maxEmailsToScan: 200,
    
    // Задержки (имитация человека)
    delayBetweenFoldersMs: 2000,
    delayBetweenEmailsMs: 500,
    
    // Путь к БД
    dbPath: './scanner_results.db',
    
    // RPC узлы для проверки балансов (10+ сетей)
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
    
    // API для цен (CoinGecko бесплатно)
    coingeckoApi: 'https://api.coingecko.com/api/v3/simple/price',
    
    // Минимальный баланс в USD для сохранения
    minBalanceUsd: 0.01,
    
    // Настройки обхода блокировок
    bypass: {
        useTor: false,              // Включить TOR
        torHost: '127.0.0.1',
        torPort: 9050,
        useProxyRotation: false,
        proxyList: [] as ProxyConfig[],
        proxyRotationInterval: 60000,
        randomUserAgent: true,
        useRetries: true,
        maxRetries: 3,
        retryDelay: 2000
    } as BypassConfig
};