export default function About() {
  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <div style={styles.profileSection}>
          <div style={styles.avatar}>👤</div>
          <h1 style={styles.name}>About Me</h1>
        </div>

        <div style={styles.card}>
          <h2>Who am I?</h2>
          <p>
            Welcome! I'm a passionate blogger sharing my life experiences, thoughts, and ideas with the world. 
            This blog is my personal space to express myself and connect with others who share similar interests.
          </p>
        </div>

        <div style={styles.card}>
          <h2>What I write about</h2>
          <ul style={styles.list}>
            <li>💭 Personal thoughts and reflections</li>
            <li>🌍 Travel adventures and experiences</li>
            <li>💻 Technology and web development</li>
            <li>🌱 Personal growth and self-improvement</li>
            <li>📚 Book reviews and recommendations</li>
          </ul>
        </div>

        <div style={styles.card}>
          <h2>My Journey</h2>
          <p>
            Started this blog to document my life journey and share meaningful content. 
            Every post represents a moment in time, a thought worth sharing, or a lesson worth learning.
          </p>
        </div>

        <div style={styles.contactSection}>
          <h2>Let's Connect</h2>
          <p>Feel free to reach out and connect with me on social media or leave a comment on my posts!</p>
          <div style={styles.socialLinks}>
            <button style={styles.socialButton}>Twitter</button>
            <button style={styles.socialButton}>LinkedIn</button>
            <button style={styles.socialButton}>Email</button>
          </div>
        </div>
      </div>
    </div>
  )
}

const styles = {
  container: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '60px 20px',
    minHeight: '100vh',
  },
  content: {
    color: 'white',
  },
  profileSection: {
    textAlign: 'center',
    marginBottom: '40px',
  },
  avatar: {
    fontSize: '80px',
    marginBottom: '20px',
  },
  name: {
    fontSize: '40px',
    fontWeight: 'bold',
    textShadow: '2px 2px 4px rgba(0, 0, 0, 0.3)',
    margin: 0,
  },
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    padding: '25px',
    borderRadius: '10px',
    marginBottom: '20px',
    color: '#333',
    lineHeight: '1.8',
  },
  list: {
    paddingLeft: '20px',
    margin: '15px 0',
  },
  contactSection: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    padding: '25px',
    borderRadius: '10px',
    textAlign: 'center',
    color: '#333',
  },
  socialLinks: {
    display: 'flex',
    gap: '10px',
    justifyContent: 'center',
    marginTop: '20px',
    flexWrap: 'wrap',
  },
  socialButton: {
    backgroundColor: '#667eea',
    color: 'white',
    padding: '10px 20px',
    borderRadius: '5px',
    border: 'none',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: 'bold',
    transition: 'all 0.3s',
  },
}
