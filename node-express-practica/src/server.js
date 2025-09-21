import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import router from './routes.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.use(express.static('public'));

app.get('/health', (req, res) => res.json({ok:true}));

app.use('/api', router);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
