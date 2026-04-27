import { readData, writeData } from '../../../lib/data';
import { hashPassword, signToken } from '../../../lib/auth';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { username, password } = req.body || {};
  if (!username || !password) return res.status(400).json({ error: 'username and password required' });
  const data = await readData();
  const existing = data.users.find((u) => u.username === username);
  if (existing) return res.status(409).json({ error: 'User already exists' });
  const passwordHash = await hashPassword(password);
  const user = { username, passwordHash, todos: [] };
  data.users.push(user);
  await writeData(data);
  const token = signToken({ username });
  res.status(201).json({ token });
}
