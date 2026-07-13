const http = require('http');
const PORT = 5000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Server is working!');
});

server.listen(PORT, () => {
  console.log(`Server is running successfully on port ${PORT}`);
});