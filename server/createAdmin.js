const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");
const User = require("./models/User");

dotenv.config();

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const email = process.env.ADMIN_EMAIL;
    const password = process.env.ADMIN_PASSWORD;

    if (!email || !password) {
      throw new Error("Admin email or password is missing in .env");
    }

    let admin = await User.findOne({ email });

    const hashedPassword = await bcrypt.hash(password, 10);

    if (admin) {
      admin.name = "InfraCare Admin";
      admin.password = hashedPassword;
      admin.role = "admin";
      await admin.save();
    } else {
      await User.create({
        name: "InfraCare Admin",
        email,
        password: hashedPassword,
        role: "admin",
      });
    }

    console.log("Admin account created successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Admin creation failed:", error.message);
    process.exit(1);
  }
};

createAdmin();