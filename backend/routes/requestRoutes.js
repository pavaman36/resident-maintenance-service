const express = require('express');
const {
  getAllRequests,
  getRequestById,
  createRequest,
  updateRequest,
  updateRequestStatus,
  deleteRequest
} = require('../controllers/requestController');
const authenticate = require('../middleware/authMiddleware');
const authorize = require('../middleware/roleMiddleware');
const { validateRequest, validateStatus } = require('../middleware/validateMiddleware');

const router = express.Router();

// All request endpoints require JWT authentication
router.use(authenticate);

router.get('/', getAllRequests);
router.get('/:id', getRequestById);
router.post('/', validateRequest, createRequest);
router.put('/:id', validateRequest, updateRequest);
router.patch('/:id/status', authorize('admin'), validateStatus, updateRequestStatus);
router.delete('/:id', deleteRequest);

module.exports = router;
