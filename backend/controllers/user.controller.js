const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const User = require("../models/user.model.js");
const dotenv = require("../config/index.config.js");
const CustomError = require("../utils/customError.js");
const asyncHandler = require("../utils/async.js");
const sendEmail = require("../utils/sendEmail.js");

/**
 * Function to generate token
 */
const generateToken = (id) => {
  return jwt.sign({ id }, dotenv.JWT_SECRET, {
    expiresIn: dotenv.JWT_EXPIRES_IN,
  });
};

/**
 * Function to generate OTP
 */
function generateOTP() {
  return crypto.randomInt(100000, 1000000).toString();
}

/**
 * Function to create a user
 * @METHOD POST
 * @ACCESS PUBLIC
 * @API /api/v1/auth/user
 */
exports.createUser = async (req, res, next) => {
  try {
    const { username, email, password, role } = req.body;

    let user = await User.findOne({ email });
    if (user && user.isVerified) {
      return res.status(400).json({ message: "User already exists" });
    }

    const otp = generateOTP();
    const otpExpires = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    if (user) {
      // signed up before but never verified: refresh details and OTP
      user.username = username;
      user.password = password; // hashed by the pre-save hook
      user.otp = otp;
      user.otpExpires = otpExpires;
      await user.save();
    } else {
      user = await User.create({
        username,
        email,
        password,
        role,
        otp,
        otpExpires,
      });
    }

    await sendEmail(
      email,
      "Verify your email",
      `Your OTP is ${otp}. It expires in 10 minutes.`,
      `<h1>Please verify your email by using this OTP</h1><h2>${otp}</h2><p>It expires in 10 minutes.</p>`,
    );

    return res
      .status(201)
      .json({ message: "user created successfully", statusCode: 201 });
  } catch (error) {
    next(error);
  }
};

/**
 * Function for verifying the email with OTP
 * @METHOD POST
 * @ACCESS PUBLIC
 * @API /api/v1/auth/verify
 */
exports.emailVerification = async (req, res, next) => {
  try {
    let { email, otp } = req.body;
    let user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found!" });
    }
    if (user.isVerified) {
      return res.json({ message: "User already verified!" });
    }
    if (user.otp !== String(otp) || user.otpExpires < new Date()) {
      return res.status(400).json({ message: "Invalid or expired OTP!" });
    }

    user.isVerified = true;
    user.otp = undefined;
    user.otpExpires = undefined;
    await user.save();
    return res.status(200).json({ message: "Email verified successfully" });
  } catch (error) {
    next(error);
  }
};

/**
 * Function for handling login
 * @METHOD POST
 * @ACCESS PUBLIC
 * @API /api/v1/auth/login
 */
exports.loginUser = async (req, res, next) => {
  const { email, password } = req.body;
  try {
    let user = await User.findOne({ email }).select("+password");
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({
        message: "Invalid email or password",
        error: "Invalid email or password",
      });
    }
    if (!user.isVerified) {
      return res
        .status(403)
        .json({ message: "Please verify your email first" });
    }
    const token = generateToken(user._id.toString());
    res.status(200).json({ message: "logged in successfully", token });
  } catch (error) {
    next(error);
  }
};
/**
 * Function for giving user data
 * @METHOD GET
 * @ACCESS PRIVATE
 * @API /api/v1/auth/user
 */
exports.getMe = async (req, res, next) => {
  try {
    const id = req.user.id;
    let user = await User.findById(id).select("username role email");
    if (!user) {
      return next(new CustomError("User not found", 404));
    }
    res.status(200).json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
};
//! Controller :  Application logic, routing rules, and functions that handle specific user requests.
