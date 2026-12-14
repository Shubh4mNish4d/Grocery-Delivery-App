import { Query, QueryError, QueryResult } from "mysql2/promise";
import app from "./src/app.ts";
import db from "./src/db/db.ts";

const port = Number(process.env.PORT || 3000);

db.connect((error) => {
  if (error) throw error;

  console.log("Connected to database.");
});


app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});