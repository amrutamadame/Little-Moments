const path = require("path");
const Database = require("better-sqlite3");

//__dirname = the folder this file is in
const databaseFile = path.join(__dirname, "../../../Database/little-moments.db");
const db = new Database(databaseFile);

module.exports = db;
