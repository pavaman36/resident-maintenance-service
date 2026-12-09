import { useState, useEffect } from 'react';

function RequestForm({ onSubmit, editingRequest, onCancelEdit, defaultApartment }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Plumbing');
  const [priority, setPriority] = useState('Medium');
  const [apartmentNumber, setApartmentNumber] = useState(defaultApartment || '');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (editingRequest) {
      setTitle(editingRequest.title);
      setCategory(editingRequest.category);
      setPriority(editingRequest.priority);
      setApartmentNumber(editingRequest.apartmentNumber);
      setDescription(editingRequest.description);
    } else {
      setTitle('');
      setCategory('Plumbing');
      setPriority('Medium');
      setApartmentNumber(defaultApartment || '');
      setDescription('');
    }
  }, [editingRequest, defaultApartment]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await onSubmit({ title, category, priority, apartmentNumber, description });
      if (!editingRequest) {
        setTitle('');
        setDescription('');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card">
      <h3>{editingRequest ? 'Edit Maintenance Request' : 'Submit Maintenance Request'}</h3>
      {error && <div className="error">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Title</label>
          <input
            type="text"
            placeholder="e.g., Kitchen sink leaking"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Category</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="Plumbing">Plumbing</option>
            <option value="Electrical">Electrical</option>
            <option value="HVAC">HVAC / AC</option>
            <option value="Carpentry">Carpentry</option>
            <option value="Cleaning">Cleaning</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="form-group">
          <label>Priority</label>
          <select value={priority} onChange={(e) => setPriority(e.target.value)}>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
            <option value="Urgent">Urgent</option>
          </select>
        </div>

        <div className="form-group">
          <label>Apartment Number</label>
          <input
            type="text"
            placeholder="e.g., B-204"
            value={apartmentNumber}
            onChange={(e) => setApartmentNumber(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            rows="3"
            placeholder="Describe the maintenance issue..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>

        <div className="row-actions">
          <button className="btn" type="submit" disabled={loading}>
            {loading ? 'Saving...' : editingRequest ? 'Update Request' : 'Submit Request'}
          </button>
          {editingRequest && (
            <button type="button" className="btn btn-secondary" onClick={onCancelEdit}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default RequestForm;
