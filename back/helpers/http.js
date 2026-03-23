const MESSAGE_STATUS_MAP = {
  "access denied": 401,
  "authenticated user not found": 401,
  "user not found": 401,
  "wrong password": 401,
  "wrong current password": 401,
  "password is empty": 400,
  "current password is required": 400,
  "account is required": 400,
  "account not found": 404,
  "category is required": 400,
  "category not found": 404,
  "transaction not found": 404,
  "transaction amount must be greater than 0": 400,
  "transaction type is invalid": 400,
  "cannot delete category that is used in transactions": 409,
  "cannot change type for a category that is already used in transactions": 409,
  "user with this email already exists": 409,
  "user with this login already exists": 409,
};

function getStatusByError(error, fallbackStatus = 500) {
  if (!error) {
    return fallbackStatus;
  }

  if (error.name === "CastError" || error.name === "ValidationError") {
    return 400;
  }

  if (error.code === 11000) {
    return 409;
  }

  const errorMessage = String(error.message || "").toLowerCase();

  if (MESSAGE_STATUS_MAP[errorMessage] !== undefined) {
    return MESSAGE_STATUS_MAP[errorMessage];
  }

  return fallbackStatus;
}

function sendError(res, error, fallbackStatus = 500) {
  const status = getStatusByError(error, fallbackStatus);
  const message = error?.message || "Unknown error";

  return res.status(status).send({ error: message });
}

function sendNotFound(res, message) {
  return res.status(404).send({ error: message });
}

function sendOk(res, data) {
  return res.status(200).send({ data });
}

function sendCreated(res, data) {
  return res.status(201).send({ data });
}

module.exports = {
  sendError,
  sendNotFound,
  sendOk,
  sendCreated,
};
