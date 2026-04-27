import { requireUserFromHeader } from '../../../lib/auth';
import { readData, writeData } from '../../../lib/data';

function makeId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

export default async function handler(req, res) {
  try {
    const { user, data } = await requireUserFromHeader(req);
    if (req.method === 'GET') {
      return res.json(user.todos || []);
    }
    if (req.method === 'POST') {
      const { title } = req.body || {};
      if (!title) return res.status(400).json({ error: 'title required' });
      const todo = { id: makeId(), title, isCompleted: false, createdDate: new Date().toISOString() };
      const u = data.users.find((u) => u.username === user.username);
      u.todos = u.todos || [];
      u.todos.push(todo);
      await writeData(data);
      return res.status(201).json(todo);
    }
    res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    const status = err && err.status ? err.status : 500;
    const message = err && err.message ? err.message : 'Internal error';
    res.status(status).json({ error: message });
  }
}
