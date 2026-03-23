const Account = require("../models/Account");
const Transaction = require("../models/Transaction");

function buildCreateAccountData(userId, payload = {}) {
  return {
    userId,
    name: payload.name,
    type: payload.type || "other",
    balance: Number(payload.balance || 0),
  };
}

function buildUpdateAccountData(payload = {}) {
  const accountData = {};

  if (payload.name !== undefined) {
    accountData.name = payload.name;
  }

  if (payload.type !== undefined) {
    accountData.type = payload.type;
  }

  if (payload.balance !== undefined) {
    accountData.balance = Number(payload.balance);
  }

  return accountData;
}

function getAccounts(userId) {
  return Account.find({ userId }).sort({ createdAt: -1 });
}

function getAccount(userId, accountId) {
  return Account.findOne({ _id: accountId, userId });
}

function addAccount(userId, payload) {
  return Account.create(buildCreateAccountData(userId, payload));
}

function editAccount(userId, accountId, payload) {
  return Account.findOneAndUpdate(
    { _id: accountId, userId },
    buildUpdateAccountData(payload),
    { returnDocument: "after" },
  );
}

async function deleteAccount(userId, accountId) {
  const deletionResult = await Account.deleteOne({ _id: accountId, userId });

  if (!deletionResult.deletedCount) {
    return deletionResult;
  }

  await Transaction.deleteMany({ accountId, userId });

  return deletionResult;
}

module.exports = {
  getAccounts,
  getAccount,
  addAccount,
  editAccount,
  deleteAccount,
};
