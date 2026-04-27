import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { authHeaders, clearToken, getToken } from '../lib/clientAuth';

export default function TodosPage() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [newTitle, setNewTitle] = useState('');
  const [editing, setEditing] = useState(null);
  const [editingTitle, setEditingTitle] = useState('');
  const router = useRouter();

  useEffect(()=>{
    if (!getToken()) {
      router.push('/login');
      return;
    }
    fetchList();
  }, []);

  async function fetchList(){
    setLoading(true);
    setError(null);
    try{
      const res = await fetch('/api/todos', { headers: { ...authHeaders(), 'Content-Type':'application/json' } });
      if (res.status === 401) { clearToken(); router.push('/login'); return; }
      const data = await res.json();
      setTodos(data || []);
    }catch(err){ setError(err.message); }
    setLoading(false);
  }

  async function toggleCompleted(t){
    try{
      const res = await fetch(`/api/todos/${t.id}`, { method:'PUT', headers:{ ...authHeaders(), 'Content-Type':'application/json' }, body: JSON.stringify({ isCompleted: !t.isCompleted }) });
      const updated = await res.json();
      setTodos((s)=>s.map(x=> x.id===updated.id?updated:x));
    }catch(err){ setError(err.message); }
  }

  function startEdit(t){ setEditing(t.id); setEditingTitle(t.title); }
  async function saveEdit(t){
    try{
      const res = await fetch(`/api/todos/${t.id}`, { method:'PUT', headers:{ ...authHeaders(), 'Content-Type':'application/json' }, body: JSON.stringify({ title: editingTitle }) });
      const updated = await res.json();
      setTodos((s)=>s.map(x=> x.id===updated.id?updated:x));
      setEditing(null);
    }catch(err){ setError(err.message); }
  }

  async function deleteTodo(t){
    if (!confirm('Delete this todo?')) return;
    try{
      const res = await fetch(`/api/todos/${t.id}`, { method:'DELETE', headers:{ ...authHeaders() } });
      const r = await res.json();
      setTodos((s)=>s.filter(x=> x.id!==t.id));
    }catch(err){ setError(err.message); }
  }

  async function addTodo(){
    if (!newTitle.trim()) return;
    try{
      const res = await fetch('/api/todos', { method:'POST', headers:{ ...authHeaders(), 'Content-Type':'application/json' }, body: JSON.stringify({ title: newTitle }) });
      const t = await res.json();
      setTodos((s)=>[t, ...s]);
      setNewTitle('');
    }catch(err){ setError(err.message); }
  }

  function logout(){ clearToken(); router.push('/'); }

  return (
    <main style={{padding:20,fontFamily:'Arial, sans-serif'}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <h1>My TODOs</h1>
        <div>
          <button onClick={logout} style={{marginRight:8}}>Logout</button>
          <a href="/">Home</a>
        </div>
      </div>

      <div style={{marginTop:16, marginBottom:16}}>
        <input placeholder="New todo title" value={newTitle} onChange={(e)=>setNewTitle(e.target.value)} style={{width:300}} />
        <button onClick={addTodo} style={{marginLeft:8}}>Add</button>
      </div>

      {loading ? <p>Loading...</p> : (
        <table border="1" cellPadding="8" style={{borderCollapse:'collapse',width:'100%',maxWidth:800}}>
          <thead><tr><th>Title</th><th>Completed</th><th>Created</th><th>Actions</th></tr></thead>
          <tbody>
            {todos.map(t=> (
              <tr key={t.id}>
                <td>
                  {editing===t.id ? (
                    <>
                      <input value={editingTitle} onChange={(e)=>setEditingTitle(e.target.value)} />
                      <button onClick={()=>saveEdit(t)} style={{marginLeft:6}}>Save</button>
                      <button onClick={()=>setEditing(null)} style={{marginLeft:6}}>Cancel</button>
                    </>
                  ) : (
                    <>{t.title}</>
                  )}
                </td>
                <td style={{textAlign:'center'}}>
                  <input type="checkbox" checked={!!t.isCompleted} onChange={()=>toggleCompleted(t)} />
                </td>
                <td>{new Date(t.createdDate).toLocaleString()}</td>
                <td>
                  <button onClick={()=>startEdit(t)} style={{marginRight:6}}>Edit</button>
                  <button onClick={()=>deleteTodo(t)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {error && <p style={{color:'red'}}>{error}</p>}
    </main>
  );
}
