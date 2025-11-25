const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const menuRoutes = require("./src/routes/menu.routes.js");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

app.use("/menu", menuRoutes);

app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});
