const Category = require("../models/Category");

exports.getCategories = async (query) => {
  const regex = new RegExp(query?.search || "", "i");
  return await Category.find({ name: regex }).limit(20);
};

exports.getCategoryById = async (id) => await Category.findById(id);

exports.createCategory = async (data) => {
  const category = new Category(data);
  return await category.save();
};

exports.updateCategory = async (id, data) =>
  await Category.findByIdAndUpdate(id, data, { new: true });

exports.deleteCategory = async (id) => await Category.findByIdAndDelete(id);
