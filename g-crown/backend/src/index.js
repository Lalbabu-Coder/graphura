import dotenv from "dotenv";
import DatabaseConnection from "./configs/db.config.js";
import app from "./app.js";

// Load environment variables
dotenv.config({ path: "./.env" });

// Connect Database
DatabaseConnection();

// Server Port
const PORT = process.env.PORT || 5000;

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on PORT: ${PORT}`);
});
