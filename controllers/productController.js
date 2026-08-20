const Product = require("../models/Product");

exports.addProduct = async (req, res) => {
  try {
    const { productName, description, price, category, stock } = req.body;

    if (
      !productName ||
      !description ||
      !price ||
      !category ||
      stock === undefined
    ) {
      return res.status(400).json({
        msg: "All fields are required"
      });
    }

    const product = await Product.create({
      productName,
      description,
      price,
      category,
      stock,
      productImage: req.file ? req.file.filename : ""
    });

    res.status(201).json({
      msg: "Product added successfully",
      product
    });

  } catch (err) {
    console.error("Add product error:", err);

    res.status(500).json({
      msg: err.message
    });
  }
};

exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);

  } catch (err) {
    res.status(500).json({
      msg: err.message
    });
  }
};

exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        msg: "Product not found"
      });
    }

    res.json(product);
  } catch (err) {
    res.status(500).json({
      msg: err.message
    });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const { productName, description, price, category, stock } = req.body;

    const updateData = {
      productName,
      description,
      price,
      category,
      stock
    };

    if (req.file) {
      updateData.productImage = req.file.filename;
    }

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      updateData,
      {
        new: true,
        runValidators: true
      }
    );

    if (!product) {
      return res.status(404).json({
        msg: "Product not found"
      });
    }

    res.json({
      msg: "Product updated successfully",
      product
    });

  } catch (err) {
    console.error("Update product error:", err);

    res.status(500).json({
      msg: err.message
    });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({
        msg: "Product not found"
      });
    }

    res.json({
      msg: "Product deleted successfully"
    });

  } catch (err) {
    console.error("Delete product error:", err);

    res.status(500).json({
      msg: err.message
    });
  }
};