const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

const MONGODB_URI = process.env.MONGODB_URI || "mongodb+srv://ShreyaKosabe:ShreyaKosabe743@node-rest-shop.uhaux.mongodb.net/myDatabase";
const PORT = process.env.PORT || 5000;

mongoose.connect(
  MONGODB_URI,
  {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  }
).then(() => {
  console.log("MongoDB Connected");
}).catch((err) => {
  console.error("MongoDB Error:", err);
});

app.use("/auth", require("./routes/auth"));
app.use("/products", require("./routes/product"));
app.use("/cart", require("./routes/cart"));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
