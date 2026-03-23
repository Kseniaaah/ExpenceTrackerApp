module.exports = function (account) {
  return {
    id: account.id,
    userId: String(account.userId),
    name: account.name,
    type: account.type,
    balance: Number(account.balance),
  };
};
