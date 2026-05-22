import LeadCard from './LeadCard';

function LeadList({ leads, onDelete, onStatusChange }) {
  if (leads.length === 0) {
    return (
      <div style={styles.empty}>
        <p>No leads yet! Add your first lead above. 👆</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>📊 All Leads ({leads.length})</h2>
      <div style={styles.grid}>
        {leads.map((lead) => (
          <LeadCard
            key={lead.id}
            lead={lead}
            onDelete={onDelete}
            onStatusChange={onStatusChange}
          />
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: { padding:'2rem', maxWidth:'900px', margin:'0 auto' },
  heading: { color:'#38bdf8', marginBottom:'1.5rem' },
  grid: { display:'flex', flexDirection:'column', gap:'1rem' },
  empty: { textAlign:'center', color:'#94a3b8', padding:'3rem', fontSize:'1.2rem' }
};

export default LeadList;