const { readData, writeData } = require('../data/store');

function getAllRequests(req, res, next) {
  try {
    const data = readData();
    let requests = data.requests;

    // Residents can only view their own maintenance requests; admins view all
    if (req.user.role !== 'admin') {
      requests = requests.filter((r) => r.residentId === req.user.id);
    }

    if (req.query.status) {
      requests = requests.filter((r) => r.status.toLowerCase() === req.query.status.toLowerCase());
    }

    // Sort newest first
    requests = [...requests].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    res.status(200).json(requests);
  } catch (err) {
    next(err);
  }
}

function getRequestById(req, res, next) {
  try {
    const data = readData();
    const request = data.requests.find((r) => r.id === req.params.id);

    if (!request) {
      return res.status(404).json({ message: 'Maintenance request not found.' });
    }

    if (req.user.role !== 'admin' && request.residentId !== req.user.id) {
      return res.status(403).json({ message: 'Forbidden. You can only view your own requests.' });
    }

    res.status(200).json(request);
  } catch (err) {
    next(err);
  }
}

function createRequest(req, res, next) {
  try {
    const { title, category, description, priority, apartmentNumber } = req.body;
    const data = readData();

    const now = new Date().toISOString();
    const newRequest = {
      id: String(Date.now()),
      title: title.trim(),
      category: category.trim(),
      priority: priority || 'Medium',
      description: description.trim(),
      apartmentNumber: (apartmentNumber || req.user.apartmentNumber || 'N/A').trim(),
      status: 'Pending',
      adminNotes: '',
      residentId: req.user.id,
      residentName: req.user.name,
      createdAt: now,
      updatedAt: now
    };

    data.requests.push(newRequest);
    writeData(data);

    res.status(201).json({
      message: 'Maintenance request created successfully.',
      request: newRequest
    });
  } catch (err) {
    next(err);
  }
}

function updateRequest(req, res, next) {
  try {
    const { title, category, description, priority, apartmentNumber } = req.body;
    const data = readData();
    const index = data.requests.findIndex((r) => r.id === req.params.id);

    if (index === -1) {
      return res.status(404).json({ message: 'Maintenance request not found.' });
    }

    const existing = data.requests[index];
    if (req.user.role !== 'admin' && existing.residentId !== req.user.id) {
      return res.status(403).json({ message: 'Forbidden. You can only update your own requests.' });
    }

    data.requests[index] = {
      ...existing,
      title: title.trim(),
      category: category.trim(),
      priority: priority || existing.priority,
      description: description.trim(),
      apartmentNumber: (apartmentNumber || existing.apartmentNumber).trim(),
      updatedAt: new Date().toISOString()
    };

    writeData(data);

    res.status(200).json({
      message: 'Maintenance request updated successfully.',
      request: data.requests[index]
    });
  } catch (err) {
    next(err);
  }
}

function updateRequestStatus(req, res, next) {
  try {
    const { status, adminNotes } = req.body;
    const data = readData();
    const index = data.requests.findIndex((r) => r.id === req.params.id);

    if (index === -1) {
      return res.status(404).json({ message: 'Maintenance request not found.' });
    }

    data.requests[index] = {
      ...data.requests[index],
      status,
      adminNotes: adminNotes !== undefined ? adminNotes.trim() : data.requests[index].adminNotes,
      updatedAt: new Date().toISOString()
    };

    writeData(data);

    res.status(200).json({
      message: 'Request status updated successfully.',
      request: data.requests[index]
    });
  } catch (err) {
    next(err);
  }
}

function deleteRequest(req, res, next) {
  try {
    const data = readData();
    const index = data.requests.findIndex((r) => r.id === req.params.id);

    if (index === -1) {
      return res.status(404).json({ message: 'Maintenance request not found.' });
    }

    const existing = data.requests[index];
    if (req.user.role !== 'admin' && existing.residentId !== req.user.id) {
      return res.status(403).json({ message: 'Forbidden. You can only delete your own requests.' });
    }

    data.requests.splice(index, 1);
    writeData(data);

    res.status(200).json({ message: 'Maintenance request deleted successfully.' });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getAllRequests,
  getRequestById,
  createRequest,
  updateRequest,
  updateRequestStatus,
  deleteRequest
};
