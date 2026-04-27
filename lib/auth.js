import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { readData, writeData } from './data';

const SECRET = process.env.JWT_SECRET || 'dev-secret';

export function signToken(payload) {
  return jwt.sign(payload, SECRET, { expiresIn: '7d' });
}

export function verifyToken(token) {
  return jwt.verify(token, SECRET);
}

export async function requireUserFromHeader(req) {
  const auth = req.headers.authorization;
  if (!auth) throw { status: 401, message: 'Missing Authorization header' };
  const parts = auth.split(' ');
  if (parts.length !== 2 || parts[0] !== 'Bearer') throw { status: 401, message: 'Invalid Authorization format' };
  const token = parts[1];
  let payload;
  try {
    payload = verifyToken(token);
  } catch (err) {
    throw { status: 401, message: 'Invalid token' };
  }
  const data = await readData();
  const user = data.users.find((u) => u.username === payload.username);
  if (!user) throw { status: 401, message: 'User not found' };
  return { user, data };
}

export async function hashPassword(password) {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
}

export async function comparePassword(password, hash) {
  return bcrypt.compare(password, hash);
}
