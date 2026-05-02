// imap-client.ts - IMAP подключение с поддержкой TOR и прокси

import { ImapFlow } from 'imapflow';
import { BypassManager, createSocksSocket } from './bypass';
import { config } from './config';

export async function createImapClient(
    email: string,
    password: string,
    host?: string,
    bypassManager?: BypassManager
): Promise<ImapFlow> {
    // Угадываем IMAP сервер
    const guessedHost = host || (() => {
        const domain = email.split('@')[1]?.toLowerCase() || '';
        const imapServers: Record<string, string> = {
            'gmail.com': 'imap.gmail.com',
            'outlook.com': 'outlook.office365.com',
            'hotmail.com': 'outlook.office365.com',
            'yahoo.com': 'imap.mail.yahoo.com',
            'yandex.ru': 'imap.yandex.ru',
            'mail.ru': 'imap.mail.ru',
            'bk.ru': 'imap.mail.ru',
            'icloud.com': 'imap.mail.me.com'
        };
        return imapServers[domain] || `imap.${domain}`;
    })();

    // Если используем TOR или прокси
    if (bypassManager?.getAgent()) {
        const torHost = config.bypass.torHost;
        const torPort = config.bypass.torPort;
        
        // Создаем сокет через TOR
        const socket = await createSocksSocket(guessedHost, 993, torHost, torPort);
        
        const client = new ImapFlow({
            host: guessedHost,
            port: 993,
            secure: true,
            socket,
            auth: { user: email, pass: password },
            logger: false
        });
        
        await client.connect();
        return client;
    }
    
    // Обычное подключение
    const client = new ImapFlow({
        host: guessedHost,
        port: 993,
        secure: true,
        auth: { user: email, pass: password },
        logger: false
    });
    
    await client.connect();
    return client;
}