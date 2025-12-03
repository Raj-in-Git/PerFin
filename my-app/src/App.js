import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';

function App() {
  return (
    <div>
      {/* Navbar */}
      <nav style={styles.navbar}>
        <Link style={styles.link} to="/">Home</Link>
        <Link style={styles.link} to="/about">About</Link>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>

      {/* Footer */}
      <footer style={styles.footer}>
        <p>© 2025 My React App</p>
      </footer>
    </div>
  );
}

// Sample Pages
function Home() {
  return <h1>Welcome to PerFin💲</h1>;
}

function About() {
  return <h1>About Page ℹ️</h1>;
}

// Inline CSS Styles
const styles = {
  navbar: {
    background: "#282c34",
    padding: "10px",
    display: "flex",
    gap: "15px"
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontWeight: "bold"
  },
  footer: {
    marginTop: "20px",
    padding: "10px",
    textAlign: "center",
    background: "#f1f1f1"
  }
};

export default App;
