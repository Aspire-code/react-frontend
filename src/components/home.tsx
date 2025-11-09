// src/components/home.js
import React from 'react';
import { Link } from 'react-router-dom';


function Home() {
  return (
    <div style={{
      backgroundColor: 'pale blue',
      padding: '2rem',
      textAlign: 'center',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      
    }}>
      <h1 >Welcome to the Employee Leave Management System</h1>
      <p>Manage your leave requests efficiently and easily.</p>

      <p style={{ marginTop: '2rem', fontStyle: 'italic', color: '#555' }}>
        login or register to continue
      </p>

      <div style={{
        marginTop: '2rem',
        display: 'flex',
        justifyContent: 'center',
        gap: '2rem'
      }}>
        {/* Login link */}
        <Link
          to="/login"
          style={{
            textDecoration: 'none',
            color: 'orange',
            fontWeight: 'bold',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontSize: '1.1rem'
          }}
        >
          Go to Login 
        </Link>

        {/* Register link */}
        <Link
          to="/register"
          style={{
            textDecoration: 'none',
            color: 'orange',
            fontWeight: 'bold',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontSize: '1.1rem'
          }}
        >
          Go to Register 
        </Link>
      </div>
    </div>
  );
}

export default Home;
