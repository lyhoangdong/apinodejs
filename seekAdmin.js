const sequelize = require("./config/db");
const User = require("./modules/user/user.model");
const bcrypt = require("bcryptjs");

const seedAdmin = async () => {
  try {
    await sequelize.sync({ alter: true });
    const existing = await User.findOne({
      where: { email: "admin@example.com" },
    });
    if (!existing) {
      const hashed = await bcrypt.hash("admin123", 10);
      await User.create({
        name: "Admin",
        email: "admin@example.com",
        password: hashed,
        role: "admin",
      });
      console.log("Admin created: admin@example.com / admin123");
    } else {
      console.log("Admin already exists");
    }
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};
seedAdmin();
