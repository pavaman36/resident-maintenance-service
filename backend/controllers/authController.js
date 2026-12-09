const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { readData, writeData } = require('../data/store');

const JWT_SECRET = process.env.JWT_SECRET || 'apartment_maintenance_secret_key_2026';

async function register(req, res, next) {
  try {
    const { name, email, password, apartmentNumber, role } = req.body;
    const data = readData();

    const normalizedEmail = email.trim().toLowerCase();
    const existing = data.users.find((u) => u.email === normalizedEmail);
    if (existing) {
      return res.status(409).json({ message: 'Email is already registered.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = {
      id: String(Date.now()),
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      role: role || 'resident',
      apartmentNumber: (apartmentNumber || 'N/A').trim(),
      createdAt: new Date().toISOString()
    };

    data.users.push(newUser);
    writeData(data);

    const { password: _, ...safeUser } = newUser;
    res.status(201).json({
      message: 'User registered successfully.',
      user: safeUser
    });
  } catch (err) {
    next(err);
  }
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const data = readData();

    const normalizedEmail = email.trim().toLowerCase();
    const user = data.users.find((u) => u.email === normalizedEmail);
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const payload = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      apartmentNumber: user.apartmentNumber
    };

    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '24h' });

    res.status(200).json({
      message: 'Login successful.',
      token,
      user: payload
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  register,
  login
};
