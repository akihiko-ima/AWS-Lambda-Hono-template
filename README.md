## AWS-Lambda + Hono による API 開発

このテンプレートは、AWS Lambda と Hono（高速な Web フレームワーク） を組み合わせて API を構築する際の基本構成をまとめたものです。TypeScript を使用し、ローカル開発からデプロイまでスムーズに行えることを目的としています。

## 🚀 特徴

✨ Hono を使用した軽量・高速な API 実装</br>
🛠️ AWS Lambda 上で実行可能な構成</br>
🔧 Infrastructure as Code（IaC）対応（CDK などと組み合わせ可）</br>
🔍 Code 見通しがよく小規模〜中規模 API に最適</br>

#### プロジェクトの作成

公式リンク: [`https://hono.dev/docs/getting-started/aws-lambda`](https://hono.dev/docs/getting-started/aws-lambda)

- プロジェクト作成</br>

```bash
mkdir my-app
cd my-app
cdk init app -l typescript
npm i hono
npm i -D esbuild
mkdir lambda
touch lambda/index.ts
```

- ローカル開発用に node server を追加</br>

```bash
npm install -D @hono/node-server tsx
```

- 準備</br>
  - CDK の「bootstrapping」とは、CDK が 自動生成用のリソース（S3 バケットや IAM ロール）を AWS アカウントに作ること</br>

```bash
cdk bootstrap aws://{your-aws-account-id}/{region}
```

- デプロイ</br>

```bash
cdk deploy
```

- 削除</br>
  - CDK でデプロイした スタック全体を削除する

```bash
cdk destroy
```

#### 事前に`AWS CLI`と`AWS CDK`の設定が必要

#### デプロイ後は`Lambdaの環境変数`に`X-API-KEY`の設定が必要
