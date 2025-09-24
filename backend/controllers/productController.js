const productService = require("../services/productService");

exports.getProducts = async (req, res) => {
  const products = await productService.getProducts(req.query);
  res.json(products);
};

exports.getProductById = async (req, res) => {
  const product = await productService.getProductById(req.params.id);
  res.json(product);
};

exports.createProduct = async (req, res) => {
  const product = await productService.createProduct(req.body);
  res.status(201).json(product);
};

exports.updateProduct = async (req, res) => {
  const product = await productService.updateProduct(req.params.id, req.body);
  res.json(product);
};

exports.deleteProduct = async (req, res) => {
  await productService.deleteProduct(req.params.id);
  res.json({ message: "ลบProductแล้ว" });
};
