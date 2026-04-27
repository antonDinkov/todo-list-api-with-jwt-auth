import { useState } from 'react';
import { useRouter } from 'next/router';
import { setToken } from '../lib/clientAuth';

export default function RegisterPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const router = useRouter();

  async function submit(e) {
    e.preventDefault();
    setError(null);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Register failed');
      setToken(data.token);
      router.push('/todos');
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main style={{padding:20,fontFamily:'Arial, sans-serif'}}>
      <h1>Register</h1>
      <form onSubmit={submit} style={{maxWidth:420}}>
        <div style={{marginBottom:8}}>
          <label>Username</label><br />
          <input value={username} onChange={(e)=>setUsername(e.target.value)} />
        </div>
        <div style={{marginBottom:8}}>
          <label>Password</label><br />
          <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
        </div>
        <div style={{marginTop:12}}>
          <button type="submit">Register</button>
        </div>
        {error && <p style={{color:'red'}}>{error}</p>}
      </form>
    </main>
  );
}
