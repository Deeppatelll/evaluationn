const express = require('express');
const dotenv = require('dotenv');

dotenv.config({ path: './src/.env' });

const app = express();

app.use(express.json());

require('./src/config/db');


const authRoutes = require('./src/routes/authRoutes');
app.use('/api/auth', authRoutes);


const leaveRoutes = require('./src/routes/leaveRoutes');
app.use('/api/leaves', leaveRoutes);


const adminRoutes = require('./src/routes/adminRoutes');
app.use('/api/admin', adminRoutes);


app.get('/', (req, res) => {
    res.send('Server is running properly');
});


app.listen(process.env.PORT || 3000, () => {
    console.log(`Server is running on port ${process.env.PORT || 3000}`);
});
