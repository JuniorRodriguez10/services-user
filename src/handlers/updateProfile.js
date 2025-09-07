// src/handlers/updateProfile.js
const { updateUser } = require("../lib/db");
const db = require("../lib/db");  

exports.handler = async (event) => {
  try {
    const { userId, document } = event.pathParameters;
    const updates = JSON.parse(event.body);

    const updated = await updateUser(userId, document, updates);

    return {
      statusCode: 200,
      body: JSON.stringify(updated),
    };
  } catch (error) {
    console.error("Error en updateProfile:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: "Internal error", error: error.message }),
    };
  }
};
