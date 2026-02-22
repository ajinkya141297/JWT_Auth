import { useState, useEffect } from 'react'
import { fetchUsers } from '../../services/api'
import './Users.css'

const Users = () => {
  const [users, setUsers] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const data = await fetchUsers()
        setUsers(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    loadUsers()
  }, [])

  const filteredUsers = users.filter((u) =>
    u.firstName.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="users-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">👥 Users</h1>
          <p className="page-subtitle">Manage and view all registered users</p>
        </div>
        <span className="badge">{filteredUsers.length} Users</span>
      </div>

      <div className="search-bar-wrapper">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          className="search-bar"
          placeholder="Search by first name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {search && (
          <button className="clear-btn" onClick={() => setSearch('')}>✕</button>
        )}
      </div>

      {loading && (
        <div className="loading-wrapper">
          <div className="loader"></div>
          <p>Loading users...</p>
        </div>
      )}

      {error && <div className="error-banner">❌ {error}</div>}

      {!loading && !error && (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Avatar</th>
                <th>First Name</th>
                <th>Last Name</th>
                <th>Gender</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Birth Date</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan="8" className="no-data">🔎 No users found for "{search}"</td>
                </tr>
              ) : (
                filteredUsers.map((user) => (
                  <tr key={user.id}>
                    <td><span className="id-badge">{user.id}</span></td>
                    <td>
                      <img src={user.image} alt={user.firstName} className="user-avatar" />
                    </td>
                    <td className="fw-600">{user.firstName}</td>
                    <td>{user.lastName}</td>
                    <td>
                      <span className={`gender-tag ${user.gender}`}>
                        {user.gender === 'male' ? '♂' : '♀'} {user.gender}
                      </span>
                    </td>
                    <td className="text-muted">{user.email}</td>
                    <td>{user.phone}</td>
                    <td>{user.birthDate}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default Users
