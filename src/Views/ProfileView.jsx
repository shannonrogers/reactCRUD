import React, { useState, useEffect } from 'react';
import { API_URL, useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const ProfileView = () => {
  const { token, mechanic } = useAuth();
  const [profile, setProfile] = useState(null);
  const [message, setMessage] = useState('Loading profile...');
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const { logout } = useAuth();

  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await fetch(`${API_URL}/mechanics/${mechanic.id}`, {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });
        if (!response.ok) throw new Error('Failed to fetch profile');
        const data = await response.json();
        setProfile(data);
        setMessage('');
      } catch (error) {
        console.error(error);
        setMessage('Error loading profile.');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [token]);

 
  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this profile?')) return;
    try {
      const response = await fetch(`${API_URL}/mechanics`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
      if (!response.ok) throw new Error('Failed to delete profile');
      logout()
      setMessage('Profile deleted successfully.');
      navigate('/');
    } catch (error) {
      console.error(error);
      setMessage('Error deleting profile.');
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API_URL}/mechanics/${mechanic.id}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(profile),
      });
      const data = await response.json();
      if (response.ok) {
        setMessage('Profile updated successfully.');
        setProfile(data);
      } else {
        setMessage(data.error || 'Error updating profile.');
      }
    } catch (error) {
      console.error(error);
      setMessage('Error updating profile.');
    }
  };

   const handleLogout = () => {
    logout();
    navigate('/');
  }

  if (loading) return <p className="text-center muted">Loading...</p>;
  if (!profile) return <p className="text-center muted">No profile found</p>;

  return (
    <main className="profile-view">
      <div className="card">
        <h3 className="text-center">Your Profile</h3>
        <ul style={{ listStyleType: 'none'}}>
            <li>Name: {profile.first_name} {profile.last_name}</li>
            <li>Email: {profile.email}</li>
            <li>Address: {profile.address}</li>
            <li>Salary: {profile.salary}</li>
        </ul>

        <div className="button-group text-center">
          <button onClick={() => setShowForm(!showForm)}>
            {showForm ? 'Cancel' : 'Edit Profile'}
          </button>

          <button className="btn-accent" onClick={handleDelete}>
            Delete Profile
          </button>

          <button onClick={handleLogout}>Logout</button>
        </div>

      {showForm && (
          <form className="profile-form" onSubmit={handleSave}>
            <input
              type="text"
              name="first_name"
              placeholder="First Name"
              value={profile.first_name}
              onChange={handleChange}
            />
            <input
              type="text"
              name="last_name"
              placeholder="Last Name"
              value={profile.last_name}
              onChange={handleChange}
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={profile.email}
              onChange={handleChange}
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={profile.password || ''}
              onChange={handleChange}
            />

            <button type="submit" className="btn-primary">
              Save
            </button>
               <br />
              <p>password must be entered to change data</p>
          </form>
      )}

        {message && <p className="text-center muted">{message}</p>}

        
      </div>
    </main>
  );
};

export default ProfileView;