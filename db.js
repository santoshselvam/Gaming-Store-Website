import mysql from "mysql2";

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "admin",      // your MySQL password if any
  database: "game_store",
  port: 3306         // ✅ your MySQL port
});

db.connect(err => {
  if (err) throw err;
  console.log("✅ MySQL Connected on port 3306!");
});

export default db;
