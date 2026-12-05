import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Home() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <main className="home">
      <section className="hero">
        <div className="hero-content">
          <p className="hero-tag">YOUR COMMUNITY. YOUR VOICE.</p>

          <h1>
            Connect with your community.
            <span> Share. Engage. Grow.</span>
          </h1>

          <p className="hero-description">
            MtaaConnect brings people together to share ideas, connect with
            others, and build stronger communities through meaningful
            conversations.
          </p>

          <div className="hero-buttons">
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className="primary-btn">
                  Go to Dashboard
                </Link>

                <button
                  type="button"
                  className="secondary-btn"
                  onClick={handleLogout}
                >
                  Logout ({user?.fullName})
                </button>
              </>
            ) : (
              <>
                <Link to="/register" className="primary-btn">
                  Join Our Community
                </Link>

                <Link to="/login" className="secondary-btn">
                  Sign In
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="features">
        <h2>What You Can Do</h2>

        <div className="features-grid">
          <article className="feature-card">
            <h3>Connect</h3>
            <p>
              Create your profile and connect with people in your community.
            </p>
          </article>

          <article className="feature-card">
            <h3>Share</h3>
            <p>
              Share your thoughts, experiences, ideas, and community updates.
            </p>
          </article>

          <article className="feature-card">
            <h3>Engage</h3>
            <p>
              Participate in conversations and interact with community posts.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}

export default Home;