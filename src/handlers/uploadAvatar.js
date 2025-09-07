// src/handlers/uploadAvatar.js
const { updateUser } = require("../lib/db");
const db = require("../lib/db");  

exports.handler = async (event) => {
  try {
    const { userId, document } = event.pathParameters;
    const body = JSON.parse(event.body);

    if (!body.avatarUrl) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: "Falta avatarUrl" }),
      };
    }

    const updated = await updateUser(userId, document, { avatarUrl: body.avatarUrl });

    return {
      statusCode: 200,
      body: JSON.stringify(updated),
    };
  } catch (error) {
    console.error("Error en uploadAvatar:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: "Internal error", error: error.message }),
    };
  }
};
