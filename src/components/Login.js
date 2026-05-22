import { useState } from 'react';

function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (username === "admin" && password === "admin123") {
      onLogin();
    } else {
      alert("❌ Wrong username or password!\nUsername: admin\nPassword: admin123");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.box}>
        <h2 style={styles.title}>🔐 Admin Login</h2>
        <p style={styles.sub}>CRM Access Only</p>
        <div style={styles.form}>
          <input
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={styles.input}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
          />
          <button onClick={handleLogin} style={styles.btn}>
            Login
          </button>
        </div>
        <p style={styles.hint}>Username: admin | Password: admin123</p>
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight:'100vh', background:'#0f172a', display:'flex', justifyContent:'center', alignItems:'center' },
  box: { background:'#1e293b', padding:'2.5rem', borderRadius:'16px', width:'100%', maxWidth:'400px', textAlign:'center' },
  title: { color:'#38bdf8', margin:'0 0 0.5rem' },
  sub: { color:'#94a3b8', marginBottom:'2rem' },
  form: { display:'flex', flexDirection:'column', gap:'1rem' },
  input: { padding:'0.75rem', borderRadius:'8px', border:'1px solid #334155', background:'#0f172a', color:'white', fontSize:'1rem' },
  btn: { padding:'0.75rem', background:'#38bdf8', color:'#0f172a', border:'none', borderRadius:'8px', fontSize:'1rem', fontWeight:'bold', cursor:'pointer' },
  hint: { color:'#475569', fontSize:'0.85rem', marginTop:'1.5rem' }
};

export default Login;