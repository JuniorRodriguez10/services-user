// src/handlers/register.js
const { v4: uuidv4 } = require("uuid");
const { putUser } = require("../lib/db");
const db = require("../lib/db");  


exports.handler = async (event) => {
  try {
    const body = JSON.parse(event.body);

    if (!body.email || !body.password || !body.document) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: "Faltan campos obligatorios" }),
      };
    }

    const user = {
      uuid: uuidv4(),
      document: body.document,
      email: body.email,
      password: body.password,
      name: body.name || "",
    };

    const saved = await putUser(user);

    return {
      statusCode: 201,
      body: JSON.stringify(saved),
    };
  } catch (error) {
    console.error("Error en register:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: "Internal error", error: error.message }),
    };
  }
};
