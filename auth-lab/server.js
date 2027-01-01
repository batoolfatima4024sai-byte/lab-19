const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.error(err));

app.use((req, res, next) => {
//   console.log(" Incomingbody:", req.body);
  next();
});
const authRoutes = require('./routes/auth');
app.use('/api', authRoutes);

const protectedRoutes = require('./routes/protected');
app.use('/api', protectedRoutes);

app.listen(3000, () => console.log("Server running on port 3000"));


