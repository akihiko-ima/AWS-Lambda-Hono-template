## AWS-Lambda + Hono による API 開発

このテンプレートは、AWS Lambda と Hono（高速な Web フレームワーク） を組み合わせて API を構築する際の基本構成をまとめたものです。TypeScript を使用し、ローカル開発からデプロイまでスムーズに行えることを目的としています。

## 🚀 特徴

✨ Hono を使用した軽量・高速な API 実装
🛠️ AWS Lambda 上で実行可能な構成
🔧 Infrastructure as Code（IaC）対応（CDK などと組み合わせ可）
🔍 Code 見通しがよく小規模〜中規模 API に最適

#### プロジェクトの作成

公式リンク: [`https://hono.dev/docs/getting-started/aws-lambda`](https://hono.dev/docs/getting-started/aws-lambda)

- プロジェクト作成

```bash
mkdir my-app
cd my-app
cdk init app -l typescript
npm i hono
npm i -D esbuild
mkdir lambda
touch lambda/index.ts
```

- ローカル開発用に node server を追加

```bash
npm install -D @hono/node-server tsx
```

- デプロイ

```bash
cdk deploy
```

#### 事前に`AWS CLI`と`AWS CDK`の設定が必要
