function Header() {
  return (
    <header style={styles.header}>
      <h1 style={styles.title}>📋 Client Lead Management System</h1>
      <p style={styles.sub}>Manage your client leads efficiently</p>
    </header>
  );
}

const styles = {
  header: { background:'#0f172a', color:'white', padding:'1.5rem 2rem', textAlign:'center' },
  title: { margin:0, color:'#38bdf8', fontSize:'1.8rem' },
  sub: { margin:'0.5rem 0 0', color:'#94a3b8' }
};

export default Header;