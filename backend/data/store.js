const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const DB_PATH = path.join(__dirname, 'db.json');

function initStore() {
  if (!fs.existsSync(DB_PATH)) {
    const defaultAdminPassword = bcrypt.hashSync('admin123', 10);
    const initialData = {
      users: [
        {
          id: '1',
          name: 'Building Admin',
          email: 'admin@apartment.com',
          password: defaultAdminPassword,
          role: 'admin',
          apartmentNumber: 'Office',
          createdAt: new Date().toISOString()
        }
      ],
      requests: []
    };
    fs.writeFileSync(DB_PATH, JSON.stringify(initialData, null, 2));
  }
}

function readData() {
  initStore();
  const raw = fs.readFileSync(DB_PATH, 'utf-8');
  return JSON.parse(raw);
}

function writeData(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

module.exports = {
  readData,
  writeData
};
