import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import path from 'path';

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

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
