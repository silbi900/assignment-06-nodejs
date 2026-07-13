const http = require('http');
const PORT = 5000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Server is working!');
});

server.listen(PORT, () => {
  console.log(`Server is running successfully on port ${PORT}`);
});

const navMenu = `
  <nav>
    <a href="/" style="margin-right: 15px; text-decoration: none; color: blue; font-weight: bold;">Home</a>
    <a href="/about" style="margin-right: 15px; text-decoration: none; color: blue; font-weight: bold;">About</a>
    <a href="/contact" style="text-decoration: none; color: blue; font-weight: bold;">Contact</a>
  </nav>
  <hr />
`;

const sendHTML = (res, statusCode, title, heading, description) => {
  res.writeHead(statusCode, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>${title}</title>
      <style>body { font-family: Arial, sans-serif; margin: 40px; }</style>
    </head>
    <body>
      ${navMenu}
      <h1>${heading}</h1>
      <p>${description}</p>
    </body>
    </html>
  `);
};

const server = http.createServer((req, res) => {
  const url = req.url;

  if (url === '/' || url === '/home') {
    sendHTML(
      res, 
      200, 
      'Home Page', 
      'Welcome to Home Page', 
      'This is the simple home page of our core Node.js server application.'
    );
  } else {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Other pages coming soon...');
  }
});

