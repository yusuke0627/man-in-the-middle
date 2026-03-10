import http from 'http';

const PROXY_URL = 'http://localhost:8080';

// クライアント：機密情報を含むリクエストを（知らずに）プロキシ経由で送信
const postData = JSON.stringify({
  username: 'admin',
  password: 'very-secret-password-123'
});

const options = {
  hostname: 'localhost',
  port: 8080,
  path: '/api/login',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(postData)
  }
};

console.log(`[Client] Sending request to ${PROXY_URL}...`);

const req = http.request(options, (res) => {
  let body = '';
  res.on('data', chunk => { body += chunk; });
  res.on('end', () => {
    console.log(`[Client] Received Response:`);
    console.log(JSON.parse(body));
  });
});

req.on('error', (e) => {
  console.error(`[Client] Problem with request: ${e.message}`);
});

req.write(postData);
req.end();
