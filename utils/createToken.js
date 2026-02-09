const jwt = require("jsonwebtoken");
const { Model } = require("mongoose");

const createToken = (payload) =>
  jwt.sign({ userId: payload }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });

  module.exports = createToken