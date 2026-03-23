module.exports = function (transaction) {
  return {
    id: transaction.id,
    userId: String(transaction.userId),
    accountId: String(transaction.accountId),
    categoryId: String(transaction.categoryId),
    amount: Number(transaction.amount),
    comment: transaction.comment || "",
    type: transaction.type,
    date: transaction.date,
  };
};
