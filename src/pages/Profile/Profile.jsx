import { useNavigate } from 'react-router-dom'
import './Profile.css'

const Profile = () => {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }

  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-banner"></div>

        <div className="profile-body">
          <div className="profile-avatar-wrapper">
            <img
              src={user.image || `https://ui-avatars.com/api/?name=${user.firstName}+${user.lastName}&background=4f46e5&color=fff&size=120`}
              alt="avatar"
              className="profile-avatar"
            />
            <span className="profile-badge">✔</span>
          </div>

          <h2 className="profile-name">{user.firstName} {user.lastName}</h2>
          <p className="profile-username">@{user.username}</p>

          <div className="profile-info-grid">
            <div className="info-card">
              <span className="info-icon">📧</span>
              <div>
                <p className="info-label">Email</p>
                <p className="info-value">{user.email}</p>
              </div>
            </div>
            <div className="info-card">
              <span className="info-icon">⚧</span>
              <div>
                <p className="info-label">Gender</p>
                <p className="info-value" style={{ textTransform: 'capitalize' }}>{user.gender}</p>
              </div>
            </div>
            <div className="info-card">
              <span className="info-icon">📱</span>
              <div>
                <p className="info-label">Phone</p>
                <p className="info-value">{user.phone || 'N/A'}</p>
              </div>
            </div>
            <div className="info-card">
              <span className="info-icon">🎂</span>
              <div>
                <p className="info-label">Date of Birth</p>
                <p className="info-value">{user.birthDate || 'N/A'}</p>
              </div>
            </div>
          </div>

          <button className="logout-profile-btn" onClick={handleLogout}>
            🚪 Logout
          </button>
        </div>
      </div>
    </div>
  )
}

export default Profile
