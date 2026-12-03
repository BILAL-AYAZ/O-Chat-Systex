/*const io = require('socket.io')(3000, {
    cors: {
        origin: "*"
    }
})

const users = {};

io.on('connection', socket => {
    socket.on('new-user-joined', name => {
        users[socket.id] = name;
        socket.broadcast.emit('user-joined', name);
    });

    socket.on('send', message => {
        socket.broadcast.emit('receive', { message: message, name: users[socket.id] })
    });

    socket.on('disconnect', message => {
        socket.broadcast.emit('left', users[socket.id]);
        delete users[socket.id]
    });
});*/

const http = require('http');
const fs = require('fs');
const path = require('path');
const { Server } = require('socket.io');

const PORT = process.env.PORT || 3000;
// Points to the "ALL" folder (two levels up from logic/nodeserver)
const PUBLIC_DIR = path.resolve(__dirname, '..', '..');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.mp3': 'audio/mpeg',
  '.svg': 'image/svg+xml'
};

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
  const relativePath = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
  const filePath = path.resolve(PUBLIC_DIR, relativePath);

  // Prevent directory traversal outside PUBLIC_DIR
  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  fs.stat(filePath, (statErr, stats) => {
    const targetFile = !statErr && stats.isDirectory()
      ? path.join(filePath, 'index.html')
      : filePath;

    fs.readFile(targetFile, (err, content) => {
      if (err) {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('404 Not Found');
        return;
      }

      const ext = path.extname(targetFile).toLowerCase();
      res.writeHead(200, {
        'Content-Type': MIME_TYPES[ext] || 'application/octet-stream'
      });
      res.end(content);
    });
  });
});

const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

const users = {};

io.on('connection', (socket) => {
  socket.on('new-user-joined', (name) => {
    const cleanName = typeof name === 'string' ? name.trim().slice(0, 40) : '';
    if (!cleanName) return;

    const alreadyRegistered = Boolean(users[socket.id]);
    users[socket.id] = cleanName;
    if (!alreadyRegistered) {
      socket.broadcast.emit('user-joined', cleanName);
    }
  });

  socket.on('send', (message) => {
    const senderName = users[socket.id];
    const cleanMessage = typeof message === 'string' ? message.trim().slice(0, 2000) : '';
    if (!senderName || !cleanMessage) return;

    socket.broadcast.emit('receive', {
      message: cleanMessage,
      name: senderName
    });
  });

  socket.on('disconnect', () => {
    const leavingUser = users[socket.id];
    if (leavingUser) {
      socket.broadcast.emit('left', leavingUser);
      delete users[socket.id];
    }
  });
});

server.listen(PORT, () => {
  console.log(`Server and Socket.IO running at http://localhost:${PORT}`);
  console.log(`Serving files from: ${PUBLIC_DIR}`);
});