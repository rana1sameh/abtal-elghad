const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

app.use(express.json());
app.use(express.static("public"));

mongoose.connect(process.env.DB_URL)
.then(() => console.log("Database connected"))
.catch(err => console.log(err));

app.use("/api/auth", require("./routes/auth"));

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
app.use("/api/apply", require("./routes/apply"));
const talentRoute = require("./routes/talent");
app.use("/api/talent", talentRoute);
