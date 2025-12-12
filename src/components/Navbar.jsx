import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

const Navbar = () => {
  const { token, user, logout } = useAuth()
  const navigate = useNavigate()
  const onLogout = () => { logout(); navigate('/') }
  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/" className="brand">Q&A</Link>
        <Link to="/questions">All Questions</Link>
        <Link to="/ask">Ask Question</Link>
      </div>
      <div className="nav-right">
        {token ? (
          <>
            <Link to="/profile" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              {user?.avatarUrl ? (
                <img src={user.avatarUrl} alt="avatar" style={{ width: 28, height: 28, borderRadius: '50%', objectFit: 'cover', border: '1px solid #e2e8f0' }} />
              ) : null}
              <span>{user?.name || 'Profile'}</span>
            </Link>
            <button onClick={onLogout} className="btn btn-secondary btn-sm">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navbar
