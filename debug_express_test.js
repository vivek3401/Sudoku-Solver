const express = require('express');
const fetch = require('node-fetch');
const app = express();
app.use(express.text());
app.post('/test', (req, res) => {
  console.log('body type', typeof req.body);
  console.log('body length', req.body.length);
  console.log('body content start', JSON.stringify(req.body.slice(0, 100)));
  res.send(req.body);
});
const server = app.listen(3001, async () => {
  console.log('test server running');
  const payload = '0 0 7 1 0 0 0 6 0\n1 0 5 2 0 8 0 0 0\n6 0 0 0 0 7 1 2 0\n3 1 2 4 0 5 0 0 8\n0 0 6 0 9 0 2 0 0\n0 0 0 0 0 3 0 0 1\n0 0 1 0 0 4 9 8 6\n8 0 3 9 0 6 0 0 0\n0 6 0 0 8 2 7 0 3';
  const res = await fetch('http://localhost:3001/test', { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=UTF-8' }, body: payload });
  const text = await res.text();
  console.log('response length', text.length);
  console.log('response starts', JSON.stringify(text.slice(0, 100)));
  server.close();
});
