import { useState } from 'react';
import Header from './components/Header';
import AddLead from './components/AddLead';
import LeadList from './components/LeadList';
import Login from './components/Login';
import './App.css';

function App() {
  const [leads, setLeads] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  const handleAdd = (lead) => {
    setLeads([...leads, lead]);
  };

  const handleDelete = (id) => {
    setLeads(leads.filter((lead) => lead.id !== id));
  };

  const handleStatusChange = (id, newStatus) => {
    setLeads(leads.map((lead) =>
      lead.id === id ? { ...lead, status: newStatus } : lead
    ));
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div style={styles.app}>
      <Header />
      <div style={styles.logoutBar}>
        <span style={styles.welcome}>👋 Welcome, Admin!</span>
        <button onClick={handleLogout} style={styles.logoutBtn}>
          Logout
        </button>
      </div>
      <AddLead onAdd={handleAdd} />
      <LeadList
        leads={leads}
        onDelete={handleDelete}
        onStatusChange={handleStatusChange}
      />
    </div>
  );
}

const styles = {
  app: { minHeight:'100vh', background:'#0f172a' },
  logoutBar: { display:'flex', justifyContent:'space-between', alignItems:'center', padding:'0.75rem 2rem', background:'#1e293b' },
  welcome: { color:'#94a3b8' },
  logoutBtn: { padding:'0.5rem 1rem', background:'#ef4444', color:'white', border:'none', borderRadius:'8px', cursor:'pointer', fontWeight:'bold' }
};

export default App;