const User = require("./user.model");
const bcrypt = require("bcryptjs");

const createUser = async (data) => {
  const hashedPassword = await bcrypt.hash(data.password, 10);
  return await User.create({ ...data, password: hashedPassword });
};
const getUserByEmail = async (email) =>
  await User.findOne({ where: { email } });
const getAllUsers = async () => await User.findAll();
const getUserById = async (id) => await User.findByPk(id);
const updateUser = async (id, data) => {
  const user = await getUserById(id);
  if (!user) throw new Error("User not found");
  if (data.password) data.password = await bcrypt.hash(data.password, 10);
  return await user.update(data);
};
const deleteUser = async (id) => {
  const user = await getUserById(id);
  if (!user) throw new Error("User not found");
  return await user.destroy();
};

module.exports = {
  createUser,
  getUserByEmail,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
};
