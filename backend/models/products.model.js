const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  dimension: {
    type: String,
  },
  image: {
    type: String,
  },
  price: {
    type: Number,
  },
  category: {
    type: String,
  },
});

module.exports = mongoose.model("Product", productSchema);
