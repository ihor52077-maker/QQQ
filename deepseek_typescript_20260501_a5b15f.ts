// bypass.ts - TOR, прокси, ротация IP, обход блокировок

import axios, { AxiosRequestConfig } from 'axios';
import { SocksProxyAgent } from 'socks-proxy-agent';
import { HttpsProxyAgent } from 'https-proxy-agent';
import { ProxyConfig, BypassConfig } from './types';

const DEFAULT_USER_AGENTS = [
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:109.0) Gecko/20100101 Firefox/119.0',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.1 Safari/605.1.15'
];

export class BypassManager {
    private currentProxyIndex: number = 0;
    private proxyAgent: any = null;
    private torAgent: any = null;
    private rotationInterval: NodeJS.Timeout | null = null;
    private config: BypassConfig;

    constructor(config: Partial<BypassConfig> = {}) {
        this.config = {
            useTor: false,
            torHost: '127.0.0.1',
            torPort: 9050,
            useProxyRotation: false,
            proxyList: [],
            proxyRotationInterval: 60000,
            randomUserAgent: true,
            useRetries: true,
            maxRetries: 3,
            retryDelay: 2000,
            ...config
        };

        if (this.config.useTor) {
            this.initTor();
        }
        if (this.config.useProxyRotation && this.config.proxyList.length > 0) {
            this.initProxyRotation();
        }
    }

    private initTor() {
        try {
            this.torAgent = new SocksProxyAgent(`socks5h://${this.config.torHost}:${this.config.torPort}`);
            console.log('✅ TOR инициализирован');
        } catch (error) {
            console.error('❌ TOR ошибка:', error);
        }
    }

    private initProxyRotation() {
        if (this.config.proxyList.length === 0) return;
        this.setNextProxy();
        
        this.rotationInterval = setInterval(() => {
            this.setNextProxy();
            console.log('🔄 Прокси ротирован');
        }, this.config.proxyRotationInterval);
    }

    private setNextProxy() {
        const proxy = this.config.proxyList[this.currentProxyIndex];
        if (!proxy) return;
        
        const proxyUrl = `${proxy.type}://${proxy.username && proxy.password ? `${proxy.username}:${proxy.password}@` : ''}${proxy.host}:${proxy.port}`;
        
        if (proxy.type === 'socks4' || proxy.type === 'socks5') {
            this.proxyAgent = new SocksProxyAgent(proxyUrl);
        } else {
            this.proxyAgent = new HttpsProxyAgent(proxyUrl);
        }
        
        this.currentProxyIndex = (this.currentProxyIndex + 1) % this.config.proxyList.length;
    }

    getAgent(): any {
        if (this.config.useTor && this.torAgent) {
            return this.torAgent;
        }
        if (this.config.useProxyRotation && this.proxyAgent) {
            return this.proxyAgent;
        }
        return null;
    }

    getUserAgent(): string {
        if (!this.config.randomUserAgent) return DEFAULT_USER_AGENTS[0];
        return DEFAULT_USER_AGENTS[Math.floor(Math.random() * DEFAULT_USER_AGENTS.length)];
    }

    async request<T = any>(
        url: string,
        options: { method?: string; data?: any; headers?: Record<string, string>; timeout?: number } = {}
    ): Promise<T> {
        const makeRequest = async (attempt: number): Promise<T> => {
            try {
                const headers = {
                    'User-Agent': this.getUserAgent(),
                    'Accept': 'application/json, text/plain, */*',
                    ...options.headers
                };

                const axiosConfig: AxiosRequestConfig = {
                    method: options.method || 'GET',
                    url,
                    headers,
                    timeout: options.timeout || 30000,
                    httpsAgent: this.getAgent(),
                    httpAgent: this.getAgent()
                };

                if (options.data && axiosConfig.method !== 'GET') {
                    axiosConfig.data = options.data;
                }

                const response = await axios(axiosConfig);
                return response.data;
                
            } catch (error: any) {
                if (this.config.useRetries && attempt < this.config.maxRetries) {
                    const delay = this.config.retryDelay * (attempt + 1);
                    await new Promise(resolve => setTimeout(resolve, delay));
                    
                    if (this.config.useProxyRotation) {
                        this.setNextProxy();
                    }
                    return makeRequest(attempt + 1);
                }
                throw error;
            }
        };

        return makeRequest(0);
    }

    async checkTorConnection(): Promise<boolean> {
        try {
            const result = await this.request<{ IsTor?: boolean }>('https://check.torproject.org/api/ip');
            return result?.IsTor === true;
        } catch {
            return false;
        }
    }

    async getCurrentIp(): Promise<string> {
        try {
            const result = await this.request<{ ip: string }>('https://api.ipify.org?format=json');
            return result.ip;
        } catch {
            return 'Unknown';
        }
    }

    stop() {
        if (this.rotationInterval) {
            clearInterval(this.rotationInterval);
            this.rotationInterval = null;
        }
    }
}

export function createSocksSocket(host: string, port: number, torHost: string = '127.0.0.1', torPort: number = 9050): Promise<any> {
    const net = require('net');
    const SocksClient = require('socks').SocksClient;
    
    return new Promise((resolve, reject) => {
        SocksClient.createConnection({
            proxy: {
                host: torHost,
                port: torPort,
                type: 5
            },
            command: 'connect',
            destination: {
                host: host,
                port: port
            }
        }, (err: any, info: any) => {
            if (err) {
                reject(err);
            } else {
                resolve(info.socket);
            }
        });
    });
}