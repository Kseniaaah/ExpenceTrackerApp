const Category = require("../models/Category");
const Transaction = require("../models/Transaction");

function buildCreateCategoryData(userId, payload = {}) {
  return {
    userId,
    name: payload.name,
    type: payload.type || "expense",
  };
}

function buildUpdateCategoryData(payload = {}) {
  const categoryData = {};

  if (payload.name !== undefined) {
    categoryData.name = payload.name;
  }

  if (payload.type !== undefined) {
    categoryData.type = payload.type;
  }

  return categoryData;
}

function getCategories(userId) {
  return Category.find({ userId }).sort({ createdAt: -1 });
}

function getCategory(userId, categoryId) {
  return Category.findOne({ _id: categoryId, userId });
}

function addCategory(userId, payload) {
  return Category.create(buildCreateCategoryData(userId, payload));
}

async function editCategory(userId, categoryId, payload) {
  const category = await getCategory(userId, categoryId);

  if (!category) {
    return null;
  }

  const nextType = payload.type;

  if (nextType && category.type !== nextType) {
    const hasLinkedTransactions = await Transaction.exists({
      userId,
      categoryId,
    });

    if (hasLinkedTransactions) {
      throw new Error(
        "Cannot change type for a category that is already used in transactions",
      );
    }
  }

  return Category.findOneAndUpdate(
    { _id: categoryId, userId },
    buildUpdateCategoryData(payload),
    { returnDocument: "after" },
  );
}

async function deleteCategory(userId, categoryId) {
  const hasLinkedTransactions = await Transaction.exists({
    userId,
    categoryId,
  });

  if (hasLinkedTransactions) {
    throw new Error("Cannot delete category that is used in transactions");
  }

  return Category.deleteOne({ _id: categoryId, userId });
}

module.exports = {
  getCategories,
  getCategory,
  addCategory,
  editCategory,
  deleteCategory,
};
