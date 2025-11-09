// src/components/Dashboard.tsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    //  You can clear auth data from localStorage/sessionStorage here later
    navigate('/login');
  };

  return (
    <div
      style={{
        height: '100vh',
        width: '100vw',
        backgroundColor: '#f9fafb',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* 🔹 Top Navigation Bar */}
      <div
        style={{
          backgroundColor: '#1e3a8a',
          color: 'white',
          padding: '1rem 2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <h2 style={{ margin: 0 }}>Employee Dashboard</h2>
        <button
          onClick={handleLogout}
          style={{
            backgroundColor: 'white',
            color: '#1e3a8a',
            border: 'none',
            borderRadius: '4px',
            padding: '0.5rem 1rem',
            cursor: 'pointer',
            fontWeight: 'bold',
          }}
        >
          Logout
        </button>
      </div>

      {/* 🔹 Main Content */}
      <div
        style={{
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          padding: '2rem',
        }}
      >
        <h3 style={{ color: '#1e3a8a', marginBottom: '1.5rem' }}>
          Welcome to your Leave Management Portal
        </h3>
        <p style={{ marginBottom: '2rem', color: '#374151' }}>
          Select the type of leave you want to apply for below:
        </p>

        {/* Leave Options */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '1rem',
            maxWidth: '600px',
          }}
        >
          <Link
            to="/apply-leave?type=annual"
            style={{
              backgroundColor: '#1e3a8a',
              color: 'white',
              padding: '1rem 2rem',
              borderRadius: '8px',
              textDecoration: 'none',
              fontWeight: 'bold',
              transition: 'background-color 0.3s ease',
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.backgroundColor = '#3b82f6')
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.backgroundColor = '#1e3a8a')
            }
          >
            Annual Leave
          </Link>

          <Link
            to="/apply-leave?type=sick"
            style={{
              backgroundColor: '#1e3a8a',
              color: 'white',
              padding: '1rem 2rem',
              borderRadius: '8px',
              textDecoration: 'none',
              fontWeight: 'bold',
              transition: 'background-color 0.3s ease',
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.backgroundColor = '#3b82f6')
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.backgroundColor = '#1e3a8a')
            }
          >
             Sick Leave
          </Link>

          <Link
            to="/apply-leave?type=study"
            style={{
              backgroundColor: '#1e3a8a',
              color: 'white',
              padding: '1rem 2rem',
              borderRadius: '8px',
              textDecoration: 'none',
              fontWeight: 'bold',
              transition: 'background-color 0.3s ease',
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.backgroundColor = '#3b82f6')
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.backgroundColor = '#1e3a8a')
            }
          >
             Study Leave
          </Link>

          <Link
            to="/apply-leave?type=maternity"
            style={{
              backgroundColor: '#1e3a8a',
              color: 'white',
              padding: '1rem 2rem',
              borderRadius: '8px',
              textDecoration: 'none',
              fontWeight: 'bold',
              transition: 'background-color 0.3s ease',
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.backgroundColor = '#3b82f6')
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.backgroundColor = '#1e3a8a')
            }
          >
             Maternity Leave
          </Link>
        </div>
      </div>

      {/* 🔹 Footer */}
      <footer
        style={{
          textAlign: 'center',
          padding: '1rem',
          backgroundColor: '#1e3a8a',
          color: 'white',
          fontSize: '0.9rem',
        }}
      >
        © {new Date().getFullYear()} Employee Leave Management System
      </footer>
    </div>
  );
};

export default Dashboard;

