//Run with: npm run db:setup
const fs = require("fs");
const path = require("path");
const db = require("./connection");

const databaseFolder = path.join(__dirname, "../../../Database");

const schema = fs.readFileSync(path.join(databaseFolder, "schema.sql"), "utf8");
const pattern = fs.readFileSync(path.join(databaseFolder, "pattern.sql"), "utf8");

db.exec(schema);
db.exec(pattern);

console.log("Database is ready!");
