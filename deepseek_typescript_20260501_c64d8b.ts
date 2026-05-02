// parser.ts - Парсинг писем и поиск паттернов

import { simpleParser } from 'mailparser';
import * as bip39 from 'bip39';
import { ALL_PATTERNS, EXCLUDE_PATTERNS, ADDRESS_PATTERNS, SEED_PATTERNS } from './patterns';

export interface ParsedResult {
    seedPhrase: string | null;
    privateKey: string | null;
    addresses: { currency: string; address: string }[];
    apiKeys: string[];
}

export async function parseEmail(source: Buffer): Promise<ParsedResult> {
    const parsed = await simpleParser(source);
    let bodyText = parsed.text || '';
    const bodyHtml = parsed.html || '';
    
    if (bodyHtml) {
        bodyText += ' ' + stripHtml(bodyHtml);
    }
    
    // Проверка на исключения (ложные срабатывания)
    if (EXCLUDE_PATTERNS.some(pattern => pattern.test(bodyText))) {
        return { seedPhrase: null, privateKey: null, addresses: [], apiKeys: [] };
    }
    
    const result: ParsedResult = {
        seedPhrase: null,
        privateKey: null,
        addresses: [],
        apiKeys: []
    };
    
    // Поиск seed фраз
    for (const [name, pattern] of Object.entries(SEED_PATTERNS)) {
        const matches = bodyText.match(pattern);
        if (matches) {
            for (const match of matches) {
                const cleaned = match.replace(/,/g, ' ').replace(/\s+/g, ' ').trim();
                const words = cleaned.split(' ');
                if ((words.length === 12 || words.length === 24) && bip39.validateMnemonic(cleaned)) {
                    result.seedPhrase = cleaned;
                    break;
                }
            }
        }
        if (result.seedPhrase) break;
    }
    
    // Поиск приватных ключей
    for (const [name, pattern] of Object.entries({
        ETH_PRIV_HEX: ALL_PATTERNS.ETH_PRIV_HEX,
        WIF_KEY: ALL_PATTERNS.WIF_KEY
    })) {
        const match = bodyText.match(pattern);
        if (match && match[0]) {
            result.privateKey = match[0];
            break;
        }
    }
    
    // Поиск адресов криптовалют
    for (const [currency, pattern] of Object.entries(ADDRESS_PATTERNS)) {
        const matches = bodyText.match(pattern);
        if (matches) {
            for (const address of matches) {
                if (!result.addresses.some(a => a.address === address)) {
                    result.addresses.push({ currency, address });
                }
            }
        }
    }
    
    // Поиск API ключей
    const apiKeyMatches = bodyText.match(ALL_PATTERNS.API_KEY);
    if (apiKeyMatches) {
        result.apiKeys = apiKeyMatches;
    }
    
    return result;
}

function stripHtml(html: string): string {
    return html
        .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, ' ')
        .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, ' ')
        .replace(/<[^>]+>/g, ' ')
        .replace(/&nbsp;/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}