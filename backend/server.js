require("dotenv").config();
const express = require("express");
const cors = require("cors");
const sequelize = require("./config/db");

require("./models/User");
require("./models/Resource");
require("./models/Allocation");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/resources", require("./routes/resource.routes"));
app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/allocations", require("./routes/allocation.routes"));



sequelize.authenticate()
  .then(() => sequelize.sync())
  .then(() => {
    console.log("Database synced");
    app.listen(process.env.PORT, () =>
      console.log(`Server running on ${process.env.PORT}`)
    );
  })
  .catch(console.error);
