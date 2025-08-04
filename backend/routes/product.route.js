const {
  addProduct,
  updateProduct,
  deleteProduct,
  getProducts,
} = require("../controllers/product.controller");
const { verifyTokenAndAdmin } = require("../middlewares/token");

const router = require("express").Router();

router.post("/create", verifyTokenAndAdmin, addProduct);
router.put("/update/:id", verifyTokenAndAdmin, updateProduct);
router.delete("/delete/:id", verifyTokenAndAdmin, deleteProduct);
router.get("/get", getProducts);

module.exports = router;
