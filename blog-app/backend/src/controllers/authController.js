const bcrypt = require("bcryptjs");
const User = require("../models/User");
const generateToken = require("../utils/generateToken");
const cookieOptions = require("../utils/cookieOptions");

const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(409).json({ message: "Email is already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const user = await User.create({ name, email, password: hashedPassword });
    const token = generateToken(user._id);

    res.cookie("token", token, cookieOptions());
    return res.status(201).json({ message: "Registration successful", user });
  } catch (error) {
    return next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = generateToken(user._id);
    res.cookie("token", token, cookieOptions());

    user.password = undefined;
    return res.status(200).json({ message: "Login successful", user });
  } catch (error) {
    return next(error);
  }
};

const logout = (req, res) => {
  res.clearCookie("token", {
    ...cookieOptions(),
    maxAge: undefined
  });

  return res.status(200).json({ message: "Logged out successfully" });
};

const me = (req, res) => res.status(200).json({ user: req.user });

module.exports = { register, login, logout, me };
