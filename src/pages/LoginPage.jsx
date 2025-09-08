// src/pages/LoginPage.jsx

import { Link, useParams, useNavigate } from 'react-router-dom';
import StatCard from '../components/StatCard';
import "./LoginPage.css";

const LoginPage = () => {
  // Get the role from the URL (e.g., 'user', 'kabadiwala')
  const { role } = useParams(); 
  const navigate = useNavigate(); // For redirecting after login

  const handleLogin = (e) => {
    e.preventDefault();
    // Here you would normally verify the user's details
    // For this demo, we will just redirect them to the correct dashboard
    
    // Redirect based on the role from the URL
    if (role === 'user' || role === 'kabadiwala' || role === 'artisan') {
      navigate(`/dashboard/${role}`);
    } else {
      // If the role is invalid, go to a default page
      navigate('/');
    }
  };

  // Capitalize the first letter of the role for the title
  const roleTitle = role ? role.charAt(0).toUpperCase() + role.slice(1) : 'User';

  return (
    <div className="login-container">
      <StatCard title={`Login as a ${roleTitle}`}>
        <form onSubmit={handleLogin}>
          <p>Enter your phone or email to continue.</p>
          <input
            type="text"
            placeholder="Enter Email or Phone Number"
            required
          />
          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', marginTop: '10px' }}
          >
            Login / Get OTP
          </button>
        </form>
        <div className="login-footer">
          <Link to="/">← Back to Home</Link>
        </div>
      </StatCard>
    </div>
  );
};

export default LoginPage;