import mysql2 from "mysql2";
import dotenv from "dotenv";

dotenv.config();

const db =  mysql2.createConnection({
  host:"localhost",
  user: "root",
  password: "itssunny",
  database:"GroceryApp"
});

db.on("error", (error) => {
  console.error("Database connection error:", error.message);
});


export default db;

