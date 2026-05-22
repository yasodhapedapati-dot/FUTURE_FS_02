import { useState } from 'react';
import Header from './components/Header';
import AddLead from './components/AddLead';
import LeadList from './components/LeadList';
import './App.css';

function App() {
  const [leads, setLeads] = useState([]);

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

  return (
    <div style={styles.app}>
      <Header />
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
  app: { minHeight:'100vh', background:'#0f172a' }
};

export default App;