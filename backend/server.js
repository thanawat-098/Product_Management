require("dotenv").config();
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const connectDB = require("./config/db");

const productRoutes = require("./routes/productRoutes");
const categoryRoutes = require("./routes/categoryRoutes");

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.use("/products", productRoutes);
app.use("/categories", categoryRoutes);

connectDB();
app.listen(process.env.PORT, () => {
  console.log(`เซิร์ฟเวอร์ทำงานบนพอร์ต ${process.env.PORT}`);
});
