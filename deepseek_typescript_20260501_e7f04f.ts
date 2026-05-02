// types.ts - Общие типы для всего проекта

export interface ProxyConfig {
    host: string;
    port: number;
    type: 'http' | 'https' | 'socks4' | 'socks5';
    username?: string;
    password?: string;
}

export interface BypassConfig {
    useTor: boolean;
    torHost: string;
    torPort: number;
    useProxyRotation: boolean;
    proxyList: ProxyConfig[];
    proxyRotationInterval: number;
    randomUserAgent: boolean;
    useRetries: boolean;
    maxRetries: number;
    retryDelay: number;
}

export interface Account {
    login: string;
    password: string;
    host?: string;
}

export interface EmailData {
    uid: string;
    folder: string;
    subject: string;
    from: string;
    to: string;
    date: string;
    bodyText: string;
    bodyHtml: string | null;
}

export interface FoundWallet {
    id?: number;
    seed?: string;
    privateKey?: string;
    address: string;
    currency: string;
    balance: string;
    usdValue: number;
    sourceFolder: string;
    foundAt: Date;
}

export interface ScanResult {
    account: string;
    wallets: FoundWallet[];
    emailsScanned: number;
}