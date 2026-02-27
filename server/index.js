// server/index.js

import express from 'express';
import http from 'http';
import { Server } from 'socket.io';

const app = express();

app.use(express.static('client'));

const server = http.createServer(app);
const io = new Server(server, { cors: {origin: '*' }});

io.on('connection', (socket) => {
	console.log("Dashboard connecté : ", socket.id);

	socket.on('disconnect', () => {
		console.log("Dashboard déconnecté : ", socket.id);
	});
});

setInterval(() => {
	const order = { id: Math.floor(Math.random() * 1000), price: (Math.random() * 100).toFixed(2) };
	io.emit('new_order', order);
}, 5000);

server.listen(3000, () => console.log('Notifications Push running on 3000'));