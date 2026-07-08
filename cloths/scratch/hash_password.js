const bcrypt = require('bcryptjs');

const pass = "sales123";

bcrypt.hash(pass, 10, (err, hash) => {
  if (err) {
    console.error("Bcrypt hash error:", err);
  } else {
    console.log(`Bcrypt hash for "${pass}":`, hash);
  }
});
