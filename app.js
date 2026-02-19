const express = require("express");
const app = express();
const port = 3000;
const routes = require("./routes/index");
const path = require("path");

app.use(routes);
app.use(express.static(path.join(__dirname, "public")));
app.use((req, res, next) => {
  res.status(404).sendFile(path.join(__dirname, "views", "error.html"));
});

app.listen(port, () => {
  console.log("Server is run on port", port);
});
