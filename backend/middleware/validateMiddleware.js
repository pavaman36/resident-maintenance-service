const VALID_ROLES = ['resident', 'admin'];
const VALID_STATUSES = ['Pending', 'In Progress', 'Completed'];
const VALID_PRIORITIES = ['Low', 'Medium', 'High', 'Urgent'];

function validateRegister(req, res, next) {
  const { name, email, password, role } = req.body;
  if (!name || !name.trim()) {
    return res.status(400).json({ message: 'Name is required.' });
  }
  if (!email || !email.includes('@')) {
    return res.status(400).json({ message: 'A valid email is required.' });
  }
  if (!password || password.length < 6) {
    return res.status(400).json({ message: 'Password must be at least 6 characters.' });
  }
  if (role && !VALID_ROLES.includes(role)) {
    return res.status(400).json({ message: 'Role must be either resident or admin.' });
  }
  next();
}

function validateLogin(req, res, next) {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required.' });
  }
  next();
}

function validateRequest(req, res, next) {
  const { title, category, description, priority } = req.body;
  if (!title || !title.trim()) {
    return res.status(400).json({ message: 'Request title is required.' });
  }
  if (!category || !category.trim()) {
    return res.status(400).json({ message: 'Maintenance category is required.' });
  }
  if (!description || !description.trim()) {
    return res.status(400).json({ message: 'Description is required.' });
  }
  if (priority && !VALID_PRIORITIES.includes(priority)) {
    return res.status(400).json({ message: `Priority must be one of: ${VALID_PRIORITIES.join(', ')}.` });
  }
  next();
}

function validateStatus(req, res, next) {
  const { status } = req.body;
  if (!status || !VALID_STATUSES.includes(status)) {
    return res.status(400).json({ message: `Status must be one of: ${VALID_STATUSES.join(', ')}.` });
  }
  next();
}

module.exports = {
  validateRegister,
  validateLogin,
  validateRequest,
  validateStatus
};
