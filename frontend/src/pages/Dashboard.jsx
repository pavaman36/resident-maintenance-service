import { useState, useEffect } from 'react';
import { requestService } from '../services/api';
import RequestForm from '../components/RequestForm';
import RequestList from '../components/RequestList';

function Dashboard({ user }) {
  const [requests, setRequests] = useState([]);
  const [editingRequest, setEditingRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  async function loadRequests() {
    setLoading(true);
    setError('');
    try {
      const data = await requestService.getAll();
      setRequests(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadRequests();
  }, []);

  async function handleFormSubmit(payload) {
    setMessage('');
    if (editingRequest) {
      await requestService.update(editingRequest.id, payload);
      setMessage('Request updated.');
      setEditingRequest(null);
    } else {
      await requestService.create(payload);
      setMessage('Maintenance request submitted.');
    }
    await loadRequests();
  }

  async function handleDelete(id) {
    setError('');
    setMessage('');
    try {
      await requestService.remove(id);
      setMessage('Request deleted.');
      await loadRequests();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div>
      <h2>Resident Dashboard</h2>
      <p>
        Welcome, <strong>{user.name}</strong> (Apt: {user.apartmentNumber})
      </p>
      {error && <div className="error">{error}</div>}
      {message && <div className="success">{message}</div>}

      <RequestForm
        onSubmit={handleFormSubmit}
        editingRequest={editingRequest}
        onCancelEdit={() => setEditingRequest(null)}
        defaultApartment={user.apartmentNumber}
      />

      {loading ? (
        <p>Loading requests...</p>
      ) : (
        <RequestList
          requests={requests}
          isAdmin={false}
          onEdit={setEditingRequest}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}

export default Dashboard;
