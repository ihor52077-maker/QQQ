// balance-checker.ts - Проверка балансов (10+ сетей)

import { ethers } from 'ethers';
import { config } from './config';
import { BypassManager } from './bypass';

interface BalanceResult {
    currency: string;
    balance: string;
    usdValue: number;
}

export async function checkBalance(
    address: string,
    currency: string,
    bypassManager?: BypassManager
): Promise<BalanceResult | null> {
    try {
        let balanceWei = null;
        let rpcUrl = '';
        
        // EVM совместимые сети (Ethereum формат 0x...)
        if (address.match(/^0x[a-fA-F0-9]{40}$/i)) {
            switch (currency) {
                case 'ETH_ADDR':
                    rpcUrl = config.rpcUrls.eth;
                    break;
                case 'BSC':
                    rpcUrl = config.rpcUrls.bsc;
                    break;
                case 'POLYGON':
                    rpcUrl = config.rpcUrls.polygon;
                    break;
                case 'AVALANCHE':
                    rpcUrl = config.rpcUrls.avalanche;
                    break;
                default:
                    rpcUrl = config.rpcUrls.eth;
            }
            
            const provider = bypassManager?.getAgent() 
                ? new ethers.JsonRpcProvider(rpcUrl, undefined, { 
                    connection: { agent: bypassManager.getAgent() } 
                  })
                : new ethers.JsonRpcProvider(rpcUrl);
            
            balanceWei = await provider.getBalance(address);
            const balanceEth = parseFloat(ethers.formatEther(balanceWei));
            
            // Получаем цену монеты
            const price = await getCoinPrice(currency, bypassManager);
            const usdValue = balanceEth * price;
            
            if (usdValue >= config.minBalanceUsd) {
                return {
                    currency: currency.replace('_ADDR', ''),
                    balance: balanceEth.toFixed(8),
                    usdValue
                };
            }
        }
        
        // SOLANA
        if (currency === 'SOLANA' && address.match(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/)) {
            // Здесь нужен Solana RPC
            // Для простоты возвращаем заглушку
            return null;
        }
        
        // TRON
        if (currency === 'TRON' && address.match(/^T[A-Za-z1-9]{33}$/)) {
            // TronGrid API
            return null;
        }
        
        return null;
        
    } catch (error) {
        console.error(`Ошибка проверки баланса ${currency} ${address}:`, error);
        return null;
    }
}

async function getCoinPrice(currency: string, bypassManager?: BypassManager): Promise<number> {
    const coinMap: Record<string, string> = {
        'ETH_ADDR': 'ethereum',
        'BSC': 'binancecoin',
        'POLYGON': 'matic-network',
        'AVALANCHE': 'avalanche-2'
    };
    
    const coinId = coinMap[currency] || 'ethereum';
    
    try {
        const url = `${config.coingeckoApi}?ids=${coinId}&vs_currencies=usd`;
        
        let response;
        if (bypassManager) {
            response = await bypassManager.request(url);
        } else {
            const axios = require('axios');
            response = (await axios.get(url)).data;
        }
        
        return response[coinId]?.usd || 0;
    } catch {
        return 0;
    }
}