import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { user, isAdmin } = useAuth();

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p className="subtitle">Welcome back, {user?.name}</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">👤</div>
          <div className="stat-info">
            <h3>{user?.name}</h3>
            <p>Account Name</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">✉️</div>
          <div className="stat-info">
            <h3>{user?.email}</h3>
            <p>Email Address</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">{isAdmin ? '👑' : '🔒'}</div>
          <div className="stat-info">
            <h3 className="capitalize">{user?.role}</h3>
            <p>Access Level</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🔑</div>
          <div className="stat-info">
            <h3>Active</h3>
            <p>JWT Session</p>
          </div>
        </div>
      </div>

      <div className="dashboard-sections">
        <div className="section-card">
          <h2>Quick Actions</h2>
          <div className="action-grid">
            <Link to="/products" className="action-card">
              <span className="action-icon">📦</span>
              <span>Browse Products</span>
            </Link>
            {isAdmin && (
              <Link to="/products" className="action-card">
                <span className="action-icon">➕</span>
                <span>Add Product</span>
              </Link>
            )}
            <a href="http://localhost:5000/api-docs" target="_blank" rel="noreferrer" className="action-card">
              <span className="action-icon">📚</span>
              <span>API Docs</span>
            </a>
            <a href="http://localhost:5000/api/health" target="_blank" rel="noreferrer" className="action-card">
              <span className="action-icon">❤️</span>
              <span>Health Check</span>
            </a>
          </div>
        </div>

        {isAdmin && (
          <div className="section-card admin-panel">
            <h2>🛡️ Admin Panel</h2>
            <p>You have full access to manage products, users, and system settings.</p>
            <ul className="admin-features">
              <li>✓ Create, edit, and delete products</li>
              <li>✓ View all registered users</li>
              <li>✓ Manage user roles</li>
              <li>✓ Access API documentation</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
