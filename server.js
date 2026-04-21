const express = require('express');
const dotenv = require('dotenv');

dotenv.config({ path: './src/.env' });

const app = express();

app.use(express.json());

// database connection
require('./src/config/db');

// auth routes
const authRoutes = require('./src/routes/authRoutes');
app.use('/api/auth', authRoutes);

// leave routes
const leaveRoutes = require('./src/routes/leaveRoutes');
app.use('/api/leaves', leaveRoutes);

// admin routes
const adminRoutes = require('./src/routes/adminRoutes');
app.use('/api/admin', adminRoutes);

// test route
app.get('/', (req, res) => {
    res.send('Server is running properly');
});

// start server
app.listen(process.env.PORT || 3000, () => {
    console.log(`Server is running on port ${process.env.PORT || 3000}`);
});