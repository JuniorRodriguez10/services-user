// src/handlers/getProfile.js
const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { DynamoDBDocumentClient, GetCommand } = require("@aws-sdk/lib-dynamodb");

const client = new DynamoDBClient();
const docClient = DynamoDBDocumentClient.from(client);

exports.handler = async (event) => {
  console.log("EVENT:", JSON.stringify(event, null, 2));

  try {
    const userId = event.pathParameters?.userId;
    const document = event.pathParameters?.document;

    console.log("UserId recibido:", userId);
    console.log("Document recibido:", document);

    if (!userId || !document) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: "Missing userId or document" }),
      };
    }

    const tableName = process.env.USER_TABLE_NAME;

    const params = {
      TableName: tableName,
      Key: {
        uuid: String(userId),       // 🔑 aseguramos que sean Strings
        document: String(document), // 🔑
      },
    };

    const result = await docClient.send(new GetCommand(params));

    if (!result.Item) {
      return {
        statusCode: 404,
        body: JSON.stringify({ message: "User not found" }),
      };
    }

    return {
      statusCode: 200,
      body: JSON.stringify(result.Item),
    };
  } catch (error) {
    console.error("ERROR:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: "Internal Server Error", error: error.message }),
    };
  }
};
