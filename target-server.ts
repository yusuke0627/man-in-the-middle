import http from 'http';

const PORT = 3000;

// 標的となるサーバ：機密データを受け取り、レスポンスを返す
const server = http.createServer((req, res) => {
  let body = '';
  req.on('data', chunk => { body += chunk; });

  req.on('end', () => {
    console.log(`[Target Server] Received request: ${req.method} ${req.url}`);
    if (body) console.log(`[Target Server] Body: ${body}`);

    // 本来の正常なレスポンス
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      status: 'success',
      message: 'Welcome to the secure area!',
      data: 'Top Secret Data'
    }));
  });
});

server.listen(PORT, () => {
  console.log(`[Target Server] Running at http://localhost:${PORT}`);
});
