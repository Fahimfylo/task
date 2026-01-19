import express from "express";
import users from "./users.js";
import cors from "cors";

const app = express();
const port = process.env.PORT || 3000;
app.use(cors());

app.get("/", (req, res) => {
  res.send("Server is running");
});

// get users data
app.get("/api/user", (req, res) => {
  res.send(users);
});

// always at bottom
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
