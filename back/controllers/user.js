const bcrypt = require("bcrypt");
const User = require("../models/User");
const { generate } = require("../helpers/token");

async function register(login, email, password) {
  if (!password) {
    throw new Error("Password is empty");
  }

  const existingUserByEmail = await User.findOne({ email });

  if (existingUserByEmail) {
    throw new Error("User with this email already exists");
  }

  const existingUserByLogin = await User.findOne({ login });

  if (existingUserByLogin) {
    throw new Error("User with this login already exists");
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const user = await User.create({ login, email, password: passwordHash });
  const token = generate({ id: user.id });

  return { user, token };
}

async function login(loginOrEmail, password) {
  let user = await User.findOne({ login: loginOrEmail });

  if (!user) {
    user = await User.findOne({ email: loginOrEmail });
  }

  if (!user) {
    throw new Error("User not found");
  }

  const isPasswordMatch = await bcrypt.compare(password, user.password);

  if (!isPasswordMatch) {
    throw new Error("Wrong Password");
  }

  const token = generate({ id: user.id });

  return { token, user };
}

function canManageUser(currentUser, targetUserId) {
  return String(currentUser.id) === String(targetUserId);
}

function getUsers() {
  return User.find();
}

function getUserById(currentUser, id) {
  if (!canManageUser(currentUser, id)) {
    return null;
  }

  return User.findOne({ _id: id });
}

function deleteUser(id) {
  return User.deleteOne({ _id: id });
}

function updateUser(id, userData) {
  return User.findByIdAndUpdate(id, userData, { returnDocument: "after" });
}

async function updateUserById(currentUser, id, userData) {
  if (!canManageUser(currentUser, id)) {
    return null;
  }

  const user = await User.findOne({ _id: id });

  if (!user) {
    return null;
  }

  if (userData.login !== undefined && userData.login !== user.login) {
    const existingUserByLogin = await User.findOne({
      login: userData.login,
      _id: { $ne: id },
    });

    if (existingUserByLogin) {
      throw new Error("User with this login already exists");
    }

    user.login = userData.login;
  }

  if (userData.email !== undefined && userData.email !== user.email) {
    const existingUserByEmail = await User.findOne({
      email: userData.email,
      _id: { $ne: id },
    });

    if (existingUserByEmail) {
      throw new Error("User with this email already exists");
    }

    user.email = userData.email;
  }

  if (userData.password !== undefined) {
    if (!userData.currentPassword) {
      throw new Error("Current password is required");
    }

    const isPasswordMatch = await bcrypt.compare(
      userData.currentPassword,
      user.password,
    );

    if (!isPasswordMatch) {
      throw new Error("Wrong current password");
    }

    user.password = await bcrypt.hash(userData.password, 10);
  }

  await user.save();

  return user;
}

module.exports = {
  register,
  login,
  getUsers,
  getUserById,
  deleteUser,
  updateUser,
  updateUserById,
};
