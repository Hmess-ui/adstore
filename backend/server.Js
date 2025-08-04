const connectDB = require("./db/db");

const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const UserRouter = require("./routes/user.route");
const ProductRouter = require("./routes/product.route");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const port = process.env.PORT || 5000;

app.use("/api/v1/", UserRouter);
app.use("/api/v1/product", ProductRouter);

connectDB();
app.listen(port, () => {
  console.log("server running " + port);
});
