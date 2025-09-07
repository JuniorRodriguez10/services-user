// src/lib/db.js
require("dotenv").config();

const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const {
  DynamoDBDocumentClient,
  PutCommand,
  GetCommand,
  UpdateCommand,
  QueryCommand,
} = require("@aws-sdk/lib-dynamodb");

const ddb = DynamoDBDocumentClient.from(new DynamoDBClient({}));
const USER_TABLE = process.env.USER_TABLE_NAME;
console.log("USER_TABLE_NAME:", process.env.USER_TABLE_NAME);

// Crear usuario
async function putUser(user) {
  const params = {
    TableName: USER_TABLE,
    Item: {
      uuid: user.uuid,          // PK
      document: user.document,  // SK
      email: user.email,
      password: user.password,
      name: user.name,
    },
  };
  await ddb.send(new PutCommand(params));
  return { uuid: user.uuid, document: user.document };
}

// Obtener usuario por email (si tienes un GSI en email)
async function getUserByEmail(email) {
  const params = {
    TableName: USER_TABLE,
    IndexName: "email-index",
    KeyConditionExpression: "email = :email",
    ExpressionAttributeValues: {
      ":email": email,
    },
  };
  const res = await ddb.send(new QueryCommand(params));
  return res.Items?.[0];
}

// Obtener usuario por ID (uuid + document)
async function getUserById(uuid, document) {
  const params = {
    TableName: USER_TABLE,
    Key: { uuid, document },
  };
  const res = await ddb.send(new GetCommand(params));
  return res.Item;
}

// Actualizar usuario
async function updateUser(uuid, document, updates) {
  if (!updates || Object.keys(updates).length === 0) {
    throw new Error("No hay campos para actualizar");
  }

  const expr = [];
  const exprAttrNames = {};
  const exprAttrValues = {};
  let idx = 0;

  for (const k of Object.keys(updates)) {
    idx++;
    expr.push(`#k${idx} = :v${idx}`);
    exprAttrNames[`#k${idx}`] = k;
    exprAttrValues[`:v${idx}`] = updates[k];
  }

  const UpdateExpression = "SET " + expr.join(", ");
  const params = {
    TableName: USER_TABLE,
    Key: { uuid, document },
    UpdateExpression,
    ExpressionAttributeNames: exprAttrNames,
    ExpressionAttributeValues: exprAttrValues,
    ReturnValues: "ALL_NEW",
  };

  const res = await ddb.send(new UpdateCommand(params));
  return res.Attributes;
}

module.exports = {
  putUser,
  getUserByEmail,
  getUserById,
  updateUser,
};
