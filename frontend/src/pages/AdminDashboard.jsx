import { useState, useEffect } from 'react';
import { requestService } from '../services/api';
import RequestList from '../components/RequestList';

function AdminDashboard({ user }) {
  const [requests, setRequests] = useState([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  async function loadRequests(filter) {
    setLoading(true);
    setError('');
    try {
      const data = await requestService.getAll(filter);
      setRequests(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadRequests(statusFilter);
  }, [statusFilter]);

  async function handleStatusChange(id, newStatus) {
    setError('');
    setMessage('');
    try {
      await requestService.updateStatus(id, { status: newStatus });
      setMessage(`Status updated to ${newStatus}.`);
      await loadRequests(statusFilter);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    setError('');
    setMessage('');
    try {
      await requestService.remove(id);
      setMessage('Request deleted.');
      await loadRequests(statusFilter);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <p>
        Logged in as Admin: <strong>{user.name}</strong>
      </p>

      {error && <div className="error">{error}</div>}
      {message && <div className="success">{message}</div>}

      <div className="card">
        <label>Filter by Status</label>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">All</option>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      {loading ? (
        <p>Loading requests...</p>
      ) : (
        <RequestList
          requests={requests}
          isAdmin={true}
          onStatusChange={handleStatusChange}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}

export default AdminDashboard;
