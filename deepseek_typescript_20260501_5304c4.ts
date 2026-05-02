// database.ts - SQLite хранилище результатов

import sqlite3 from 'sqlite3';
import { config } from './config';
import { FoundWallet } from './types';

const db = new sqlite3.Database(config.dbPath);

// Инициализация таблиц
db.run(`
    CREATE TABLE IF NOT EXISTS wallets (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        address TEXT NOT NULL UNIQUE,
        currency TEXT NOT NULL,
        balance TEXT,
        usd_value REAL,
        seed TEXT,
        private_key TEXT,
        source_folder TEXT,
        found_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
`);

db.run(`
    CREATE TABLE IF NOT EXISTS scanned_emails (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email_uid TEXT,
        account TEXT,
        scanned_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
`);

export function saveWallet(wallet: FoundWallet): Promise<void> {
    return new Promise((resolve, reject) => {
        db.run(
            `INSERT OR REPLACE INTO wallets (address, currency, balance, usd_value, seed, private_key, source_folder, found_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                wallet.address,
                wallet.currency,
                wallet.balance,
                wallet.usdValue,
                wallet.seed || null,
                wallet.privateKey || null,
                wallet.sourceFolder,
                wallet.foundAt.toISOString()
            ],
            (err) => {
                if (err) reject(err);
                else resolve();
            }
        );
    });
}

export function getWalletExists(address: string): Promise<boolean> {
    return new Promise((resolve, reject) => {
        db.get(`SELECT 1 FROM wallets WHERE address = ?`, [address], (err, row) => {
            if (err) reject(err);
            else resolve(!!row);
        });
    });
}

export function getAllWallets(): Promise<FoundWallet[]> {
    return new Promise((resolve, reject) => {
        db.all(`SELECT * FROM wallets ORDER BY usd_value DESC`, (err, rows) => {
            if (err) reject(err);
            else resolve(rows as FoundWallet[]);
        });
    });
}

export function saveScannedEmail(uid: string, account: string): Promise<void> {
    return new Promise((resolve, reject) => {
        db.run(
            `INSERT INTO scanned_emails (email_uid, account) VALUES (?, ?)`,
            [uid, account],
            (err) => {
                if (err) reject(err);
                else resolve();
            }
        );
    });
}