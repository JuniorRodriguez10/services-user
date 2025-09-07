// src/handlers/login.js
const { getUserByEmail } = require("../lib/db");
const db = require("../lib/db");  

exports.handler = async (event) => {
  try {
    const body = JSON.parse(event.body);

    if (!body.email || !body.password) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: "Faltan email o password" }),
      };
    }

    const user = await getUserByEmail(body.email);
    if (!user || user.password !== body.password) {
      return {
        statusCode: 401,
        body: JSON.stringify({ message: "Credenciales inválidas" }),
      };
    }

    return {
      statusCode: 200,
      body: JSON.stringify({
        uuid: user.uuid,
        document: user.document,
        email: user.email,
        name: user.name,
      }),
    };
  } catch (error) {
    console.error("Error en login:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: "Internal error", error: error.message }),
    };
  }
};
