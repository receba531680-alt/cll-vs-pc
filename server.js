const http = require('http');
const WebSocket = require('ws');

const PORT = process.env.PORT || 3000;

// Servidor HTTP simples para o Render saber que o serviço está ativo
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Servidor do Controle Virtual está rodando! 🎮');
});

// Servidor WebSocket usando a mesma porta
const wss = new WebSocket.Server({ server });

wss.on('connection', (ws) => {
  console.log('Novo cliente conectado. Total:', wss.clients.size);

  ws.on('message', (data) => {
    const mensagem = data.toString();

    // Repassa o comando recebido para todos os outros conectados
    wss.clients.forEach((cliente) => {
      if (cliente !== ws && cliente.readyState === WebSocket.OPEN) {
        cliente.send(mensagem);
      }
    });
  });

  ws.on('close', () => {
    console.log('Cliente desconectado. Total:', wss.clients.size);
  });
});

server.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});