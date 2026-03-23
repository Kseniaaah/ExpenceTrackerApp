const Account = require("../models/Account");
const Category = require("../models/Category");
const Transaction = require("../models/Transaction");

function formatMoney(value) {
  return `${Number(value || 0).toLocaleString("ru-RU")} \u20BD`;
}

function accountsToCardItems(accounts, limit = 3) {
  return accounts.slice(0, limit).map((account) => ({
    id: account.id,
    name: account.name,
    amount: formatMoney(account.balance),
  }));
}

function categoriesToCardItems({ categories, operations, type, limit = 3 }) {
  const typedCategories = categories.filter((category) => category.type === type);

  const items = typedCategories
    .map((category) => {
      const total = operations
        .filter(
          (operation) =>
            operation.type === type &&
            String(operation.categoryId) === String(category.id),
        )
        .reduce((sum, operation) => sum + Number(operation.amount || 0), 0);

      return {
        id: category.id,
        name: category.name,
        total,
        amount: formatMoney(total),
      };
    })
    .filter((item) => item.total > 0)
    .map(({ id, name, amount }) => ({ id, name, amount }));

  return items.slice(0, limit);
}

async function getHomeCards(userId) {
  const [accounts, categories, operations] = await Promise.all([
    Account.find({ userId }).sort({ createdAt: -1 }),
    Category.find({ userId }).sort({ createdAt: -1 }),
    Transaction.find({ userId }).sort({ createdAt: -1 }),
  ]);

  const analyticsOperations = operations.map((operation) => ({
    type: operation.type,
    amount: Number(operation.amount || 0),
    date: operation.date,
  }));

  const incomeTotal = operations
    .filter((operation) => operation.type === "income")
    .reduce((sum, operation) => sum + Number(operation.amount || 0), 0);

  const expenseTotal = operations
    .filter((operation) => operation.type === "expense")
    .reduce((sum, operation) => sum + Number(operation.amount || 0), 0);

  const balanceTotal = accounts.reduce(
    (sum, account) => sum + Number(account.balance || 0),
    0,
  );

  return {
    income: {
      total: formatMoney(incomeTotal),
      items: categoriesToCardItems({ categories, operations, type: "income" }),
    },
    accounts: {
      total: formatMoney(balanceTotal),
      items: accountsToCardItems(accounts),
    },
    expense: {
      total: formatMoney(expenseTotal),
      items: categoriesToCardItems({ categories, operations, type: "expense" }),
    },
    analyticsOperations,
  };
}

module.exports = {
  getHomeCards,
};
