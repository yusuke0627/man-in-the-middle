# Man-in-the-middle-sample

TypeScript (Node.js) を使用した、中間者攻撃（Man-in-the-Middle, MitM）の仕組みを学習するためのシンプルなシミュレーションプロジェクトです。

## プロジェクト構成

このサンプルは3つのコンポーネントで構成されています。

1.  **Target Server (`target-server.ts`)**: クライアントが本来通信したい、機密情報をやり取りするサーバ（ポート 3000）。
2.  **MitM Proxy (`mitm-proxy.ts`)**: クライアントとサーバの間に立ち、通信を盗聴・改ざんする中間者プロキシ（ポート 8080）。
3.  **Client (`client.ts`)**: 情報を送信するクライアント。

## 実行方法

3つのターミナルを開き、以下の順序でコマンドを実行してください。

### 1. 標的サーバの起動
```bash
npx ts-node target-server.ts
```

### 2. 中間者プロキシの起動
```bash
npx ts-node mitm-proxy.ts
```

### 3. クライアントからのリクエスト送信
```bash
npx ts-node client.ts
```

## 動作のポイント

- **盗聴 (Eavesdropping)**: `mitm-proxy.ts` のログを確認すると、クライアントが送信したパスワードなどの機密情報が平文で見えることがわかります。
- **改ざん (Tampering)**: クライアントが受け取るレスポンスは、中間者によって内容が書き換えられたもの（`YOUR DATA HAS BEEN COMPROMISED!`）になっています。

## 注意事項
このプロジェクトは教育目的のみを意図しています。自分の管理下にないネットワークやシステムに対して絶対に使用しないでください。
