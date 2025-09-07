// tests/local_test.js
require("dotenv").config();
const register = require("../src/handlers/register");
const login = require("../src/handlers/login");
const getProfile = require("../src/handlers/getProfile");
const updateProfile = require("../src/handlers/updateProfile");
const uploadAvatar = require("../src/handlers/uploadAvatar");

async function run() {
  // === REGISTER ===
  console.log("=== REGISTER ===");
  const reg = await register.handler({
    body: JSON.stringify({
      document: "123456789",
      email: "jane@doe.com",
      password: "12345",
      name: "Jane Doe",
    }),
  });
  console.log(reg);
  const regBody = JSON.parse(reg.body);
  const userId = regBody.uuid;
  const document = regBody.document;

  // === LOGIN ===
  console.log("\n=== LOGIN ===");
  const log = await login.handler({
    body: JSON.stringify({
      email: "jane@doe.com",
      password: "12345",
    }),
  });
  console.log(log);

  // === UPDATE PROFILE ===
  console.log("\n=== UPDATE PROFILE ===");
  const upd = await updateProfile.handler({
    pathParameters: { userId, document },
    body: JSON.stringify({
      address: "Calle 55B",
      phone: "0987654321",
    }),
  });
  console.log(upd);

  // === GET PROFILE ===
  console.log("\n=== GET PROFILE ===");
  const getP = await getProfile.handler({
    pathParameters: { userId, document },
  });
  console.log(getP);

  // === UPLOAD AVATAR ===
  console.log("\n=== UPLOAD AVATAR ===");
  const avatar = await uploadAvatar.handler({
    pathParameters: { userId, document },
    body: JSON.stringify({
      avatarUrl: "https://example.com/avatar.png",
    }),
  });
  console.log(avatar);
}

run().catch(console.error);
