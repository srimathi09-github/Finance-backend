const express = require("express");
const app = express();

app.use(express.json());

app.use("/api/users", require("./routes/user.routes"));
app.use("/api/records", require("./routes/record.routes"));
app.use("/api/summary", require("./routes/summary.routes"));

module.exports = app;