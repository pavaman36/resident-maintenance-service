function RequestList({ requests, isAdmin, onEdit, onDelete, onStatusChange }) {
  if (!requests.length) {
    return (
      <div className="card">
        <p>No maintenance requests found.</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h3>{isAdmin ? 'All Maintenance Requests' : 'My Maintenance Requests'}</h3>
      <table>
        <thead>
          <tr>
            <th>Title & Description</th>
            <th>Apt / Resident</th>
            <th>Category / Priority</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {requests.map((req) => (
            <tr key={req.id}>
              <td>
                <strong>{req.title}</strong>
                <div>{req.description}</div>
                {req.adminNotes && (
                  <small>
                    <strong>Admin Note:</strong> {req.adminNotes}
                  </small>
                )}
              </td>
              <td>
                <div>Apt: {req.apartmentNumber}</div>
                <small>{req.residentName}</small>
              </td>
              <td>
                <div>{req.category}</div>
                <small>Priority: {req.priority}</small>
              </td>
              <td>
                <span className={`badge badge-${req.status.replace(/\s+/g, '')}`}>
                  {req.status}
                </span>
              </td>
              <td>
                <div className="row-actions">
                  {isAdmin && (
                    <select
                      value={req.status}
                      onChange={(e) => onStatusChange(req.id, e.target.value)}
                    >
                      <option value="Pending">Pending</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Completed">Completed</option>
                    </select>
                  )}
                  {!isAdmin && onEdit && (
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => onEdit(req)}
                    >
                      Edit
                    </button>
                  )}
                  {onDelete && (
                    <button
                      type="button"
                      className="btn btn-danger"
                      onClick={() => onDelete(req.id)}
                    >
                      Delete
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RequestList;
