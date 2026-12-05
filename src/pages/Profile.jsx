import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { profileApi } from '../services/api';

function Profile() {
  const { user, updateUser, logout } = useAuth();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    fullName: user?.fullName || '',
    bio: user?.bio || '',
    location: user?.location || '',
    phone: user?.phone || '',
  });
  const [loading, setLoading] = useState(true);

  // Load fresh profile from API on page open
  useEffect(() => {
    const loadProfile = async () => {
      try {
        const fresh = await profileApi.getProfile();
        const data = fresh.user || fresh;
        updateUser(data);
        setForm({
          fullName: data.fullName || '',
          bio: data.bio || '',
          location: data.location || '',
          phone: data.phone || '',
        });
      } catch {
        // Backend not live yet — keep local user, demo still works
      } finally {
        setLoading(false);
      }
    };
    loadProfile();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
// Fix #10: Show loading state while fetching profile from API
  if (loading) {
    return <main className="profile-page"><p>Loading profile...</p></main>;
  }
  function getInitials(name) {
    if (!name) return 'MC';
    return name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setError('');
    setMessage('');
  }

  function handleCancel() {
    setForm({
      fullName: user?.fullName || '',
      bio: user?.bio || '',
      location: user?.location || '',
      phone: user?.phone || '',
    });
    setIsEditing(false);
    setError('');
    setMessage('');
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.fullName.trim()) {
      setError('Full name is required.');
      return;
    }
    setSaving(true);
    setError('');
    const updates = {
      fullName: form.fullName.trim(),
      bio: form.bio.trim(),
      location: form.location.trim(),
      phone: form.phone.trim(),
    };
    try {
      // Try real backend first (when Chukwuma's API is live)
      const saved = await profileApi.updateProfile(updates);
      updateUser(saved.user || saved || updates);
      setMessage('Profile updated successfully.');
    } catch {
      // Fallback: backend not live yet — save locally so demo still works
      updateUser(updates);
      setMessage('Profile updated (saved locally).');
    } finally {
      setSaving(false);
      setIsEditing(false);
    }
  }

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <main className="profile-page">
      <div className="profile-card">
        <Link to="/dashboard" className="profile-back">&larr; Back to Dashboard</Link>

        <div className="profile-header">
          <div className="profile-avatar">{getInitials(user?.fullName)}</div>
          <div>
            <h1>{user?.fullName || 'Community Member'}</h1>
            <p>{user?.email || 'No email'}</p>
          </div>
        </div>

        {message && <p className="success-message">{message}</p>}
        {error && <p className="error-message">{error}</p>}

        {!isEditing ? (
          <div className="profile-view">
            <h2>About</h2>
            <p><strong>Bio:</strong> {user?.bio || 'No bio yet — click Edit Profile to add one.'}</p>
            <p><strong>Location:</strong> {user?.location || 'Not set'}</p>
            <p><strong>Phone:</strong> {user?.phone || 'Not set'}</p>
            <p><strong>Email:</strong> {user?.email || 'Not available'}</p>
            <div className="profile-actions">
              <button type="button" className="primary-btn" onClick={() => setIsEditing(true)}>Edit Profile</button>
              <button type="button" className="secondary-btn" onClick={handleLogout}>Logout</button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="profile-form">
            <div className="form-group">
              <label htmlFor="fullName">Full Name</label>
              <input id="fullName" name="fullName" value={form.fullName} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email (cannot change)</label>
              <input id="email" name="email" value={user?.email || ''} disabled />
            </div>
            <div className="form-group">
              <label htmlFor="bio">Bio</label>
              <textarea id="bio" name="bio" rows="3" placeholder="Tell your community about yourself..." value={form.bio} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label htmlFor="location">Location</label>
              <input id="location" name="location" placeholder="e.g. Ruiru, Kiambu" value={form.location} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone</label>
              <input id="phone" name="phone" placeholder="e.g. 0712 345 678" value={form.phone} onChange={handleChange} />
            </div>
            <div className="profile-actions">
              <button type="submit" className="primary-btn" disabled={saving}>{saving ? 'Saving...' : 'Save Changes'}</button>
              <button type="button" className="secondary-btn" onClick={handleCancel}>Cancel</button>
            </div>
          </form>
        )}
      </div>
    </main>
  );
}

export default Profile;
