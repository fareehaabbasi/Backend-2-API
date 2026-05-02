const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();

connectDB();

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("API Running");
});

app.use("/api/blogs", require("./routes/blogRoutes"));

app.listen(process.env.PORT, () => {
  console.log("Server Running");
});