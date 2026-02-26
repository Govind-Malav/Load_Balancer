import express from 'express';
import http from 'http';
const app = express();

const server =http.createServer(app);
app.get('/', (req, res) => {
  res.send('Hello, World!');
});
app.get('/block', (req, res) => {
  const start = Date.now();
  while(Date.now() - start < 5000){}
  res.send('This request was blocked for 5 seconds');
});

server.listen(3000, () => {
  console.log(`Server is running on port 3000`);
});

