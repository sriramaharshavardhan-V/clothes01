const bcrypt = require('bcryptjs');

const hash = "$2a$10$7/O8Vp6bJqAexNpe3g628uI8f9Z7uOaUqWjMpxwO1aJd8qgWp126.";
const pass = "sales123";

bcrypt.compare(pass, hash, (err, res) => {
  if (err) {
    console.error("Bcrypt compare error:", err);
  } else {
    console.log(`Password match for "${pass}" with hash "${hash}":`, res);
  }
});
