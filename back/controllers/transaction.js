const Account = require("../models/Account");
const Category = require("../models/Category");
const Transaction = require("../models/Transaction");

function getTransactionBalanceDelta(type, amount) {
  const numericAmount = Number(amount);

  if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
    throw new Error("Transaction amount must be greater than 0");
  }

  if (type === "income") {
    return numericAmount;
  }

  if (type === "expense") {
    return -numericAmount;
  }

  throw new Error("Transaction type is invalid");
}

async function applyAccountBalanceDelta(userId, accountId, delta) {
  if (!delta) {
    return;
  }

  const updatedAccount = await Account.findOneAndUpdate(
    { _id: accountId, userId },
    { $inc: { balance: delta } },
    { returnDocument: "after" },
  );

  if (!updatedAccount) {
    throw new Error("Account not found");
  }
}

function getUpdateBalanceChanges(currentTransaction, nextTransaction) {
  const currentDelta = getTransactionBalanceDelta(
    currentTransaction.type,
    currentTransaction.amount,
  );
  const nextDelta = getTransactionBalanceDelta(
    nextTransaction.type,
    nextTransaction.amount,
  );

  if (String(currentTransaction.accountId) === String(nextTransaction.accountId)) {
    return [
      {
        accountId: currentTransaction.accountId,
        delta: nextDelta - currentDelta,
      },
    ];
  }

  return [
    {
      accountId: currentTransaction.accountId,
      delta: -currentDelta,
    },
    {
      accountId: nextTransaction.accountId,
      delta: nextDelta,
    },
  ];
}

function buildCreateTransactionData(userId, payload = {}) {
  return {
    userId,
    accountId: payload.accountId,
    categoryId: payload.categoryId,
    amount: Number(payload.amount),
    comment: payload.comment || "",
    type: payload.type,
    date: payload.date,
  };
}

function buildUpdateTransactionData(payload = {}) {
  const transactionData = {};

  if (payload.accountId !== undefined) {
    transactionData.accountId = payload.accountId;
  }

  if (payload.categoryId !== undefined) {
    transactionData.categoryId = payload.categoryId;
  }

  if (payload.amount !== undefined) {
    transactionData.amount = Number(payload.amount);
  }

  if (payload.comment !== undefined) {
    transactionData.comment = payload.comment;
  }

  if (payload.type !== undefined) {
    transactionData.type = payload.type;
  }

  if (payload.date !== undefined) {
    transactionData.date = payload.date;
  }

  return transactionData;
}

async function ensureTransactionRefsBelongToUser(userId, payload = {}) {
  if (Object.prototype.hasOwnProperty.call(payload, "accountId")) {
    if (payload.accountId === null || payload.accountId === "") {
      throw new Error("Account is required");
    }

    const account = await Account.findOne({ _id: payload.accountId, userId });
    if (!account) {
      throw new Error("Account not found");
    }
  }

  if (Object.prototype.hasOwnProperty.call(payload, "categoryId")) {
    if (payload.categoryId === null || payload.categoryId === "") {
      throw new Error("Category is required");
    }

    const category = await Category.findOne({ _id: payload.categoryId, userId });

    if (!category) {
      throw new Error("Category not found");
    }
  }
}

function getTransactions(userId) {
  return Transaction.find({ userId }).sort({ createdAt: -1 });
}

function getTransaction(userId, transactionId) {
  return Transaction.findOne({ _id: transactionId, userId });
}

async function addTransaction(userId, payload) {
  await ensureTransactionRefsBelongToUser(userId, payload);

  const transactionData = buildCreateTransactionData(userId, payload);
  const balanceDelta = getTransactionBalanceDelta(
    transactionData.type,
    transactionData.amount,
  );
  const transaction = await Transaction.create(transactionData);

  try {
    await applyAccountBalanceDelta(
      userId,
      transaction.accountId,
      balanceDelta,
    );
  } catch (error) {
    await Transaction.deleteOne({ _id: transaction._id, userId });
    throw error;
  }

  return transaction;
}

async function editTransaction(userId, transactionId, payload) {
  const currentTransaction = await getTransaction(userId, transactionId);

  if (!currentTransaction) {
    return null;
  }

  await ensureTransactionRefsBelongToUser(userId, payload);

  const updateData = buildUpdateTransactionData(payload);
  const nextTransaction = {
    accountId:
      updateData.accountId !== undefined
        ? updateData.accountId
        : currentTransaction.accountId,
    amount:
      updateData.amount !== undefined
        ? updateData.amount
        : currentTransaction.amount,
    type:
      updateData.type !== undefined
        ? updateData.type
        : currentTransaction.type,
  };

  const balanceChanges = getUpdateBalanceChanges(currentTransaction, nextTransaction);
  const appliedChanges = [];

  try {
    for (const change of balanceChanges) {
      if (!change.delta) {
        continue;
      }

      await applyAccountBalanceDelta(userId, change.accountId, change.delta);
      appliedChanges.push(change);
    }
  } catch (error) {
    for (let i = appliedChanges.length - 1; i >= 0; i -= 1) {
      const appliedChange = appliedChanges[i];
      await applyAccountBalanceDelta(
        userId,
        appliedChange.accountId,
        -appliedChange.delta,
      );
    }

    throw error;
  }

  const updatedTransaction = await Transaction.findOneAndUpdate(
    { _id: transactionId, userId },
    updateData,
    { returnDocument: "after" },
  );

  if (!updatedTransaction) {
    for (let i = appliedChanges.length - 1; i >= 0; i -= 1) {
      const appliedChange = appliedChanges[i];
      await applyAccountBalanceDelta(
        userId,
        appliedChange.accountId,
        -appliedChange.delta,
      );
    }
  }

  return updatedTransaction;
}

async function deleteTransaction(userId, transactionId) {
  const transaction = await getTransaction(userId, transactionId);

  if (!transaction) {
    return { deletedCount: 0 };
  }

  const reverseDelta = -getTransactionBalanceDelta(
    transaction.type,
    transaction.amount,
  );

  await applyAccountBalanceDelta(userId, transaction.accountId, reverseDelta);

  const deletionResult = await Transaction.deleteOne({ _id: transactionId, userId });

  if (!deletionResult.deletedCount) {
    await applyAccountBalanceDelta(userId, transaction.accountId, -reverseDelta);
  }

  return deletionResult;
}

module.exports = {
  getTransactions,
  getTransaction,
  addTransaction,
  editTransaction,
  deleteTransaction,
};
