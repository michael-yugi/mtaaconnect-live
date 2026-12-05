import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <main className="dashboard">
      <section className="dashboard-welcome">
        <h1>Welcome to MtaaConnect! 👋</h1>

        <p>
          Hello, <strong>{user?.fullName || 'Community Member'}</strong>.
          Welcome to your community dashboard.
        </p>

        <div className="dashboard-user-info">
          <h2>Your Account</h2>
          <p>
            <strong>Name:</strong> {user?.fullName || 'Not available'}
          </p>
          <p>
            <strong>Email:</strong> {user?.email || 'Not available'}
          </p>
        </div>

        <div className="dashboard-actions">
          <button
            type="button"
            className="primary-btn"
            onClick={() => navigate('/profile')}>
            View Profile
          </button>

          <button
            type="button"
            className="primary-btn"
            onClick={() => navigate('/')}
          >
            Back to Home
          </button>

          <button
            type="button"
            className="secondary-btn"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </section>
    </main>
  );
}

export default Dashboard;