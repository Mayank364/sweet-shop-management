import { useState, useEffect, useContext } from 'react';
import { sweetAPI } from '../services/api';
import { AuthContext } from '../context/AuthContext';
import SweetCard from '../components/SweetCard';
import AddSweetModal from '../components/AddSweetModal';

const Dashboard = () => {
  const [sweets, setSweets] = useState([]);
  const [filteredSweets, setFilteredSweets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const { user, logout } = useContext(AuthContext);

  useEffect(() => {
    fetchSweets();
  }, []);

  useEffect(() => {
    filterSweets();
  }, [searchTerm, categoryFilter, sweets]);

  const fetchSweets = async () => {
    try {
      const response = await sweetAPI.getAll();
      setSweets(response.data);
      setFilteredSweets(response.data);
    } catch (error) {
      console.error('Error fetching sweets:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterSweets = () => {
    let filtered = sweets;

    if (searchTerm) {
      filtered = filtered.filter(sweet =>
        sweet.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (categoryFilter) {
      filtered = filtered.filter(sweet => sweet.category === categoryFilter);
    }

    setFilteredSweets(filtered);
  };

  const handlePurchase = async (id, quantity) => {
    try {
      await sweetAPI.purchase(id, quantity);
      fetchSweets();
    } catch (error) {
      alert(error.response?.data?.message || 'Purchase failed');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this sweet?')) {
      try {
        await sweetAPI.delete(id);
        fetchSweets();
      } catch (error) {
        alert('Delete failed');
      }
    }
  };

  const categories = ['traditional', 'modern', 'chocolate', 'dairy', 'dry_fruit'];

  return (
    <div className="dashboard">
      <header className="header">
  <div className="header-content">
    <div className="logo-container">
      <img src="logo.png" alt="Mayank Mishtan Bhandar Logo" className="logo" />
      <h1 className="shop-name">Mayank Mishtan Bhandar</h1>
    </div>
    <div className="header-right">
      <span className="user-info">
        {user?.email} ({user?.role})
      </span>
      <button onClick={logout} className="btn-logout">
        Logout
      </button>
    </div>
  </div>
</header>


      <main className="main-content">
        <div className="filter-card">
          <div className="filter-grid">
            <input
              type="text"
              placeholder="Search sweets..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="form-input"
            />
            
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="form-select"
            >
              <option value="">All Categories</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>

            {user?.role === 'admin' && (
              <button onClick={() => setShowAddModal(true)} className="btn-add">
                + Add Sweet
              </button>
            )}
          </div>
        </div>

        {loading ? (
          <div className="loading">Loading...</div>
        ) : (
          <div className="sweets-grid">
            {filteredSweets.length > 0 ? (
              filteredSweets.map(sweet => (
                <SweetCard
                  key={sweet.id}
                  sweet={sweet}
                  onPurchase={handlePurchase}
                  onDelete={handleDelete}
                  onRestock={fetchSweets}
                  isAdmin={user?.role === 'admin'}
                />
              ))
            ) : (
              <div className="empty-state">No sweets found</div>
            )}
          </div>
        )}
      </main>

      {showAddModal && (
        <AddSweetModal
          onClose={() => setShowAddModal(false)}
          onSuccess={() => {
            setShowAddModal(false);
            fetchSweets();
          }}
        />
      )}
    </div>
  );
};

export default Dashboard;
