const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'data', 'db.json');

if (!fs.existsSync(dbPath)) {
  console.log("No db.json file found!");
  process.exit(1);
}

try {
  const content = fs.readFileSync(dbPath, 'utf-8');
  const db = JSON.parse(content);
  
  console.log("Database Collections:");
  console.log("- products:", db.products ? db.products.length : 'undefined');
  console.log("- users:", db.users ? db.users.length : 'undefined');
  console.log("- requests:", db.requests ? db.requests.length : 'undefined');
  
  if (db.users) {
    console.log("\nUsers in db.json:");
    db.users.forEach(u => {
      console.log(`- Name: ${u.name}, Email: ${u.email}, Role: ${u.role}`);
    });
  } else {
    console.log("\nWARNING: No users collection in db.json!");
  }
} catch (err) {
  console.error("Error reading db.json:", err);
}
