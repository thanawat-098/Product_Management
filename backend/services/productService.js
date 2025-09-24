const Product = require("../models/Product");

exports.getProducts = async (query) => {
  const regex = new RegExp(query?.search || "", "i");
  return await Product.find({ name: regex }).populate("categoryId").limit(20);
};

exports.getProductById = async (id) =>
  await Product.findById(id).populate("categoryId");

exports.createProduct = async (data) => {
  const product = new Product(data);
  return await product.save();
};

exports.updateProduct = async (id, data) =>
  await Product.findByIdAndUpdate(id, data, { new: true });

exports.deleteProduct = async (id) => await Product.findByIdAndDelete(id);
