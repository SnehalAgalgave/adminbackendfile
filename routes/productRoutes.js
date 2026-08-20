const express = require("express");

const router = express.Router();

const {
  addProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct
} = require("../controllers/productController");

const auth = require("../middleware/auth");

const multer = require("multer");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },

  filename: function (req, file, cb) {
    cb(
      null,
      Date.now() + "-" + file.originalname
    );
  }
});

const upload = multer({  storage: storage});



// ADD
router.post("/", auth, upload.single("productImage"), addProduct);

// GET ALL
router.get("/", auth, getProducts);

// GET BY ID
router.get("/:id", auth, getProductById);

// UPDATE
router.put("/:id", auth, upload.single("productImage"), updateProduct);

// DELETE
router.delete("/:id", auth, deleteProduct);

module.exports = router;