module.exports = function (category) {
  return {
    id: category.id,
    userId: String(category.userId),
    name: category.name,
    type: category.type,
  };
};
