const jwt = require('jsonwebtoken');

const getSecret = () => process.env.JWT_SECRET || 'defaultsecret';

const generateToken = (userId) => {
  return jwt.sign({ userId }, getSecret(), { expiresIn: '1d' });
};

const generateRefreshToken = (userId) => {
  return jwt.sign({ userId }, getSecret(), { expiresIn: '7d' });
};

const verifyToken = (token) => {
  try {
    return jwt.verify(token, getSecret());
  } catch (err) {
    return null;
  }
};

module.exports = {
  generateToken,
  generateRefreshToken,
  verifyToken,
};
