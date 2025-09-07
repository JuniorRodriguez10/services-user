// secrets.js - obtiene y cachea el secreto desde Secrets Manager
const { SecretsManagerClient, GetSecretValueCommand } = require("@aws-sdk/client-secrets-manager");
const client = new SecretsManagerClient({ region: process.env.AWS_REGION });

let cached = null;

async function getSecrets() {
  if (cached) return cached;
  const arn = process.env.SECRETS_ARN;
  if (!arn) throw new Error("SECRETS_ARN no configurado");
  const cmd = new GetSecretValueCommand({ SecretId: arn });
  const res = await client.send(cmd);
  const secretString = res.SecretString || "{}";
  cached = JSON.parse(secretString);
  return cached;
}

module.exports = { getSecrets };
