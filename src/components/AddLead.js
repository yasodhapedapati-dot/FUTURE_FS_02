import { useState } from "react";

function AddLead({ onAdd }) {
  const [form, setForm] = useState({
    name: '', email: '', source: '', status: 'New', notes: ''
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email) return;
    onAdd({ ...form, id: Date.now() });
    setForm({ name: '', email: '', source: '', status: 'New', notes: '' });
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>➕ Add New Lead</h2>
      <div style={styles.form}>
        <input name="name" placeholder="Client Name" value={form.name} onChange={handleChange} style={styles.input} />
        <input name="email" placeholder="Client Email" value={form.email} onChange={handleChange} style={styles.input} />
        <input name="source" placeholder="Source (e.g. Website, Referral)" value={form.source} onChange={handleChange} style={styles.input} />
        <select name="status" value={form.status} onChange={handleChange} style={styles.input}>
          <option>New</option>
          <option>Contacted</option>
          <option>Converted</option>
        </select>
        <textarea name="notes" placeholder="Notes or follow-up details" value={form.notes} onChange={handleChange} rows="3" style={styles.input}></textarea>
        <button onClick={handleSubmit} style={styles.btn}>Add Lead</button>
      </div>
    </div>
  );
}

const styles = {
  container: { background:'#1e293b', padding:'2rem', margin:'2rem auto', maxWidth:'600px', borderRadius:'12px' },
  heading: { color:'#38bdf8', marginTop:0 },
  form: { display:'flex', flexDirection:'column', gap:'1rem' },
  input: { padding:'0.75rem', borderRadius:'8px', border:'1px solid #334155', background:'#0f172a', color:'white', fontSize:'1rem' },
  btn: { padding:'0.75rem', background:'#38bdf8', color:'#0f172a', border:'none', borderRadius:'8px', fontSize:'1rem', fontWeight:'bold', cursor:'pointer' }
};

export default AddLead;