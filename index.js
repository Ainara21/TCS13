const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/config');
const postRoutes = require('./routes/posts');

dotenv.config();

const app = express();

connectDB();

app.use(express.json());

app.use('/', postRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});
