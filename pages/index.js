export default function Home() {
  return (
    <main style={{padding:20,fontFamily:'Arial, sans-serif'}}>
      <h1>TODO List API - Documentation</h1>
      <p style={{marginBottom:16}}>
        <a href="/login" style={{marginRight:12}}>Login</a>
        <a href="/register" style={{marginRight:12}}>Register</a>
        <a href="/todos">My TODOs</a>
      </p>
      <p>This simple API uses JWT auth. All write and read endpoints under <code>/api/todos</code> require the header <code>Authorization: Bearer &lt;token&gt;</code>.</p>

      <h2>Auth</h2>
      <ul>
        <li><strong>POST</strong> <code>/api/auth/register</code> — body: <code>{'{"username":"...","password":"..."}'}</code> → returns <code>{'{"token":"..."}'}</code></li>
        <li><strong>POST</strong> <code>/api/auth/login</code> — body: <code>{'{"username":"...","password":"..."}'}</code> → returns <code>{'{"token":"..."}'}</code></li>
      </ul>

      <h2>Todos</h2>
      <ul>
        <li><strong>GET</strong> <code>/api/todos</code> — list user's todos</li>
        <li><strong>POST</strong> <code>/api/todos</code> — body: <code>{'{"title":"..."}'}</code> — create new todo</li>
        <li><strong>GET</strong> <code>/api/todos/:id</code> — view a todo</li>
        <li><strong>PUT</strong> <code>/api/todos/:id</code> — body: <code>{'{"title":"...","isCompleted":true}'}</code> — update a todo</li>
        <li><strong>DELETE</strong> <code>/api/todos/:id</code> — delete a todo</li>
      </ul>

      <h2>Data storage</h2>
      <p>Server stores data in <code>data/app-data.json</code> with users and their todos.</p>
    </main>
  );
}
