import { requireUserFromHeader } from '../../../lib/auth';
import { readData, writeData } from '../../../lib/data';

export default async function handler(req, res) {
  try {
    const { user, data } = await requireUserFromHeader(req);
    const { id } = req.query;
    const u = data.users.find((u) => u.username === user.username);
    u.todos = u.todos || [];
    const idx = u.todos.findIndex((t) => t.id === id);
    if (idx === -1) return res.status(404).json({ error: 'Not found' });

    if (req.method === 'GET') {
      return res.json(u.todos[idx]);
    }
    if (req.method === 'PUT') {
      const { title, isCompleted } = req.body || {};
      if (typeof title !== 'undefined') u.todos[idx].title = title;
      if (typeof isCompleted !== 'undefined') u.todos[idx].isCompleted = !!isCompleted;
      await writeData(data);
      return res.json(u.todos[idx]);
    }
    if (req.method === 'DELETE') {
      const removed = u.todos.splice(idx, 1)[0];
      await writeData(data);
      return res.json({ deleted: removed });
    }
    res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    const status = err && err.status ? err.status : 500;
    const message = err && err.message ? err.message : 'Internal error';
    res.status(status).json({ error: message });
  }
}
