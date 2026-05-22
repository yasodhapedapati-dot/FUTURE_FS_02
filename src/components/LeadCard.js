function LeadCard({ lead, onDelete, onStatusChange }) {
  const statusColors = {
    'New': '#38bdf8',
    'Contacted': '#f59e0b',
    'Converted': '#22c55e'
  };

  return (
    <div style={styles.card}>
      <div style={styles.top}>
        <div>
          <h3 style={styles.name}>{lead.name}</h3>
          <p style={styles.email}>📧 {lead.email}</p>
          <p style={styles.source}>🔗 Source: {lead.source || 'N/A'}</p>
          <p style={styles.notes}>📝 {lead.notes || 'No notes added'}</p>
        </div>
        <div style={styles.right}>
          <span style={{...styles.badge, background: statusColors[lead.status]}}>
            {lead.status}
          </span>
        </div>
      </div>
      <div style={styles.actions}>
        <select
          value={lead.status}
          onChange={(e) => onStatusChange(lead.id, e.target.value)}
          style={styles.select}
        >
          <option>New</option>
          <option>Contacted</option>
          <option>Converted</option>
        </select>
        <button onClick={() => onDelete(lead.id)} style={styles.deleteBtn}>
          🗑️ Delete
        </button>
      </div>
    </div>
  );
}

const styles = {
  card: { background:'#1e293b', borderRadius:'12px', padding:'1.5rem', border:'1px solid #334155' },
  top: { display:'flex', justifyContent:'space-between', alignItems:'flex-start' },
  name: { color:'#38bdf8', margin:'0 0 0.5rem' },
  email: { color:'#cbd5e1', margin:'0.25rem 0' },
  source: { color:'#94a3b8', margin:'0.25rem 0' },
  notes: { color:'#94a3b8', margin:'0.25rem 0' },
  right: { textAlign:'right' },
  badge: { padding:'0.25rem 0.75rem', borderRadius:'20px', color:'#0f172a', fontWeight:'bold', fontSize:'0.85rem' },
  actions: { display:'flex', gap:'1rem', marginTop:'1rem' },
  select: { padding:'0.5rem', borderRadius:'8px', border:'1px solid #334155', background:'#0f172a', color:'white', fontSize:'0.9rem' },
  deleteBtn: { padding:'0.5rem 1rem', background:'#ef4444', color:'white', border:'none', borderRadius:'8px', cursor:'pointer', fontWeight:'bold' }
};

export default LeadCard;