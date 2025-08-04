const User = require("../models/user.model");
const Crypto = require("crypto-js");
const jwt = require("jsonwebtoken");

const register = async (req, res) => {
  const { name, password, email, phone } = req.body;

  try {
    const user = await User.findOne({ email });
    if (user) {
      return res.status(400).json("User already exists");
    }

    const hashedPassword = Crypto.AES.encrypt(
      password,
      process.env.KEY
    ).toString();

    const newUser = new User({
      email,
      name,
      phone,
      password: hashedPassword,
    });

    const savedUser = await newUser.save();

    res.status(201).json(savedUser);
  } catch (err) {
    res.status(500).json("server error");
  }
};

const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    const decryptedPassword = Crypto.AES.decrypt(
      user.password,
      process.env.KEY
    ).toString(Crypto.enc.Utf8);

    !user && res.status(401).json("user does not exist please register");

    if (decryptedPassword !== password) {
      return res.status(401).json("not you");
    }

    const payload = {
      id: user._id,
      role: user.role,
    };

    const token = jwt.sign(payload, process.env.ACCESS_KEY);

    const { password: pwd, ...safeUser } = user._doc;

    return res.status(200).json({ ...safeUser, token });
  } catch (err) {
    res.status(500).json("server error");
  }
};

module.exports = { register, login };
