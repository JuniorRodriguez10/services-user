// auth.js - funciones para JWT y middleware-like para Lambda
const jwt = require("jsonwebtoken");
const { getSecrets } = require("./secrets");

let jwtSecretCache = null;

async function getJwtSecret() {
  if (jwtSecretCache) return jwtSecretCache;
  const s = await getSecrets();
  if (s.jwtSecret) {
    jwtSecretCache = s.jwtSecret;
    return jwtSecretCache;
  }
  if (process.env.JWT_SECRET) {
    jwtSecretCache = process.env.JWT_SECRET;
    return jwtSecretCache;
  }
  throw new Error("jwtSecret no encontrado en Secrets Manager ni en env JWT_SECRET");
}

async function signToken(payload, opts = {}) {
  const secret = await getJwtSecret();
  return jwt.sign(payload, secret, { expiresIn: "1h", ...opts });
}

async function verifyTokenFromEvent(event) {
  const auth = event.headers && (event.headers.Authorization || event.headers.authorization);
  if (!auth) throw { statusCode: 401, message: "Authorization header missing" };
  const parts = auth.split(" ");
  if (parts.length !== 2 || parts[0] !== "Bearer") throw { statusCode: 401, message: "Invalid auth header" };
  const token = parts[1];
  const secret = await getJwtSecret();
  try {
    const decoded = jwt.verify(token, secret);
    return decoded;
  } catch (err) {
    throw { statusCode: 401, message: "Invalid token" };
  }
}

module.exports = { signToken, verifyTokenFromEvent };
