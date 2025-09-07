// src/utils/sqs.js
const { SQSClient, SendMessageCommand } = require("@aws-sdk/client-sqs");

const sqs = new SQSClient({ region: process.env.AWS_REGION });

/**
 * Enviar mensaje a SQS
 * @param {string} queueUrl - URL de la cola SQS
 * @param {object} message - Mensaje JSON
 */
async function sendMessage(queueUrl, message) {
  const params = {
    QueueUrl: queueUrl,
    MessageBody: JSON.stringify(message)
  };
  await sqs.send(new SendMessageCommand(params));
}

module.exports = { sendMessage };
