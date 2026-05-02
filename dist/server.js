"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const http_1 = __importDefault(require("http"));
const socket_io_1 = require("socket.io");
const path_1 = __importDefault(require("path"));
const app = (0, express_1.default)();
const server = http_1.default.createServer(app);
const io = new socket_io_1.Server(server);
app.use(express_1.default.json());
app.use(express_1.default.static(path_1.default.join(__dirname, '../public')));
app.get('/api/status', (req, res) => {
    res.json({ status: 'ok', message: 'Scanner is running' });
});
io.on('connection', (socket) => {
    console.log('Client connected:', socket.id);
    socket.on('startScan', async (data) => {
        console.log('Start scan:', data.email);
        // Имитация сканирования
        socket.emit('scanStatus', { status: 'connecting', message: 'Подключение...' });
        await new Promise(r => setTimeout(r, 2000));
        socket.emit('scanStatus', { status: 'scanning', message: 'Сканирование...' });
        await new Promise(r => setTimeout(r, 3000));
        socket.emit('scanComplete', { success: true, foundCount: 0 });
    });
    socket.on('disconnect', () => {
        console.log('Client disconnected:', socket.id);
    });
});
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
