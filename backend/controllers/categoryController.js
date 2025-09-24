const categoryService = require("../services/categoryService");

exports.getCategories = async (req, res) => {
  const categories = await categoryService.getCategories(req.query);
  res.json(categories);
};

exports.getCategoryById = async (req, res) => {
  const category = await categoryService.getCategoryById(req.params.id);
  res.json(category);
};

exports.createCategory = async (req, res) => {
  const category = await categoryService.createCategory(req.body);
  res.status(201).json(category);
};

exports.updateCategory = async (req, res) => {
  const category = await categoryService.updateCategory(
    req.params.id,
    req.body
  );
  res.json(category);
};

exports.deleteCategory = async (req, res) => {
  await categoryService.deleteCategory(req.params.id);
  res.json({ message: "ลบหมวดหมู่แล้ว" });
};
